// Resolve an ordinary heading before writing its size into an output file.
// requestedMax is in the returned unit: rem for web, pt for fixed-page output.
export function headingSize({ format, level, viewportWidth, requestedMax = Infinity }) {
  const web = format === "web";
  if (!web && !["slides", "pdf", "document"].includes(format)) {
    throw new RangeError("Choose web, slides, pdf or document from the final deliverable");
  }
  if (![1, 2, 3].includes(level)) throw new RangeError("Expected heading level 1, 2 or 3");
  if (web && !(Number.isFinite(viewportWidth) && viewportWidth > 0)) {
    throw new RangeError("Web output needs a positive viewport width in CSS pixels");
  }
  if (!(typeof requestedMax === "number" && requestedMax > 0)) {
    throw new RangeError("Expected a positive requested size");
  }
  const caps = web ? (viewportWidth < 768 ? [2, 1.5, 1.25] : [2.75, 2, 1.25]) : [33, 24, 15];
  return { value: Math.min(requestedMax, caps[level - 1]), unit: web ? "rem" : "pt" };
}
