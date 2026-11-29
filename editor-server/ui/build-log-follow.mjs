// The level is a scroll target, not a separate panel covering the log.
export function installBuildLogFollow(terminal) {
  const output = document.createElement("span");
  output.style.display = "block";
  terminal.replaceChildren(output);
  let frame = 0,
    timer,
    held = false,
    pausedUntil = 0,
    expectedScroll = null,
    followBatch = false;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(follow);
  };
  const follow = () => {
    frame = 0;
    const height = terminal.clientHeight;
    if (!height || held || performance.now() < pausedUntil) return;
    const bottom =
      output.getBoundingClientRect().bottom -
      terminal.getBoundingClientRect().top -
      terminal.clientTop;
    // A batch may move a previously visible tail beyond the viewport.
    const catchBatch = followBatch;
    followBatch = false;
    if ((!catchBatch && bottom > height) || bottom <= height * 0.7) return;
    const before = terminal.scrollTop;
    terminal.scrollTop += bottom - height * 0.7;
    if (terminal.scrollTop !== before) expectedScroll = terminal.scrollTop;
  };
  const pause = () => {
    followBatch = false;
    pausedUntil = performance.now() + 180;
    clearTimeout(timer);
    timer = setTimeout(schedule, 190);
  };
  terminal.addEventListener(
    "scroll",
    () => {
      if (
        expectedScroll !== null &&
        Math.abs(terminal.scrollTop - expectedScroll) < 1
      ) {
        expectedScroll = null;
        return;
      }
      expectedScroll = null;
      pause();
    },
    { passive: true },
  );
  terminal.addEventListener("wheel", pause, { passive: true });
  terminal.addEventListener("touchmove", pause, { passive: true });
  terminal.addEventListener("pointerdown", () => {
    held = true;
    pause();
  });
  const release = () => {
    if (held) {
      held = false;
      pause();
    }
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  terminal.addEventListener("keydown", (event) => {
    if (
      [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ].includes(event.key)
    )
      pause();
  });
  new ResizeObserver(() => {
    // Real scrollable room below the text lets its last line reach the level.
    terminal.style.paddingBottom = `${terminal.clientHeight * 0.3 + 12}px`;
    schedule();
  }).observe(terminal);
  return {
    setText(text) {
      const bottom =
        output.getBoundingClientRect().bottom -
        terminal.getBoundingClientRect().top -
        terminal.clientTop;
      if (
        !held &&
        performance.now() >= pausedUntil &&
        terminal.clientHeight > 0 &&
        bottom > 0 &&
        bottom <= terminal.clientHeight
      )
        followBatch = true;
      output.textContent = text;
      schedule();
    },
    reset(text) {
      clearTimeout(timer);
      followBatch = false;
      held = false;
      pausedUntil = 0;
      expectedScroll = null;
      terminal.scrollTop = 0;
      output.textContent = text;
      schedule();
    },
  };
}
