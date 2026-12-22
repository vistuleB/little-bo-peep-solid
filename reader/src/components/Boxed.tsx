import {
  createMemo,
  createSignal,
  For,
  onCleanup,
  onMount,
  ParentProps,
} from "solid-js";
import useConstrainedContent from "~/hooks/useConstrainedContent";
import {
  ConstraintOwnerContext,
  useConstraintOwner,
} from "~/store/ConstraintOwner";
import { ScaleProvider } from "~/store/ScaleProvider";
import { PAN_RECENTER_CONSTRAIN_IMAGE_EVENT } from "~/constants";
import styleJoin from "~/utils/styleJoin";
import SharedProps from "./types/SharedProps";

type BoxedProps = ParentProps<SharedProps & { constrained?: boolean }>;
// Reserve the original border space; SVG paints the visible 1px outline without
// affecting layout or requiring animated stroke-width compensation.
const frameClass =
  "relative inline-block border border-transparent px-[1.4em] py-[1.2em]";

const Boxed = (props: BoxedProps) => {
  // Nested boxes participate in the outer box's single transform as well.
  const owner = useConstraintOwner();
  if (owner) {
    let nested!: HTMLDivElement;
    onMount(() => {
      const unregister = owner.registerOutline(nested);
      onCleanup(unregister);
    });
    return (
      <div class="flex justify-center my-[1.5em]">
        <div
          ref={nested}
          data-boxed-nested-content
          class={frameClass}
          style={props.style}
        >
          {props.children}
        </div>
      </div>
    );
  }
  let content!: HTMLDivElement;
  let frame!: HTMLDivElement;
  let measureFrame = 0;
  let observer: ResizeObserver | undefined;
  const nestedBoxes = new Set<HTMLDivElement>();
  const [outlines, setOutlines] = createSignal<
    { x: number; y: number; width: number; height: number }[]
  >([]);
  const [size, setSize] = createSignal({ width: 0, height: 0 });
  const constraint = useConstrainedContent({
    naturalWidth: () => size().width,
    initiallyConstrained: props.constrained ?? true,
  });
  const measure = () => {
    if (!content) return;
    // Computed layout dimensions exclude the transform and retain fractions;
    // offsetWidth/Height round them, making the outline drift by part of a pixel.
    const layout = getComputedStyle(content);
    const width = parseFloat(layout.width),
      height = parseFloat(layout.height);
    const origin = content.getBoundingClientRect();
    const actualScale =
      parseFloat(getComputedStyle(frame).getPropertyValue("--boxed-scale")) ||
      1;
    setOutlines(
      [...nestedBoxes].map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          x: (rect.x - origin.x) / actualScale,
          y: (rect.y - origin.y) / actualScale,
          width: rect.width / actualScale,
          height: rect.height / actualScale,
        };
      }),
    );
    if (size().width === width && size().height === height) return;
    setSize({ width, height });
    constraint.notifyHeightChangeAcrossFrames();
  };
  const scheduleMeasure = () => {
    cancelAnimationFrame(measureFrame);
    measureFrame = requestAnimationFrame(measure);
  };
  const scale = createMemo(() => ({
    scale: constraint.targetScale(),
    name: props.id || "Boxed",
    after_first_click: constraint.afterFirstClick(),
  }));
  onMount(() => {
    measure();
    observer = new ResizeObserver(scheduleMeasure);
    observer.observe(content);
    for (const element of nestedBoxes) observer.observe(element);
    const recenter = () => constraint.constrain();
    frame.addEventListener(PAN_RECENTER_CONSTRAIN_IMAGE_EVENT, recenter);
    onCleanup(() => {
      observer?.disconnect();
      cancelAnimationFrame(measureFrame);
      frame.removeEventListener(PAN_RECENTER_CONSTRAIN_IMAGE_EVENT, recenter);
    });
  });
  const transition = () =>
    constraint.transitionsEnabled() ? "500ms cubic-bezier(0.4,0,0.2,1)" : "0s";
  return (
    <ConstraintOwnerContext.Provider
      value={{
        scale,
        notifySizeChange: scheduleMeasure,
        registerOutline: (element) => {
          nestedBoxes.add(element);
          observer?.observe(element);
          scheduleMeasure();
          return () => {
            nestedBoxes.delete(element);
            observer?.unobserve(element);
            scheduleMeasure();
          };
        },
      }}
    >
      <ScaleProvider scale={scale}>
        <div class="flex justify-center my-[1.5em]" id={props.id}>
          <div
            ref={frame}
            data-boxed-constrained={constraint.constrained()}
            data-horizontal-inspectable={
              constraint.constrained() ? undefined : "true"
            }
            data-pan-recenter-constrain-image={
              constraint.constrained() ? undefined : "true"
            }
            style={{
              position: "relative",
              "--boxed-scale": constraint.targetScale(),
              "flex-shrink": 0,
              // HTML and SVG share the same animated number. Keep HTML out of
              // foreignObject: WebKit can paint composited MathJax unscaled there.
              overflow: "visible",
              width: size().width
                ? `calc(${size().width}px * var(--boxed-scale))`
                : undefined,
              height: size().height
                ? `calc(${size().height}px * var(--boxed-scale))`
                : undefined,
              transition: `--boxed-scale ${transition()}`,
            }}
            onTransitionEnd={(event) => {
              if (
                event.target === event.currentTarget &&
                event.propertyName === "--boxed-scale"
              )
                constraint.handleTransitionEnd();
            }}
            onClick={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest(
                  "a, button, input, textarea, select, .t-3003, [contenteditable='true']",
                )
              )
                return;
              constraint.handleClick(event);
            }}
          >
            <div
              data-boxed-content-clip
              style={{ position: "absolute", inset: "0", overflow: "clip" }}
            >
              <div
                ref={content}
                data-boxed-content
                class={frameClass}
                style={styleJoin(props.style, {
                  width: "max-content",
                  boxSizing: "border-box",
                  transform: "scale(var(--boxed-scale))",
                  transformOrigin: "0 0",
                })}
              >
                {props.children}
              </div>
            </div>
            <svg
              data-boxed-surface
              aria-hidden="true"
              width="100%"
              height="100%"
              style={{
                position: "absolute",
                inset: "0",
                overflow: "visible",
                "pointer-events": "none",
              }}
            >
              <g
                style={{
                  transform: "scale(var(--boxed-scale))",
                  transformOrigin: "0 0",
                }}
              >
                <rect
                  data-boxed-outline
                  x="0"
                  y="0"
                  width={size().width}
                  height={size().height}
                  fill="none"
                  stroke="red"
                  stroke-width="1"
                  vector-effect="non-scaling-stroke"
                  pointer-events="none"
                />
                <For each={outlines()}>
                  {(outline) => (
                    <rect
                      data-boxed-nested-outline
                      x={outline.x}
                      y={outline.y}
                      width={outline.width}
                      height={outline.height}
                      fill="none"
                      stroke="red"
                      stroke-width="1"
                      vector-effect="non-scaling-stroke"
                      pointer-events="none"
                    />
                  )}
                </For>
              </g>
            </svg>
          </div>
        </div>
      </ScaleProvider>
    </ConstraintOwnerContext.Provider>
  );
};
export default Boxed;
