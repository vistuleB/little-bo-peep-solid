const lineStart = (text, position) =>
  position === 0 ? 0 : text.lastIndexOf("\n", position - 1) + 1;
const lineEnd = (text, position) => {
  const newline = text.indexOf("\n", position);
  return newline < 0 ? text.length : newline + 1;
};

export function retractLines(text, start, end, top = false) {
  if (start === end) return { start, end };
  if (top) return { start: Math.min(end, lineEnd(text, start)), end };
  const last = text[end - 1] === "\n" ? end - 1 : end;
  return { start, end: Math.max(start, lineStart(text, last)) };
}

export function selectLines(text, start, end, up = false) {
  const first = lineStart(text, start);
  const last = end > start && text[end - 1] === "\n" ? end - 1 : end;
  const bottom = lineEnd(text, last);
  if (up)
    return {
      start: first ? lineStart(text, first - 1) : 0,
      end: start === end ? bottom : end,
    };
  const lastIsFull =
    end > start && end === bottom && start <= lineStart(text, last);
  return { start: first, end: lastIsFull ? lineEnd(text, bottom) : bottom };
}

// Swap whole logical lines, preserving the selection's offsets within the block.
// The replacement excludes the region's final separator so EOF needs no special
// insertion/deletion of newlines. A terminal empty line is a movable line too.
export function moveLines(text, start, end, up = false) {
  const lines = text.split("\n");
  const starts = [];
  let offset = 0;
  for (const line of lines) {
    starts.push(offset);
    offset += line.length + 1;
  }
  const row = (position) => text.slice(0, position).split("\n").length - 1;
  const first = row(start);
  const last = row(end > start && text[end - 1] === "\n" ? end - 1 : end);
  if (up ? first === 0 : last === lines.length - 1) return null;
  const lo = up ? first - 1 : first;
  const hi = up ? last : last + 1;
  const block = lines.slice(first, last + 1);
  const replacement = up
    ? [...block, lines[first - 1]]
    : [lines[last + 1], ...block];
  const delta = up
    ? -(lines[first - 1].length + 1)
    : lines[last + 1].length + 1;
  return {
    from: starts[lo],
    to: starts[hi] + lines[hi].length,
    text: replacement.join("\n"),
    start: start + delta,
    end: Math.min(text.length, end + delta),
  };
}

export function commentLines(text, start, end) {
  const from = lineStart(text, start);
  const last = end > start && text[end - 1] === "\n" ? end - 1 : end;
  const newline = text.indexOf("\n", last);
  const to = newline < 0 ? text.length : newline;
  const lines = text.slice(from, to).split("\n");
  const nonblank = lines.filter((line) => !/^[ \t]*$/.test(line));
  if (!nonblank.length) return null;
  const uncomment = nonblank.every((line) => /^[ \t]*!!/.test(line));
  // Writerly indentation uses spaces. Insert at one shared four-space level,
  // leaving each line's remaining indentation after the marker untouched.
  const column =
    Math.floor(
      Math.min(...nonblank.map((line) => line.match(/^ */)[0].length)) / 4,
    ) * 4;
  const edits = [];
  let offset = from;
  const replacement = lines.map((line) => {
    const originalLength = line.length;
    if (!/^[ \t]*$/.test(line)) {
      const at = uncomment ? line.match(/^[ \t]*/)[0].length : column;
      const removed = uncomment ? (line[at + 2] === " " ? 3 : 2) : 0;
      const added = uncomment ? "" : "!! ";
      edits.push({ at: offset + at, removed, added: added.length });
      line = line.slice(0, at) + added + line.slice(at + removed);
    }
    offset += originalLength + 1;
    return line;
  });
  const map = (position) =>
    position +
    edits.reduce(
      (delta, edit) =>
        position >= edit.at
          ? delta + edit.added - Math.min(edit.removed, position - edit.at)
          : delta,
      0,
    );
  return {
    from,
    to,
    text: replacement.join("\n"),
    start: map(start),
    end: map(end),
  };
}

// The source textarea has wrapping disabled, so logical rows match visual rows.
function lineViewport(editor) {
  const style = editor.ownerDocument.defaultView.getComputedStyle(editor);
  const height =
    parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
  const padding = parseFloat(style.paddingTop) || 0;
  const row = (position) =>
    editor.value.slice(0, position).split("\n").length - 1;
  const top = (position) => padding + row(position) * height;
  return { height, padding, row, top };
}

function revealSelectionEnd(editor, up) {
  const { height, padding, row } = lineViewport(editor);
  const lastRow = editor.value.split("\n").length - 1;
  const end = editor.selectionEnd;
  const selectedEnd =
    end > editor.selectionStart && editor.value[end - 1] === "\n"
      ? end - 1
      : end;
  const target = up
    ? Math.max(0, row(editor.selectionStart) - 1)
    : Math.min(lastRow, row(selectedEnd) + 1);
  const top = padding + target * height;
  const tools = editor.parentElement.querySelector(".source-tools");
  const visibleHeight =
    editor.clientHeight - (tools?.getBoundingClientRect().height || 0) - 12;
  if (top < editor.scrollTop) editor.scrollTop = top;
  else if (top + height > editor.scrollTop + visibleHeight)
    editor.scrollTop = top + height - visibleHeight;
}

function dropSelection(editor) {
  const { top, height } = lineViewport(editor);
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const visible = (position) =>
    top(position) >= editor.scrollTop &&
    top(position) + height <= editor.scrollTop + editor.clientHeight;
  const active = editor.selectionDirection === "backward" ? start : end;
  const other = active === start ? end : start;
  const distance = (position) =>
    Math.max(
      editor.scrollTop - top(position),
      top(position) + height - editor.scrollTop - editor.clientHeight,
      0,
    );
  const caret = visible(active)
    ? active
    : visible(other)
      ? other
      : distance(active) <= distance(other)
        ? active
        : other;
  const scroll = editor.scrollTop,
    left = editor.scrollLeft;
  editor.setSelectionRange(caret, caret);
  editor.scrollTop = scroll;
  editor.scrollLeft = left;
  if (!visible(caret)) {
    if (top(caret) < scroll) editor.scrollTop = top(caret);
    else editor.scrollTop = top(caret) + height - editor.clientHeight;
  }
}

export function toggleEditorComments(editor) {
  if (editor.readOnly || editor.disabled) return;
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const edit = commentLines(editor.value, start, end);
  if (!edit) return;
  const direction = editor.selectionDirection;
  const top = editor.scrollTop,
    left = editor.scrollLeft;
  editor.focus({ preventScroll: true });
  editor.setSelectionRange(edit.from, edit.to);
  if (editor.ownerDocument.execCommand("insertText", false, edit.text))
    editor.setSelectionRange(edit.start, edit.end, direction);
  else editor.setSelectionRange(start, end, direction);
  editor.scrollTop = top;
  editor.scrollLeft = left;
}

export function undoEditor(editor, redo = false) {
  if (editor.disabled || editor.readOnly) return;
  const before = editor.value;
  editor.focus({ preventScroll: true });
  if (!editor.ownerDocument.execCommand(redo ? "redo" : "undo")) return;
  const after = editor.value;
  if (before === after) return;
  let start = 0,
    oldEnd = before.length,
    end = after.length;
  while (start < oldEnd && start < end && before[start] === after[start])
    start++;
  while (
    oldEnd > start &&
    end > start &&
    before[oldEnd - 1] === after[end - 1]
  ) {
    oldEnd--;
    end--;
  }
  editor.setSelectionRange(start, end);
  const { top, height } = lineViewport(editor);
  editor.scrollTop = Math.max(0, top(start) - height * 2);
  alignEditorHorizontally(editor, start);
}

export function alignEditorHorizontally(
  editor,
  position = editor.selectionDirection === "backward"
    ? editor.selectionStart
    : editor.selectionEnd,
) {
  const style = editor.ownerDocument.defaultView.getComputedStyle(editor);
  const context = editor.ownerDocument.createElement("canvas").getContext("2d");
  if (!context || !editor.clientWidth) return;
  context.font = style.font;
  const tab = parseInt(style.tabSize) || 4;
  let prefix = "";
  for (const char of editor.value.slice(
    lineStart(editor.value, position),
    position,
  ))
    prefix += char === "\t" ? " ".repeat(tab - (prefix.length % tab)) : char;
  const x = context.measureText(prefix).width;
  const width =
    editor.clientWidth -
    (parseFloat(style.paddingLeft) || 0) -
    (parseFloat(style.paddingRight) || 0) -
    2;
  editor.scrollLeft = Math.max(0, x - width);
}

export function installLineActions(editor) {
  const win = editor.ownerDocument.defaultView;
  let scrollFrame;
  const align = () => {
    win.cancelAnimationFrame(scrollFrame);
    scrollFrame = win.requestAnimationFrame(() => {
      if (editor.ownerDocument.activeElement === editor)
        alignEditorHorizontally(editor);
    });
  };
  editor.ownerDocument.addEventListener("selectionchange", align);
  editor.addEventListener("input", align);
  editor.addEventListener("focus", align);
  let leftOption = false;
  win.addEventListener(
    "keydown",
    (event) => {
      if (event.code === "AltLeft") leftOption = true;
      if (!event.altKey) leftOption = false;
    },
    true,
  );
  win.addEventListener(
    "keyup",
    (event) => {
      if (event.code === "AltLeft" || !event.altKey) leftOption = false;
    },
    true,
  );
  win.addEventListener("blur", () => {
    leftOption = false;
  });
  editor.addEventListener("keydown", (event) => {
    if (event.isComposing || editor.readOnly || editor.disabled) return;
    if (
      event.key === "Escape" &&
      editor.selectionStart !== editor.selectionEnd
    ) {
      event.preventDefault();
      dropSelection(editor);
      return;
    }
    if (
      event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      (event.key === "/" || (event.code === "Slash" && !event.shiftKey))
    ) {
      event.preventDefault();
      toggleEditorComments(editor);
      return;
    }
    if (
      !leftOption ||
      !event.altKey ||
      event.metaKey ||
      event.ctrlKey ||
      (event.shiftKey && !["KeyJ", "KeyK"].includes(event.code)) ||
      event.isComposing ||
      editor.readOnly ||
      editor.disabled
    )
      return;
    if (!["KeyJ", "KeyK", "ArrowUp", "ArrowDown", "Slash"].includes(event.code)) return;
    event.preventDefault();
    if (event.code === "Slash") {
      applyEditorLineEdit(editor, duplicateAndCommentLines, true);
      return;
    }
    const start = editor.selectionStart,
      end = editor.selectionEnd;
    if (event.code === "KeyJ" || event.code === "KeyK") {
      if (event.shiftKey && start === end) return;
      const range = (event.shiftKey ? retractLines : selectLines)(
        editor.value,
        start,
        end,
        event.code === "KeyJ",
      );
      editor.setSelectionRange(
        range.start,
        range.end,
        event.code === "KeyJ" ? "backward" : "forward",
      );
      revealSelectionEnd(editor, event.code === "KeyJ");
      return;
    }
    moveEditorLines(editor, event.code === "ArrowUp");
  });
}

export function moveEditorLines(editor, up = false) {
  if (editor.readOnly || editor.disabled) return;
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const edit = moveLines(editor.value, start, end, up);
  if (!edit) return;
  const direction = editor.selectionDirection;
  editor.setSelectionRange(edit.from, edit.to);
  if (editor.ownerDocument.execCommand("insertText", false, edit.text)) {
    editor.setSelectionRange(edit.start, edit.end, direction);
    revealSelectionEnd(editor, up);
  } else editor.setSelectionRange(start, end, direction);
}

export function newlineEdit(value, start, end) {
  const preceding = value.slice(0, start);
  const line = preceding.slice(preceding.lastIndexOf("\n") + 1);
  const indent = line.match(/^[ \t]*/)[0];
  if (start === end && indent.length === line.length) {
    // Move the original line intact. Only the blank line left above is rounded.
    let columns = 0;
    for (const char of indent) columns += char === "\t" ? 4 - (columns % 4) : 1;
    return {
      from: start - indent.length,
      to: start,
      text: " ".repeat(Math.floor(columns / 4) * 4) + "\n" + indent,
    };
  }
  const followingSpace = value.slice(end).match(/^[ \t]*/)[0].length;
  let columns = 0;
  for (const char of indent) columns += char === "\t" ? 4 - (columns % 4) : 1;
  const childIndent =
    line.slice(indent.length).startsWith("|>") && columns % 4 === 0;
  return {
    from: start,
    to: end + followingSpace,
    text: "\n" + indent + (childIndent ? "    " : ""),
  };
}

export function insertEditorReturn(editor) {
  if (editor.readOnly || editor.disabled) return false;
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const direction = editor.selectionDirection;
  const edit = newlineEdit(editor.value, start, end);
  editor.setSelectionRange(edit.from, edit.to);
  if (editor.ownerDocument.execCommand("insertText", false, edit.text))
    return true;
  editor.setSelectionRange(start, end, direction);
  return false;
}

function touchedLines(text, start, end) {
  const from = lineStart(text, start);
  const last = end > start && text[end - 1] === "\n" ? end - 1 : end;
  return { from, to: lineEnd(text, last) };
}

export function duplicateLines(text, start, end) {
  const { from, to } = touchedLines(text, start, end);
  const block = text.slice(from, to);
  const separator = block.endsWith("\n") ? "" : "\n";
  const copy = separator + block;
  return {
    from: to,
    to,
    text: copy,
    start: to + separator.length + (start - from),
    end: to + separator.length + (end - from),
  };
}

// One replacement keeps the comment toggle and duplicate in one undo step.
export function duplicateAndCommentLines(text, start, end) {
  const { from, to } = touchedLines(text, start, end);
  const original = text.slice(from, to);
  const comment = commentLines(text, from, to);
  const toggled = comment
    ? comment.text + text.slice(comment.to, to)
    : original;
  const separator = toggled.endsWith("\n") ? "" : "\n";
  const copyStart = from + toggled.length + separator.length;
  return {
    from,
    to,
    text: toggled + separator + original,
    start: copyStart,
    end: copyStart + original.length,
  };
}

export function deleteLines(text, start, end) {
  let { from, to } = touchedLines(text, start, end);
  // Deleting the final line also removes its preceding separator.
  if (to === text.length && !text.slice(from, to).endsWith("\n") && from > 0)
    from--;
  return { from, to, text: "", start: from, end: from };
}

export function duplicateOrDeleteEditorLines(editor, duplicate = true) {
  applyEditorLineEdit(editor, duplicate ? duplicateLines : deleteLines, duplicate);
}

function applyEditorLineEdit(editor, editLines, duplicate) {
  if (editor.readOnly || editor.disabled) return;
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const edit = editLines(
    editor.value,
    start,
    end,
  );
  const direction = editor.selectionDirection;
  const scrollTop = editor.scrollTop,
    scrollLeft = editor.scrollLeft;
  editor.setSelectionRange(edit.from, edit.to);
  const changed = duplicate
    ? editor.ownerDocument.execCommand("insertText", false, edit.text)
    : editor.ownerDocument.execCommand("delete");
  if (changed) {
    editor.setSelectionRange(edit.start, edit.end, direction);
    if (duplicate) {
      // Native insertion may reveal the block's end. Restore the original
      // viewport, then reveal only the first selected line in the lower copy.
      const { top, height } = lineViewport(editor);
      const tools = editor.parentElement.querySelector(".source-tools");
      const visibleHeight = Math.max(
        height,
        editor.clientHeight - (tools?.getBoundingClientRect().height || 0) - 12,
      );
      editor.scrollTop = Math.max(
        scrollTop,
        top(edit.start) + height - visibleHeight,
      );
      editor.scrollLeft = scrollLeft;
    } else revealSelectionEnd(editor, false);
  } else {
    editor.setSelectionRange(start, end, direction);
    editor.scrollTop = scrollTop;
    editor.scrollLeft = scrollLeft;
  }
}

export function writerlyMarkerEdit(value, start, end) {
  const bol = lineStart(value, start);
  const prefix = value.slice(bol).match(/^[ \t]*/)[0];
  if (start === bol || !prefix) return { from: start, to: end, text: "|> " };
  let columns = 0;
  for (const char of prefix) columns += char === "\t" ? 4 - (columns % 4) : 1;
  const padding = (4 - (columns % 4)) % 4;
  const at = bol + prefix.length;
  return { from: at, to: at, text: " ".repeat(padding) + "|> " };
}

export function insertWriterlyMarker(editor) {
  if (editor.readOnly || editor.disabled) return;
  const start = editor.selectionStart,
    end = editor.selectionEnd;
  const direction = editor.selectionDirection;
  const edit = writerlyMarkerEdit(editor.value, start, end);
  editor.setSelectionRange(edit.from, edit.to);
  if (!editor.ownerDocument.execCommand("insertText", false, edit.text))
    editor.setSelectionRange(start, end, direction);
}
