const $ = (s) => document.querySelector(s),
  E = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const C = window.SkillCore,
  KEY = "skillswap-au-v3-demo";
let db = C.seed(),
  page = "home",
  current =
    localStorage.getItem("skillswap-au-v3-user") ||
    localStorage.getItem("skillswap-v2-user") ||
    "sample-1",
  search = "",
  category = "All",
  tab = "all",
  editing = null,
  draft = { offered: [], wanted: [] },
  completeId = "",
  roadmapFor = "";
const me = () => db.students.find((s) => s.id === current);
const initials = (s) =>
  s.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase())
    .join("");
const avatar = (s, i = 0) =>
  `<span class="avatar c${i % 4}">${E(initials(s))}</span>`;
const chips = (arr, c = "") =>
  `<div class="chips">${arr.map((x) => `<span class="chip ${c}">${E(x)}</span>`).join("")}</div>`;
async function request(url, opts = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  let data = await res.json();
  if (!res.ok) throw Error(data.error || "Request failed.");
  return data;
}
async function load() {
  let data = await request("/api/state");
  try {
    const raw =
      localStorage.getItem(KEY) || localStorage.getItem("skillswap-v2-demo");
    const saved = JSON.parse(raw);
    db =
      saved && Array.isArray(saved.students) && Array.isArray(saved.exchanges)
        ? saved
        : data.state;
    if (raw && !localStorage.getItem(KEY))
      localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    db = data.state;
  }
  // Normalize legacy saved profiles and course labels as they are loaded.
  for (const student of db.students) {
    student.offered = C.uniq(student.offered);
    student.wanted = C.uniq(student.wanted);
  }
  for (const exchange of db.exchanges)
    for (const course of exchange.courses || []) course.skill = C.normalizeSkill(course.skill);
  if (!db.students.some((s) => s.id === current)) {
    current = db.students[0]?.id || "";
    localStorage.setItem("skillswap-au-v3-user", current);
  }
  render();
}
async function act(action, data = {}) {
  let result = C.apply(structuredClone(db), action, data);
  localStorage.setItem(KEY, JSON.stringify(result.db));
  db = result.db;
  render();
  return result.result;
}
let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 3500);
}
const nav = [
  ["home", "⌂", "Overview"],
  ["explore", "⌕", "Explore skills"],
  ["matches", "⇄", "Your matches"],
  ["requests", "▤", "Exchanges"],
  ["profile", "○", "My profile"],
];
function shell(content) {
  return `<div class="shell"><aside class="sidebar"><div class="brand"><svg viewBox="0 0 44 44" width="40" height="40" role="img" aria-label="SkillSwap logo"><rect x="3" y="5" width="27" height="25" rx="7" fill="#4F46E5"/><path d="m10 15-3 3 3 3m7-6 3 3-3 3m-2-7-2 8" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="m23 5 4 3-4 3" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="17" width="27" height="22" rx="7" fill="#10B981" stroke="white" stroke-width="1.5"/><path d="m24 31 3-8 5 5-8 3Zm3-8 3-2 4 4-2 3m-8 3 3-3m-9 6-3-3 3-3" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg> Skill<em>Swap</em></div><div><div class="nav-label">YOUR SPACE</div><nav class="nav" aria-label="Main navigation">${nav.map(([k, i, n]) => `<button data-page="${k}" class="${page === k ? "active" : ""}" ${page === k ? 'aria-current="page"' : ""}><span class="nav-icon" aria-hidden="true">${i}</span>${n}</button>`).join("")}</nav></div><div class="side-bottom"><strong>Knowledge is better shared.</strong>Teach what you know. Learn what you love.</div></aside><main class="main"><header class="topbar"><div class="topbar-greeting">${avatar(me())}<div><strong>${E(me().name)}</strong><span>${E(me().department)} · ${E(me().availability)}</span></div></div><div class="top-right"><div class="persona-pill"><span class="persona-dot" aria-hidden="true"></span><label class="switch-label" for="user-select">Demo persona:</label><select class="select-user" id="user-select" aria-label="Judge mode: switch active profile">${db.students.map((s) => `<option value="${E(s.id)}" ${s.id === current ? "selected" : ""}>${E(s.name)}</option>`).join("")}</select><button class="toolbar-reset" data-action="reset">↺ Reset</button></div><button class="toolbar-create" data-action="create">+ Profile</button></div></header><div class="content">${content}<p class="footer-note">Sample profiles are fictional demo presets; changes save locally in this browser (use demo data only).</p></div></main></div>`;
}
function hours(id) {
  return db.exchanges
    .filter((x) => x.status === "completed" && x.completedBy === id)
    .reduce((n, x) => n + (Number(x.hours) || 0), 0);
}
function card(s, i = 0, details = false) {
  const m = C.match(me(), s),
    active = db.exchanges.some(
      (x) =>
        ["pending", "accepted"].includes(x.status) &&
        ((x.from === current && x.to === s.id) ||
          (x.to === current && x.from === s.id)),
    );
  const reasons = [];
  if (m.give.length)
    reasons.push(
      `You teach ${m.give.join(", ")}; ${s.name} wants to learn it.`,
    );
  if (m.get.length)
    reasons.push(
      `${s.name} teaches ${m.get.join(", ")}; you want to learn it.`,
    );
  if (m.categories.length)
    reasons.push(`Shared interests: ${m.categories.join(", ")}.`);
  if (m.availability)
    reasons.push(
      `Compatible availability: ${me().availability} and ${s.availability}.`,
    );
  return `<article class="card"><div class="card-top">${avatar(s, i)}<div><div class="person-name">${E(s.name)} ${s.sample ? '<span class="badge">Sample</span>' : ""}</div><div class="sub">${E(s.department)} · ${E(s.availability)}</div></div></div>${details ? `<div class="match-banner">${m.score === 100 ? "You ⇄ Partner · 100% mutual match" : m.score === 50 ? "Partial skill match" : "Shared interests / availability"}</div><ul class="match-reasons">${reasons.map((x) => `<li>${E(x)}</li>`).join("")}</ul>` : ""}<div class="skill-label">Can teach</div>${chips(s.offered)}<div class="skill-label">Wants to learn</div>${chips(s.wanted, "wanted")}${hours(s.id) ? `<div class="hours-badge">✳ ${hours(s.id)} hours taught · self-reported</div>` : ""}<div class="card-footer"><span class="match-text">${m.score === 100 ? "✦ Mutual match" : m.score ? "✦ Skill overlap" : "Peer learner"}</span><button class="btn outline small" data-action="request" data-id="${E(s.id)}" ${active ? "disabled" : ""}>${active ? "Request active" : "Request exchange"} →</button></div>${details ? `<button class="btn text roadmap-link" data-roadmap="${E(s.id)}">✳ Preview 12-week roadmap →</button>` : ""}</article>`;
}
function home() {
  let others = db.students.filter((s) => s.id !== current),
    matches = others.filter((s) => C.match(me(), s).score === 100),
    mine = db.exchanges.filter((x) => x.from === current || x.to === current);
  return `${coachPanel()}<section class="hero"><div><div class="eyebrow">A community built on curiosity</div><h1>Give a skill.<br><span>Grow a skill.</span></h1><p>Exchange what you know for what you want to learn. Students helping students grow, together.</p><button class="btn light" data-page="explore">Explore skills ↗</button></div><div class="hero-art" aria-hidden="true"><div class="orbit"><div class="orbit-center">⇄</div><span class="orbit-label ol1">Learn something</span><span class="orbit-label ol2">Share a skill ✳</span></div></div></section><div class="stats"><div class="stat"><div class="stat-icon">✳</div><div><b>${others.length}</b><span>Students to meet</span></div></div><div class="stat"><div class="stat-icon">⇄</div><div><b>${matches.length}</b><span>Two-way matches</span></div></div><div class="stat"><div class="stat-icon">✓</div><div><b>${mine.filter((x) => x.status === "completed").length}</b><span>Completed exchanges</span></div></div></div><div class="intro"><div><div class="eyebrow">Find your people</div><h2>Meet the community</h2><p>A few students ready to exchange skills.</p></div><button class="btn text" data-page="explore">View all students →</button></div><div class="grid">${others
    .slice(0, 3)
    .map((s, i) => card(s, i))
    .join(
      "",
    )}</div>`;
}
function explore() {
  let list = db.students
    .filter((s) => s.id !== current)
    .filter(
      (s) =>
        [s.name, s.department, s.bio, ...s.offered, ...s.wanted]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        (category === "All" ||
          s.offered.some((x) => C.category(x) === category)),
    );
  return `<div class="page-head"><div><div class="eyebrow">Explore the community</div><h1>Find your next skill.</h1><p>Discover students who can teach what you want to learn.</p></div><span class="section-tag">${list.length} students found</span></div><div class="filters"><input id="search" class="input" type="search" placeholder="Search by skill, name or department…" aria-label="Search students and skills" value="${E(search)}"><select id="category" class="input" aria-label="Filter by skill category">${["All", "Technology", "Creative", "Business", "Communication", "Other"].map((x) => `<option ${category === x ? "selected" : ""} value="${x}">${x === "All" ? "All categories" : x}</option>`).join("")}</select></div>${list.length ? `<div class="grid">${list.map((s, i) => card(s, i)).join("")}</div>` : '<div class="empty"><strong>No students found</strong>Try another skill or category.<br><button class="btn outline small" data-action="reset-filters">Reset filters</button></div>'}`;
}
function matches() {
  const list = C.ranked(me(), db.students);
  return `<div class="page-head"><div><div class="eyebrow">Made for you</div><h1>Better together.</h1><p>Find students whose skills complement yours.</p></div><button class="btn outline" data-action="edit">Edit my skills</button></div><div class="banner"><strong>Why these matches?</strong> Two-way swaps come first, then partial overlaps. Shared categories and availability break ties. Common names and close typos are matched; check suggestions for accuracy.</div>${circleSection()}${list.length ? `<div class="grid">${list.map((x, i) => card(x.student, i, true)).join("")}</div>` : '<div class="empty"><strong>No matches yet</strong>Add more skills or explore the community.</div>'}`;
}
function requests() {
  let mine = db.exchanges.filter((x) => x.from === current || x.to === current),
    counts = {
      all: mine.length,
      pending: 0,
      accepted: 0,
      completed: 0,
      rejected: 0,
    };
  mine.forEach((x) => counts[x.status]++);
  let list = mine.filter((x) => tab === "all" || x.status === tab);
  return `<div class="page-head"><div><div class="eyebrow">Keep learning moving</div><h1>Your exchanges.</h1><p>Manage requests and track progress.</p></div><span class="hours-badge">✳ ${hours(current)} hours taught · self-reported</span></div><div class="stats">${[
    ["pending", "◷"],
    ["accepted", "⇄"],
    ["completed", "✓"],
  ]
    .map(
      ([t, i]) =>
        `<div class="stat"><div class="stat-icon">${i}</div><div><b>${counts[t]}</b><span>${t[0].toUpperCase() + t.slice(1)}</span></div></div>`,
    )
    .join(
      "",
    )}</div><div class="intro"><div><h2>Activity</h2><p>Your exchanges, all in one place.</p></div></div><div class="tabbar">${Object.keys(
    counts,
  )
    .map(
      (t) =>
        `<button data-tab="${t}" class="${tab === t ? "active" : ""}">${t[0].toUpperCase() + t.slice(1)} (${counts[t]})</button>`,
    )
    .join("")}</div>${
    list.length
      ? `<div class="request-list">${list
          .map((x, i) => {
            let other = db.students.find(
              (s) => s.id === (x.from === current ? x.to : x.from),
            );
            if (!other) return "";
            let incoming = x.to === current;
            return `<article class="card exchange-card"><div class="request"><div class="request-left">${avatar(other, i)}<div><div class="person-name">${E(other.name)} ${other.sample ? '<span class="badge">Sample</span>' : ""}</div><div class="sub">${incoming ? "Received from" : "Sent to"} ${E(other.name)} · ${new Date(x.createdAt).toLocaleDateString()}</div></div></div><div class="request-actions"><span class="status ${E(x.status)}">${E(x.status[0].toUpperCase() + x.status.slice(1))}</span>${x.status === "pending" && incoming ? `<button class="btn small" data-update="accepted" data-id="${E(x.id)}">Accept</button><button class="btn small danger" data-update="rejected" data-id="${E(x.id)}">Reject</button>` : ""}${x.status === "accepted" ? `<button class="btn small outline" data-course="${E(x.id)}">12-week roadmap</button><button class="btn small outline" data-complete="${E(x.id)}">Mark complete</button>` : ""}</div></div>${x.status === "accepted" ? (x.courses || []).filter(c => c.mentor === current && c.learner === other.id).map(c => `<button class="btn outline small roadmap-link" data-review-course="${E(x.id)}" data-course-id="${E(c.id)}">Review ${E(other.name)}’s ${E(c.skill)} track →</button>`).join("") : ""}${x.status === "accepted" ? `<form class="note-form" data-id="${E(x.id)}"><label for="note-${E(x.id)}">Shared message or schedule note</label><div class="note-row"><input id="note-${E(x.id)}" class="input" name="note" maxlength="300" value="${E(x.note || "")}" placeholder="e.g. Saturday at 3 pm in the library"><button class="btn small outline">Save note</button></div></form>` : ""}${x.status === "completed" ? `<p class="profile-note">${E(db.students.find((s) => s.id === x.completedBy)?.name || "A participant")} reported ${E(x.hours)} hours taught and rated their partner ${E(x.rating)} / 5.</p>` : ""}${completeId === x.id && x.status === "accepted" ? `<form class="complete-form" data-id="${E(x.id)}"><strong>Complete this exchange</strong><p class="hint">Your rating is for your partner; hours are self-reported hours you taught.</p><div class="complete-fields"><div class="field"><label for="rating-${E(x.id)}">Partner rating</label><select class="input" id="rating-${E(x.id)}" name="rating" required><option value="">Choose 1–5</option>${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} ${n === 1 ? "star" : "stars"}</option>`).join("")}</select></div><div class="field"><label for="hours-${E(x.id)}">Your hours taught</label><input class="input" id="hours-${E(x.id)}" name="hours" type="number" min="0.25" max="24" step="0.25" required placeholder="e.g. 1"></div><button class="btn small">Confirm completion</button></div></form>` : ""}</article>`;
          })
          .join("")}</div>`
      : '<div class="empty"><strong>No exchanges here yet</strong>Explore the community and send a request.</div>'
  }`;
}
function profilePage() {
  let s = me();
  return `<div class="page-head"><div><div class="eyebrow">Your learning identity</div><h1>My profile.</h1><p>The skills you share open doors to new ones.</p></div><button class="btn outline" data-action="edit">Edit profile</button></div>${s.sample ? '<div class="banner warn"><strong>Sample profile.</strong> Create your own or switch profiles above to try both sides of an exchange.</div>' : ""}<div class="two-col"><div class="card"><div class="card-top">${avatar(s)}<div><div class="person-name">${E(s.name)}</div><div class="sub">${E(s.department)} · ${E(s.availability)}</div></div></div><p>${E(s.bio || "No introduction yet.")}</p><div class="skill-label">Skills I can teach</div>${chips(s.offered)}<div class="skill-label">Skills I want to learn</div>${chips(s.wanted, "wanted")}<div class="hours-badge">✳ ${hours(s.id)} hours taught · self-reported</div>${badgePanel(s.id)}</div><div class="card"><div class="eyebrow">Your profile, your possibilities</div><h2>Every skill has value.</h2><p class="profile-note">Use the same skill names as other students to find the best matches.</p><button class="btn outline" data-page="matches">See my matches →</button></div></div>`;
}
const availability = [
  "Flexible",
  "Weekday mornings",
  "Weekday afternoons",
  "Weekday evenings",
  "Weekends",
];
function editableChips(type) {
  return `<div class="chips edit-chips">${draft[type].map((x, i) => `<span class="chip ${type === "wanted" ? "wanted" : ""}">${E(x)} <button type="button" class="chip-remove" data-remove="${type}" data-index="${i}" aria-label="Remove ${E(x)}">×</button></span>`).join("")}</div>`;
}
function formPage() {
  let s = editing ? db.students.find((x) => x.id === editing) : null;
  return `<div class="page-head"><div><div class="eyebrow">Introduce yourself</div><h1>${s ? "Edit your profile." : "Start sharing skills."}</h1><p>Tell the community what you can teach and what you want to learn.</p></div></div><div class="card form-card"><div id="form-error" aria-live="polite"></div><form id="profile-form"><div class="form-grid"><div class="field"><label for="name">Your name *</label><input class="input" id="name" name="name" required maxlength="100" value="${E(s?.name || "")}" placeholder="e.g. Ammar Khan"></div><div class="field"><label for="department">Department *</label><input class="input" id="department" name="department" required maxlength="100" value="${E(s?.department || "")}" placeholder="e.g. Computer Science"></div><div class="field full"><label for="bio">A little about you</label><textarea class="input" id="bio" name="bio" maxlength="150" placeholder="What do you love learning?">${E(s?.bio || "")}</textarea></div><div class="field full"><label for="availability">Availability</label><select class="input" id="availability" name="availability">${availability.map((a) => `<option ${a === (s?.availability || "Flexible") ? "selected" : ""}>${a}</option>`).join("")}</select></div>${["offered", "wanted"].map((type) => `<div class="field full"><label for="${type}">${type === "offered" ? "Skills you can teach" : "Skills you want to learn"} *</label><div class="tag-entry"><input class="input skill-input" id="${type}" data-kind="${type}" maxlength="150" list="skill-suggestions" placeholder="Type a skill"><button class="btn outline small" type="button" data-add="${type}">Add skill</button></div><div id="chips-${type}">${editableChips(type)}</div><p class="hint">Add multiple skills using Enter, comma, or the Add skill button.</p></div>`).join("")}</div><datalist id="skill-suggestions">${C.uniq([...window.SkillEngine.skills, ...db.students.flatMap(s => [...s.offered, ...s.wanted])]).map(x => `<option value="${E(x)}"></option>`).join("")}</datalist><div class="form-actions"><button class="btn" type="submit">${s ? "Save changes" : "Create profile"} →</button><button class="btn outline" type="button" data-page="profile">Cancel</button></div></form></div>`;
}
const Eng = window.SkillEngine;
let coachIndex = 0,
  coachPinned = false;
let activeExchange = "",
  planDirection = "auto",
  planSkill = "",
  editDraft = null,
  agreementNote = "",
  quizOpen = false,
  quizTier = "easy",
  quizReview = null;
let coachCacheKey = "", coachCache = [];
function coachDeck() {
  const profile = me();
  const key = JSON.stringify([profile.id, profile.offered, profile.wanted]);
  if (key === coachCacheKey) return coachCache;
  const groups = [
    ...me().offered.map(skill => ({skill, role: "mentor"})),
    ...me().wanted.map(skill => ({skill, role: "learner"}))
  ].map(group => ({...group, tips: Eng.coach(group.skill,group.role)}));
  const tips = [];
  for (let i=0; i<Math.max(0,...groups.map(g=>g.tips.length)); i++) {
    for (const group of groups) if(group.tips[i]) tips.push({text:group.tips[i],skill:group.skill,role:group.role,custom:!Eng.resolve(group.skill)});
  }
  coachCacheKey = key;
  coachCache = tips;
  return tips;
}
let coachElapsed = 0, coachLastTick = 0;
const coachReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function coachDots(total) {
  const count=Math.min(5,total), active=Math.floor(coachIndex*count/total);
  return Array.from({length:count},(_,i)=>`<button type="button" class="coach-dot ${i===active?'active':''}" data-coach-index="${Math.ceil(i*total/count)}" aria-label="Jump to group ${i+1} of ${count}" ${i===active?'aria-current="true"':''}><span></span></button>`).join("");
}
function coachPanel() {
  const tips = coachDeck();
  if (coachIndex >= tips.length) coachIndex = 0;
  const item = tips[coachIndex], label = item ? `${item.role === "mentor" ? "💡 Teaching" : "🚀 Learning"} · ${item.skill}` : "Your skills";
  return `<section class="coach-panel" aria-label="Daily coach" tabindex="0" aria-describedby="coach-help"><div class="coach-header"><div class="coach-title"><div class="eyebrow" id="coach-eyebrow">${item?.custom ? "Custom skill · smart coaching mode" : "Daily coach · curated locally"}</div><h2>One useful idea, right now.</h2></div><button class="btn outline small coach-pin" data-coach="pin" aria-pressed="${coachPinned}">${coachPinned ? "Unpin tip ✓" : "Pin tip"}</button></div><p id="coach-help" class="sr-only">Tips change automatically. Use left and right arrow keys or swipe to browse. Pin to pause.</p><div class="coach-tip" id="coach-tip"><span class="coach-context">${E(label)}</span><span id="coach-tip-text">${E(item?.text || "Add a skill to get coaching tips.")}</span></div><div class="coach-bottom"><div class="coach-progress" aria-label="Choose a coaching tip group">${coachDots(tips.length)}</div><span class="coach-count">${tips.length ? `${coachIndex+1} / ${tips.length}` : "No tips"}</span><div class="coach-actions"><button class="btn text" data-coach="copy" ${tips.length ? "" : "disabled"}>Copy</button></div></div></section>`;
}
function updateCoachTip() {
  const tips=coachDeck(), text=$("#coach-tip-text"), tip=$("#coach-tip");
  if (!text || !tips.length) return;
  coachIndex=(coachIndex+tips.length)%tips.length;
  const item=tips[coachIndex]; text.textContent=item.text;
  $(".coach-context").textContent=`${item.role === "mentor" ? "💡 Teaching" : "🚀 Learning"} · ${item.skill}`;
  $("#coach-eyebrow").textContent=item.custom ? "Custom skill · smart coaching mode" : "Daily coach · curated locally";
  $(".coach-count").textContent=`${coachIndex+1} / ${tips.length}`;
  const current=Math.floor(coachIndex*Math.min(5,tips.length)/tips.length);
  document.querySelectorAll("[data-coach-index]").forEach((el,i)=>{el.classList.toggle("active",i===current);if(i===current)el.setAttribute("aria-current","true");else el.removeAttribute("aria-current");});
  tip.classList.remove("tip-animate"); void tip.offsetWidth; tip.classList.add("tip-animate");
  coachElapsed=0;
}
// A monotonic clock keeps the progress indicator and rotation in sync, including pauses.
function coachTick(now) {
  const delta = coachLastTick ? Math.min(now - coachLastTick, 250) : 0;
  coachLastTick = now;
  const panel = $(".coach-panel"), active = panel && page === "home" && !coachPinned && !coachReducedMotion.matches && !document.hidden && !panel.matches(":hover") && !panel.contains(document.activeElement);
  if (active && coachDeck().length) {
    coachElapsed += delta;
    if (coachElapsed >= 8000) { coachIndex = (coachIndex + 1) % coachDeck().length; updateCoachTip(); }
  }
  const bar = $(".coach-dot.active span");
  if(bar) bar.style.transform = `scaleX(${Math.min(1,coachElapsed/8000)})`;
  requestAnimationFrame(coachTick);
}
requestAnimationFrame(coachTick);
function circleSection() {
  let found = C.circles(current, db.students);
  if (!found.length) return "";
  return `<section class="circle-panel"><div class="eyebrow">A different way to learn</div><h2>Three-way skill circles</h2><p class="hint">A discovery suggestion, not a group request. Arrange each exchange individually.</p>${found
    .map((c) => {
      let a = db.students.find((s) => s.id === c.a),
        b = db.students.find((s) => s.id === c.b),
        d = db.students.find((s) => s.id === c.c);
      return `<div class="circle-route"><strong>${E(b.name)}</strong> teaches ${E(c.ab)} to <strong>${E(a.name)}</strong> · <strong>${E(d.name)}</strong> teaches ${E(c.bc)} to <strong>${E(b.name)}</strong> · <strong>${E(a.name)}</strong> teaches ${E(c.ca)} to <strong>${E(d.name)}</strong></div>`;
    })
    .join("")}</section>`;
}
function allCourses() {
  return db.exchanges.flatMap((x) => x.courses || []);
}
function badgesFor(id) {
  return allCourses()
    .filter((c) => c.learner === id)
    .flatMap((c) =>
      [
        ["easy", "Bronze foundational"],
        ["medium", "Silver applied"],
        ["hard", "Gold mastery"],
      ]
        .filter(([tier]) => c.passed?.[tier])
        .map(([, level]) => ({ skill: c.skill, level })),
    );
}
function mentorCount(id) {
  return new Set(
    allCourses()
      .filter(
        (c) => c.mentor === id && Object.values(c.passed || {}).some(Boolean),
      )
      .map((c) => c.learner),
  ).size;
}
function badgePanel(id) {
  let bs = badgesFor(id),
    count = mentorCount(id);
  return `<div class="badge-panel"><div class="skill-label">Learning checkpoints · self-assessed</div>${bs.length ? `<div class="chips">${bs.map((b) => `<span class="chip">${E(b.level)} · ${E(b.skill)}</span>`).join("")}</div>` : '<p class="hint">No checkpoint badges yet.</p>'}<p class="hint">${count} ${count === 1 ? "learner" : "learners"} mentored · demo, self-assessed</p></div>`;
}
function courseContext() {
  const partner = db.students.find((s) => s.id === roadmapFor);
  if (!partner) return null;
  const overlap = (offers, wants) => offers.filter(x => wants.some(y => C.skillsMatch(x,y)));
  const learn = overlap(partner.offered, me().wanted), teach = overlap(me().offered, partner.wanted);
  const teaching = planDirection === "teach" || (!learn.length && !!teach.length);
  const mentor = teaching ? me() : partner, learner = teaching ? partner : me();
  let opts = teaching ? teach : learn;
  if (!opts.length) opts = mentor.offered;
  // Existing partner tracks remain reviewable even if profiles later change.
  if (planDirection === "teach" && planSkill && !opts.some(x=>C.skillsMatch(x,planSkill))) opts = [...opts, planSkill];
  if (!opts.some(x=>C.skillsMatch(x,planSkill))) planSkill = opts[0] || "";
  const exchange = db.exchanges.find(x=>x.id===activeExchange && x.status==="accepted");
  const course = exchange?.courses?.find(c=>c.mentor===mentor.id && c.learner===learner.id && C.skillsMatch(c.skill,planSkill));
  return {partner,mentor,learner,exchange,course,opts};
}
function coursePage() {
  const ctx = courseContext();
  if (!ctx) return '<div class="empty">Student not found.</div>';
  let { partner, mentor, learner, exchange, course, opts } = ctx,
    supported = !!Eng.resolve(planSkill),
    weeks = course ? course.weeks : Eng.syllabus(planSkill),
    done = weeks.filter((w) => w.done).length,
    pct = weeks.length ? Math.round((done / weeks.length) * 100) : 0,
    agreed = course?.customized && course?.agreedAt;
  return `<div class="page-head"><div><div class="eyebrow">Learn with intention</div><h1>Your 12-week roadmap.</h1><p>Plan, practice and review with ${E(partner.name)}.</p></div><button class="btn outline" data-page="${exchange ? "requests" : "matches"}">← Back</button></div><div class="banner">${exchange ? "This roadmap is shared only inside this browser demo. Alternate short teaching sessions so both partners make progress." : "Preview only. Accept an exchange to save progress, customize, or submit checkpoints."}</div><div class="card form-card course-picker"><div class="hours-badge">🎓 ${mentor.id === current ? "Partner’s Learning Track · Mentor: You" : `Your Learning Track · Mentor: ${E(partner.name)}`}</div>${opts.length > 1 ? `<div class="field"><label for="plan-skill">Skill taught by ${E(mentor.name)}</label><select class="input" id="plan-skill">${opts.map((x) => `<option value="${E(x)}" ${C.skillsMatch(x, planSkill) ? "selected" : ""}>${E(x)}</option>`).join("")}</select></div>` : `<p><strong>Skill:</strong> ${E(planSkill || "No matching skill")}</p>`}<p class="hint">Mentor: ${E(mentor.name)} · Learner: ${E(learner.name)} · Skill: ${E(planSkill)}</p>${!supported ? '<p class="hint">No curated content for this exact skill. In an accepted exchange, create a blank outline and write your own modules; quizzes are unavailable.</p>' : ""}${exchange && !course ? '<button class="btn" data-learning="start">Start this roadmap →</button>' : ""}</div>
${
  course || (!exchange && supported)
    ? `<section class="card form-card roadmap-result"><div class="course-head"><div><div class="eyebrow">${E(planSkill)} · ${course ? "active roadmap" : "preview"}</div><h2>Foundations to capstone</h2></div>${course ? `<strong>${pct}% complete</strong>` : ""}</div>${course ? `<div class="progress-track" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div><div class="agreement-row">${agreed ? `<span class="hours-badge">Customized &amp; agreed ✓ · ${E(new Date(course.agreedAt).toLocaleString())}</span><span class="hint">Demo confirmation, not identity-verified.</span>` : course.customized ? `<span class="hint">${(course.approvals || []).length} of 2 participants agreed to this version.</span>${!(course.approvals || []).includes(current) ? '<button class="btn outline small" data-learning="agree">Agree to syllabus</button>' : ""}` : '<span class="hint">Customize first, then both participants can agree.</span>'}</div>${course.note ? `<p class="agreement-note"><strong>Mutual agreement note:</strong> ${E(course.note)}</p>` : ""}<div class="course-actions"><button class="btn outline small" data-learning="edit">${editDraft ? "Cancel editing" : "✎ Customize syllabus together"}</button><button class="btn outline small" data-learning="quiz">Checkpoint tests</button></div>` : `<button class="btn outline small" data-learning="quiz">Preview checkpoint tests</button>`}
${editDraft ? editorMarkup() : weeksMarkup(weeks, !!course)}</section>`
    : !supported && !exchange
      ? '<div class="empty"><strong>No curated syllabus for this skill yet.</strong> Start an accepted exchange to create your own outline.</div>'
      : ""
}${quizOpen ? quizMarkup(ctx) : ""}`;
}
function weeksMarkup(weeks, interactive) {
  return `<div class="months">${[0, 1, 2]
    .map((m) => {
      let segment = weeks.slice(m * 4, m === 2 ? undefined : (m + 1) * 4);
      if (!segment.length) return "";
      return `<section class="month"><div class="eyebrow">Month ${m + 1} · ${m === 0 ? "Foundations & core mechanics" : m === 1 ? "Applied workflows" : "Capstone & review"}</div>${segment.map((w, j) => `<div class="week"><div class="week-num">${m * 4 + j + 1}</div><div class="week-content"><strong>${E(w.title)}</strong><p>${E(w.description || "Add a specific exercise in Customize syllabus.")}</p></div>${interactive ? `<label class="week-check"><input type="checkbox" data-week="${E(w.id)}" ${w.done ? "checked" : ""} aria-label="Mark ${E(w.title)} complete"><span class="sr-only">Complete</span></label>` : ""}</div>`).join("")}</section>`;
    })
    .join("")}</div>`;
}
function editorMarkup() {
  return `<form id="syllabus-form" class="syllabus-editor"><h3>Customize syllabus together</h3><p class="hint">Saving clears previous confirmations. Both demo participants can agree to the revised version.</p><div id="edit-modules">${editDraft.map((w, i) => `<div class="edit-module" data-index="${i}"><div class="edit-module-top"><strong>Module ${i + 1}</strong><div><button type="button" class="btn outline small" data-move="up" data-index="${i}" aria-label="Move module ${i + 1} up">↑</button> <button type="button" class="btn outline small" data-move="down" data-index="${i}" aria-label="Move module ${i + 1} down">↓</button> <button type="button" class="btn danger small" data-remove-module="${i}">Remove</button></div></div><label class="hint" for="title-${i}">Title</label><input class="input" id="title-${i}" name="title" maxlength="100" required value="${E(w.title)}"><label class="hint" for="description-${i}">Specific exercise</label><textarea class="input" id="description-${i}" name="description" maxlength="300">${E(w.description)}</textarea></div>`).join("")}</div><button type="button" class="btn outline small" data-learning="add-module">+ Add custom milestone</button><div class="field agreement-field"><label for="agreement-note">Mutual agreement note</label><textarea class="input" id="agreement-note" maxlength="300" placeholder="e.g. Focus on FastAPI in month two">${E(agreementNote)}</textarea></div><div class="form-actions"><button class="btn" type="submit">Save syllabus changes</button><button class="btn outline" type="button" data-learning="edit">Cancel</button></div></form>`;
}
function syncEditor() {
  document.querySelectorAll(".edit-module").forEach((el, i) => {
    editDraft[i].title = el.querySelector("[name=title]").value;
    editDraft[i].description = el.querySelector("[name=description]").value;
  });
  agreementNote = $("#agreement-note")?.value || "";
}
function quizMarkup(ctx) {
  let { course, learner } = ctx,
    questions = Eng.quiz(planSkill, quizTier),
    levels = ["easy", "medium", "hard"],
    idx = levels.indexOf(quizTier),
    locked = !!course && idx > 0 && !course.passed[levels[idx - 1]],
    canSubmit = !!course && current === learner.id && !locked,
    score = quizReview && quizReview.tier === quizTier ? quizReview : null;
  return `<div class="modal-overlay"><section class="quiz-modal" role="dialog" aria-modal="true" aria-labelledby="quiz-title"><div class="quiz-top"><div><div class="eyebrow">Checkpoint · self-assessed</div><h2 id="quiz-title">${E(planSkill)} checkpoint</h2></div><button class="btn outline small" data-learning="close-quiz" aria-label="Close checkpoint">Close</button></div><p class="hint">Inspect all tiers. Pass at least 3 of 5 to unlock the next. These are practice checks, not identity verification.</p><div class="tabbar">${levels.map((t) => `<button class="${quizTier === t ? "active" : ""}" data-quiz-tier="${t}">${t[0].toUpperCase() + t.slice(1)} ${course?.passed?.[t] ? "✓" : ""}</button>`).join("")}</div>${!questions.length ? '<div class="empty"><strong>No curated quiz for this skill.</strong> Choose a supported skill.</div>' : `<p class="hint">${!course ? "Preview only; accept an exchange and start a roadmap to submit." : locked ? "Preview only; pass the previous tier to unlock." : current !== learner.id ? "Switch to the learner profile to submit." : "Ready to submit as the learner."}</p>${score ? `<div class="banner"><strong>${score.correct} / 5 · ${score.passed ? "Passed" : "Not passed yet"}</strong> ${score.passed ? "Checkpoint badge recorded locally." : "Review the explanations and try again."}</div>` : ""}<form id="quiz-form">${questions.map((q, i) => `<fieldset class="question"><legend>${i + 1}. ${E(q.question)}</legend>${q.options.map((o, j) => `<label class="quiz-option"><input type="radio" name="q${i}" value="${j}" ${score && score.answers[i] === j ? "checked" : ""} ${score ? "disabled" : "required"}> <span>${E(o)}</span></label>`).join("")}${score ? `<div class="answer-feedback"><strong>${score.answers[i] === q.answerIndex ? "Correct" : "Review"}:</strong> ${E(q.options[q.answerIndex])}. ${E(q.explanation)}</div>` : ""}</fieldset>`).join("")}${score ? `<button type="button" class="btn outline" data-learning="retry">Try again</button> ${score.passed && idx < 2 ? `<button type="button" class="btn" data-quiz-tier="${levels[idx + 1]}">Next: ${levels[idx + 1][0].toUpperCase() + levels[idx + 1].slice(1)} →</button>` : ""}` : `<button class="btn" type="submit" ${canSubmit ? "" : "disabled"}>Submit checkpoint</button>`}</form>`}</section></div>`;
}

function render() {
  let views = {
    home,
    explore,
    matches,
    requests,
    profile: profilePage,
    form: formPage,
    roadmap: coursePage,
  };
  if (!me()) {
    $("#app").innerHTML =
      '<div class="empty">No profiles available. Reset the demo.</div>';
    return;
  }
  $("#app").innerHTML = shell((views[page] || home)());
}
function addSkill(type) {
  let input = $("#" + type),
    list = input.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  const other = type === "offered" ? "wanted" : "offered";
  const incoming = C.uniq(list);
  if (incoming.some(x => draft[other].some(y => C.skillsMatch(x, y))))
    throw Error("A skill cannot be both taught and learned. Remove it from one list.");
  draft[type] = C.uniq([...draft[type], ...incoming]);
  input.value = "";
  $("#chips-" + type).innerHTML = editableChips(type);
}
function setPage(p) {
  page = p;
  completeId = "";
  render();
  window.scrollTo(0, 0);
}
document.addEventListener("click", async (e) => {
  let el = e.target.closest("button");
  if (!el) return;
  try {
    if (el.dataset.page) setPage(el.dataset.page);
    else if (el.dataset.action === "reset-filters") { search = ""; category = "All"; render(); }
    else if (el.dataset.tab) {
      tab = el.dataset.tab;
      render();
    } else if (el.dataset.add) addSkill(el.dataset.add);
    else if (el.dataset.remove) {
      draft[el.dataset.remove].splice(Number(el.dataset.index), 1);
      $("#chips-" + el.dataset.remove).innerHTML = editableChips(
        el.dataset.remove,
      );
    } else if (el.dataset.roadmap) {
      roadmapFor = el.dataset.roadmap;
      activeExchange = "";
      planDirection = "auto";
      planSkill = "";
      editDraft = null;
      quizOpen = false;
      quizReview = null;
      setPage("roadmap");
    } else if (el.dataset.complete) {
      completeId =
        completeId === el.dataset.complete ? "" : el.dataset.complete;
      render();
    } else if (el.dataset.action === "create") {
      editing = null;
      draft = { offered: [], wanted: [] };
      setPage("form");
    } else if (el.dataset.action === "edit") {
      editing = current;
      draft = { offered: [...me().offered], wanted: [...me().wanted] };
      setPage("form");
    } else if (el.dataset.action === "reset") {
      if (!window.confirm("Reset this browser’s demo profiles and exchanges?"))
        return;
      await act("reset");
      current = "sample-1";
      localStorage.setItem("skillswap-au-v3-user", current);
      page = "home";
      tab = "all";
      coachIndex = 0; coachPinned = false; coachElapsed = 0;
      render();
      toast("Demo reset.");
    } else if (el.dataset.action === "request") {
      el.disabled = true;
      await act("send", { from: current, to: el.dataset.id });
      toast("Exchange request sent.");
    } else if (el.dataset.update) {
      await act("respond", {
        id: el.dataset.id,
        actor: current,
        status: el.dataset.update,
      });
      toast("Exchange updated.");
    }
  } catch (err) {
    toast(err.message);
    el.disabled = false;
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "user-select") {
    current = e.target.value;
    localStorage.setItem("skillswap-au-v3-user", current);
    editDraft = null;
    quizOpen = false;
    quizReview = null;
    coachIndex = 0;
    coachElapsed = 0;
    if (page === "form" || page === "roadmap") page = "profile";
    render();
  } else if (e.target.id === "category") {
    category = e.target.value;
    render();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "search") {
    const pos = e.target.selectionStart;
    search = e.target.value;
    render();
    let next = $("#search");
    next.focus();
    next.setSelectionRange(pos, pos);
  }
});
document.addEventListener("keydown", (e) => {
  if (
    e.target.classList.contains("skill-input") &&
    (e.key === "Enter" || e.key === ",")
  ) {
    e.preventDefault();
    try { addSkill(e.target.dataset.kind); } catch (err) { toast(err.message); }
  }
});
document.addEventListener("submit", async (e) => {
  let form = e.target;
  e.preventDefault();
  try {
    if (form.id === "profile-form") {
      addSkill("offered");
      addSkill("wanted");
      let data = Object.fromEntries(new FormData(form).entries());
      Object.assign(data, { offered: draft.offered, wanted: draft.wanted });
      let result = await act(
        editing ? "editProfile" : "createProfile",
        editing ? { ...data, id: editing } : data,
      );
      current = result.id;
      localStorage.setItem("skillswap-au-v3-user", current);
      editing = null;
      page = "profile";
      render();
      toast("Profile saved.");
    } else if (form.classList.contains("note-form")) {
      await act("note", {
        id: form.dataset.id,
        actor: current,
        note: new FormData(form).get("note"),
      });
      toast("Note saved.");
    } else if (form.classList.contains("complete-form")) {
      let data = Object.fromEntries(new FormData(form).entries());
      await act("complete", { ...data, id: form.dataset.id, actor: current });
      completeId = "";
      render();
      toast("Exchange completed.");
    }
  } catch (err) {
    if (form.id === "profile-form")
      $("#form-error").innerHTML = `<div class="error">${E(err.message)}</div>`;
    else toast(err.message);
  }
});
load().catch((err) => {
  $("#app").innerHTML =
    `<div class="empty"><strong>Could not load SkillSwap.</strong>${E(err.message)} <button class="btn outline" onclick="location.reload()">Retry</button></div>`;
});
document.addEventListener("click", async (e) => {
  const el = e.target.closest("button");
  if (!el) return;
  try {
    if (el.dataset.coachIndex !== undefined) {
      coachIndex = Number(el.dataset.coachIndex); updateCoachTip(); return;
    }
    if (el.dataset.coach) {
      let a = el.dataset.coach;
      if (a === "copy") {
        try {
          const text = coachDeck()[coachIndex]?.text;
          if (!navigator.clipboard?.writeText) throw Error("Clipboard unavailable");
          await navigator.clipboard.writeText(text); toast("Tip copied.");
        } catch { toast("Could not copy. Select the tip and copy it manually."); }
        return;
      }
      if (a === "pin") coachPinned = !coachPinned;
      coachElapsed = 0;
      render();
      return;
    }
    if (el.dataset.reviewCourse) {
      const x = db.exchanges.find(x => x.id === el.dataset.reviewCourse);
      const c = x?.courses?.find(c => c.id === el.dataset.courseId && c.mentor === current);
      if (!x || !c) return;
      activeExchange = x.id; roadmapFor = c.learner; planDirection = "teach"; planSkill = c.skill;
      editDraft = null; quizOpen = false; quizReview = null; setPage("roadmap"); return;
    }
    if (el.dataset.course) {
      let x = db.exchanges.find((x) => x.id === el.dataset.course);
      if (!x) return;
      activeExchange = x.id;
      roadmapFor = x.from === current ? x.to : x.from;
      planDirection = "auto";
      planSkill = "";
      editDraft = null;
      quizOpen = false;
      quizReview = null;
      setPage("roadmap");
      return;
    }
    if (el.dataset.quizTier) {
      quizTier = el.dataset.quizTier;
      quizReview = null;
      render();
      setTimeout(() => $(".quiz-modal button")?.focus(), 0);
      return;
    }
    if (el.dataset.move || el.dataset.removeModule !== undefined) {
      syncEditor();
      let i = Number(el.dataset.index ?? el.dataset.removeModule);
      if (el.dataset.move) {
        let j = el.dataset.move === "up" ? i - 1 : i + 1;
        if (j >= 0 && j < editDraft.length)
          [editDraft[i], editDraft[j]] = [editDraft[j], editDraft[i]];
      } else if (editDraft.length > 1) editDraft.splice(i, 1);
      else toast("Keep at least one module.");
      render();
      return;
    }
    if (!el.dataset.learning) return;
    let action = el.dataset.learning,
      ctx = courseContext();
    if (action === "start") {
      await act("courseStart", {
        id: activeExchange,
        actor: current,
        mentor: ctx.mentor.id,
        learner: ctx.learner.id,
        skill: planSkill,
      });
      toast("Roadmap started.");
    } else if (action === "edit") {
      if (editDraft) {
        editDraft = null;
      } else {
        editDraft = structuredClone(ctx.course.weeks);
        agreementNote = ctx.course.note || "";
      }
      render();
    } else if (action === "add-module") {
      syncEditor();
      if (editDraft.length >= 24) {
        toast("A roadmap can contain up to 24 modules.");
        return;
      }
      editDraft.push({
        id:
          "custom-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        title: "New milestone",
        description: "",
        done: false,
      });
      render();
    } else if (action === "agree") {
      await act("courseAgree", {
        id: activeExchange,
        actor: current,
        courseId: ctx.course.id,
      });
      toast("Agreement recorded in this demo.");
    } else if (action === "quiz") {
      quizOpen = true;
      quizReview = null;
      quizTier = ctx.course?.passed?.medium
        ? "hard"
        : ctx.course?.passed?.easy
          ? "medium"
          : "easy";
      render();
      setTimeout(() => $(".quiz-modal button")?.focus(), 0);
    } else if (action === "close-quiz") {
      quizOpen = false;
      quizReview = null;
      render();
      setTimeout(
        () => document.querySelector('[data-learning="quiz"]')?.focus(),
        0,
      );
    } else if (action === "retry") {
      quizReview = null;
      render();
    }
  } catch (err) {
    toast(err.message);
  }
});
document.addEventListener("change", async (e) => {
  try {
    if (e.target.id === "plan-skill") {
      planSkill = e.target.value;
      editDraft = null;
      quizOpen = false;
      quizReview = null;
      render();
    } else if (e.target.dataset.week) {
      const ctx = courseContext();
      await act("courseProgress", {
        id: activeExchange,
        actor: current,
        courseId: ctx.course.id,
        weekId: e.target.dataset.week,
        done: e.target.checked,
      });
    }
  } catch (err) {
    toast(err.message);
  }
});
document.addEventListener("submit", async (e) => {
  let form = e.target;
  if (form.id !== "syllabus-form" && form.id !== "quiz-form") return;
  e.preventDefault();
  try {
    const ctx = courseContext();
    if (form.id === "syllabus-form") {
      syncEditor();
      await act("courseEdit", {
        id: activeExchange,
        actor: current,
        courseId: ctx.course.id,
        weeks: editDraft,
        note: agreementNote,
      });
      editDraft = null;
      render();
      toast("Syllabus saved. Both partners can agree to this version.");
    } else {
      let f = new FormData(form),
        answers = Array.from({ length: 5 }, (_, i) => f.get("q" + i));
      if (answers.some((x) => x === null))
        throw Error("Answer all five questions.");
      answers = answers.map(Number);
      let result = await act("quizSubmit", {
        id: activeExchange,
        actor: current,
        courseId: ctx.course.id,
        tier: quizTier,
        answers,
      });
      quizReview = {
        tier: quizTier,
        correct: result.score,
        passed: result.passed,
        answers,
      };
      render();
      setTimeout(() => $(".quiz-modal button")?.focus(), 0);
    }
  } catch (err) {
    toast(err.message);
  }
});
document.addEventListener("keydown", (e) => {
  if (!quizOpen) return;
  if (e.key === "Escape") {
    quizOpen = false;
    quizReview = null;
    render();
    setTimeout(
      () => document.querySelector('[data-learning="quiz"]')?.focus(),
      0,
    );
    return;
  }
  if (e.key === "Tab") {
    let els = [
      ...document.querySelectorAll(
        ".quiz-modal button:not([disabled]),.quiz-modal input:not([disabled])",
      ),
    ];
    if (!els.length) return;
    let first = els[0],
      last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// Close checkpoint when its backdrop is clicked.
document.addEventListener("click", e => {
  if (quizOpen && e.target.classList.contains("modal-overlay")) {
    quizOpen = false; quizReview = null; render();
    document.querySelector('[data-learning="quiz"]')?.focus();
  }
});

// Browse the sliding coach without extra visible navigation buttons.
document.addEventListener("keydown", e => {
  if (e.target.classList?.contains("coach-panel") && ["ArrowLeft","ArrowRight"].includes(e.key)) {
    e.preventDefault(); coachIndex += e.key === "ArrowRight" ? 1 : -1; updateCoachTip();
  }
});
let coachSwipe = null;
document.addEventListener("touchstart", e => { if(e.target.closest(".coach-tip") && e.touches.length===1) coachSwipe={x:e.touches[0].clientX,y:e.touches[0].clientY}; }, {passive:true});
document.addEventListener("touchend", e => {
  if(!coachSwipe || !e.changedTouches.length)return; const dx=e.changedTouches[0].clientX-coachSwipe.x, dy=e.changedTouches[0].clientY-coachSwipe.y; coachSwipe=null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4){coachIndex += dx<0 ? 1 : -1; updateCoachTip();}
}, {passive:true});
