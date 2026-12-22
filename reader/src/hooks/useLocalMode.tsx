import { onMount } from "solid-js";

const useLocalMode = () => {
  // Only run in author mode
  if (typeof window === "undefined" || import.meta.env.PLACE !== "LOCAL") {
    return;
  }

  const sendCommand = async (tooltip: Element, command: string) => {
    const status = (message: string) =>
      tooltip.setAttribute("data-open-status", message);
    status("Opening…");
    try {
      const response = await fetch("/log-event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cmd: command }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        status(result?.error || `Unexpected response (HTTP ${response.status})`);
        return;
      }
      tooltip.removeAttribute("data-open-status");
    } catch (error) {
      status("Request failed");
      console.error("Could not reach the local source opener", error);
    }
  };

  const imageTooltipPath = (tooltip: Element) => {
    const path = tooltip.querySelector(".t-3003-i-path")?.textContent?.trim();
    if (path) return path;

    const url = tooltip.querySelector(".t-3003-i-url");
    if (!url) return "";

    return [...url.childNodes]
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent || "")
      .join("")
      .trim();
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.top = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
  };

  const addImageEditor = (tooltip: Element) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "t-3003-i-edit";
    button.textContent = "Open in Sublime";
    button.addEventListener("pointerdown", (e) => e.stopPropagation());
    button.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const path = imageTooltipPath(tooltip);
      if (path) void sendCommand(button, "edit " + path);
    });
    button.addEventListener("pointerleave", () => button.removeAttribute("data-open-status"));
    tooltip.after(button);
  };

  const initTooltips = () => {
    const tooltips = document.getElementsByClassName("t-3003");

    for (const tooltip of tooltips) {
      if (tooltip.hasAttribute("data-author-init")) continue;
      tooltip.setAttribute("data-author-init", "true");
      tooltip.addEventListener("pointerleave", () => {
        tooltip.removeAttribute("data-open-status");
      });
      if (tooltip.classList.contains("t-3003-i")) addImageEditor(tooltip);
      let openOnClick = false;

      tooltip.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || !e.isPrimary) return;

        openOnClick = false;

        const target = e.target;
        const copyTarget = (
          target instanceof Element ? target.closest(".t-3003-i-copy") : null
        ) as HTMLElement | null;
        if (copyTarget && tooltip.contains(copyTarget)) {
          e.preventDefault();
          e.stopPropagation();
          void copyText(copyTarget.dataset.copySrc || "");
          return;
        }

        if (tooltip.classList.contains("t-3003-i")) {
          const url = imageTooltipPath(tooltip);
          if (!url) return;

          e.preventDefault();
          e.stopPropagation();
          void sendCommand(tooltip, "open " + url);
        } else {
          const source = tooltip.textContent?.trim();
          if (!source) return;

          e.preventDefault();
          e.stopPropagation();
          // Wait for mouse release so Chrome finishes its click before
          // Sublime takes focus. Touch gestures can suppress the click.
          openOnClick = e.pointerType === "mouse";
          if (!openOnClick) void sendCommand(tooltip, "goto " + source);
        }
      });

      // Keep tooltip clicks out of the page's navigation handlers.
      tooltip.addEventListener(
        "click",
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!openOnClick) return;
          openOnClick = false;
          const source = tooltip.textContent?.trim();
          if (source) void sendCommand(tooltip, "goto " + source);
        },
        { capture: true },
      );
    }
  };

  onMount(() => {
    initTooltips();

    // Watch for new tooltips
    new MutationObserver(() => {
      setTimeout(initTooltips, 50);
    }).observe(document.body, {
      childList: true,
      subtree: true,
    });
  });
};

export default useLocalMode;
