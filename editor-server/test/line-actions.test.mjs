import { test } from "node:test";
import assert from "node:assert/strict";
import { selectLines, moveLines } from "../ui/line-actions.mjs";

test("K selects a whole line, then extends down including separators", () => {
  const text = "one\ntwo\nthree";
  assert.deepEqual(selectLines(text, 5, 5), { start: 4, end: 8 });
  assert.deepEqual(selectLines(text, 4, 8), { start: 4, end: 13 });
  assert.deepEqual(selectLines(text, 5, 8), { start: 4, end: 8 });
  assert.deepEqual(selectLines(text, 4, 13), { start: 4, end: 13 });
  assert.deepEqual(selectLines("\nx", 0, 0), { start: 0, end: 1 });
});

test("J completes the first line and adds one above, retaining the far endpoint", () => {
  assert.deepEqual(selectLines("one\ntwo\nthree", 6, 10, true), {
    start: 0,
    end: 10,
  });
  assert.deepEqual(selectLines("one\ntwo\nthree", 5, 5, true), {
    start: 0,
    end: 8,
  });
  assert.deepEqual(selectLines("one", 1, 1, true), { start: 0, end: 3 });
});

function moved(text, start, end, up) {
  const edit = moveLines(text, start, end, up);
  return (
    edit && [
      text.slice(0, edit.from) + edit.text + text.slice(edit.to),
      edit.start,
      edit.end,
    ]
  );
}
test("moves a block, caret, and partial selection with their lines", () => {
  assert.deepEqual(moved("one\ntwo\nthree\nfour", 4, 14, true), [
    "two\nthree\none\nfour",
    0,
    10,
  ]);
  assert.deepEqual(moved("one\ntwo\nthree", 5, 5, true), [
    "two\none\nthree",
    1,
    1,
  ]);
  assert.deepEqual(moved("one\ntwo\nthree", 5, 6, false), [
    "one\nthree\ntwo",
    11,
    12,
  ]);
});
test("handles EOF, empty lines and document boundaries without losing text", () => {
  assert.deepEqual(moved("one\ntwo", 0, 4, false), ["two\none", 4, 7]);
  assert.deepEqual(moved("one\ntwo", 4, 7, true), ["two\none", 0, 3]);
  assert.deepEqual(moved("one\n", 4, 4, true), ["\none", 0, 0]);
  assert.deepEqual(moved("one\n", 1, 1, false), ["\none", 2, 2]);
  assert.equal(moveLines("one", 1, 1, true), null);
  assert.equal(moveLines("one", 1, 1, false), null);
  assert.equal(moveLines("one\ntwo", 0, 7, false), null);
});

test("retraction fixes the opposite edge and collapses at that edge", async () => {
  const { retractLines } = await import("../ui/line-actions.mjs");
  const text = "one\ntwo\nthree";
  assert.deepEqual(retractLines(text, 0, 13, true), { start: 4, end: 13 });
  assert.deepEqual(retractLines(text, 0, 13), { start: 0, end: 8 });
  assert.deepEqual(retractLines(text, 0, 8), { start: 0, end: 4 });
  assert.deepEqual(retractLines(text, 4, 8, true), { start: 8, end: 8 });
  assert.deepEqual(retractLines(text, 4, 8), { start: 4, end: 4 });
  assert.deepEqual(retractLines(text, 5, 6), { start: 5, end: 5 });
  assert.deepEqual(retractLines(text, 5, 6, true), { start: 6, end: 6 });
  assert.deepEqual(retractLines(text, 5, 5, true), { start: 5, end: 5 });
  assert.deepEqual(retractLines("\n\nx", 0, 2, true), { start: 1, end: 2 });
});

test("duplicate preserves the selection shape in the lower copy, including EOF and blank lines", async () => {
  const { duplicateLines } = await import("../ui/line-actions.mjs");
  for (const [text, start, end, expected, selected] of [
    ["one\ntwo\nthree", 5, 6, "one\ntwo\ntwo\nthree", "w"],
    ["one\ntwo", 1, 5, "one\ntwo\none\ntwo", "ne\nt"],
    ["one\ntwo", 0, 4, "one\none\ntwo", "one\n"],
    ["one\n", 4, 4, "one\n\n", ""],
    ["", 0, 0, "\n", ""],
  ]) {
    const edit = duplicateLines(text, start, end);
    const result = text.slice(0, edit.from) + edit.text + text.slice(edit.to);
    assert.equal(result, expected);
    assert.equal(result.slice(edit.start, edit.end), selected);
    assert.ok(edit.start > start);
    assert.equal(edit.end - edit.start, end - start);
  }
});

test("delete removes touched lines including their separator at EOF", async () => {
  const { deleteLines } = await import("../ui/line-actions.mjs");
  for (const [text, start, end, expected] of [
    ["one\ntwo\nthree", 5, 6, "one\nthree"],
    ["one\ntwo", 5, 6, "one"],
    ["one\ntwo", 0, 4, "two"],
    ["one\ntwo", 0, 7, ""],
    ["one\n", 4, 4, "one"],
    ["", 0, 0, ""],
  ]) {
    const edit = deleteLines(text, start, end);
    assert.equal(
      text.slice(0, edit.from) + edit.text + text.slice(edit.to),
      expected,
    );
    assert.equal(edit.start, edit.end);
  }
});

test("Return carries indentation and consumes following horizontal whitespace", async () => {
  const { newlineEdit } = await import("../ui/line-actions.mjs");
  for (const [value, start, end, expected] of [
    ["    hello   world", 9, 9, "    hello\n    world"],
    ["hello \t world", 5, 5, "hello\nworld"],
    ["    hello", 2, 2, "\n    hello"],
    ["  one old   two", 5, 9, "  one\n  two"],
    ["  one  \n  two", 5, 5, "  one\n  \n  two"],
    ["  one", 5, 5, "  one\n  "],
  ]) {
    const edit = newlineEdit(value, start, end);
    assert.equal(
      value.slice(0, edit.from) + edit.text + value.slice(edit.to),
      expected,
    );
  }
});

test("Writerly marker uses caret, column zero, or rounded leading indentation", async () => {
  const { writerlyMarkerEdit } = await import("../ui/line-actions.mjs");
  for (const [value, start, end, expected] of [
    ["hello", 2, 2, "he|> llo"],
    ["  hello", 0, 0, "|>   hello"],
    ["  hello", 2, 2, "    |> hello"],
    ["    hello", 7, 7, "    |> hello"],
    ["      hello", 3, 3, "        |> hello"],
    ["one\n  two", 6, 6, "one\n    |> two"],
    ["one\n  two", 4, 4, "one\n|>   two"],
    ["\t hello", 4, 4, "\t    |> hello"],
    ["", 0, 0, "|> "],
  ]) {
    const edit = writerlyMarkerEdit(value, start, end);
    assert.equal(
      value.slice(0, edit.from) + edit.text + value.slice(edit.to),
      expected,
    );
  }
});

test("Return inside indentation moves the original line intact and rounds the blank line down", async () => {
  const { newlineEdit } = await import("../ui/line-actions.mjs");
  for (const [value, caret, expected] of [
    ["      text", 5, "    \n      text"],
    ["      text", 6, "    \n      text"],
    ["      text", 0, "\n      text"],
    ["        text", 4, "    \n        text"],
    ["first\n      text", 9, "first\n\n      text"],
    ["\t  text", 2, "    \n\t  text"],
    ["      ", 5, "    \n      "],
  ]) {
    const edit = newlineEdit(value, caret, caret);
    assert.equal(
      value.slice(0, edit.from) + edit.text + value.slice(edit.to),
      expected,
    );
  }
});

test("Return after a Writerly marker at a four-column boundary indents its child", async () => {
  const { newlineEdit } = await import("../ui/line-actions.mjs");
  for (const [value, expected] of [
    ["|> Boxed", "\n    "],
    ["    |> Note", "\n        "],
    ["        |> Example", "\n            "],
    ["\t|> Note", "\n\t    "],
    ["  |> Note", "\n  "],
    ["    text |> Note", "\n    "],
    ["    !! |> Note", "\n    "],
  ])
    assert.equal(newlineEdit(value, value.length, value.length).text, expected);
  assert.equal(newlineEdit("    |> Note   text", 11, 11).text, "\n        ");
});

test("duplicate-and-comment expands lines, toggles originals and selects untouched lower copy", async () => {
  const { duplicateAndCommentLines } = await import("../ui/line-actions.mjs");
  for (const [text, start, end, expected, selected] of [
    ["one\ntwo\nthree", 5, 6, "one\n!! two\ntwo\nthree", "two\n"],
    ["one\ntwo", 1, 5, "!! one\n!! two\none\ntwo", "one\ntwo"],
    ["one\ntwo", 0, 4, "!! one\none\ntwo", "one\n"],
    ["one", 1, 1, "!! one\none", "one"],
    ["    !! one\n      !!two", 5, 22, "    one\n      two\n    !! one\n      !!two", "    !! one\n      !!two"],
    ["     one\n\n        !! two", 0, 25, "    !!  one\n\n    !!     !! two\n     one\n\n        !! two", "     one\n\n        !! two"],
    ["  \nnext", 0, 2, "  \n  \nnext", "  \n"],
    ["", 0, 0, "\n", ""],
  ]) {
    const edit = duplicateAndCommentLines(text, start, Math.min(end, text.length));
    const result = text.slice(0, edit.from) + edit.text + text.slice(edit.to);
    assert.equal(result, expected);
    assert.equal(result.slice(edit.start, edit.end), selected);
  }
});

test("only left Option + physical Slash handles ÷, with one native undoable edit", async () => {
  const { installLineActions } = await import("../ui/line-actions.mjs");
  const windowHandlers = {}, editorHandlers = {};
  let writes = 0;
  const win = {
    addEventListener: (name, fn) => { windowHandlers[name] = fn; },
    getComputedStyle: () => ({ lineHeight: "20", paddingTop: "0" }),
  };
  const editor = {
    value: "one", selectionStart: 1, selectionEnd: 1,
    selectionDirection: "forward", scrollTop: 0, scrollLeft: 0, clientHeight: 200,
    parentElement: { querySelector: () => null },
    addEventListener: (name, fn) => { editorHandlers[name] = fn; },
    setSelectionRange(start, end) { this.selectionStart = start; this.selectionEnd = end; },
    ownerDocument: {
      defaultView: win, addEventListener() {},
      execCommand(command, _, text) {
        assert.equal(command, "insertText"); writes++;
        editor.value = editor.value.slice(0, editor.selectionStart) + text + editor.value.slice(editor.selectionEnd);
        return true;
      },
    },
  };
  installLineActions(editor);
  const slash = { code: "Slash", key: "÷", altKey: true, preventDefault() { this.prevented = true; } };
  windowHandlers.keydown({ code: "AltRight", altKey: true });
  editorHandlers.keydown(slash);
  assert.equal(writes, 0);
  windowHandlers.keydown({ code: "AltLeft", altKey: true });
  editorHandlers.keydown({ ...slash, shiftKey: true });
  assert.equal(writes, 0);
  editorHandlers.keydown(slash);
  assert.equal(slash.prevented, true);
  assert.equal(writes, 1);
  assert.equal(editor.value, "!! one\none");
  assert.equal(editor.value.slice(editor.selectionStart, editor.selectionEnd), "one");
  windowHandlers.blur();
  editorHandlers.keydown(slash);
  assert.equal(writes, 1);
});
