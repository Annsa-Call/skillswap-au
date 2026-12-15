(function (root, factory) {
  if (typeof module === "object" && module.exports)
    module.exports = factory(require("./skillEngine"));
  else root.SkillCore = factory(root.SkillEngine);
})(typeof globalThis !== "undefined" ? globalThis : this, function (Engine) {
  const clean = (v, n = 150) =>
      String(v ?? "")
        .trim()
        .slice(0, n),
    norm = (v) => clean(v).toLowerCase().replace(/\s+/g, " ");
  const { normalizeSkill, skillsMatch } = Engine;
  const uniq = (v) => {
    let out=[];
    for(const value of Array.isArray(v)?v:String(v||"").split(",")) {
      const x=normalizeSkill(value);
      if(x && !out.some(y=>skillsMatch(x,y))) out.push(x);
      if(out.length===15)break;
    }
    return out;
  };
  const samples = [
    {
      id: "sample-1",
      name: "Ayesha Khan",
      department: "Computer Science",
      bio: "I enjoy building useful tools with code.",
      offered: ["Python Programming", "Web Development"],
      wanted: ["Graphic Designing"],
      availability: "Weekday evenings",
      sample: true,
    },
    {
      id: "sample-2",
      name: "Bilal Ahmed",
      department: "Information Technology",
      bio: "Designer who wants to bring ideas to life with code.",
      offered: ["Graphic Designing"],
      wanted: ["Python Programming"],
      availability: "Weekday evenings",
      sample: true,
    },
    {
      id: "sample-3",
      name: "Sara Ali",
      department: "Computer Science",
      bio: "I enjoy helping communities tell their stories.",
      offered: ["Digital Marketing"],
      wanted: ["Video Editing"],
      availability: "Weekends",
      sample: true,
    },
    {
      id: "sample-4",
      name: "Hamza Raza",
      department: "Software Engineering",
      bio: "Creative storytelling and practical technology.",
      offered: ["Video Editing"],
      wanted: ["UI/UX Design"],
      availability: "Weekends",
      sample: true,
    },
    {
      id: "sample-5",
      name: "Zara Malik",
      department: "Computer Science",
      bio: "Interested in creative technology and collaboration.",
      offered: ["UI/UX Design"],
      wanted: ["Digital Marketing"],
      availability: "Weekday afternoons",
      sample: true,
    },
    {
      id: "sample-6",
      name: "Ali Hassan",
      department: "Computer Science",
      bio: "Curious about data and visual communication.",
      offered: ["Data Science", "Python Programming"],
      wanted: ["UI/UX Design"],
      availability: "Weekends",
      sample: true,
    },
  ];
  const seed = () => ({
    students: JSON.parse(JSON.stringify(samples)),
    exchanges: [],
  });
  function category(skill) {
    let s = norm(skill);
    if (
      /python|javascript|coding|program|web|software|data|develop|java|html|css|code|security|\bai\b/.test(
        s,
      )
    )
      return "Technology";
    if (/graphic|design|figma|art|ui|ux|photo|video|edit|illustrat/.test(s))
      return "Creative";
    if (/market|business|finance|sales/.test(s)) return "Business";
    if (/speak|language|writ|communicat|teach/.test(s)) return "Communication";
    return "Other";
  }
  function match(a, b) {
    const intersect = (xs, ys) =>
      xs.filter((x) => ys.some((y) => skillsMatch(x, y)));
    let give = intersect(a.offered, b.wanted),
      get = intersect(b.offered, a.wanted),
      both = give.length && get.length,
      score = both ? 100 : give.length || get.length ? 50 : 0,
      categories = [
        ...new Set(a.offered.concat(a.wanted).map(category)),
      ].filter(
        (c) =>
          c !== "Other" && b.offered.concat(b.wanted).map(category).includes(c),
      );
    let availability =
      !!a.availability &&
      !!b.availability &&
      (a.availability === b.availability ||
        a.availability === "Flexible" ||
        b.availability === "Flexible");
    return { give, get, score, categories, availability };
  }
  function ranked(a, students) {
    return students
      .filter((b) => b.id !== a.id)
      .map((b) => ({ student: b, ...match(a, b) }))
      .filter((x) => x.score || x.categories.length || x.availability)
      .sort(
        (x, y) =>
          y.score - x.score ||
          y.categories.length - x.categories.length ||
          Number(y.availability) - Number(x.availability) ||
          x.student.name.localeCompare(y.student.name),
      );
  }
  function circles(current, students) {
    const a = students.find((s) => s.id === current);
    if (!a) return [];
    let out = [];
    const teaches = (mentor, learner) =>
      mentor.offered.find((x) =>
        learner.wanted.some((y) => skillsMatch(x, y)),
      );
    for (const b of students) {
      if (b.id === a.id) continue;
      for (const c of students) {
        if (c.id === a.id || c.id === b.id) continue;
        let ab = teaches(b, a),
          bc = teaches(c, b),
          ca = teaches(a, c);
        if (ab && bc && ca) out.push({ a: a.id, b: b.id, c: c.id, ab, bc, ca });
      }
    }
    return out.slice(0, 5);
  }
  const uid = () =>
    globalThis.crypto && globalThis.crypto.randomUUID
      ? globalThis.crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
  function validateProfile(v) {
    const p = {
      name: clean(v.name, 100),
      department: clean(v.department, 100),
      bio: clean(v.bio, 150),
      offered: uniq(v.offered),
      wanted: uniq(v.wanted),
      availability: clean(v.availability, 40),
    };
    if (!p.name || !p.department || !p.offered.length || !p.wanted.length)
      throw Error(
        "Add a name, department, and at least one skill to each list.",
      );
    if (p.offered.some(x => p.wanted.some(y => skillsMatch(x, y))))
      throw Error("A skill cannot be both taught and learned. Remove it from one list.");
    if (
      ![
        "Flexible",
        "Weekday mornings",
        "Weekday afternoons",
        "Weekday evenings",
        "Weekends",
      ].includes(p.availability)
    )
      throw Error("Choose an availability.");
    return p;
  }
  function apply(db, action, p) {
    if (!db || !Array.isArray(db.students) || !Array.isArray(db.exchanges))
      throw Error("Invalid demo data.");
    if (action === "reset") return { db: seed(), result: { ok: true } };
    if (action === "createProfile") {
      const s = { id: uid(), ...validateProfile(p), sample: false };
      db.students.push(s);
      return { db, result: s };
    }
    if (action === "editProfile") {
      let s = db.students.find((x) => x.id === p.id);
      if (!s) throw Error("Profile not found.");
      Object.assign(s, validateProfile(p));
      return { db, result: s };
    }
    if (action === "send") {
      let a = db.students.find((x) => x.id === p.from),
        b = db.students.find((x) => x.id === p.to);
      if (!a || !b || a.id === b.id)
        throw Error("Choose two different profiles.");
      if (
        db.exchanges.filter((x) => x.from === a.id && x.status === "pending")
          .length >= 5
      )
        throw Error("You can have up to five outgoing pending requests.");
      if (
        db.exchanges.some(
          (x) =>
            ["pending", "accepted"].includes(x.status) &&
            ((x.from === a.id && x.to === b.id) ||
              (x.to === a.id && x.from === b.id)),
        )
      )
        throw Error("An active request already exists.");
      let x = {
        id: uid(),
        from: a.id,
        to: b.id,
        status: "pending",
        createdAt: new Date().toISOString(),
        note: "",
      };
      db.exchanges.unshift(x);
      return { db, result: x };
    }
    let x = db.exchanges.find((x) => x.id === p.id);
    if (!x) throw Error("Exchange not found.");
    let participant = [x.from, x.to].includes(p.actor);
    if (action === "courseStart") {
      if (x.status !== "accepted" || !participant)
        throw Error("Only accepted exchange participants can start a roadmap.");
      let mentor = db.students.find((s) => s.id === p.mentor),
        learner = db.students.find((s) => s.id === p.learner),
        skill = clean(p.skill, 50);
      if (
        !mentor ||
        !learner ||
        mentor.id === learner.id ||
        ![x.from, x.to].includes(mentor.id) ||
        ![x.from, x.to].includes(learner.id) ||
        !mentor.offered.some((k) => skillsMatch(k, skill))
      )
        throw Error("Choose a skill offered by a participant.");
      x.courses = x.courses || [];
      let course = x.courses.find(
        (c) =>
          c.mentor === mentor.id &&
          c.learner === learner.id &&
          skillsMatch(c.skill, skill),
      );
      if (!course) {
        let weeks = Engine.syllabus(skill);
        if (!weeks.length)
          weeks = Array.from({ length: 12 }, (_, i) => ({
            id: "week-" + (i + 1),
            title: "Week " + (i + 1) + " — " + skill,
            description: "",
            done: false,
          }));
        course = {
          id: uid(),
          mentor: mentor.id,
          learner: learner.id,
          skill,
          weeks,
          note: "",
          approvals: [],
          agreedAt: null,
          customized: false,
          passed: { easy: false, medium: false, hard: false },
        };
        x.courses.push(course);
      }
      return { db, result: course };
    }
    if (
      ["courseEdit", "courseProgress", "courseAgree", "quizSubmit"].includes(
        action,
      )
    ) {
      if (x.status !== "accepted" || !participant)
        throw Error(
          "Only accepted exchange participants can update a roadmap.",
        );
      let course = (x.courses || []).find((c) => c.id === p.courseId);
      if (!course) throw Error("Roadmap not found.");
      if (action === "courseEdit") {
        if (
          !Array.isArray(p.weeks) ||
          p.weeks.length < 1 ||
          p.weeks.length > 24
        )
          throw Error("Keep between 1 and 24 modules.");
        let ids = new Set();
        let weeks = p.weeks.map((w) => {
          let id = clean(w.id, 80) || uid(),
            title = clean(w.title, 100),
            description = clean(w.description, 300);
          if (!title || ids.has(id))
            throw Error("Every module needs a title and a unique ID.");
          ids.add(id);
          let old = course.weeks.find((o) => o.id === id);
          return { id, title, description, done: !!old?.done };
        });
        course.weeks = weeks;
        course.note = clean(p.note, 300);
        course.customized = true;
        course.approvals = [];
        course.agreedAt = null;
      }
      if (action === "courseProgress") {
        let week = course.weeks.find((w) => w.id === p.weekId);
        if (!week) throw Error("Module not found.");
        week.done = !!p.done;
      }
      if (action === "courseAgree") {
        course.approvals = course.approvals || [];
        if (!course.approvals.includes(p.actor)) course.approvals.push(p.actor);
        if (course.approvals.length === 2)
          course.agreedAt = new Date().toISOString();
      }
      if (action === "quizSubmit") {
        if (p.actor !== course.learner)
          throw Error("Switch to the learner profile to submit.");
        let tier = String(p.tier),
          levels = ["easy", "medium", "hard"],
          i = levels.indexOf(tier);
        if (i < 0 || (i > 0 && !course.passed[levels[i - 1]]))
          throw Error("Pass the previous checkpoint first.");
        let q = Engine.quiz(course.skill, tier);
        if (q.length !== 5)
          throw Error("No curated quiz is available for this skill.");
        if (
          !Array.isArray(p.answers) ||
          p.answers.length !== 5 ||
          p.answers.some((a) => !Number.isInteger(a) || a < 0 || a > 3)
        )
          throw Error("Answer all five questions.");
        let score = q.reduce(
          (n, v, j) => n + (v.answerIndex === p.answers[j] ? 1 : 0),
          0,
        );
        if (score >= 3) course.passed[tier] = true;
        return { db, result: { course, score, passed: score >= 3 } };
      }
      return { db, result: course };
    }
    if (action === "respond") {
      if (
        x.status !== "pending" ||
        x.to !== p.actor ||
        !["accepted", "rejected"].includes(p.status)
      )
        throw Error(
          "Only the recipient can accept or reject a pending request.",
        );
      x.status = p.status;
    } else if (action === "note") {
      if (x.status !== "accepted" || !participant)
        throw Error("Notes are available on accepted exchanges only.");
      x.note = clean(p.note, 300);
    } else if (action === "complete") {
      if (x.status !== "accepted" || !participant)
        throw Error("Only participants can complete an accepted exchange.");
      let rating = Number(p.rating),
        hours = Number(p.hours);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5)
        throw Error("Choose a rating from 1 to 5.");
      if (!Number.isFinite(hours) || hours < 0.25 || hours > 24)
        throw Error("Enter hours taught between 0.25 and 24.");
      Object.assign(x, {
        status: "completed",
        rating,
        hours,
        completedBy: p.actor,
        completedAt: new Date().toISOString(),
      });
    } else throw Error("Unknown action.");
    return { db, result: x };
  }
  return { seed, category, match, ranked, circles, apply, norm, uniq, normalizeSkill, skillsMatch };
});
