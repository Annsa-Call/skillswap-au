// Local development server only. Vercel serves public/ and api/ directly.
const http = require("http"),
  fs = require("fs"),
  path = require("path");
const routes = {
  "/api/state": require("./api/state"),
  "/api/action": require("./api/action"),
  "/api/ai-roadmap": require("./api/ai-roadmap"),
};
const files = {
  "/": "index.html",
  "/index.html": "index.html",
  "/style.css": "style.css",
  "/app.js": "app.js",
  "/core.js": "core.js",
  "/skillEngine.js": "skillEngine.js",
};
const server = http.createServer(async (req, res) => {
  try {
    let p = new URL(req.url, "http://localhost").pathname;
    if (routes[p]) return await routes[p](req, res);
    if (req.method === "GET" && files[p]) {
      let name = files[p];
      res.writeHead(200, {
        "Content-Type": name.endsWith(".html")
          ? "text/html; charset=utf-8"
          : name.endsWith(".css")
            ? "text/css; charset=utf-8"
            : "application/javascript; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      });
      return res.end(fs.readFileSync(path.join(__dirname, "public", name)));
    }
    res.writeHead(404);
    res.end("Not found");
  } catch (err) {
    console.error(err.message);
    res.writeHead(500);
    res.end("Server error");
  }
});
const port = Number(process.env.PORT) || 3000;
server.listen(port, "127.0.0.1", () =>
  console.log(`SkillSwap running at http://localhost:${port}`),
);
