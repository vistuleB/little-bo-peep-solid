// Pure slider <-> scroll math for the article minimap (VS Code style sliding).
// All lengths in CSS px. `sy` = minimap px per page px.

export type MinimapGeometry = {
  offset: number; // how far the minimap content is slid up
  sliderTop: number;
  sliderHeight: number;
};

export type MinimapPosition = { scrollY: number; offset: number };

export const minimapGeometry = (
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
  minimapHeight: number,
  sy: number,
  previous?: MinimapPosition,
): MinimapGeometry => {
  const maxScroll = Math.max(0, scrollHeight - innerHeight);
  const maxOffset = Math.max(0, scrollHeight * sy - minimapHeight);
  const y = Math.max(0, Math.min(scrollY, maxScroll));
  let offset = maxScroll ? (y / maxScroll) * maxOffset : 0;

  if (previous && y > 0 && y < maxScroll && maxOffset > 0) {
    // Rebase on the last frame so reversals start exactly where we stopped.
    // Clamp the old position to the new track if the page was resized.
    const from = Math.max(0, Math.min(previous.scrollY, maxScroll));
    const travel = minimapHeight - innerHeight * sy;
    const start = Math.max(
      0, from * sy - travel, Math.min(previous.offset, maxOffset, from * sy),
    );
    if (y === from) offset = start;
    else if (y < from) offset = start * (y / from);
    else offset = start + (maxOffset - start) * ((y - from) / (maxScroll - from));
  }
  return {
    offset,
    sliderTop: y * sy - offset,
    sliderHeight: innerHeight * sy,
  };
};

export const scrollYFromSliderTop = (
  sliderTop: number,
  scrollHeight: number,
  innerHeight: number,
  minimapHeight: number,
  sy: number,
): number => {
  const contentHeight = scrollHeight * sy;
  const maxScroll = Math.max(0, scrollHeight - innerHeight);
  const k =
    contentHeight <= minimapHeight
      ? 0
      : (contentHeight - minimapHeight) / Math.max(1, maxScroll);
  return Math.min(maxScroll, Math.max(0, sliderTop / (sy - k)));
};

// Page y under a minimap-local y.
export const pageYFromMinimapY = (
  minimapY: number,
  offset: number,
  sy: number,
) => (minimapY + offset) / sy;

export function demo() {
  const assert = (c: boolean, m: string) => {
    if (!c) throw new Error("minimapGeometry: " + m);
  };
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
  const sy = 2 / 30;
  for (const [scrollHeight, innerHeight, H] of [
    [20000, 900, 844], // overflow: slides
    [5000, 900, 844], // fits: no slide
  ] as const) {
    const maxScroll = scrollHeight - innerHeight;
    for (const y of [0, maxScroll / 3, maxScroll / 2, maxScroll]) {
      const g = minimapGeometry(y, scrollHeight, innerHeight, H, sy);
      assert(g.sliderTop >= -1e-6, "slider above minimap");
      assert(g.sliderTop + g.sliderHeight <= H + 1e-6, "slider below minimap");
      const back = scrollYFromSliderTop(
        g.sliderTop,
        scrollHeight,
        innerHeight,
        H,
        sy,
      );
      assert(near(back, y), `round trip ${y} -> ${back}`);
    }
    const end = minimapGeometry(maxScroll, scrollHeight, innerHeight, H, sy);
    if (scrollHeight * sy > H) {
      assert(
        near(end.sliderTop + end.sliderHeight, H),
        "slider ends at bottom",
      );
    }
  }
  console.log("minimapGeometry ok");
}

// Both edge zones accelerate from 1x at entry to 10x at the window edge.
export const edgeScrollSpeed = (depth: number, zoneHeight: number) =>
  120 * (1 + 9 * Math.max(0, Math.min(1, depth / zoneHeight)));
