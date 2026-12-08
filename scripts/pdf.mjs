// 포트폴리오 PDF 생성: 사이트를 빌드하고 /print/ 페이지를 헤드리스 Chrome으로 A4 PDF로 인쇄합니다.
// 사용: npm run pdf  → pdf/조현규_포트폴리오.pdf
// Chrome 경로가 다르면 CHROME_PATH로 지정합니다.
import { execFile, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const outDir = join(root, "pdf");
const outFile = join(outDir, "조현규_포트폴리오.pdf");

// 1. 빌드
const build = spawnSync("npx astro build", { cwd: root, stdio: "inherit", shell: true });
if (build.status !== 0) process.exit(build.status ?? 1);

// 2. dist를 잠깐 띄울 정적 서버 (/_astro/ 같은 절대 경로 자산 때문에 file:// 대신 사용)
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp"
};
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path.endsWith("/")) path += "index.html";
  const file = normalize(join(dist, path));
  if (!file.startsWith(dist) || !existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const url = `http://127.0.0.1:${server.address().port}/print/`;

// 3. 헤드리스 Chrome으로 인쇄
const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium"
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  server.close();
  console.error("Chrome을 찾지 못했습니다. CHROME_PATH를 지정하세요.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// 서버가 같은 프로세스에서 응답해야 하므로 Chrome은 비동기로 실행합니다.
const print = await new Promise((done) => {
  execFile(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=15000",
      `--user-data-dir=${join(tmpdir(), "chk99-pdf-chrome")}`,
      `--print-to-pdf=${outFile}`,
      url
    ],
    (error, stdout, stderr) => done({ error, stderr })
  );
});
server.close();

if (print.error || !existsSync(outFile)) {
  console.error(print.stderr || print.error);
  process.exit(1);
}
console.log(`PDF 생성: ${outFile}`);
