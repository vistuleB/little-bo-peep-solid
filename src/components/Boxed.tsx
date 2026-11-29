import {
  createMemo,
  createSignal,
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
// Retain border layout space. The visible outline shares the content transform;
// its paint thickness compensates for the inherited, currently animated scale.
const frameClass =
  "relative inline-block border border-transparent px-[1.4em] py-[1.2em]";
const BoxOutline = () => (
  <div
    aria-hidden="true"
    data-boxed-outline
    style={{
      position: "absolute",
      inset: "-1px",
      "box-shadow": "inset 0 0 0 calc(1px / var(--boxed-scale)) red",
      "pointer-events": "none",
    }}
  />
);

const Boxed = (props: BoxedProps) => {
  // Nested boxes participate in the outer box's single transform as well.
  const owner = useConstraintOwner();
  if (owner)
    return (
      <div class="flex justify-center my-[1.5em]">
        <div class={frameClass} style={props.style}>
          {props.children}
          <BoxOutline />
        </div>
      </div>
    );
  let content!: HTMLDivElement;
  let frame!: HTMLDivElement;
  let measureFrame = 0;
  const [size, setSize] = createSignal({ width: 0, height: 0 });
  const constraint = useConstrainedContent({
    naturalWidth: () => size().width,
    initiallyConstrained: props.constrained ?? true,
  });
  const measure = () => {
    if (!content) return;
    // Layout dimensions exclude our transform; never measure the scaled rect.
    const width = content.offsetWidth,
      height = content.offsetHeight;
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
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(content);
    const recenter = () => constraint.constrain();
    frame.addEventListener(PAN_RECENTER_CONSTRAIN_IMAGE_EVENT, recenter);
    onCleanup(() => {
      observer.disconnect();
      cancelAnimationFrame(measureFrame);
      frame.removeEventListener(PAN_RECENTER_CONSTRAIN_IMAGE_EVENT, recenter);
    });
  });
  const transition = () =>
    constraint.transitionsEnabled() ? "500ms cubic-bezier(0.4,0,0.2,1)" : "0s";
  return (
    <ConstraintOwnerContext.Provider
      value={{ scale, notifySizeChange: scheduleMeasure }}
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
              // CSS transforms retain the unscaled layout overflow. Contain it
              // while fitted; expanded boxes remain available to page panning.
              overflow: constraint.constrained() ? "clip" : "visible",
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
              ref={content}
              data-boxed-content
              class={frameClass}
              style={styleJoin(props.style, {
                width: "max-content",
                boxSizing: "border-box",
                transformOrigin: "top left",
                transform: "scale(var(--boxed-scale))",
              })}
            >
              {props.children}
              <BoxOutline />
            </div>
          </div>
        </div>
      </ScaleProvider>
    </ConstraintOwnerContext.Provider>
  );
};
export default Boxed;
