const core = require("../public/core");
const redis = require("../lib/redis");
const { respond } = require("../lib/http");
module.exports = async (req, res) => {
  if (req.method !== "GET")
    return respond(res, 405, { error: "Method not allowed." });
  return respond(res, 200, { ...redis.mode(), state: core.seed() });
};
