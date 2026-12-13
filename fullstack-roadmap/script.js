// ---------------------------------------------------------------
// Pace options: the timeline is NOT fixed. Weeks scale with pace.
// ---------------------------------------------------------------
const PACES = {
  fast:    { label: "Fast",    mult: 0.7, hours: "4-5 h/day", note: "Holidays or gap time" },
  steady:  { label: "Steady",  mult: 1,   hours: "2-3 h/day", note: "Alongside college" },
  relaxed: { label: "Relaxed", mult: 1.4, hours: "1-2 h/day", note: "Busy semester" }
};

// ---------------------------------------------------------------
// Content. "w" = base weeks at the Steady pace.
// ---------------------------------------------------------------
const PHASES = [
  {
    id: "frontend", num: 1, title: "Foundations & Frontend",
    goal: "Learn to build and style everything a user sees and touches.",
    color: "#0aa5b8", ink: "#07707f",
    roadmap: [
      { name: "Computer & Internet Fundamentals", w: 0.5, def: "Super easy and super important. Know how a computer and the internet work before you learn any language." },
      { name: "HTML", w: 1, def: "Your first language. It is a markup language, not a programming language. It gives a web page its structure." },
      { name: "CSS", w: 2, def: "Changes how your website looks. Turns a plain page into a good-looking one." },
      { name: "Responsive Design", w: 1, def: "Makes your website look right on every screen size, from phones to laptops." },
      { name: "JavaScript", w: 3, def: "The language that adds interactions and animations to your website. This is the language you need to learn." },
      { name: "DOM & Events", w: 1.5, def: "How you use JavaScript on a web page: change elements and react to clicks and other actions." },
      { name: "Async JavaScript", w: 1, def: "Fetching data from someone else's site without freezing your own. Your server keeps running while it waits." },
      { name: "APIs", w: 1, def: "A way to get data (not a web page) from another service and show it on your own page." },
      { name: "Git & GitHub", w: 1, def: "Essential for working in any company, and a must for remote jobs. Also builds your GitHub presence." },
      { name: "NPM & Tooling", w: 0.5, def: "Like a Play Store for code. Download code others already wrote and use it in your project." },
      { name: "TypeScript", w: 1, def: "The big brother of JavaScript. Very similar, learn it after JavaScript." },
      { name: "React", w: 2.5, def: "Essential for front-end jobs. Builds your screens and keeps pages from getting slow." }
    ],
    advice: [
      "Don't try to finish the roadmap. Live it: code every topic and build something small after each one.",
      "Learn in order. HTML and CSS first, JavaScript properly, then TypeScript and React. React on weak JavaScript only makes things harder.",
      "Pick one course or playlist per topic and finish it before you open a second one.",
      "Type the code yourself. Copy-paste teaches you nothing, and you will feel it in interviews."
    ],
    practice: [
      "Rebuild one section of a real website every week (navbar, hero, pricing cards) with only HTML and CSS.",
      "Solve 3 small JavaScript problems a day for a month: arrays, strings, objects, loops.",
      "Do a DOM mini-challenge every few days: counter, tabs, modal, dark mode toggle.",
      "Fetch data from one free public API each week and show it on a page.",
      "Commit to GitHub on every day you code, even for a small change."
    ],
    projects: [
      { name: "Personal Portfolio v1", desc: "Fully responsive site in plain HTML and CSS with About, Projects and Contact sections.", tags: ["HTML", "CSS", "Responsive"] },
      { name: "Weather & To-Do Dashboard", desc: "Add, edit and delete tasks, plus live weather from a public API. Saves data in localStorage.", tags: ["JavaScript", "DOM", "APIs"] },
      { name: "Movie Search App", desc: "React + TypeScript app with search, filters and a favourites list using a movie API.", tags: ["React", "TypeScript", "Git"] }
    ],
    beyond: [
      "Create your GitHub profile with a profile README, and push every project with a proper README and screenshots.",
      "Set up your LinkedIn profile with a clear headline and one line about what you are learning.",
      "Write one short post a week about what you learned. Explaining is how you find what you don't know yet.",
      "Practise explaining a concept out loud in simple English for 5 minutes. Interviews are spoken."
    ]
  },
  {
    id: "backend", num: 2, title: "Backend & Databases",
    goal: "Learn what happens behind the screen: servers, APIs and where data lives.",
    color: "#1fa05a", ink: "#11713f",
    roadmap: [
      { name: "Backend", w: 3, def: "The work behind the scenes. A download button, a like counter or saving to a database all need a backend." },
      { name: "REST APIs", w: 2, def: "Build your backend once, and your website, mobile app, smartwatch or any device can fetch data from it." },
      { name: "SQL", w: 2, def: "A relational database language where data lives in tables. Most companies use it." },
      { name: "MongoDB", w: 1, def: "A non-relational database. Instead of tables you work with objects and key-value pairs." }
    ],
    advice: [
      "Understand the request and response cycle before any framework. Everything else sits on top of it.",
      "Build your backend once and let every client use it: web, mobile, even a smartwatch.",
      "Think in tables and relations on paper first, then write the SQL.",
      "Use SQL and MongoDB in one small project each so you feel the difference yourself."
    ],
    practice: [
      "Build every endpoint with all four operations: create, read, update, delete. Test each in Postman or Thunder Client.",
      "Solve 30 SQL problems: SELECT, WHERE, JOIN, GROUP BY.",
      "Validate every input and return proper status codes (200, 201, 400, 404, 500).",
      "Redo the same small API once with SQL and once with MongoDB."
    ],
    projects: [
      { name: "Notes API", desc: "REST API with full CRUD and a simple React frontend that talks to it.", tags: ["Node", "Express", "MongoDB"] },
      { name: "Library Records System", desc: "Relational database design with tables, joins and a small admin UI.", tags: ["SQL", "REST"] },
      { name: "Expense Tracker (Full-Stack)", desc: "React frontend, Express backend and a database. Your first real full-stack app.", tags: ["React", "Express", "Database"] }
    ],
    beyond: [
      "Write an API README or Postman collection for each backend. Good docs make a project look professional.",
      "Read other people's code on GitHub for 20 minutes a day and notice how they organise folders.",
      "Join one developer community (Discord or LinkedIn group) and answer one question a week.",
      "Start DSA lightly: 30 minutes, 3 days a week. Arrays and strings first."
    ]
  },
  {
    id: "industry", num: 3, title: "Essential Industry Skills",
    goal: "The things that separate a demo project from a real product.",
    color: "#e59a0a", ink: "#8a5a00",
    roadmap: [
      { name: "Authentication & Security", w: 2, def: "Login, register, logout, and deciding which user can open which pages. Security covers authentication and authorization." },
      { name: "File Uploads", w: 0.5, def: "Letting users upload files to your app." },
      { name: "Payments", w: 1, def: "Handling payments inside your app." },
      { name: "Testing", w: 1, def: "Test your app so that when you launch or deploy it, it is truly useful for users." },
      { name: "Performance", w: 1, def: "Don't take it lightly. A laggy app means no one will use it." },
      { name: "Accessibility", w: 0.5, def: "Think about different devices and different users. Design with empathy, because a user is also a customer." }
    ],
    advice: [
      "This is the part most beginners skip, and it is exactly what companies look for. Don't skip it.",
      "Never store a plain-text password. Learn hashing before you build login.",
      "Testing, performance and accessibility feel boring until the day your app breaks in front of a user.",
      "Treat every user as a customer, not just a user."
    ],
    practice: [
      "Add login, register, logout and protected routes to your Expense Tracker.",
      "Write 10 tests for one of your APIs.",
      "Run Lighthouse on your portfolio and fix issues until performance and accessibility score 90+.",
      "Use your site with only the keyboard for 10 minutes, then on a phone with slow internet."
    ],
    projects: [
      { name: "E-commerce Lite", desc: "Products, cart, login, image upload and a payment in test mode.", tags: ["Auth", "Uploads", "Payments"] },
      { name: "Audit & Fix", desc: "Test, speed-test and accessibility-audit your own best project, then publish a before and after write-up.", tags: ["Testing", "Performance", "A11y"] }
    ],
    beyond: [
      "Join your first hackathon. Online is fine. The goal is to ship something with a team in 24 to 48 hours.",
      "Message 5 people a week on LinkedIn: seniors, alumni, other students. Ask a real question, not for a job.",
      "Make your first open-source contribution. Even a documentation fix counts.",
      "Keep posting. Share one thing you fixed or learned every week."
    ]
  },
  {
    id: "deploy", num: 4, title: "Deployment & Scaling",
    goal: "Ship it, keep it running, and learn how big systems stay up.",
    color: "#d4309f", ink: "#9c1a73",
    roadmap: [
      { name: "Deployment", w: 1, def: "Taking your website live on the internet. Docker is a part of it." },
      { name: "Docker", w: 1, def: "A part of deployment that you need to learn. It helps run your app the same way everywhere." },
      { name: "CI/CD Pipelines", w: 1, def: "Push changes and deploy them again and again while your site stays live." },
      { name: "Caching", w: 0.5, def: "The first load takes time, the second is instant. That speed-up is caching." },
      { name: "Queues", w: 0.5, def: "Listed in the roadmap between Caching and System Design. The video only names it." },
      { name: "System Design", w: 1, def: "How Hotstar handles India vs Pakistan and a small match at the same time. Also called architecture." },
      { name: "AI Integration", w: 1, def: "Every company will ask for AI sooner or later. Learn how to add it to your apps." }
    ],
    advice: [
      "Deploy early, even before it is perfect. A live link beats a perfect folder on your laptop.",
      "Docker is a part of deployment. Deploy the normal way once, then containerise.",
      "System design is a way of thinking. One case a week is enough, like how Hotstar serves a huge match and a small one together.",
      "Add AI as a feature, not as the whole project: chat, summaries or smart search."
    ],
    practice: [
      "Deploy three of your old projects and keep their links alive.",
      "Write a Dockerfile for your backend and run it on your machine.",
      "Set up GitHub Actions to run your tests on every push.",
      "Add caching to one slow endpoint and measure the time before and after.",
      "Draw one system design diagram on paper every week."
    ],
    projects: [
      { name: "Capstone: Full-Stack Product", desc: "Auth, database, file upload, test-mode payments, an AI feature, Docker, CI/CD and a live URL.", tags: ["Full-Stack", "Docker", "CI/CD"] },
      { name: "AI Assistant Feature", desc: "Add an AI chat or summariser to one of your existing projects using an AI API.", tags: ["AI Integration", "APIs"] }
    ],
    beyond: [
      "Record a 2 minute demo video of your capstone and post it on LinkedIn.",
      "Write a README with an architecture diagram, the tech stack and how to run it.",
      "Start applying for internships in the last two weeks of this phase.",
      "Ask one senior developer to review your code and your resume."
    ]
  },
  {
    id: "launch", num: 5, title: "Launch: Portfolio, Interviews & Internship",
    goal: "Turn everything you built into an internship or a job.",
    color: "#6b4fe0", ink: "#4a31b8",
    roadmap: [
      { name: "Portfolio v2", w: 1, def: "Rebuild your portfolio with your 3 best projects, live links and a short case study for each." },
      { name: "Resume & LinkedIn", w: 0.5, def: "One page, projects first, numbers wherever you can. Keep LinkedIn in sync with it." },
      { name: "Interview Prep", w: 1.5, def: "JavaScript, React, SQL, REST and basic system design questions, answered out loud." },
      { name: "Apply & Network", w: 1, def: "Apply every week, track it in a sheet, and ask for referrals from people you have been talking to." }
    ],
    advice: [
      "Start applying before you feel ready. You will never feel completely ready.",
      "Treat every rejection as feedback. Ask what you could improve and then improve it.",
      "Keep building while you apply. A recent commit is a good signal to recruiters."
    ],
    practice: [
      "Do 2 mock interviews with a friend, or record yourself answering alone.",
      "Explain each project in 2 minutes: the problem, your solution, what was hard.",
      "Solve 2 DSA problems a day.",
      "Apply to 5 internships a week and track them in a sheet."
    ],
    projects: [
      { name: "Portfolio v2 with Case Studies", desc: "Your 3 best projects with live links, screenshots, tech stack and what you learned.", tags: ["Portfolio", "Writing"] },
      { name: "Open-Source Contribution", desc: "One accepted pull request to a real project, however small.", tags: ["Git", "Open Source"] }
    ],
    beyond: [
      "Ask for referrals from the people you have been talking to. Referrals beat cold applications.",
      "Keep joining hackathons. They get you noticed and give you stories for interviews.",
      "Update LinkedIn with your capstone and keep posting weekly.",
      "Pick one topic from this roadmap and go deeper. Depth makes you stand out."
    ]
  }
];

const RULES = [
  { t: "Live it, don't just finish it", d: "Your goal is not to tick off the roadmap. Code it, build with it and make things you can show." },
  { t: "Build while you learn", d: "After every topic, build one small thing. Reading alone will not make you a developer." },
  { t: "Order matters", d: "HTML and CSS, then JavaScript, then TypeScript and React. Skipping steps costs you more time later." },
  { t: "Consistency beats intensity", d: "Two focused hours every day beat a ten hour binge once a week. Protect the habit." },
  { t: "Ship early", d: "Deploy your projects and share the links. A live app is worth more than a perfect folder." },
  { t: "Be visible", d: "GitHub, LinkedIn, hackathons and networking are part of the job search, not extras." }
];

const GROUPS = [
  { key: "roadmap",  label: "Roadmap",       intro: "Hover a skill for a quick definition. Times scale with the pace you picked." },
  { key: "practice", label: "Practice",      intro: "Small, repeatable exercises. Do these alongside the roadmap, not after it." },
  { key: "projects", label: "Projects",      intro: "Build these in order. Each one should end up on GitHub with a README." },
  { key: "beyond",   label: "Beyond Coding", intro: "What helps you get hired besides writing code." },
  { key: "advice",   label: "Advice",        intro: "" }
];

const STORAGE_KEY = "fs-origami-roadmap-v1";

// ---------------------------------------------------------------
// Persistence (storage can be blocked, so everything is wrapped)
// ---------------------------------------------------------------
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      return { done: s.done || {}, pace: PACES[s.pace] ? s.pace : "steady" };
    }
  } catch (e) { /* ignore */ }
  return { done: {}, pace: "steady" };
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
let state = loadState();

// ---------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function fmtWeeks(w) {
  let v = Math.max(0.5, Math.round(w * 2) / 2);
  const whole = Math.floor(v);
  const half = v - whole ? "½" : "";
  return (whole === 0 ? "" : whole) + half;
}
function mult() { return PACES[state.pace].mult; }

function schedule() {
  let cursor = 1;
  return PHASES.map((p) => {
    const base = p.roadmap.reduce((a, s) => a + s.w, 0);
    const weeks = Math.max(1, Math.round(base * mult()));
    const out = { id: p.id, start: cursor, end: cursor + weeks - 1, weeks };
    cursor += weeks;
    return out;
  });
}
function itemKey(phase, group, name) { return phase.id + "|" + group + "|" + name; }
function itemsOf(phase) {
  const list = [];
  phase.roadmap.forEach((s) => list.push(itemKey(phase, "roadmap", s.name)));
  phase.practice.forEach((s) => list.push(itemKey(phase, "practice", s)));
  phase.projects.forEach((s) => list.push(itemKey(phase, "projects", s.name)));
  phase.beyond.forEach((s) => list.push(itemKey(phase, "beyond", s)));
  return list;
}
function groupKeys(phase, group) {
  if (group === "roadmap") return phase.roadmap.map((s) => itemKey(phase, group, s.name));
  if (group === "projects") return phase.projects.map((s) => itemKey(phase, group, s.name));
  return phase[group].map((s) => itemKey(phase, group, s));
}

// ---------------------------------------------------------------
// Global tooltip (fixed, so paper clipping never cuts it off)
// ---------------------------------------------------------------
const tip = el("div", "tip");
tip.setAttribute("role", "tooltip");
document.body.appendChild(tip);
let tipTimer;

function showTip(target) {
  const def = target.dataset.def;
  if (!def) return;
  tip.textContent = "";
  tip.append(el("strong", "", target.dataset.name + ": "), document.createTextNode(def));
  tip.style.setProperty("--accent", target.dataset.accent);
  tip.classList.add("on");
  const r = target.getBoundingClientRect();
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  let left = r.left + r.width / 2 - w / 2;
  left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = r.top - h - 10;
  if (top < 8) top = r.bottom + 10;
  tip.style.left = left + "px";
  tip.style.top = top + "px";
}
function hideTip() { tip.classList.remove("on"); }
window.addEventListener("scroll", hideTip, { passive: true });

// ---------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------
function styleVars(node, p) {
  node.style.setProperty("--accent", p.color);
  node.style.setProperty("--ink-accent", p.ink);
}

function buildPace() {
  const wrap = document.getElementById("paceButtons");
  Object.keys(PACES).forEach((k) => {
    const b = el("button", "pace-btn");
    b.type = "button";
    b.dataset.pace = k;
    b.append(document.createTextNode(PACES[k].label), el("small", "", PACES[k].hours + " · " + PACES[k].note));
    b.addEventListener("click", () => {
      state.pace = k;
      saveState();
      applyPace();
    });
    wrap.appendChild(b);
  });
}

function buildNav() {
  const nav = document.getElementById("phaseNav");
  const mk = (href, text, color) => {
    const a = el("a", "", text);
    a.href = href;
    if (color) a.style.setProperty("--accent", color);
    nav.appendChild(a);
  };
  mk("#rules", "Rules", "#ffd166");
  PHASES.forEach((p) => mk("#" + p.id, p.num + ". " + p.title.split(":")[0].split(" &")[0], p.color));
}

function buildGlance() {
  const g = document.getElementById("glance");
  PHASES.forEach((p) => {
    const a = el("a");
    a.href = "#" + p.id;
    const o = el("div", "origami tile");
    const paper = el("div", "paper");
    styleVars(o, p);
    paper.append(el("div", "n", String(p.num)), el("h3", "", p.title), el("div", "wk"));
    paper.lastChild.dataset.range = p.id;
    o.appendChild(paper);
    a.appendChild(o);
    g.appendChild(a);
  });
}

function buildRules() {
  const grid = document.getElementById("rulesGrid");
  RULES.forEach((r, i) => {
    const p = PHASES[i % PHASES.length];
    const o = el("div", "origami rule");
    styleVars(o, p);
    const paper = el("div", "paper");
    const h = el("h3");
    h.append(el("span", "", String(i + 1) + "."), document.createTextNode(r.t));
    paper.append(h, el("p", "", r.d));
    o.appendChild(paper);
    grid.appendChild(o);
  });
}

function makeItem(phase, group, name, opts) {
  const key = itemKey(phase, group, name);
  const li = el("li", "item" + (opts.project ? " project" : ""));
  const label = el("label");
  const input = el("input");
  input.type = "checkbox";
  input.checked = !!state.done[key];
  input.dataset.key = key;
  const box = el("span", "box");

  const text = el("span", "item-text" + (opts.plain ? " plain" : ""));
  if (opts.project) {
    text.append(el("strong", "", name), el("span", "d", opts.desc));
    const tags = el("span", "tags");
    opts.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
    text.appendChild(tags);
  } else {
    text.textContent = name;
  }
  label.append(input, box, text);

  if (opts.w !== undefined) {
    const t = el("span", "time");
    t.dataset.w = opts.w;
    label.appendChild(t);
  }
  li.appendChild(label);

  if (opts.def) {
    li.dataset.def = opts.def;
    li.dataset.name = name;
    li.dataset.accent = phase.color;
    li.addEventListener("mouseenter", () => showTip(li));
    li.addEventListener("mouseleave", hideTip);
    li.addEventListener("focusin", () => showTip(li));
    li.addEventListener("focusout", hideTip);
    li.addEventListener("touchstart", () => {
      showTip(li);
      clearTimeout(tipTimer);
      tipTimer = setTimeout(hideTip, 2500);
    }, { passive: true });
  }

  input.addEventListener("change", () => {
    if (input.checked) state.done[key] = true;
    else delete state.done[key];
    saveState();
    updateProgress();
  });
  return li;
}

function buildPanel(phase, g) {
  const panel = el("div", "panel");
  panel.id = phase.id + "-" + g.key;
  panel.setAttribute("role", "tabpanel");
  if (g.intro) panel.appendChild(el("p", "panel-intro", g.intro));

  if (g.key === "advice") {
    const ul = el("ul", "advice");
    phase.advice.forEach((a) => ul.appendChild(el("li", "", a)));
    panel.appendChild(ul);
    return panel;
  }

  if (g.key === "roadmap") {
    const ul = el("ul", "items");
    phase.roadmap.forEach((s) => ul.appendChild(makeItem(phase, "roadmap", s.name, { def: s.def, w: s.w })));
    panel.appendChild(ul);
  } else if (g.key === "projects") {
    const ul = el("ul", "projects");
    phase.projects.forEach((p) => ul.appendChild(makeItem(phase, "projects", p.name, { project: true, desc: p.desc, tags: p.tags })));
    panel.appendChild(ul);
  } else {
    const ul = el("ul", "items single");
    phase[g.key].forEach((s) => ul.appendChild(makeItem(phase, g.key, s, { plain: true })));
    panel.appendChild(ul);
  }
  return panel;
}

function buildPhases() {
  const root = document.getElementById("phases");
  root.appendChild(el("h2", "section-title", "The full roadmap"));

  PHASES.forEach((phase) => {
    const o = el("article", "origami phase");
    o.id = phase.id;
    styleVars(o, phase);
    const paper = el("div", "paper");

    const head = el("div", "phase-head");
    const titleBox = el("div");
    const chips = el("div", "chips");
    const range = el("span", "chip");
    range.dataset.range = phase.id;
    const dur = el("span", "chip soft");
    dur.dataset.dur = phase.id;
    chips.append(range, dur);
    titleBox.append(el("h2", "phase-title", phase.title), el("p", "phase-goal", phase.goal), chips);
    head.append(el("div", "phase-num", String(phase.num)), titleBox);

    const bar = el("div", "bar");
    const fill = el("div", "fill");
    fill.dataset.fill = phase.id;
    bar.appendChild(fill);

    const tabs = el("div", "tabs");
    tabs.setAttribute("role", "tablist");
    const panels = el("div", "panels");

    GROUPS.forEach((g, i) => {
      const btn = el("button", "tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", phase.id + "-" + g.key);
      btn.dataset.group = g.key;
      btn.append(document.createTextNode(g.label));
      if (g.key !== "advice") {
        const c = el("span", "count");
        c.dataset.count = phase.id + "|" + g.key;
        btn.appendChild(c);
      }
      tabs.appendChild(btn);

      const panel = buildPanel(phase, g);
      panel.hidden = i !== 0;
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      panels.appendChild(panel);

      btn.addEventListener("click", () => {
        tabs.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t === btn ? "true" : "false"));
        panels.querySelectorAll(".panel").forEach((p) => (p.hidden = p !== panel));
        hideTip();
      });
    });

    paper.append(head, bar, tabs, panels);
    o.appendChild(paper);
    root.appendChild(o);
  });
}

// ---------------------------------------------------------------
// Pace and progress
// ---------------------------------------------------------------
function applyPace() {
  document.querySelectorAll(".pace-btn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pace === state.pace ? "true" : "false"));

  const sched = schedule();
  const total = sched[sched.length - 1].end;
  const months = Math.round((total / 4.345) * 10) / 10;

  sched.forEach((s) => {
    const label = s.weeks === 1 ? "Week " + s.start : "Weeks " + s.start + "-" + s.end;
    document.querySelectorAll('[data-range="' + s.id + '"]').forEach((n) => (n.textContent = label));
    const d = document.querySelector('[data-dur="' + s.id + '"]');
    if (d) d.textContent = s.weeks + (s.weeks === 1 ? " week" : " weeks");
  });

  document.querySelectorAll(".time").forEach((t) => {
    t.textContent = "~" + fmtWeeks(parseFloat(t.dataset.w) * mult()) + " wk";
  });

  const sum = document.getElementById("summary");
  sum.textContent = "";
  [[String(total), "weeks in total"], ["~" + months, "months"], [PACES[state.pace].hours, "per day"]].forEach(([n, l]) => {
    const s = el("div", "stat");
    s.append(el("strong", "", n), el("span", "", l));
    sum.appendChild(s);
  });
}

function updateProgress() {
  let total = 0;
  let done = 0;

  PHASES.forEach((phase) => {
    const keys = itemsOf(phase);
    const d = keys.filter((k) => state.done[k]).length;
    total += keys.length;
    done += d;
    const pct = keys.length ? Math.round((d / keys.length) * 100) : 0;
    const f = document.querySelector('[data-fill="' + phase.id + '"]');
    if (f) f.style.width = pct + "%";

    GROUPS.forEach((g) => {
      if (g.key === "advice") return;
      const gk = groupKeys(phase, g.key);
      const gd = gk.filter((k) => state.done[k]).length;
      const c = document.querySelector('[data-count="' + phase.id + "|" + g.key + '"]');
      if (c) c.textContent = gd + "/" + gk.length;
    });
  });

  const overall = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("overallFill").style.width = overall + "%";
  document.getElementById("overallText").textContent = done + " / " + total + " (" + overall + "%)";
}

function setupReveal() {
  const cards = document.querySelectorAll(".phase");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });
  cards.forEach((c) => io.observe(c));
}

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all progress?")) return;
  state.done = {};
  saveState();
  document.querySelectorAll(".item input").forEach((i) => (i.checked = false));
  updateProgress();
});

// ---------------------------------------------------------------
buildPace();
buildNav();
buildGlance();
buildRules();
buildPhases();
applyPace();
updateProgress();
setupReveal();
