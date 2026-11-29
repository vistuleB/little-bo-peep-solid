import { test } from "node:test";
import assert from "node:assert/strict";
import { indentationEdit, lineIndentationEdit } from "../ui/indentation.mjs";
test("selected lines exclude a following line at the selection boundary", () => {
  assert.deepEqual(indentationEdit("one\ntwo\nthree", 0, 8), {
    from: 0,
    to: 7,
    text: "    one\n    two",
    start: 4,
    end: 16,
  });
});
test("outdent clamps caret inside removed indentation and handles tabs", () => {
  assert.deepEqual(indentationEdit("    one", 2, 2, true), {
    from: 0,
    to: 7,
    text: "one",
    start: 0,
    end: 0,
  });
  assert.equal(indentationEdit("\tone\n  two", 0, 10, true).text, "one\ntwo");
});
test("empty first line can be indented and normal Tab inserts at caret", () => {
  assert.equal(indentationEdit("\none", 0, 1).text, "    ");
  assert.deepEqual(indentationEdit("hello", 2, 2), {
    from: 2,
    to: 2,
    text: "    ",
    start: 6,
    end: 6,
  });
});

test("mobile indentation advances all lines to four-column stops", async () => {
  const { lineIndentationEdit } = await import("../ui/indentation.mjs");
  const text = " a\n      b\n    c\n   \n\td\nlast";
  const end = text.indexOf("last");
  const edit = lineIndentationEdit(text, 0, end);
  assert.equal(edit.text, "    a\n        b\n        c\n    \n        d");
  assert.equal(edit.end, end + 17);
  assert.equal(
    lineIndentationEdit(text, 0, end, true).text,
    "a\n    b\nc\n\nd",
  );
  assert.equal(lineIndentationEdit("  hello", 5, 5).text, "    hello");
  assert.equal(lineIndentationEdit("  hello", 5, 5, true).text, "hello");
});

test("anti-tab reaches the previous four-space stop, including blank lines", () => {
  for (const edit of [indentationEdit, lineIndentationEdit]) {
    for (let spaces = 0; spaces <= 16; spaces++) {
      const target = Math.max(0, Math.floor((spaces - 1) / 4) * 4);
      for (const suffix of ["", "word"]) {
        const result = edit(" ".repeat(spaces) + suffix, spaces, spaces, true);
        assert.equal(result.text, " ".repeat(target) + suffix);
        assert.equal(result.start, target);
        assert.equal(result.end, target);
      }
    }
  }
});

test("right-tab advances blank and text lines to the next four-space stop", () => {
  for (let spaces = 0; spaces <= 16; spaces++) {
    const target = (Math.floor(spaces / 4) + 1) * 4;
    for (const suffix of ["", "word"]) {
      const result = lineIndentationEdit(
        " ".repeat(spaces) + suffix,
        spaces,
        spaces,
      );
      assert.equal(result.text, " ".repeat(target) + suffix);
      assert.equal(result.start, target);
    }
  }
});
