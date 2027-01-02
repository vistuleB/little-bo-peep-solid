import assert from "node:assert/strict";
import test from "node:test";
import { edgeScrollSpeed, minimapGeometry } from "../src/utils/minimapGeometry.ts";

const geometry = (y, previous) =>
  minimapGeometry(y, 30800, 800, 800, 0.1, previous);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} != ${b}`);

test("release holds the map and slider, even through repeated frames", () => {
  for (const offset of [780, 900, 1400, 1500]) {
    const position = { scrollY: 15000, offset };
    const g = geometry(position.scrollY, position);
    near(g.offset, offset);
    near(g.sliderTop, 1500 - offset);
    near(geometry(15000, { scrollY: 15000, offset: g.offset }).offset, offset);
  }
});

test("half the remaining scroll covers half the remaining distance in either direction", () => {
  const position = { scrollY: 15000, offset: 1400 };
  near(geometry(7500, position).sliderTop, 50);
  near(geometry(22500, position).sliderTop, 410);
  const mid = geometry(18000, position);
  near(geometry(22500, { scrollY: 18000, offset: mid.offset }).sliderTop, 410);
});

test("reversals never move the slider backwards and both endpoints are exact", () => {
  for (const offset of [780, 900, 1400, 1500]) {
    for (const end of [0, 30000]) {
      let position = { scrollY: 15000, offset };
      for (const y of [15100, 14800, 10, 29000, 28999, 29999, 25000, end]) {
        const before = geometry(position.scrollY, position);
        const after = geometry(y, position);
        const direction = Math.sign(y - position.scrollY);
        assert.ok(direction * (after.sliderTop - before.sliderTop) >= -1e-8);
        assert.ok(direction * (after.offset - before.offset) >= -1e-8);
        if (y === end) assert.deepEqual(after, geometry(end));
        position = { scrollY: y, offset: after.offset };
      }
    }
  }
});

test("a short or resized article cannot retain an out-of-range offset", () => {
  const previous = { scrollY: 15000, offset: 1400 };
  for (const height of [800, 5000, 10000]) {
    assert.deepEqual(
      minimapGeometry(15000, height, 800, 800, 0.1, previous),
      minimapGeometry(15000, height, 800, 800, 0.1),
    );
  }
});

test("the 30px bottom zone mirrors the header speed curve", () => {
  for (const height of [30, 54]) {
    near(edgeScrollSpeed(0, height), 120);
    near(edgeScrollSpeed(height / 2, height), 660);
    near(edgeScrollSpeed(height, height), 1200);
    near(edgeScrollSpeed(height + 1, height), 1200);
  }
  near(edgeScrollSpeed(29, 30), 1164);
});
