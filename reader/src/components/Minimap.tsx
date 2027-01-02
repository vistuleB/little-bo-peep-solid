import {
  createEffect,
  createSignal,
  on,
  onCleanup,
  onMount,
  Show,
} from "solid-js";
import { Portal } from "solid-js/web";
import {
  DESKTOP_TEXT_COLUMN_WIDTH,
  HEADER_HEIGHT,
  MINIMAP_LINE_PX,
  MINIMAP_MEASURE_DEBOUNCE_MS,
  MINIMAP_WIDTH,
} from "~/constants";
import useOnMobile from "~/hooks/useOnMobile";
import { useGlobalContext } from "~/store/StoreProvider";
import { edgeScrollSpeed, minimapGeometry, type MinimapPosition } from "~/utils/minimapGeometry";

type Kind = "text" | "title" | "math" | "image" | "section";
type Rect = {
  kind: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
  img?: HTMLImageElement; // drawn as a thumbnail instead of a box
};
type SectionMark = { y: number; label: string };

const KIND_FILL: Record<Kind, string> = {
  text: "rgba(0,0,0,0.35)",
  title: "rgba(0,0,0,0.7)",
  math: "rgba(147,51,234,0.5)", // --arrow-pressed
  image: "rgba(0,0,0,0.15)",
  section: "rgba(0,0,0,0.6)",
};

// ponytail: 16k cap; a chapter would need ~240k px of page height to hit it
const MAX_OFFSCREEN_HEIGHT = 16000;

// Single batched layout read of the article. Page coordinates, x relative
// to the text column's left edge.
// Section labels come from the breadcrumb links the renderer emits
// (`?id=<section id>`); exercise groups map to the "exercises" breadcrumb.
const breadcrumbLabels = (): Record<string, string> => {
  const labels: Record<string, string> = {};
  document
    .querySelectorAll<HTMLAnchorElement>('.breadcrumb a[href^="?id="]')
    .forEach((a) => {
      const id = a.getAttribute("href")!.slice(4);
      labels[id] = (a.textContent ?? "").replace(/\s+/g, " ").trim();
    });
  return labels;
};

const measure = (
  root: HTMLElement,
  columnWidth: number,
): { rects: Rect[]; sections: SectionMark[] } => {
  const rects: Rect[] = [];
  const sections: SectionMark[] = [];
  const labels = breadcrumbLabels();
  const column = root.querySelector(".text-column");
  const columnLeft = column
    ? column.getBoundingClientRect().left + window.scrollX
    : 0;
  const { scrollX, scrollY } = window;

  const push = (kind: Kind, r: DOMRect, img?: HTMLImageElement) => {
    const x = r.left + scrollX - columnLeft;
    if (x + r.width <= 0 || x >= columnWidth) return; // side images, overlays
    rects.push({
      kind,
      img,
      x: Math.max(0, x),
      y: r.top + scrollY,
      w: Math.min(columnWidth, x + r.width) - Math.max(0, x),
      h: r.height,
    });
  };

  const { FILTER_ACCEPT, FILTER_REJECT, FILTER_SKIP } = NodeFilter;
  const range = document.createRange();
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE) {
          return /\S/.test(node.nodeValue ?? "")
            ? FILTER_ACCEPT
            : FILTER_REJECT;
        }
        const el = node as HTMLElement;
        const tag = el.tagName;
        if (
          tag === "SCRIPT" ||
          tag === "STYLE" ||
          tag === "svg" ||
          tag === "SVG"
        ) {
          return FILTER_REJECT;
        }
        if (el.classList.contains("mathblock")) {
          const typeset = el.querySelector("mjx-container");
          push("math", (typeset ?? el).getBoundingClientRect());
          return FILTER_REJECT;
        }
        if (tag === "MJX-CONTAINER") {
          push("text", el.getBoundingClientRect());
          return FILTER_REJECT;
        }
        if (tag === "IMG") {
          push("image", el.getBoundingClientRect(), el as HTMLImageElement);
          return FILTER_REJECT;
        }
        // ponytail: offsetHeight===0 heuristic skips closed solutions and
        // unselected carousel exercises; add a data-minimap-hidden opt-out if
        // a 0-height-but-visible wrapper ever shows up
        if (el.offsetHeight === 0 && el.childElementCount > 0) {
          return FILTER_REJECT;
        }
        if (tag === "SECTION") {
          const r = el.getBoundingClientRect();
          if (el.hasAttribute("data-exercise-group-id")) {
            sections.push({
              y: r.top + scrollY,
              label: labels["exercises"] ?? "exercises",
            });
          } else if (el.id) {
            rects.push({
              kind: "section",
              x: 0,
              y: r.top + scrollY,
              w: columnWidth,
              h: 0,
            });
            sections.push({
              y: r.top + scrollY,
              label: labels[el.id] ?? el.id,
            });
          }
        }
        return FILTER_SKIP; // keep walking into children, don't emit the element
      },
    },
  );

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const kind: Kind = node.parentElement?.closest("h1") ? "title" : "text";
    range.selectNodeContents(node);
    const lines = range.getClientRects();
    for (let i = 0; i < lines.length; i++) push(kind, lines[i]);
  }
  range.detach();
  return { rects, sections };
};

// Module-level so the "m" toggle survives chapter-to-chapter navigation;
// localStorage so it survives reloads.
const MINIMAP_ENABLED_KEY = "minimap_enabled";
const [enabled, setEnabled] = createSignal(
  typeof localStorage === "undefined" ||
    localStorage.getItem(MINIMAP_ENABLED_KEY) !== "false",
);

const isEditableTarget = (target: EventTarget | null) =>
  target instanceof Element &&
  Boolean(target.closest("input, textarea, select, [contenteditable]"));

const Minimap = () => {
  const { store } = useGlobalContext();
  const { on_mobile } = useOnMobile();

  onMount(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key !== "m" ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        isEditableTarget(e.target)
      ) {
        return;
      }
      e.preventDefault();
      setEnabled(!enabled());
      localStorage.setItem(MINIMAP_ENABLED_KEY, String(enabled()));
    };
    window.addEventListener("keydown", handleKeyDown);
    onCleanup(() => window.removeEventListener("keydown", handleKeyDown));
  });

  return (
    <Show when={enabled() && !on_mobile()}>
      <Portal mount={document.body}>
        <MinimapBody store={store} />
      </Portal>
    </Show>
  );
};

const MinimapBody = (props: {
  store: ReturnType<typeof useGlobalContext>["store"];
}) => {
  const store = props.store;
  const [tip, setTip] = createSignal<SectionMark | null>(null);
  // In hover mode the cursor owns the grey viewport rectangle, and the wheel
  // owns the minimap offset. Page scrolling is derived from those two inputs;
  // it must never reposition either of them. The red marker tracks anchorY.
  // The anchor is only a reference: leaving keeps the last previewed position.
  let scrub: { anchorY: number; offset: number } | null = null;
  let released: MinimapPosition | undefined;
  let cursorY = 0; // rectangle centre; held during a leftward exit gesture
  let previousPointer: { x: number; y: number } | null = null;
  let holdingForExit = false;
  const [inArrowZone, setInArrowZone] = createSignal(false);
  let autoScrollFrame: number | undefined;
  let autoScrollTime: number | undefined;
  const bottomZoneHeight = 30;
  let edgeSpeed = 0; // signed minimap CSS pixels per second
  const exitConeSlope = Math.tan(Math.PI / 6);
  let sections: SectionMark[] = [];
  const watchedImages = new WeakSet<HTMLImageElement>();
  let root!: HTMLDivElement;
  let canvas!: HTMLCanvasElement;
  let slider!: HTMLDivElement;
  let anchor!: HTMLDivElement;

  const offscreen = document.createElement("canvas");
  const dpr = window.devicePixelRatio || 1;
  const lineHeightPx =
    parseFloat(getComputedStyle(document.body).lineHeight) || 30;
  const sy = MINIMAP_LINE_PX / lineHeightPx;

  // Cached by measure(); store.scrollHeight is stale after lazy mounts.
  let pageHeight = 1;
  let frameId: number | undefined;
  let measureTimer: ReturnType<typeof setTimeout> | undefined;

  const minimapHeight = () => Math.max(0, store.innerHeight - HEADER_HEIGHT);
  // Both map and rectangle start below the fixed header. Document y=HEADER_HEIGHT
  // maps to minimap y=0 at scroll zero; scroll ranges still include the full page.
  const mappedPageHeight = () => Math.max(minimapHeight(), pageHeight - HEADER_HEIGHT);
  // Clamp against the complete document, not the painted content or the
  // visible minimap slice. Trailing blank page space remains navigable.
  const hoverScrollY = () => {
    // A partially off-track rectangle would have to move backwards to
    // reach the nearest endpoint after release.
    const height = minimapHeight();
    const half = height * sy / 2;
    const center = Math.max(half, Math.min(cursorY, height - half));
    return Math.min(
      Math.max(0, pageHeight - store.innerHeight),
      Math.max(0, (center - half + (scrub?.offset ?? 0)) / sy),
    );
  };

  const geometry = () => {
    const height = minimapHeight();
    const y = window.scrollY;
    // Use the browser's actual (possibly rounded) scroll position both
    // during hover and on release, so the two frames agree at the edges.
    const previous = scrub ? { scrollY: y, offset: scrub.offset } : released;
    const g = minimapGeometry(y, mappedPageHeight(), height, height, sy, previous);
    if (!scrub && released) {
      released = y <= 0 || y >= pageHeight - store.innerHeight
        ? undefined
        : { scrollY: y, offset: g.offset };
    }
    return g;
  };

  const frame = () => {
    frameId = undefined;
    const H = minimapHeight();
    const W = MINIMAP_WIDTH;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }
    const g = geometry();
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (offscreen.height > 0) {
      ctx.drawImage(offscreen, 0, -(g.offset + HEADER_HEIGHT * sy) * dpr);
    }
    slider.style.transform = `translateY(${g.sliderTop}px)`;
    slider.style.height = `${g.sliderHeight}px`;
    anchor.style.display = scrub ? "block" : "none";
    if (scrub) {
      anchor.style.transform = `translateY(${scrub.anchorY * sy - scrub.offset}px)`;
      anchor.style.height = `${g.sliderHeight}px`;
    }
  };

  const scheduleFrame = () => {
    if (frameId === undefined) frameId = requestAnimationFrame(frame);
  };

  const measureAndRender = () => {
    measureTimer = undefined;
    // The article's own wrapper (parent of the id span) excludes the Nav
    // and the image preloader that also live inside #Container.
    const container =
      document.querySelector(".id_span")?.parentElement ??
      document.getElementById("Container");
    if (!container) return;
    const columnWidth = DESKTOP_TEXT_COLUMN_WIDTH; // desktop-only component
    const sx = MINIMAP_WIDTH / columnWidth;
    pageHeight = Math.max(
      store.innerHeight,
      document.scrollingElement?.scrollHeight ?? 0,
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
    );
    const measured = measure(container, columnWidth);
    const rects = measured.rects;
    sections = measured.sections;

    const C = Math.min(MAX_OFFSCREEN_HEIGHT, Math.ceil(pageHeight * sy));
    offscreen.width = MINIMAP_WIDTH * dpr;
    offscreen.height = C * dpr;
    const ctx = offscreen.getContext("2d")!;
    ctx.scale(dpr, dpr);
    for (const r of rects) {
      if (r.img && r.img.complete && r.img.naturalWidth > 0) {
        // thumbnail, aspect ratio kept, centered in the slot's scaled box
        const slotW = r.w * sx;
        const h = Math.max(1, r.h * sy);
        const w = Math.min(
          slotW,
          (h * r.img.naturalWidth) / r.img.naturalHeight,
        );
        ctx.drawImage(r.img, r.x * sx + (slotW - w) / 2, r.y * sy, w, h);
        continue;
      }
      if (r.img && !r.img.complete && !watchedImages.has(r.img)) {
        watchedImages.add(r.img);
        r.img.addEventListener("load", scheduleMeasure, { once: true });
      }
      ctx.fillStyle = KIND_FILL[r.kind];
      ctx.fillRect(
        r.x * sx,
        r.y * sy,
        Math.max(1, r.w * sx),
        Math.max(1, r.h * sy),
      );
    }
    scheduleFrame();
  };

  const scheduleMeasure = () => {
    if (measureTimer !== undefined) clearTimeout(measureTimer);
    measureTimer = setTimeout(measureAndRender, MINIMAP_MEASURE_DEBOUNCE_MS);
  };

  onMount(() => {
    const container = document.getElementById("Container");
    const resizeObserver = new ResizeObserver(scheduleMeasure);
    const mutationObserver = new MutationObserver(scheduleMeasure);
    if (container) {
      resizeObserver.observe(container);
      mutationObserver.observe(container, { childList: true, subtree: true });
    }
    scheduleMeasure();
    onCleanup(() => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      if (frameId !== undefined) cancelAnimationFrame(frameId);
      if (measureTimer !== undefined) clearTimeout(measureTimer);
    });
  });

  createEffect(on(() => store.scrollY, scheduleFrame, { defer: true }));
  createEffect(
    on(() => [store.innerWidth, store.innerHeight], scheduleMeasure, {
      defer: true,
    }),
  );
  createEffect(
    on(
      () =>
        store.rest_mounting_finished_for_route_started_at ===
        store.pending_route_started_at,
      (done) => done && scheduleMeasure(),
      { defer: true },
    ),
  );

  const localY = (e: { clientY: number }) =>
    e.clientY - root.getBoundingClientRect().top;

  const startScrub = () => {
    scrub ??= { anchorY: window.scrollY, offset: geometry().offset };
  };

  const followCursor = () => {
    const scrollY = hoverScrollY();
    const pageY = scrollY + HEADER_HEIGHT + minimapHeight() / 2;
    const section = sections.findLast((s) => s.y <= pageY);
    setTip(section ? { y: cursorY, label: section.label } : null);
    window.scrollTo(window.scrollX, scrollY);
    scheduleFrame(); // rectangle and document share the same clamped position
  };

  const onPointerMove = (e: PointerEvent) => {
    startScrub();
    const previous = previousPointer;
    previousPointer = { x: e.clientX, y: e.clientY };
    if (previous) {
      const dx = e.clientX - previous.x;
      const dy = e.clientY - previous.y;
      // Duplicate pointer samples don't end an exit gesture.
      if (dx === 0 && dy === 0) return;
      holdingForExit = dx < 0 && Math.abs(dy) <= -dx * exitConeSlope;
    } else {
      holdingForExit = false;
    }
    if (holdingForExit) {
      stopEdgeScroll();
      return;
    }
    followMinimapPointer(localY(e));
  };

  const maxMapOffset = () => Math.max(0, mappedPageHeight() * sy - minimapHeight());

  const followMinimapPointer = (y: number) => {
    const depth = y - (minimapHeight() - bottomZoneHeight);
    if (depth >= 0 && maxMapOffset() > 0) {
      startEdgeScroll(edgeScrollSpeed(depth, bottomZoneHeight));
    } else {
      stopEdgeScroll();
      cursorY = y;
      followCursor();
    }
  };

  // Wheel deltas move only the map beneath the stationary cursor.
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    startScrub();
    const delta =
      e.deltaY *
      (e.deltaMode === 1
        ? lineHeightPx
        : e.deltaMode === 2
          ? minimapHeight()
          : 1);
    scrub!.offset = Math.min(maxMapOffset(), Math.max(0, scrub!.offset + delta));
    if (holdingForExit) followCursor();
    else followMinimapPointer(localY(e));
  };

  const finishScrub = () => {
    stopEdgeScroll();
    previousPointer = null;
    holdingForExit = false;
    setTip(null);
    if (!scrub) return;
    released = { scrollY: window.scrollY, offset: scrub.offset };
    scrub = null;
    scheduleFrame();
  };

  const stopEdgeScroll = () => {
    if (autoScrollFrame !== undefined) cancelAnimationFrame(autoScrollFrame);
    autoScrollFrame = undefined;
    autoScrollTime = undefined;
    setInArrowZone(false);
  };

  const followEdge = () => {
    const height = minimapHeight();
    const half = height * sy / 2;
    cursorY = edgeSpeed < 0 ? half : height - half;
    followCursor();
    if (edgeSpeed < 0 && scrub!.offset <= 0) {
      finishScrub();
    } else if (edgeSpeed > 0 && scrub!.offset >= maxMapOffset()) {
      // The bottom zone is still inside the minimap. Keep hover active.
      stopEdgeScroll();
    } else if (autoScrollFrame === undefined) {
      autoScrollFrame = requestAnimationFrame(stepEdgeScroll);
    }
  };

  const startEdgeScroll = (speed: number) => {
    edgeSpeed = speed;
    setInArrowZone(speed < 0);
    followEdge();
  };

  const stepEdgeScroll = (time: number) => {
    autoScrollFrame = undefined;
    if (!scrub) return;
    const elapsed = autoScrollTime === undefined ? 0 : Math.min(50, time - autoScrollTime);
    autoScrollTime = time;
    const next = scrub.offset + edgeSpeed * elapsed / 1000;
    scrub.offset = Math.max(0, Math.min(maxMapOffset(), next));
    followEdge();
  };

  const trackExtendedZone = (e: { clientX: number; clientY: number }) => {
    if (!scrub) return; // The arrow area never starts a hover session.
    const rect = root.getBoundingClientRect();
    const insideWidth = e.clientX >= rect.left && e.clientX < rect.right;
    if (insideWidth && e.clientY >= 0 && e.clientY < rect.top) {
      previousPointer = null;
      holdingForExit = false;
      startEdgeScroll(-edgeScrollSpeed(rect.top - e.clientY, rect.top));
    } else if (insideWidth && e.clientY >= rect.top && e.clientY < rect.bottom) {
      // Pointer events inside the panel already manage the bottom zone.
      if (inArrowZone()) stopEdgeScroll();
    } else {
      finishScrub();
    }
  };

  onMount(() => {
    const leaveWindow = (e: PointerEvent) => {
      if (e.relatedTarget === null) finishScrub();
    };
    window.addEventListener("pointermove", trackExtendedZone);
    window.addEventListener("pointerout", leaveWindow);
    window.addEventListener("blur", finishScrub);
    onCleanup(() => {
      stopEdgeScroll();
      window.removeEventListener("pointermove", trackExtendedZone);
      window.removeEventListener("pointerout", leaveWindow);
      window.removeEventListener("blur", finishScrub);
    });
  });
  createEffect(on(() => store.pending_route_started_at, () => {
    finishScrub();
    released = undefined;
    scheduleFrame();
  }, { defer: true }));

  return (
    <div
      ref={root}
      data-minimap
      data-minimap-arrow-hover={inArrowZone() ? "true" : undefined}
      class="minimap group/minimap fixed right-0 select-none cursor-default opacity-[.55] hover:opacity-100 transition-opacity"
      style={{
        opacity: inArrowZone() ? 1 : undefined,
        top: `${HEADER_HEIGHT}px`,
        width: `${MINIMAP_WIDTH}px`,
        height: `${minimapHeight()}px`,
        "z-index": 71, // above HeaderControlSurface (70) so its 10rem strip sits beneath
        "touch-action": "none",
      }}
      onPointerEnter={onPointerMove}
      onPointerMove={onPointerMove}
      onPointerLeave={trackExtendedZone}
      on:wheel={onWheel}>
      <canvas
        ref={canvas}
        class="block pointer-events-none"
        style={{ width: `${MINIMAP_WIDTH}px`, height: `${minimapHeight()}px` }}
      />
      <div
        ref={slider}
        style={{ "background-color": inArrowZone() ? "rgba(0, 0, 0, 0.08)" : undefined }}
        class="absolute left-0 right-0 top-0 pointer-events-none bg-black/[.14545] group-hover/minimap:bg-black/[.08]"
      />
      {/* Clip only the reference marker; section tooltips may extend outside. */}
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={anchor}
          class="absolute left-0 right-0 top-0 pointer-events-none hidden bg-red-500/[.12]"
        />
      </div>
      <Show when={tip()}>
        {(t) => (
          <div
            class="absolute pointer-events-none whitespace-nowrap rounded border border-stone-300 bg-bg px-2 py-0.5 text-sm shadow"
            style={{
              right: "calc(100% + 6px)",
              top: `${t().y}px`,
              transform: "translateY(-50%)",
            }}>
            {t().label}
          </div>
        )}
      </Show>
    </div>
  );
};

export default Minimap;
