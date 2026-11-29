// Safari can suppress click after pointerdown is cancelled to preserve editor focus.
export function installToolTap(button) {
  let touch = null;
  button.onpointerdown = (event) => event.preventDefault();
  button.addEventListener(
    "touchstart",
    (event) => {
      const first = event.touches[0];
      touch =
        event.touches.length === 1
          ? { id: first.identifier, x: first.clientX, y: first.clientY }
          : null;
    },
    { passive: true },
  );
  button.addEventListener(
    "touchmove",
    (event) => {
      const current = [...event.touches].find(
        (t) => t.identifier === touch?.id,
      );
      if (
        !current ||
        event.touches.length !== 1 ||
        Math.hypot(current.clientX - touch.x, current.clientY - touch.y) > 10
      )
        touch = null;
    },
    { passive: true },
  );
  button.addEventListener("touchcancel", () => {
    touch = null;
  });
  button.addEventListener(
    "touchend",
    (event) => {
      const ended = [...event.changedTouches].find(
        (t) => t.identifier === touch?.id,
      );
      const tap =
        ended &&
        event.touches.length === 0 &&
        Math.hypot(ended.clientX - touch.x, ended.clientY - touch.y) <= 10;
      touch = null;
      if (!tap || !event.cancelable) return;
      // Prevent both the synthesized click and the browser's double-tap gesture.
      event.preventDefault();
      button.click();
    },
    { passive: false },
  );
}
