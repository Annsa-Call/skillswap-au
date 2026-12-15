const assert = require("node:assert/strict"),
  C = require("../public/core"),
  E = require("../public/skillEngine");
let db = C.seed();
let a = db.students[0],
  b = db.students[1];
assert.equal(C.match(a, b).score, 100);
assert.equal(C.ranked(a, db.students)[0].student.id, b.id);
assert.deepEqual(C.uniq([" Python ", "python", "Figma"]), ["Python Programming", "Figma"]);
assert.equal(C.normalizeSkill("video editing!"), "Video Editing");
assert.equal(C.normalizeSkill("video editting"), "Video Editing");
for (const text of ["web developer", "web dev", "web development"]) {
  assert.equal(C.normalizeSkill(text), "Web Development");
  assert(C.skillsMatch(text, "Web Development"));
}
assert.equal(C.normalizeSkill("graphic designer"), "Graphic Designing");
assert.equal(C.normalizeSkill("python dev"), "Python Programming");
assert.equal(C.normalizeSkill("py"), "Python Programming");
assert.equal(C.normalizeSkill("video editor"), "Video Editing");
assert(C.skillsMatch("robotics engineer", "robotics engineering"));
assert(C.skillsMatch("photography", "photograpy"));
assert(!C.skillsMatch("Java", "JavaScript"));
assert.deepEqual(C.uniq(["video editing!", "video editting", "VIDEO EDITOR"]), ["Video Editing"]);
assert.throws(() => C.apply(C.seed(), "createProfile", {name:"A", department:"CS", offered:["web dev"], wanted:["web developer"], availability:"Flexible"}), /both taught and learned/);
assert.equal(C.match({offered:["web developer"],wanted:["python dev"]},{offered:["py"],wanted:["web development"]}).score,100);
const required = [
  "Python Programming",
  "Graphic Designing",
  "Web Development",
  "Video Editing",
  "UI/UX Design",
  "Digital Marketing",
  "Data Science",
];
assert.deepEqual(E.skills, required);
for (const name of required) {
  assert.equal(E.coach(name, "mentor").length, 5);
  assert.equal(E.coach(name, "learner").length, 5);
  assert.equal(E.syllabus(name).length, 12);
  for (const tier of ["easy", "medium", "hard"]) {
    let q = E.quiz(name, tier);
    assert.equal(q.length, 5);
    assert.equal(new Set(q.map((x) => x.question)).size, 5);
    for (const item of q) {
      assert.equal(item.options.length, 4);
      assert(item.answerIndex >= 0 && item.answerIndex < 4);
      assert(item.explanation.length > 20);
    }
  }
}
assert.equal(E.resolve("python"), "Python Programming");
for (const skill of ["video editing!", "video editting", "video editor"]) {
  assert.equal(E.resolve(skill), "Video Editing");
  assert.equal(E.coach(skill,"mentor").length,5);
  assert.deepEqual(E.syllabus(skill), E.syllabus("Video Editing"));
  assert.deepEqual(E.quiz(skill,"easy"), E.quiz("Video Editing","easy"));
}
for (const role of ["mentor","learner"]) {
  let tips=E.coach("public speaking!",role); assert.equal(tips.length,5);
  assert(tips.every(t=>t.includes("Public Speaking")));
}
assert.deepEqual(E.coach("  !?. ","mentor"), []);

assert.deepEqual(E.quiz("Unsupported skill", "easy"), []);
assert.deepEqual(E.syllabus("Unsupported skill"), []);
for (const skill of new Set(
  db.students.flatMap((s) => [...s.offered, ...s.wanted]),
))
  assert(E.resolve(skill), "missing sample skill " + skill);
assert(
  C.circles("sample-3", db.students).some(
    (c) => c.b === "sample-4" && c.c === "sample-5",
  ),
);
function apply(action, data) {
  const out = C.apply(db, action, data);
  db = out.db;
  return out.result;
}
let x = apply("send", { from: a.id, to: b.id });
assert.throws(() => apply("send", { from: a.id, to: b.id }), /active/);
assert.throws(
  () => apply("respond", { id: x.id, actor: a.id, status: "accepted" }),
  /recipient/,
);
apply("respond", { id: x.id, actor: b.id, status: "accepted" });
apply("note", { id: x.id, actor: a.id, note: "Saturday at 3" });
assert.equal(x.note, "Saturday at 3");
let course = apply("courseStart", {
  id: x.id,
  actor: a.id,
  mentor: b.id,
  learner: a.id,
  skill: "Graphic Designing",
});
assert.equal(course.weeks.length, 12);
assert.throws(
  () =>
    apply("quizSubmit", {
      id: x.id,
      courseId: course.id,
      actor: a.id,
      tier: "medium",
      answers: [0, 0, 0, 0, 0],
    }),
  /previous/,
);
assert.throws(
  () =>
    apply("quizSubmit", {
      id: x.id,
      courseId: course.id,
      actor: b.id,
      tier: "easy",
      answers: [0, 0, 0, 0, 0],
    }),
  /learner/,
);
let easy = E.quiz(course.skill, "easy");
let two = easy.map((v, i) => (i < 2 ? v.answerIndex : (v.answerIndex + 1) % 4));
let failed = apply("quizSubmit", {
  id: x.id,
  courseId: course.id,
  actor: a.id,
  tier: "easy",
  answers: two,
});
assert.equal(failed.score, 2);
assert.equal(failed.passed, false);
assert.equal(course.passed.easy, false);
let three = easy.map((v, i) =>
  i < 3 ? v.answerIndex : (v.answerIndex + 1) % 4,
);
let pass = apply("quizSubmit", {
  id: x.id,
  courseId: course.id,
  actor: a.id,
  tier: "easy",
  answers: three,
});
assert.equal(pass.score, 3);
assert.equal(pass.passed, true);
for (const tier of ["medium", "hard"]) {
  let q = E.quiz(course.skill, tier);
  let result = apply("quizSubmit", {
    id: x.id,
    courseId: course.id,
    actor: a.id,
    tier,
    answers: q.map((v) => v.answerIndex),
  });
  assert.equal(result.score, 5);
  assert(result.passed);
  assert(course.passed[tier]);
}
apply("courseProgress", {
  id: x.id,
  courseId: course.id,
  actor: a.id,
  weekId: "week-1",
  done: true,
});
assert(course.weeks[0].done);
let weeks = structuredClone(course.weeks);
weeks[0].title = "Poster hierarchy critique";
weeks.push({
  id: "custom-1",
  title: "Extra critique",
  description: "Compare three poster grids.",
});
apply("courseEdit", {
  id: x.id,
  courseId: course.id,
  actor: a.id,
  weeks,
  note: "Compare typography.",
});
assert.equal(course.weeks.length, 13);
assert(course.weeks[0].done);
apply("courseAgree", { id: x.id, courseId: course.id, actor: a.id });
assert.equal(course.agreedAt, null);
apply("courseAgree", { id: x.id, courseId: course.id, actor: b.id });
assert(course.agreedAt);
apply("courseEdit", {
  id: x.id,
  courseId: course.id,
  actor: b.id,
  weeks: course.weeks,
  note: "Revised.",
});
assert.equal(course.agreedAt, null);
assert.deepEqual(course.approvals, []);
assert.throws(
  () => apply("complete", { id: x.id, actor: a.id, rating: 6, hours: 1 }),
  /rating/,
);
apply("complete", { id: x.id, actor: a.id, rating: 5, hours: 1.5 });
assert.equal(x.status, "completed");
let y = apply("send", { from: "sample-3", to: "sample-4" });
apply("respond", { id: y.id, actor: "sample-4", status: "rejected" });
assert.equal(y.status, "rejected");
assert.throws(
  () =>
    apply("createProfile", {
      name: "",
      department: "CS",
      offered: ["a"],
      wanted: ["b"],
      availability: "Flexible",
    }),
  /name/,
);
apply("reset", {});
assert.equal(db.exchanges.length, 0);
console.log(
  "PASS: 7 curated banks, matches, circles, quiz locks, scoring, progress, editing, two-person demo agreement, lifecycle, reset",
);
