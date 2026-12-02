import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

/**
 * Serves the generated site (.output/public) the way GitHub Pages does: files by path,
 * `index.html` for directories, `404.html` with a 404 otherwise. Used by the e2e tests and
 * scripts/images.ts. Run with Node's TypeScript support (`node e2e/serve.ts`).
 */
const ROOT = resolve(import.meta.dirname, "../.output/public");
const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

function resolveFile(urlPath: string): string | undefined {
  const path = join(ROOT, normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, ""));
  if (!path.startsWith(ROOT) || !existsSync(path)) return undefined;
  if (statSync(path).isDirectory()) return existsSync(join(path, "index.html")) ? join(path, "index.html") : undefined;
  return path;
}

export function serveSite(port: number): Promise<Server> {
  if (!existsSync(ROOT)) throw new Error(`${ROOT} is missing: run \`npm run generate\` first`);
  const server = createServer((request, response) => {
    const file = resolveFile(new URL(request.url ?? "/", "http://localhost").pathname);
    response.writeHead(file ? 200 : 404, { "content-type": TYPES[extname(file ?? ".html")] ?? "application/octet-stream" });
    createReadStream(file ?? join(ROOT, "404.html")).pipe(response);
  });
  return new Promise((done) => server.listen(port, "127.0.0.1", () => done(server)));
}
