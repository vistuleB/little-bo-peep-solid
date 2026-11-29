// Describe a single native edit so indentation remains one undoable action.
export function indentationEdit(value, start, end, outdent = false) {
  return editIndentation(value, start, end, outdent, false);
}

export function lineIndentationEdit(value, start, end, outdent = false) {
  return editIndentation(value, start, end, outdent, true);
}

function editIndentation(value, start, end, outdent, wholeLines) {
  if (start === end && !outdent && !wholeLines)
    return {
      from: start,
      to: end,
      text: "    ",
      start: start + 4,
      end: end + 4,
    };
  const from = start === 0 ? 0 : value.lastIndexOf("\n", start - 1) + 1;
  // A selection ending at the next line's start does not include that line.
  const last = end > start && value[end - 1] === "\n" ? end - 1 : end;
  const newline = value.indexOf("\n", last);
  const to = newline < 0 ? value.length : newline;
  const lines = value.slice(from, to).split("\n");
  let offset = from;
  const edits = lines.map((line) => {
    let removed = outdent ? line.match(/^(?:\t| {1,4})/)?.[0].length || 0 : 0;
    let added = outdent ? 0 : 4;
    if (wholeLines) {
      const prefix = line.match(/^[ \t]*/)[0];
      let columns = 0;
      for (const char of prefix)
        columns += char === "\t" ? 4 - (columns % 4) : 1;
      removed = prefix.length;
      added = outdent
        ? Math.max(0, Math.floor((columns - 1) / 4) * 4)
        : (Math.floor(columns / 4) + 1) * 4;
      if (!line.trim()) removed = added = 0;
    }
    const edit = { offset, removed, added };
    offset += line.length + 1;
    return edit;
  });
  const map = (position) =>
    position +
    edits.reduce(
      (delta, edit) =>
        edit.offset <= position
          ? delta + edit.added - Math.min(edit.removed, position - edit.offset)
          : delta,
      0,
    );
  return {
    from,
    to,
    text: lines
      .map(
        (line, i) => " ".repeat(edits[i].added) + line.slice(edits[i].removed),
      )
      .join("\n"),
    start: map(start),
    end: map(end),
  };
}
