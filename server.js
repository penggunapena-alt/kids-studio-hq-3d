// Kids Studio HQ — tiny static server (ES modules need http://, not file://)
const http = require("http"), fs = require("fs"), path = require("path"), { exec } = require("child_process");
const root = __dirname, port = 8123;
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".ico": "image/x-icon"
};
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/kids-studio-hq-3d.html";
  const file = path.join(root, p);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  });
}).on("error", () => {
  // port busy — server already running, just open the page
  exec('start "" "http://localhost:8123/"');
}).listen(port, () => {
  const url = "http://localhost:8123/";
  console.log("Kids Studio HQ is running at " + url);
  console.log("Keep this window open while you use the dashboard. Close it to stop the server.");
  exec('start "" "' + url + '"');
});
