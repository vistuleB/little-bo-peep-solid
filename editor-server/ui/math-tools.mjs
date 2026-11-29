// Swap only the mobile toolbar; desktop editing shortcuts remain unchanged.
export function installMathTools(root) {
  const toggle = root.querySelector("#editor-math-mode");
  const symbols = new Map([
    ["insert-quote-0", "{"],
    ["insert-quote-1", "}"],
    ["insert-quote-2", "("],
    ["insert-quote-3", ")"],
    ["editor-delete-lines", "\\"],
    ["editor-duplicate", "_"],
    ["editor-move-down", "^"],
    ["editor-move-up", "-"],
    ["editor-outdent", "+"],
    ["editor-indent", "\\over"],
    ["editor-writerly-marker", "="],
  ]);
  const originals = new Map(
    [...symbols.keys()].map((id) => {
      const button = root.querySelector(`#${id}`);
      return [
        id,
        {
          button,
          html: button.innerHTML,
          title: button.title,
          label: button.getAttribute("aria-label"),
        },
      ];
    }),
  );
  let active = false;
  return (button, editor) => {
    if (button === toggle) {
      active = !active;
      toggle.setAttribute("aria-pressed", String(active));
      for (const [id, original] of originals) {
        const { button } = original;
        button.classList.toggle("math-symbol", active);
        if (active) {
          button.textContent = symbols.get(id);
          button.title = `Insert ${symbols.get(id)}`;
          button.setAttribute("aria-label", button.title);
        } else {
          button.innerHTML = original.html;
          button.title = original.title;
          button.setAttribute("aria-label", original.label);
        }
      }
      return true;
    }
    if (!active || !symbols.has(button.id)) return false;
    const symbol = symbols.get(button.id);
    const fraction = symbol === "\\over";
    const start = editor.selectionStart;
    if (
      editor.ownerDocument.execCommand(
        "insertText",
        false,
        fraction ? "{ \\over }" : symbol,
      ) &&
      fraction
    )
      editor.setSelectionRange(start + 1, start + 1);
    return true;
  };
}
