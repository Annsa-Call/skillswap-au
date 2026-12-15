const assert = require("node:assert/strict");
const state = require("../api/state"),
  action = require("../api/action"),
  roadmap = require("../api/ai-roadmap"),
  redis = require("../lib/redis");
function call(handler, method, body) {
  return new Promise(async (resolve, reject) => {
    let res = {
      setHeader() {},
      end(v) {
        resolve({ status: this.statusCode, body: JSON.parse(v) });
      },
    };
    try {
      await handler({ method, body }, res);
    } catch (e) {
      reject(e);
    }
  });
}
(async () => {
  delete process.env.REDIS_URL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  assert.deepEqual(redis.mode(), { mode: "local" });
  assert.equal(redis.configured(), false);
  let a = await call(state, "GET");
  assert.equal(a.body.mode, "local");
  assert.equal(a.body.state.students.length, 6);
  assert.equal((await call(state, "POST")).status, 405);
  let change = await call(action, "POST", {});
  assert.equal(change.status, 409);
  assert.equal(change.body.mode, "local");
  let plan = await call(roadmap, "POST", {
    teachSkill: "Python",
    learnSkill: "Graphic Designing",
  });
  assert.equal(plan.body.source, "rule-based");
  assert.equal(plan.body.sessions.length, 4);
  assert(plan.body.sessions[0].detail.includes("attendance"));
  assert.equal(
    (
      await call(roadmap, "POST", {
        teachSkill: "Unknown field",
        learnSkill: "Graphic Designing",
      })
    ).status,
    422,
  );
  assert.equal(
    (await call(roadmap, "POST", { teachSkill: "", learnSkill: "Design" }))
      .status,
    400,
  );
  console.log(
    "PASS: credential-free local mode, demo mutation response and reciprocal plan",
  );
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
