// The software keyboard resizes the visual viewport, not necessarily 100dvh.
// Follow its offset too: Safari may pan the page to keep the caret visible.
export function followVisualViewport(app, viewport = window.visualViewport) {
  if (!viewport) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    // Do not resize the layout during deliberate pinch zoom.
    if (Math.abs(viewport.scale - 1) > 0.01) return;
    const source = app.dataset.mode === "source";
    const area = app.querySelector(".editor-area");
    const keyboardOpen = window.innerHeight - viewport.height > 120;
    // Let the lower history/navigation controls sit behind the keyboard rather
    // than consuming the limited visible editing space. Measure their actual
    // combined height, including gaps and padding, instead of hardcoding it.
    const tail = source && keyboardOpen && area
      ? Math.max(0, app.getBoundingClientRect().bottom - area.getBoundingClientRect().bottom)
      : 0;
    app.style.setProperty("--editor-tail", `${tail}px`);
    app.style.setProperty("--visible-height", `${viewport.height}px`);
    app.style.setProperty("--visible-top", `${viewport.offsetTop}px`);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  viewport.addEventListener("resize", schedule);
  viewport.addEventListener("scroll", schedule);
  window.addEventListener("pageshow", schedule);
  new MutationObserver(schedule).observe(app, {
    attributes: true,
    attributeFilter: ["data-mode"],
  });
  update();
}
