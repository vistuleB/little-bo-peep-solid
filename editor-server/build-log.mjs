// Condense successful cache restores, preserving unpaired warnings and failures.
export function buildLog() {
  let text = "",
    partial = "",
    warning = "",
    restored = 0;
  const summary = () =>
    restored
      ? `  lbp_img_build: restored ${restored} images from cache.\n`
      : "";
  const append = (value) => {
    text = (text + value).slice(-100_000);
  };
  const line = (value) => {
    if (/^\s*lbp_img_build: cached .+\n$/.test(value)) {
      warning = "";
      restored++;
      return;
    }
    if (
      /^\s*lbp_img_build: .+ missing or corrupt in .+ \(!!\)\n$/.test(value) &&
      !warning
    ) {
      warning = value;
      return;
    }
    append(summary() + warning + value);
    restored = 0;
    warning = "";
  };
  return (chunk = "", finish = false) => {
    partial += chunk;
    let end;
    while ((end = partial.indexOf("\n")) >= 0) {
      line(partial.slice(0, end + 1));
      partial = partial.slice(end + 1);
    }
    if (finish) {
      append(summary() + warning + partial);
      restored = 0;
      warning = partial = "";
    }
    return (text + summary() + partial).slice(-100_000);
  };
}
