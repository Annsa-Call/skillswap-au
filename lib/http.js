function respond(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}
async function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  return new Promise((resolve, reject) => {
    let s = "";
    req.on("data", (x) => {
      s += x;
      if (s.length > 20000) {
        reject(Error("Request too large."));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(s ? JSON.parse(s) : {});
      } catch {
        reject(Error("Invalid JSON."));
      }
    });
    req.on("error", reject);
  });
}
module.exports = { respond, body };
