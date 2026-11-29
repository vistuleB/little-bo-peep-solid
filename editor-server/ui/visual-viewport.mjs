// The software keyboard resizes the visual viewport, not necessarily 100dvh.
// Follow its offset too: Safari may pan the page to keep the caret visible.
export function followVisualViewport(app, viewport = window.visualViewport) {
  if (!viewport) return;
  let frame = 0;
  let measurementTimer;
  let openPeak = 0;
  let measurementKey = "";
  const measurements = {};
  const area = app.querySelector(".editor-area");
  const waterline = app.querySelector(".keyboard-waterline");
  const tools = app.querySelector(".source-tools");
  const key = () =>
    `editor-keyboard-height-v1:${screen.width}x${screen.height}:${window.innerWidth}`;
  const learnedHeight = (name) => {
    if (measurements[name]) return measurements[name];
    try {
      const stored = Number(localStorage.getItem(name));
      if (stored > 120 && stored < window.innerHeight * 0.85)
        return (measurements[name] = stored);
    } catch {}
    return Math.min(360, window.innerHeight * 0.42);
  };
  const update = () => {
    frame = 0;
    // Do not resize the layout during deliberate pinch zoom.
    if (Math.abs(viewport.scale - 1) > 0.01) return;
    const source = app.dataset.mode === "source";
    const loss = window.innerHeight - viewport.height;
    const keyboardOpen = loss > 120;
    const name = key();
    if (measurementKey !== name) {
      openPeak = 0;
      measurementKey = name;
    }
    clearTimeout(measurementTimer);
    if (
      source &&
      keyboardOpen &&
      document.activeElement === app.querySelector("#editor")
    ) {
      openPeak = Math.max(openPeak, loss);
      // Wait for the keyboard animation to settle. Keep the peak so closing
      // animation frames cannot overwrite the useful open-keyboard measurement.
      measurementTimer = setTimeout(() => {
        measurements[name] = openPeak;
        try {
          localStorage.setItem(name, String(openPeak));
        } catch {}
      }, 250);
    } else if (!keyboardOpen) openPeak = 0;
    // Let the lower history/navigation controls sit behind the keyboard rather
    // than consuming the limited visible editing space. Measure their actual
    // combined height, including gaps and padding, instead of hardcoding it.
    const tail =
      source && keyboardOpen && area
        ? Math.max(
            0,
            app.getBoundingClientRect().bottom -
              area.getBoundingClientRect().bottom,
          )
        : 0;
    app.style.setProperty("--editor-tail", `${tail}px`);
    app.style.setProperty("--visible-height", `${viewport.height}px`);
    app.style.setProperty("--visible-top", `${viewport.offsetTop}px`);
    if (waterline && area && tools) {
      const toolHeight = tools.getBoundingClientRect().height;
      waterline.hidden = !source || keyboardOpen || !toolHeight;
      if (!waterline.hidden) {
        const predictedTop =
          viewport.offsetTop +
          viewport.height -
          learnedHeight(name) -
          toolHeight -
          7;
        const bounds = area.getBoundingClientRect();
        const position = Math.max(
          bounds.top + 1,
          Math.min(bounds.bottom - 1, predictedTop),
        );
        Object.assign(waterline.style, {
          top: `${position}px`,
          left: `${bounds.left + 1}px`,
          width: `${area.clientWidth}px`,
          height: `${Math.max(0, bounds.bottom - 1 - position)}px`,
        });
      }
    }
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
  if (area) new ResizeObserver(schedule).observe(area);
  window.addEventListener("resize", schedule);
  update();
}
