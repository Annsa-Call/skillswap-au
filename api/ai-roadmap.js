// Local curated plan; this handler does not call any AI service.
const { respond, body } = require("../lib/http");
const Engine = require("../public/skillEngine");
module.exports = async (req, res) => {
  if (req.method !== "POST")
    return respond(res, 405, { error: "Method not allowed." });
  try {
    const input = await body(req),
      a = String(input.teachSkill || "")
        .trim()
        .slice(0, 60),
      b = String(input.learnSkill || "")
        .trim()
        .slice(0, 60);
    if (!a || !b)
      return respond(res, 400, { error: "Provide two skill names." });
    let first = Engine.syllabus(a),
      second = Engine.syllabus(b);
    if (!first.length || !second.length)
      return respond(res, 422, {
        error:
          "No curated guide for one of these skills. Create your own outline in an accepted exchange.",
      });
    let sessions = Array.from({ length: 4 }, (_, i) => ({
      title: "Reciprocal session " + (i + 1),
      detail: `${a}: ${first[i].description} ${b}: ${second[i].description}`,
    }));
    return respond(res, 200, {
      source: "rule-based",
      sessions,
      intro: `Hi! I can share ${a} and would like to learn ${b}. Shall we plan a reciprocal session?`,
    });
  } catch {
    return respond(res, 400, { error: "Invalid request." });
  }
};
