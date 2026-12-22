// Read the intrinsic font-relative width without interrupting CSS transitions.
// A missing measurement leaves the previous width intact until resize or click.
export function mathJaxNaturalWidth(svg: SVGSVGElement): number {
  if (!svg.isConnected) return 0;
  try {
    return svg.width.baseVal.value;
  } catch (error) {
    if (error instanceof DOMException && error.name === "NotSupportedError") {
      return 0;
    }
    throw error;
  }
}
