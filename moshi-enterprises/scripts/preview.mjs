// Zero-dependency static preview of the exported site. Usage: npm run preview  (after npm run build)
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2]);
const port = +process.argv[3] || 4000;
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain", ".webmanifest": "application/manifest+json" };

http.createServer(async (req, res) => {
  let p = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!p.startsWith(root)) return res.writeHead(403).end();
  try {
    if ((await stat(p)).isDirectory()) p = path.join(p, "index.html");
    res.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream" }).end(await readFile(p));
  } catch {
    res.writeHead(404, { "content-type": "text/html" }).end(await readFile(path.join(root, "404.html")).catch(() => "404"));
  }
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
