import test from "node:test";
import assert from "node:assert/strict";
import { buildLog } from "../build-log.mjs";
const warning =
  "  lbp_img_build: a.svg missing or corrupt in ../public/build-img/ (!!)\n";
test("cache restores coalesce across arbitrary chunks", () => {
  const log = buildLog();
  const input =
    (warning + "  lbp_img_build: cached ../images/a.svg\n").repeat(100) +
    "done\n";
  for (const char of input) log(char);
  assert.equal(
    log("", true),
    "  lbp_img_build: restored 100 images from cache.\ndone\n",
  );
});
test("unresolved warnings and failure text survive", () => {
  const log = buildLog();
  log(warning);
  assert.equal(
    log("failed without newline", true),
    warning + "failed without newline",
  );
});
