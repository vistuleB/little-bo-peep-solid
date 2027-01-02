import assert from "node:assert/strict";
import { test } from "node:test";
import xml from "xmldom-sre";
import MathJax from "mathjax";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import { SVG } from "mathjax-full/js/output/svg.js";
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { normalizeMathJaxSvg } from "../src/components/normalizeMathJaxSvg.ts";

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const mj3 = mathjax.document("", {
  InputJax: new TeX(),
  OutputJax: new SVG({ fontCache: "local" }),
});
const mj4 = await MathJax.init({
  loader: { load: ["input/tex", "output/svg"] },
  svg: { fontCache: "local" },
});
const parse = (str) =>
  new xml.DOMParser()
    .parseFromString(str, "image/svg+xml")
    .getElementsByTagName("svg")[0];

for (const [version, render] of [
  [3, (tex) => adaptor.outerHTML(mj3.convert(tex))],
  [4, (tex) => mj4.startup.adaptor.outerHTML(mj4.tex2svg(tex))],
]) {
  test(`MJ${version} overbars`, () => {
    const svg = parse(
      render(String.raw`(\overline{BC}, \overline{AC}, \overline{AB})`),
    );
    normalizeMathJaxSvg(svg);
    assert.equal(svg.getElementsByTagName("svg").length, 0);
    const rects = Array.from(svg.getElementsByTagName("rect"));
    assert.deepEqual(
      rects.map((r) => +r.getAttribute("width")),
      [1519, 1510, 1509],
    );
    assert.ok(
      rects.every(
        (r) => +r.getAttribute("height") === (version === 3 ? 37 : 40),
      ),
    );
    const once = svg.toString();
    normalizeMathJaxSvg(svg);
    assert.equal(svg.toString(), once);
  });
  test(`MJ${version} other extenders retain glyphs and clips`, () => {
    const svg = parse(
      render(
        String.raw`\overrightarrow{ABCDEFG}\overbrace{ABCDEF}\left(\rule{1em}{10em}\right)`,
      ),
    );
    const count = svg.getElementsByTagName("svg").length;
    assert.ok(count > 0);
    const uses = svg.getElementsByTagName("use").length;
    normalizeMathJaxSvg(svg);
    assert.equal(svg.getElementsByTagName("svg").length, 0);
    assert.equal(svg.getElementsByTagName("clipPath").length, count);
    assert.equal(svg.getElementsByTagName("use").length, uses);
  });
}

test("global cache is copied without changing the source", () => {
  const root = parse(
    '<svg><path id="letter" d="M1 2H5"/><svg><use href="#letter"/></svg></svg>',
  );
  const clone = root.getElementsByTagName("svg")[0].cloneNode(true);
  normalizeMathJaxSvg(clone);
  assert.equal(clone.getElementsByTagName("path").length, 1);
  assert.equal(root.getElementsByTagName("defs").length, 0);
});
test("unsupported geometry and missing glyphs stop export", () => {
  assert.throws(
    () =>
      normalizeMathJaxSvg(
        parse('<svg><svg width="2" height="1" viewBox="0 0 1 1"/></svg>'),
      ),
    /viewport/,
  );
  assert.throws(
    () => normalizeMathJaxSvg(parse('<svg><use href="#missing"/></svg>')),
    /Missing/,
  );
});
