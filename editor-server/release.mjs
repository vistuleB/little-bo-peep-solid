import { promises as fs } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

// Capture code once at startup. A release is deployed by replacing the complete
// container, never by copying newer UI files into an older running backend.
export async function captureRelease(root) {
  const files = new Map();
  async function walk(relative = "") {
    for (const entry of (
      await fs.readdir(path.join(root, relative), { withFileTypes: true })
    ).sort((a, b) => a.name.localeCompare(b.name))) {
      if (
        ["node_modules", "test", ".git"].includes(entry.name) ||
        entry.name.startsWith(".")
      )
        continue;
      const name = path.posix.join(relative, entry.name);
      if (entry.isDirectory()) await walk(name);
      else if (entry.isFile() && !name.endsWith(".md"))
        files.set(name, await fs.readFile(path.join(root, name)));
    }
  }
  await walk();
  const hash = createHash("sha256").update(
    JSON.stringify({
      node: process.version,
      platform: process.platform,
      arch: process.arch,
    }),
  );
  for (const [name, bytes] of files)
    hash.update(name + "\0" + bytes.length + "\0").update(bytes);
  const id = hash.digest("hex");
  const number = files.get("VERSION")?.toString().trim();
  if (!/^\d+\.\d+\.\d+$/.test(number || ""))
    throw new Error("editor-server/VERSION must contain a major.minor.patch version");
  return { id, version: `v${number}`, files };
}
