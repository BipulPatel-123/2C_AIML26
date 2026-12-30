const http = require("node:http");
const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.method !== "GET") {
    res.writeHead(405, { Allow: "GET" });
    return res.end("Method not allowed");
  }
  if (req.url === "/") return res.end("Welcome to Node.js");
  if (req.url === "/services") return res.end("Student services");
  res.statusCode = 404;
  res.end("Page not found");
});
if (require.main === module) server.listen(process.env.PORT || 3000, "127.0.0.1");
module.exports = server;
