// The software keyboard resizes the visual viewport, not necessarily 100dvh.
// Follow its offset too: Safari may pan the page to keep the caret visible.
export function followVisualViewport(app, viewport = window.visualViewport) {
  if (!viewport) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    // Do not resize the layout during deliberate pinch zoom.
    if (Math.abs(viewport.scale - 1) > 0.01) return;
    app.style.setProperty("--visible-height", `${viewport.height}px`);
    app.style.setProperty("--visible-top", `${viewport.offsetTop}px`);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  viewport.addEventListener("resize", schedule);
  viewport.addEventListener("scroll", schedule);
  window.addEventListener("pageshow", schedule);
  update();
}
