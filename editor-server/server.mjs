import http from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes, timingSafeEqual, createHash } from "node:crypto";
import { Workspace, run } from "./workspace.mjs";
import { GoogleLogin } from "./google-auth.mjs";
import { LivePreviews } from "./live-preview.mjs";
import { Builds } from "./builds.mjs";
import { Sessions } from "./sessions.mjs";
import { captureRelease } from "./release.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const release = await captureRelease(here);
const port = Number(process.env.EDITOR_PORT || 3019);
const origin = process.env.EDITOR_ORIGIN || `http://localhost:${port}`;
const previewDomain = process.env.EDITOR_PREVIEW_DOMAIN || "localhost";
const previewProtocol = new URL(origin).protocol;
const previewPort = new URL(origin).port;
const previewURL = (id) =>
  `${previewProtocol}//b-${id}.${previewDomain}${previewPort ? ":" + previewPort : ""}`;
const token = process.env.EDITOR_TOKEN || randomBytes(24).toString("base64url");
const ws = new Workspace(
  process.env.EDITOR_DATA_DIR || path.join(process.cwd(), ".editor-data"),
  process.env.EDITOR_REPO_URL,
);
await ws.init();
const live = new LivePreviews(ws, origin, previewURL);
const builds = new Builds(ws, run, live);
builds.releaseId = release.id;
const googleLogin = new GoogleLogin({
  clientId: process.env.EDITOR_GOOGLE_CLIENT_ID,
  email: process.env.EDITOR_GOOGLE_EMAIL,
  subjectFile: path.join(ws.root, "google-account.json"),
});
const sessions = new Sessions(
  path.join(ws.root, "sessions.json"),
  previewProtocol === "https:",
);
await sessions.init();
const hash = (text) => createHash("sha256").update(text).digest();
const json = (res, status, value) => {
  res.writeHead(status, {
    "content-type": "application/json",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(value));
};
async function body(req) {
  let chunks = [],
    size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 5_000_000) throw new Error("Request too large.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
}
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};
async function serve(res, root, pathname, injection = "", fallback = false) {
  let relative;
  try {
    relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  } catch {
    json(res, 400, { error: "Invalid path" });
    return;
  }
  const base = path.resolve(root),
    target = path.resolve(base, relative || "index.html");
  if (target !== base && !target.startsWith(base + path.sep)) {
    json(res, 403, { error: "Invalid path" });
    return;
  }
  for (const candidate of [
    target,
    target + ".html",
    path.join(target, "index.html"),
    ...(fallback ? [path.join(base, "index.html")] : []),
  ]) {
    try {
      if (!(await fs.stat(candidate)).isFile()) continue;
      if (
        !(await fs.realpath(candidate)).startsWith(
          (await fs.realpath(base)) + path.sep,
        )
      )
        continue;
      let data = await fs.readFile(candidate);
      const ext = path.extname(candidate);
      if (ext === ".html" && injection)
        data = Buffer.from(
          data.toString().replace("</body>", injection + "</body>"),
        );
      res.writeHead(200, {
        "content-type": mime[ext] || "application/octet-stream",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      });
      res.end(data);
      return;
    } catch (e) {
      if (!["ENOENT", "ENOTDIR"].includes(e.code)) throw e;
    }
  }
  json(res, 404, { error: "Not found" });
}
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, origin);
    const host = req.headers.host || "";
    const previewMatch = /^b-([a-f0-9]{24})\./.exec(host);
    if (previewMatch && host === new URL(previewURL(previewMatch[1])).host) {
      if (req.method !== "GET")
        return json(res, 405, { error: "Preview is read-only" });
      if (url.pathname === "/_editor/goggles.js") {
        res.writeHead(200, {
          "content-type": "text/javascript",
          "cache-control": "no-store",
        });
        return res.end(release.files.get("goggles.js"));
      }
      const current = Object.values(ws.state.branches).find(
        (b) => b.preview?.id === previewMatch[1],
      )?.preview;
      if (!current || current.editorRelease !== release.id)
        return json(res, 409, {
          error: "Preview belongs to an older editor release. Rebuild it.",
          code: "STALE_PREVIEW",
        });
      if (current?.live) return await live.proxy(req, res, current);
      const previewRoot = path.join(ws.root, "previews", previewMatch[1]);
      let fallback = false;
      try {
        const manifest = JSON.parse(
          await fs.readFile(
            path.join(previewRoot, "editor-manifest.json"),
            "utf8",
          ),
        );
        fallback = manifest.pages.some((p) => p.path === url.pathname);
      } catch {}
      return serve(
        res,
        previewRoot,
        url.pathname,
        `<script src="/_editor/goggles.js" data-editor-origin="${origin.replace(/"/g, "&quot;")}"></script>`,
        fallback,
      );
    }
    if (host !== new URL(origin).host)
      return json(res, 403, { error: "Unknown host" });
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' https://accounts.google.com/gsi/client; style-src 'self' https://accounts.google.com/gsi/style; connect-src 'self' https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/ " +
        `${previewProtocol}//*.${previewDomain}${previewPort ? ":" + previewPort : ""}; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`,
    );
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    if (url.pathname === "/api/version")
      return json(res, 200, { id: release.id, version: release.version });
    if (url.pathname.startsWith("/api/")) {
      if (req.headers["x-editor-release"] !== release.id)
        return json(res, 409, {
          code: "RELEASE_CHANGED",
          error: "Editor updated. Reload to use the current release.",
        });
      if (url.pathname === "/api/auth-config" && req.method === "GET") {
        if (!googleLogin.enabled)
          return json(res, 200, { googleClientId: null });
        const nonce = googleLogin.challenge();
        res.setHeader(
          "set-cookie",
          `editor_google_nonce=${nonce}; HttpOnly; SameSite=Strict; Path=/api/; Max-Age=600${previewProtocol === "https:" ? "; Secure" : ""}`,
        );
        return json(res, 200, { googleClientId: googleLogin.clientId, nonce });
      }
      if (req.method === "POST" && req.headers.origin !== origin)
        return json(res, 403, { error: "Origin rejected" });
      if (url.pathname === "/api/login/google" && req.method === "POST") {
        const data = await body(req);
        const nonce = (req.headers.cookie || "")
          .split(";")
          .map((c) => c.trim())
          .find((c) => c.startsWith("editor_google_nonce="))
          ?.slice("editor_google_nonce=".length);
        try {
          await googleLogin.verify(data.credential, nonce);
        } catch {
          return json(res, 401, {
            error:
              "Google sign-in failed or this account is not allowed. Reload to try again; token sign-in is still available.",
          });
        }
        res.setHeader("set-cookie", [
          await sessions.issue(),
          `editor_google_nonce=; HttpOnly; SameSite=Strict; Path=/api/; Max-Age=0${previewProtocol === "https:" ? "; Secure" : ""}`,
        ]);
        return json(res, 200, { ok: true });
      }
      if (url.pathname === "/api/login" && req.method === "POST") {
        const data = await body(req);
        if (
          typeof data.token !== "string" ||
          !timingSafeEqual(hash(data.token), hash(token))
        )
          return json(res, 401, { error: "Incorrect editor token" });
        res.setHeader("set-cookie", await sessions.issue());
        return json(res, 200, { ok: true });
      }
      if (!(await sessions.authenticate(req, res)))
        return json(res, 401, { error: "Sign in to the editor." });
      if (
        req.method === "POST" &&
        ["/api/logout", "/api/logout-all"].includes(url.pathname)
      ) {
        await sessions.revoke(req, url.pathname === "/api/logout-all");
        res.setHeader("set-cookie", sessions.cookie("", 0));
        return json(res, 200, { ok: true });
      }
      if (req.method === "GET") {
        if (url.pathname === "/api/branches")
          return json(res, 200, {
            branches: await ws.exclusive(() => ws.branches()),
          });
        if (url.pathname === "/api/commits")
          return json(
            res,
            200,
            await ws.exclusive(() =>
              ws.recentCommits(url.searchParams.get("branch")),
            ),
          );
        if (url.pathname === "/api/job") {
          const job = builds.jobs.get(url.searchParams.get("id"));
          return json(
            res,
            job ? 200 : 404,
            job
              ? {
                  ...job,
                  url:
                    job.status === "ready" ? previewURL(job.manifest.id) : null,
                }
              : { error: "Unknown build" },
          );
        }
        if (url.pathname === "/api/files")
          return json(
            res,
            200,
            await ws.exclusive(async () => ({
              files: await ws.files(url.searchParams.get("branch")),
            })),
          );
        if (url.pathname === "/api/source")
          return json(
            res,
            200,
            await ws.exclusive(() =>
              ws.source(
                url.searchParams.get("branch"),
                url.searchParams.get("file"),
              ),
            ),
          );
        if (url.pathname === "/api/preview") {
          const p = ws.state.branches[url.searchParams.get("branch")]?.preview;
          return json(
            res,
            200,
            p?.editorRelease === release.id
              ? { ...p, url: previewURL(p.id) }
              : null,
          );
        }
      }
      if (req.method === "POST") {
        const data = await body(req);
        if (url.pathname === "/api/build")
          return json(
            res,
            202,
            await builds.start(data.branch, data.command, {
              revision: data.revision,
              changes: data.changes,
              production: data.production === true,
              scratch: data.scratch === true,
            }),
          );
        if (url.pathname === "/api/cancel-build")
          return json(res, 200, builds.cancel(data.id));
        if (url.pathname === "/api/clean-build-cache")
          return json(res, 200, await builds.clean(data.branch));
        const value = await ws.exclusive(async () => {
          switch (url.pathname) {
            case "/api/refresh":
              await ws.fetch();
              return { branches: await ws.branches() };
            case "/api/open":
              await ws.fetch();
              await ws.select(data.branch);
              const selected = (await ws.branches()).find(
                (b) => b.name === data.branch,
              );
              if (selected?.behind > 0)
                await ws.sync(data.branch, { revision: selected.revision });
              return { branches: await ws.branches() };
            case "/api/commit":
              return ws.commit(
                data.branch,
                data.revision,
                data.changes,
                data.discardForward,
              );
            case "/api/history":
              return ws.move(data.branch, data.revision, data.direction);
            case "/api/set":
              return ws.set(data.branch, data.revision, data.discardForward);
            case "/api/command":
              await ws.command(data.branch, data.command);
              return { ok: true };
            case "/api/sync":
              return ws.sync(data.branch, {
                revision: data.revision,
                squash: data.squash === true,
                message: data.message,
              });
            default:
              throw new Error("Unknown operation");
          }
        });
        return json(res, 200, value);
      }
      return json(res, 404, { error: "Unknown endpoint" });
    }
    if (req.method !== "GET")
      return json(res, 405, { error: "Method not allowed" });
    const prefix = `/release/${release.id}/`;
    if (
      url.pathname.startsWith("/release/") &&
      !url.pathname.startsWith(prefix)
    )
      return json(res, 409, {
        code: "RELEASE_CHANGED",
        error: "Reload the editor.",
      });
    let name = url.pathname.startsWith(prefix)
      ? url.pathname.slice(prefix.length)
      : url.pathname.slice(1);
    if (!name || name === "index.html") name = "index.html";
    let bytes = release.files.get(`ui/${name}`);
    if (!bytes) return json(res, 404, { error: "Not found" });
    if (name === "index.html")
      bytes = Buffer.from(
        bytes
          .toString()
          .replace(
            "<head>",
            `<head><meta name="editor-release" content="${release.id}"><meta name="editor-version" content="${release.version}">`,
          )
          .replace('href="/style.css"', `href="${prefix}style.css"`)
          .replace('src="/app.js"', `src="${prefix}app.js"`),
      );
    res.writeHead(200, {
      "content-type": mime[path.extname(name)] || "application/octet-stream",
      "cache-control": "no-store",
      "x-editor-release": release.id,
    });
    return res.end(bytes);
  } catch (error) {
    json(res, 400, { error: error.message });
  }
});
server.on("upgrade", (req, socket, head) => {
  const host = req.headers.host || "";
  const match = /^b-([a-f0-9]{24})\./.exec(host);
  const current =
    match &&
    host === new URL(previewURL(match[1])).host &&
    Object.values(ws.state.branches).find(
      (b) => b.preview?.live && b.preview.id === match[1],
    )?.preview;
  if (
    !current ||
    current.editorRelease !== release.id ||
    req.headers.origin !== previewURL(current.id)
  ) {
    socket.destroy();
    return;
  }
  live.upgrade(req, socket, head, current);
});
server.listen(port, process.env.EDITOR_HOST || "127.0.0.1", () => {
  console.log(`Editor: ${origin}\nData: ${ws.root}`);
  if (!process.env.EDITOR_TOKEN)
    console.log(`One-session editor token: ${token}`);
});

for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, async () => {
    await live.stop();
    process.exit(0);
  });
