const { respond } = require("../lib/http");
module.exports = async (req, res) => {
  if (req.method !== "POST")
    return respond(res, 405, { error: "Method not allowed." });
  return respond(res, 409, {
    mode: "local",
    error: "Demo changes are saved in this browser.",
  });
};
