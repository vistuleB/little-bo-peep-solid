import { test } from "node:test";
import assert from "node:assert/strict";
import { mathJaxNaturalWidth } from "../src/utils/mathJaxNaturalWidth.ts";

test("a stale frame skips detached math and can measure it after reattachment", () => {
  const svg = {
    isConnected: false,
    get width() {
      assert.ok(this.isConnected, "reading a detached relative length throws");
      return { baseVal: { value: 116.43 } };
    },
  };
  assert.equal(mathJaxNaturalWidth(svg), 0);
  svg.isConnected = true;
  assert.equal(mathJaxNaturalWidth(svg), 116.43);
});

test("only unresolvable SVG lengths are treated as unavailable", () => {
  const svg = {
    isConnected: true,
    width: {
      baseVal: {
        get value() {
          throw new DOMException(
            "Could not resolve relative length",
            "NotSupportedError",
          );
        },
      },
    },
  };
  assert.equal(mathJaxNaturalWidth(svg), 0);
  assert.throws(() => mathJaxNaturalWidth({ isConnected: true }), TypeError);
});
