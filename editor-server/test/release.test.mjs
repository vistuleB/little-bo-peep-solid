import { test } from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { captureRelease } from "../release.mjs";
test("release fingerprints all logic and keeps a frozen asset snapshot", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "editor-release-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, "ui"));
  await fs.writeFile(path.join(root, "VERSION"), "4.1.0\n");
  for (const name of [
    "server.mjs",
    "builds.mjs",
    "goggles.js",
    "package-lock.json",
    "ui/app.js",
    "ui/style.css",
  ])
    await fs.writeFile(path.join(root, name), "original");
  let release = await captureRelease(root);
  assert.equal(release.version, "v4.1.0");
  assert.equal((await captureRelease(root)).id, release.id);
  for (const name of [
    "server.mjs",
    "builds.mjs",
    "goggles.js",
    "package-lock.json",
    "ui/app.js",
    "ui/style.css",
  ]) {
    await fs.writeFile(path.join(root, name), "changed");
    const next = await captureRelease(root);
    assert.notEqual(next.id, release.id, name);
    assert.equal(next.version, "v4.1.0");
    assert.equal(release.files.get(name).toString(), "original");
    release = next;
  }
});
