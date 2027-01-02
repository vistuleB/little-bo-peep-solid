const SVG = "http://www.w3.org/2000/svg";
const XLINK = "http://www.w3.org/1999/xlink";

// The straight part of each outline, in font units. Match the actual path,
// since the same Unicode character in another font can have different ends.
const bars = new Map([
  ["M0 248V285H499V248H0Z", [0, 499, 248, 285]],
  [
    "M1072 270L80 270C64 270 56 263 56 250C56 237 64 230 80 230L1072 230C1088 230 1096 237 1096 250C1096 262 1084 270 1072 270Z",
    [80, 1072, 230, 270],
  ],
]);

function rectangle(
  doc: Document,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const rect = doc.createElementNS(SVG, "rect");
  for (const [key, value] of Object.entries({ x, y, width, height })) {
    rect.setAttribute(key, String(value));
  }
  return rect;
}

// Operate on a clone only. MathJax stretches extenders past their intended
// bounds and crops them with inner SVG viewports that Inkscape can ignore.
export function normalizeMathJaxSvg(root: SVGSVGElement) {
  const doc = root.ownerDocument;
  const elements = (name: string) =>
    Array.from(root.getElementsByTagName(name));
  const ids = new Map<string, Element>();
  for (const el of elements("*")) {
    const id = el.getAttribute("id");
    if (id) ids.set(id, el);
  }
  let defs = elements("defs")[0];
  const getDefs = () => {
    if (!defs) {
      defs = doc.createElementNS(SVG, "defs");
      root.insertBefore(defs, root.firstChild);
    }
    return defs;
  };

  // A global MathJax font cache lives outside the copied equation.
  const glyphs = new Map<Element, Element>();
  for (const use of elements("use")) {
    const href = use.getAttribute("href") || use.getAttributeNS(XLINK, "href");
    if (!href?.startsWith("#"))
      throw new Error("Expected a MathJax glyph reference");
    const id = href.slice(1);
    let glyph = ids.get(id);
    if (!glyph) {
      const source = doc.getElementById(id);
      if (source?.localName !== "path")
        throw new Error(`Missing MathJax glyph ${id}`);
      glyph = source.cloneNode(true) as Element;
      getDefs().appendChild(glyph);
      ids.set(id, glyph);
    }
    glyphs.set(use, glyph);
  }

  let serial = 0;
  const replaced = new Set<Element>();
  for (const inner of elements("svg").reverse()) {
    const [x, y, width, height] = ["x", "y", "width", "height"].map((key) =>
      Number(inner.getAttribute(key) ?? 0),
    );
    const box = inner
      .getAttribute("viewBox")
      ?.trim()
      .split(/[ ,]+/)
      .map(Number);
    // MathJax uses unitless 1:1 viewports. Refuse unfamiliar geometry
    // before writing a file with a silently changed scale or crop.
    if (
      !box ||
      box.length !== 4 ||
      ![x, y, ...box].every(Number.isFinite) ||
      !(width > 0 && height > 0) ||
      width !== box[2] ||
      height !== box[3] ||
      Array.from(inner.attributes).some(
        (a) =>
          ![
            "x",
            "y",
            "width",
            "height",
            "viewBox",
            "xmlns",
            "xmlns:xlink",
          ].includes(a.name),
      )
    ) {
      throw new Error("Unsupported nested MathJax SVG viewport");
    }
    const [left, bottom] = box;
    const children = Array.from(inner.childNodes).filter(
      (n) => n.nodeType === 1,
    );
    const use = children[0] as Element;
    const path = glyphs.get(use);
    const bar = bars.get(path?.getAttribute("d") || "");
    const scale = Number(
      use?.getAttribute("transform")?.match(/^scale\(([\d.]+)[, ]+1\)$/)?.[1],
    );
    if (
      children.length === 1 &&
      path &&
      bar &&
      scale > 0 &&
      Array.from(use.attributes).every((a) =>
        ["transform", "href", "xlink:href", "data-c", "xmlns:xlink"].includes(
          a.name,
        ),
      ) &&
      Array.from(path.attributes).every((a) => ["id", "d"].includes(a.name)) &&
      left >= bar[0] * scale &&
      left + width <= bar[1] * scale &&
      bottom <= bar[2] &&
      bottom + height >= bar[3]
    ) {
      inner.parentNode!.replaceChild(
        rectangle(doc, x, y - bottom + bar[2], width, bar[3] - bar[2]),
        inner,
      );
      replaced.add(path);
      continue;
    }

    let id: string;
    do {
      id = `mjx-clip-${++serial}`;
    } while (ids.has(id));
    const clip = doc.createElementNS(SVG, "clipPath");
    clip.setAttribute("id", id);
    clip.appendChild(rectangle(doc, left, bottom, width, height));
    getDefs().appendChild(clip);
    const group = doc.createElementNS(SVG, "g");
    group.setAttribute("transform", `translate(${x - left},${y - bottom})`);
    group.setAttribute("clip-path", `url(#${id})`);
    while (inner.firstChild) group.appendChild(inner.firstChild);
    inner.parentNode!.replaceChild(group, inner);
  }

  for (const use of elements("use")) replaced.delete(glyphs.get(use)!);
  for (const path of replaced) {
    if (path.parentNode === defs) defs.removeChild(path);
  }
}
