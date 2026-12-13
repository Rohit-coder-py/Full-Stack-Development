// ---------------------------------------------------------------
// Roadmap data
// ---------------------------------------------------------------
const PHASES = [
  {
    id: "frontend",
    title: "Foundations & Frontend",
    sub: "Build and style everything users see and touch.",
    accent: "#00e5ff",
    skills: [
      { name: "Computer & Internet Fundamentals", def: "Super easy and super important. Know how a computer and the internet work before you learn any language." },
      { name: "HTML", def: "Your first language. It is a markup language, not a programming language. It gives a web page its structure." },
      { name: "CSS", def: "Changes how your website looks. Turns a plain page into a good-looking one." },
      { name: "Responsive Design", def: "Makes your website look right on every screen size, from phones to laptops." },
      { name: "JavaScript", def: "The language that adds interactions and animations to your website. This is the language you need to learn." },
      { name: "DOM & Events", def: "How you use JavaScript on a web page: change elements and react to clicks and other actions." },
      { name: "Async JavaScript", def: "Fetching data from someone else's site without freezing your own. Your server keeps running while it waits." },
      { name: "APIs", def: "A way to get data (not a web page) from another service and show it on your own page." },
      { name: "Git & GitHub", def: "Essential for working in any company, and a must for remote jobs. Also builds your GitHub presence." },
      { name: "NPM & Tooling", def: "Like a Play Store for code. Download code others already wrote and use it in your project." },
      { name: "TypeScript", def: "The big brother of JavaScript. Very similar, learn it after JavaScript." },
      { name: "React", def: "Essential for front-end jobs. Builds your screens and keeps pages from getting slow." }
    ]
  },
  {
    id: "backend",
    title: "Backend & Databases",
    sub: "Servers, APIs and where your data lives.",
    accent: "#39ff88",
    skills: [
      { name: "Backend", def: "The work behind the scenes. A download button, a like counter or saving to a database all need a backend." },
      { name: "REST APIs", def: "Build your backend once, and your website, mobile app, smartwatch or any device can fetch data from it." },
      { name: "SQL", def: "A relational database language where data lives in tables. Most companies use it." },
      { name: "MongoDB", def: "A non-relational database. Instead of tables you work with objects and key-value pairs." }
    ]
  },
  {
    id: "industry",
    title: "Essential Industry Skills",
    sub: "What separates a demo project from a real product.",
    accent: "#ffb800",
    skills: [
      { name: "Authentication & Security", def: "Login, register, logout, and deciding which user can open which pages. Security covers authentication and authorization." },
      { name: "File Uploads", def: "Letting users upload files to your app." },
      { name: "Payments", def: "Handling payments inside your app." },
      { name: "Testing", def: "Test your app so that when you launch or deploy it, it is truly useful for users." },
      { name: "Performance", def: "Don't take it lightly. A laggy app means no one will use it." },
      { name: "Accessibility", def: "Think about different devices and different users. Design with empathy, because a user is also a customer." }
    ]
  },
  {
    id: "deploy",
    title: "Deployment & Scaling",
    sub: "Ship it, keep it running, make it grow.",
    accent: "#ff3df2",
    skills: [
      { name: "Deployment", def: "Taking your website live on the internet. Docker is a part of it." },
      { name: "Docker", def: "A part of deployment that you need to learn. It helps run your app the same way everywhere." },
      { name: "CI/CD Pipelines", def: "Push changes and deploy them again and again while your site stays live." },
      { name: "Caching", def: "The first load takes time, the second is instant. That speed-up is caching." },
      { name: "Queues", def: "Listed in the roadmap between Caching and System Design. The video only names it." },
      { name: "System Design", def: "How Hotstar handles India vs Pakistan and a small match at the same time. Also called architecture." },
      { name: "AI Integration", def: "Every company will ask for AI sooner or later. Learn how to add it to your apps." }
    ]
  }
];

const STORAGE_KEY = "fullstack-roadmap-progress-v2";

// ---------------------------------------------------------------
// Persistence (wrapped: storage can be blocked or unavailable)
// ---------------------------------------------------------------
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}
function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* ignore */ }
}

let progress = loadProgress();

// ---------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------
const timeline = document.getElementById("timeline");
const nav = document.getElementById("phaseNav");

function skillKey(phase, skill) {
  return phase.id + "::" + skill.name;
}

function render() {
  PHASES.forEach((phase, i) => {
    // nav pill
    const a = document.createElement("a");
    a.href = "#" + phase.id;
    a.textContent = (i + 1) + ". " + phase.title;
    a.style.setProperty("--accent", phase.accent);
    nav.appendChild(a);

    // phase card
    const section = document.createElement("section");
    section.className = "phase";
    section.id = phase.id;
    section.dataset.num = i + 1;
    section.style.setProperty("--accent", phase.accent);

    section.innerHTML = `
      <div class="phase-head">
        <div>
          <h2 class="phase-title">${phase.title}</h2>
          <p class="phase-sub">${phase.sub}</p>
        </div>
        <span class="phase-count" data-count="${phase.id}"></span>
      </div>
      <div class="bar phase-bar"><div class="fill" data-fill="${phase.id}"></div></div>
    `;

    const ul = document.createElement("ul");
    ul.className = "skills";

    phase.skills.forEach((skill) => {
      const key = skillKey(phase, skill);
      const li = document.createElement("li");
      li.className = "skill";

      const label = document.createElement("label");

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = !!progress[key];
      input.dataset.key = key;

      const box = document.createElement("span");
      box.className = "box";

      const text = document.createElement("span");
      text.className = "skill-text";
      text.innerHTML = `<span class="skill-name"></span>` +
        (skill.sub ? `<span class="skill-sub"></span>` : "");
      text.querySelector(".skill-name").textContent = skill.name;
      if (skill.sub) text.querySelector(".skill-sub").textContent = skill.sub;

      label.append(input, box, text);

      const tip = document.createElement("span");
      tip.className = "tip";
      tip.setAttribute("role", "tooltip");
      const strong = document.createElement("strong");
      strong.textContent = skill.name + ": ";
      tip.append(strong, document.createTextNode(skill.def));

      li.append(label, tip);
      ul.appendChild(li);

      input.addEventListener("change", () => {
        if (input.checked) progress[key] = true;
        else delete progress[key];
        saveProgress(progress);
        updateProgress();
      });

      // Touch devices: tapping also reveals the definition briefly
      li.addEventListener("touchstart", () => {
        document.querySelectorAll(".skill.show-tip").forEach((el) => el !== li && el.classList.remove("show-tip"));
        li.classList.add("show-tip");
        clearTimeout(li._t);
        li._t = setTimeout(() => li.classList.remove("show-tip"), 2500);
      }, { passive: true });
    });

    section.appendChild(ul);
    timeline.appendChild(section);
  });

  updateProgress();
  setupReveal();
}

// ---------------------------------------------------------------
// Progress bars
// ---------------------------------------------------------------
function updateProgress() {
  let total = 0;
  let done = 0;

  PHASES.forEach((phase) => {
    const t = phase.skills.length;
    const d = phase.skills.filter((s) => progress[skillKey(phase, s)]).length;
    total += t;
    done += d;

    const pct = t ? Math.round((d / t) * 100) : 0;
    document.querySelector(`[data-fill="${phase.id}"]`).style.width = pct + "%";
    document.querySelector(`[data-count="${phase.id}"]`).textContent = `${d}/${t} · ${pct}%`;
  });

  const overall = total ? Math.round((done / total) * 100) : 0;
  document.getElementById("overallFill").style.width = overall + "%";
  document.getElementById("overallText").textContent = `${done} / ${total} (${overall}%)`;
}

// ---------------------------------------------------------------
// Scroll reveal
// ---------------------------------------------------------------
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
  }, { threshold: 0.08 });
  cards.forEach((c) => io.observe(c));
}

// ---------------------------------------------------------------
// Reset
// ---------------------------------------------------------------
document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all progress?")) return;
  progress = {};
  saveProgress(progress);
  document.querySelectorAll(".skill input").forEach((i) => (i.checked = false));
  updateProgress();
});

render();
