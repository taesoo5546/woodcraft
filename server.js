const http = require("http");
const fs = require("fs");
const path = require("path");
const root = "C:\\Users\\se\\Desktop\\수업자료\\woodcraft";
http.createServer((req, res) => {
  let filePath = path.join(root, req.url === "/" ? "index.html" : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    const ext = path.extname(filePath).slice(1).toLowerCase();
    const mime = {html:"text/html",css:"text/css",js:"application/javascript",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png"};
    res.writeHead(200, {"Content-Type": mime[ext] || "text/plain"});
    res.end(data);
  });
}).listen(3300, () => console.log("Server running on port 3300"));
