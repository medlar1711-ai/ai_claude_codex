const http = require("http");
const fs = require("fs");
const path = require("path");

const publicDir = process.cwd();
const port = 3000;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendFile(res, filePath) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("파일을 찾을 수 없습니다.");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || "application/octet-stream";

    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

http
  .createServer((req, res) => {
    const requestUrl = req.url === "/" ? "/index.html" : req.url;
    const filePath = path.join(publicDir, decodeURIComponent(requestUrl));

    // 정적 파일만 제공하고, 경로는 현재 폴더 안에서만 허용합니다.
    if (!filePath.startsWith(publicDir)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("접근할 수 없는 경로입니다.");
      return;
    }

    sendFile(res, filePath);
  })
  .listen(port, () => {
    console.log(`http://localhost:${port} 에서 실행 중입니다.`);
  });
