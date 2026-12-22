/* =====================================================================
   Samiur Rahman — portfolio v2 · vanilla JavaScript, no dependencies
   ---------------------------------------------------------------------
   1. CONTENT (edit here)    5. GitHub (REST API)    9. Terminal
   2. Helpers                6. Research dashboard  10. Portfolio assistant
   3. Theme, nav, scroll     7. Skills              11. Contact form
   4. Projects + dialog      8. Scroll reveal       12. CV check, footer
   ===================================================================== */
(() => {
"use strict";

/* =====================================================================
   1. CONTENT — everything shown on the site lives here.
   Only add facts you can verify. Leave research metrics empty until final.
   ===================================================================== */
const PROFILE = {
  name: "Samiur Rahman",
  role: "Data Science / Explainable AI",
  email: "samiur280@gmail.com",
  phone: "+880 1642 128768",
  phoneHref: "tel:+8801642128768",
  githubUser: "samiurrahman280",
  github: "https://github.com/samiurrahman280",
  linkedin: "https://www.linkedin.com/in/samiur-rahman-357171190/",
  location: "Dhaka, Bangladesh",
  cv: "assets/Samiur-Rahman-CV.pdf"   // put the PDF here; the button switches to "Request CV" while it is missing
};

/* Featured projects. `demo` is a live URL, or null when none is hosted. */
const PROJECTS = [
  { id: "tutor", cat: "web", cover: "images/cover-tutor.jpg", kind: "Web application · E-learning", title: "Freelance Tutor",
    context: "Web Technology course project",
    text: "A responsive prototype of an online tutoring platform where students find tutors and book sessions.",
    features: ["Tutor profile browsing", "Student and tutor dashboards", "Session booking workflow", "Form validation and data kept in localStorage"],
    stack: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/samiurrahman280/FREELANCE-TUTOR", demo: null },
  { id: "speedway", cat: "game", cover: "images/cover-speedway.jpg", kind: "Game development · Retro arcade", title: "Car Racing: Retro Speedway",
    context: "Computer Graphics course project",
    text: "A 2D/3D-style car racing game you drive with the keyboard.",
    features: ["Animated roads and scenery", "Obstacle collision detection", "Score tracking", "Sound effects"],
    stack: ["C++", "OpenGL", "GLUT"],
    repo: "https://github.com/samiurrahman280/RETRO-SPEEDWAY-GAME-", demo: null },
  { id: "restaurant", cat: "desktop", cover: "images/cover-restaurant.jpg", kind: "Desktop software · POS system", title: "Restaurant Management System",
    context: "Java course project",
    text: "A desktop app with several screens for menus, platter pricing and branch locations.",
    features: ["Custom orders", "Automatic price calculation", "Order confirmation", "Payment flow routing"],
    stack: ["Java", "Swing", "AWT"],
    repo: "https://github.com/samiurrahman280/RESTAURANT-MANAGEMENT-SYSTEM", demo: null }
];

/* Project filter buttons. Every PROJECTS and LAB item has a matching `cat`. */
const CATEGORIES = [["all", "All"], ["web", "Web"], ["game", "Games"], ["desktop", "Desktop"], ["ai", "AI / ML"]];

/* AI / ML work that is not finished (cat "ai"). status: "done" | "progress" | "planned" */
const LAB = [
  { title: "Explainable Diabetic Foot Risk Assessment", cat: "ai", kind: "Thesis · Explainable ML", status: "progress",
    text: "The applied side of my thesis: a risk-assessment tool built on calibrated gradient-boosting models with SHAP explanations.",
    link: { href: "#research", label: "See the research" } },
  { title: "AI Document Intelligence System", cat: "ai", kind: "NLP · Document AI", status: "planned",
    text: "Planned: pulling structured information out of unstructured documents." },
  { title: "Agricultural Image Classification", cat: "ai", kind: "Computer vision", status: "planned",
    text: "Planned: classifying agricultural images with deep learning." }
];

/* Thesis. Set each status honestly. Add numbers to `results` ONLY once they are final. */
const THESIS = {
  kind: "Undergraduate thesis",
  status: "progress",
  title: "An Explainable Machine Learning-Based System for Early Risk Assessment and Management of Diabetic Foot Complications with Personalized Diabetes Control Recommendations",
  summary: "Building a clinical risk-assessment pipeline that is easy to interpret. It measures how certain each prediction is using probability calibration, nested cross-validation and SHAP feature attribution, then turns clinical data into personalised diabetes-control recommendations.",
  stack: ["Python", "XGBoost", "LightGBM", "CatBoost", "SHAP", "Nested CV", "Calibration"],
  milestones: [
    { label: "Problem definition and research gap", status: "done" },
    { label: "Dataset preparation and validation", status: "progress" },
    { label: "Model training with nested cross-validation", status: "progress" },
    { label: "Probability calibration", status: "progress" },
    { label: "SHAP explanations", status: "progress" },
    { label: "Grad-CAM visual explanations", status: "planned" },
    { label: "Final evaluation", status: "planned" },
    { label: "Personalised recommendation pipeline", status: "progress" }
  ],
  problem: "Diabetic foot complications, such as ulcers and infections, can develop quietly and are often noticed late. A reliable early risk estimate could help patients and clinicians act sooner.",
  gap: "Many risk models are black boxes: they give a score without showing how certain it is or which factors drove it. A score alone also does not tell a patient what to change. This work combines calibrated risk, per-patient explanations and personalised recommendations in one pipeline.",
  objectives: [
    "Estimate a patient's early risk of diabetic foot complications from clinical data.",
    "Report how certain each prediction is, using probability calibration.",
    "Compare gradient-boosting models fairly with nested cross-validation.",
    "Explain every prediction with SHAP feature attribution.",
    "Turn each risk profile into personalised diabetes-control recommendations."
  ],
  dataset: {
    status: "progress",
    text: "The models learn from clinical patient records in tabular form. Validation and cleaning come first, so that the evaluation is not distorted by bad or leaking data.",
    facts: [["Data type", "Clinical records (tabular)"], ["Evaluation", "Nested cross-validation"], ["Explanations", "SHAP, per patient"]],
    note: "Source, size and the full feature list will be published with the thesis."
  },
  method: [
    { t: "Clinical data", d: "Patient records, validated and cleaned" },
    { t: "Nested cross-validation", d: "Inner loop tunes, outer loop evaluates" },
    { t: "Gradient boosting", d: "XGBoost, LightGBM and CatBoost" },
    { t: "Probability calibration", d: "Risk scores that mean what they say" },
    { t: "SHAP explanations", d: "Which factors drove each prediction", hl: true },
    { t: "Recommendations", d: "Personalised diabetes-control guidance" }
  ],
  models: [
    { name: "XGBoost", text: "Gradient-boosted decision trees.", status: "progress" },
    { name: "LightGBM", text: "Gradient boosting with histogram-based, leaf-wise tree growth.", status: "progress" },
    { name: "CatBoost", text: "Gradient boosting with built-in handling of categorical features.", status: "progress" }
  ],
  metricNames: ["Accuracy", "Precision", "Recall", "F1", "ROC-AUC"],
  /* Add final, verified results here, as percentages (0–100). Example shape:
     { model: "XGBoost", metrics: { Accuracy: 00.00, Precision: 00.00, Recall: 00.00, F1: 00.00, "ROC-AUC": 00.00 } }
     While this list is empty, the dashboard says results are pending and shows no numbers. */
  results: [],
  explain: [
    { name: "SHAP", status: "progress",
      text: "Feature attribution for the tabular models. Globally, it shows which clinical factors matter most across patients. Locally, it shows why one patient received their risk score." },
    { name: "Grad-CAM", status: "planned",
      text: "Visual explanations for image-based models: a heat map of the image regions that drove a prediction. Planned as an extension; there are no results yet." }
  ],
  recommend: {
    status: "progress",
    steps: [
      { t: "Calibrated risk", d: "The patient's estimated risk level" },
      { t: "Top SHAP drivers", d: "The factors pushing that patient's risk up" },
      { t: "Recommendation", d: "Personalised diabetes-control guidance tied to those factors" }
    ]
  }
};

/* Completed studies. Only verified numbers. */
const STUDIES = [
  { kind: "Unpublished research", status: "done",
    title: "Explainable Fake News Detection Using Bag-of-Words and TF-IDF Features",
    stat: { value: "92.12%", label: "accuracy with TF-IDF + Logistic Regression" },
    text: "Compared Bag-of-Words and TF-IDF features across Naive Bayes, Logistic Regression and Linear SVM on the WELFake dataset. Used coefficient auditing and error analysis to find the most influential tokens, tell real signal from spurious correlation, and identify prediction biases.",
    setup: [["Dataset", "WELFake"], ["Features", "Bag-of-Words, TF-IDF"], ["Models", "Naive Bayes, Logistic Regression, Linear SVM"], ["Analysis", "Coefficient auditing, error analysis"]],
    tags: ["R", "NLP", "Machine Learning", "BoW", "TF-IDF"] }
];

/* Skills. `core` items are highlighted as main strengths. No proficiency percentages. */
const SKILLS = [
  { icon: "code", title: "Programming", note: "Languages I write analysis and software in",
    core: ["Python", "SQL", "R"], more: ["Java", "C++", "PHP", "JavaScript", "HTML/CSS"] },
  { icon: "ai", title: "AI / Machine Learning", note: "Models that can explain themselves",
    core: ["Machine Learning", "Explainable AI", "SHAP"], more: ["NLP", "TF-IDF", "Bag-of-Words"] },
  { icon: "chart", title: "Data Analytics", note: "How I check data and models",
    core: ["Statistical Reasoning", "Data Validation", "Error Analysis"], more: ["Bias Analysis", "Data Management"] },
  { icon: "tools", title: "Tools", note: "Where the work happens",
    core: [], more: ["Git", "GitHub", "Google Colab", "VS Code", "MySQL", "Oracle PL/SQL", "MS Excel"] }
];
const WAYS = ["Analytical Thinking", "Problem Solving", "Clear Written & Verbal English", "Self-Directed Learning", "Teamwork"];

/* Contact form: Formspree form ID (https://formspree.io/f/<ID>). */
const FORMSPREE_ID = "xqpbyjbn";

/* Portfolio assistant. Leave `endpoint` empty for curated answers.
   To use a real AI model later, deploy a small backend (see README) and set
   endpoint: "/api/assistant". Never put an API key in this file. */
const ASSISTANT = { endpoint: "", timeoutMs: 15000 };

/* =====================================================================
   2. Helpers
   ===================================================================== */
const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NEWTAB = `target="_blank" rel="noopener noreferrer"`;
const NEWTAB_SR = `<span class="sr-only"> (opens in a new tab)</span>`;
const STATUS = { done: "Completed", progress: "In progress", planned: "Planned" };
const badge = (s, label) => `<span class="status-b ${s}">${label || STATUS[s]}</span>`;
const svg = (body, cls = "") => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${body}</svg>`;
const ICON = {
  external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  details: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  github: svg('<path d="M12 1.5A10.5 10.5 0 0 0 8.7 22c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.6-1.2-1.6-1-.6 0-.6 0-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5Z"/>', "fill"),
  star: svg('<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>'),
  fork: svg('<circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="5" r="2.2"/><circle cx="12" cy="19" r="2.2"/><path d="M6 7.2v1.3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7.2M12 11.5v5.3"/>'),
  repo: svg('<path d="M5 19.5V5a2 2 0 0 1 2-2h12v14H7a2 2 0 0 0-2 2.5Zm0 0A2 2 0 0 0 7 22h12v-5"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  code: svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>'),
  ai: svg('<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><circle cx="12" cy="12" r="2.4"/><path d="m6.7 7.2 3.4 3.3M6.7 16.8l3.4-3.3M14.2 11l3.1-2.6M14.2 13l3.1 2.6"/>'),
  chart: svg('<path d="M3 20h18"/><path d="M6.5 16v-5M11.5 16V6M16.5 16v-7"/><path d="m5 8 5-4 4 3 6-4"/>'),
  tools: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
  compass: svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>')
};
const fmtDate = (iso, opts = { month: "short", year: "numeric" }) => {
  const d = new Date(iso);
  return isNaN(d) ? "" : new Intl.DateTimeFormat("en", opts).format(d);
};
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } }
};

/* =====================================================================
   3. Theme, nav, scroll progress, active section
   ===================================================================== */
const themeBtn = $("themeBtn"), themeMeta = $("themeColor");
let themeTimer;
function applyTheme(theme, animate) {
  if (animate && !reduceMotion.matches) {
    root.classList.add("theme-anim");
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => root.classList.remove("theme-anim"), 520);
  }
  root.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  themeMeta.setAttribute("content", theme === "dark" ? "#050507" : "#f5f7fa");
}
const currentTheme = () => (root.getAttribute("data-theme") === "light" ? "light" : "dark");
function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  applyTheme(next, true);
  try { localStorage.setItem("sr-theme", next); } catch { /* private mode */ }
  return next;
}
applyTheme(currentTheme(), false);
themeBtn.addEventListener("click", toggleTheme);

const nav = $("nav"), burger = $("burger"), menu = $("menu"), bar = $("progressBar");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    nav.classList.toggle("solid", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
onScroll();

const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); };
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (open) menu.querySelector("a")?.focus();
});
menu.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("click", (e) => { if (menu.classList.contains("open") && !nav.contains(e.target)) closeMenu(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { closeMenu(); burger.focus(); }
});

/* active section indicator */
const spyLinks = [...menu.querySelectorAll("a[data-spy]")];
function setActive(id) {
  spyLinks.forEach((a) => {
    const on = a.dataset.spy === id;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
  });
}
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  spyLinks.forEach((a) => { const s = $(a.dataset.spy); if (s) spy.observe(s); });
}

/* =====================================================================
   4. Projects, lab and the details dialog
   ===================================================================== */
$("projectGrid").innerHTML = PROJECTS.map((p) => `
  <article class="pcard reveal" data-cat="${p.cat}">
    <div class="pcover">
      <img src="${p.cover}" alt="Cover art for ${esc(p.title)}" loading="lazy" decoding="async" width="380" height="497">
      <span class="ctx">${esc(p.context)}</span>
    </div>
    <div class="pbody">
      <span class="pkind">${esc(p.kind)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <ul class="feat">${p.features.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <ul class="stack" aria-label="Technology stack">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="pactions">
        <button class="abtn solid" type="button" data-project="${p.id}" aria-haspopup="dialog">${ICON.details}View details</button>
        <a class="abtn" href="${p.repo}" ${NEWTAB}>${ICON.github}GitHub${NEWTAB_SR}</a>
        ${p.demo ? `<a class="abtn" href="${p.demo}" ${NEWTAB}>${ICON.external}Live demo${NEWTAB_SR}</a>` : ""}
      </div>
    </div>
  </article>`).join("");

$("labGrid").innerHTML = LAB.map((l) => `
  <article class="lcard reveal" data-cat="${l.cat}">
    ${badge(l.status)}
    <span class="lkind">${esc(l.kind)}</span>
    <h4>${esc(l.title)}</h4>
    <p>${esc(l.text)}</p>
    ${l.link ? `<a href="${l.link.href}">${esc(l.link.label)} →</a>` : ""}
  </article>`).join("");

/* category filter: hides cards (and an emptied group with its heading) */
const allItems = [...PROJECTS, ...LAB];
const projFilter = $("projFilter"), projStatus = $("projStatus");
projFilter.innerHTML = CATEGORIES.map(([id, label]) => {
  const n = id === "all" ? allItems.length : allItems.filter((x) => x.cat === id).length;
  return n ? `<button type="button" data-cat="${id}" aria-pressed="${id === "all"}">${esc(label)} <span class="n">${n}</span></button>` : "";
}).join("");
function filterProjects(cat) {
  const show = (el) => cat === "all" || el.dataset.cat === cat;
  let featured = 0, lab = 0;
  document.querySelectorAll("#projectGrid .pcard").forEach((el) => { el.hidden = !show(el); if (!el.hidden) featured++; });
  document.querySelectorAll("#labGrid .lcard").forEach((el) => { el.hidden = !show(el); if (!el.hidden) lab++; });
  $("projectGrid").hidden = !featured;
  $("labGrid").hidden = !lab;
  $("labHead").hidden = !lab;
  projFilter.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
  const label = (CATEGORIES.find(([id]) => id === cat) || [, "All"])[1];
  projStatus.textContent = `Showing ${featured + lab} project${featured + lab === 1 ? "" : "s"}: ${label}`;
}
projFilter.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat]");
  if (b) filterProjects(b.dataset.cat);
});

const modal = $("projectModal"), pmBody = $("pmBody");
let modalTrigger = null;
function openProject(id, trigger) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  modalTrigger = trigger || null;
  pmBody.innerHTML = `
    <div class="modal-cover"><img src="${p.cover}" alt="Cover art for ${esc(p.title)}" width="380" height="497"></div>
    <div class="modal-info">
      <button class="icon-btn modal-close" type="button" aria-label="Close details" data-close>${ICON.close}</button>
      <span class="pkind">${esc(p.kind)}</span>
      <h3 id="pmTitle">${esc(p.title)}</h3>
      <p class="ctx-line">${esc(p.context)}</p>
      <p>${esc(p.text)}</p>
      <h4>Key features</h4>
      <ul class="feat">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <h4>Technology stack</h4>
      <ul class="stack">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <h4>Links</h4>
      <div class="pactions">
        <a class="abtn solid" href="${p.repo}" ${NEWTAB}>${ICON.github}Source on GitHub${NEWTAB_SR}</a>
        ${p.demo ? `<a class="abtn" href="${p.demo}" ${NEWTAB}>${ICON.external}Live demo${NEWTAB_SR}</a>` : ""}
      </div>
      ${p.demo ? "" : `<p class="muted" style="font-size:13.5px;color:var(--mute)">No live demo is hosted yet. The source code is on GitHub.</p>`}
    </div>`;
  if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  pmBody.querySelector("[data-close]").focus();
}
function closeProject() {
  if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-project]");
  if (b) openProject(b.dataset.project, b);
});
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("[data-close]")) closeProject();
});
modal.addEventListener("close", () => { modalTrigger?.focus(); modalTrigger = null; });

/* =====================================================================
   5. GitHub REST API — real data only, cached to respect rate limits
   ===================================================================== */
const GH_API = "https://api.github.com";
const GH_CACHE = "sr-github-v1", GH_FRESH = 30 * 60 * 1000;
const LANG_COLORS = { Python: "#3572A5", Java: "#b07219", C: "#555555", "C++": "#f34b7d", PHP: "#4F5D95", JavaScript: "#f1e05a",
  TypeScript: "#3178c6", "Jupyter Notebook": "#DA5B0B", HTML: "#e34c26", CSS: "#563d7c", R: "#198CE7", Shell: "#89e051", SQL: "#e38c00", PLSQL: "#dad8d8" };
const gh = { data: null, promise: null, lang: "All", showAll: false, stale: false };
const ghPanel = $("ghPanel"), ghRefresh = $("ghRefresh");

async function ghFetch(path) {
  const res = await fetch(GH_API + path, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) {
    const err = new Error(`GitHub API responded with ${res.status}`);
    err.status = res.status;
    err.remaining = res.headers.get("x-ratelimit-remaining");
    err.reset = res.headers.get("x-ratelimit-reset");
    throw err;
  }
  return res.json();
}
function loadGitHub(force = false) {
  if (!force && gh.data && !gh.stale) return Promise.resolve(gh.data);
  if (!force) {
    const cached = store.get(GH_CACHE);
    if (cached && cached.user && Date.now() - cached.fetched < GH_FRESH) { gh.data = cached; return Promise.resolve(cached); }
  }
  if (gh.promise && !force) return gh.promise;
  const u = encodeURIComponent(PROFILE.githubUser);
  gh.promise = Promise.all([ghFetch(`/users/${u}`), ghFetch(`/users/${u}/repos?per_page=100&sort=pushed`)])
    .then(([user, repos]) => {
      const data = { user, repos: Array.isArray(repos) ? repos : [], fetched: Date.now() };
      gh.data = data; gh.stale = false;
      store.set(GH_CACHE, data);
      return data;
    })
    .finally(() => { gh.promise = null; });
  return gh.promise;
}
const safeGhUrl = (url, host = "github.com") => {
  try { const u = new URL(url); return u.protocol === "https:" && (u.hostname === host || u.hostname.endsWith("." + host)) ? u.href : PROFILE.github; }
  catch { return PROFILE.github; }
};
function ghStats(data) {
  const own = data.repos.filter((r) => !r.fork);
  const langs = new Map();
  let untyped = 0;
  own.forEach((r) => { if (r.language) langs.set(r.language, (langs.get(r.language) || 0) + 1); else untyped++; });
  return {
    own,
    stars: own.reduce((n, r) => n + (r.stargazers_count || 0), 0),
    forks: own.reduce((n, r) => n + (r.forks_count || 0), 0),
    langs: [...langs.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    untyped
  };
}
function ghSkeleton() {
  ghPanel.setAttribute("aria-busy", "true");
  ghPanel.innerHTML = `
    <p class="sr-only">Loading GitHub data…</p>
    <div class="gh-profile" aria-hidden="true">
      <div class="gh-card"><div class="gh-id"><div class="skel" style="width:68px;height:68px;border-radius:50%"></div>
        <div style="flex:1;display:grid;gap:8px"><div class="skel" style="height:18px;width:60%"></div><div class="skel" style="height:14px;width:40%"></div></div></div>
        <div class="skel" style="height:14px;margin-top:18px"></div></div>
      <div class="gh-card"><div class="gh-stats">${'<div class="skel" style="height:74px"></div>'.repeat(4)}</div>
        <div class="skel" style="height:10px;margin-top:22px"></div></div>
    </div>
    <ul class="repos" aria-hidden="true">${'<li class="skel" style="height:160px;border-radius:14px"></li>'.repeat(3)}</ul>`;
}
function renderRepos() {
  const list = $("ghRepos"), more = $("ghMore");
  if (!list || !gh.data) return;
  const { own } = ghStats(gh.data);
  const filtered = gh.lang === "All" ? own : own.filter((r) => r.language === gh.lang);
  const shown = gh.showAll ? filtered : filtered.slice(0, 6);
  list.innerHTML = shown.length ? shown.map((r) => `
    <li class="repo">
      <a class="repo-name" href="${safeGhUrl(r.html_url)}" ${NEWTAB}>${ICON.repo}${esc(r.name)}${NEWTAB_SR}</a>
      ${r.description ? `<p>${esc(r.description)}</p>` : `<p class="none">No description provided.</p>`}
      <div class="repo-meta">
        ${r.language ? `<span><i class="ldot" style="background:${LANG_COLORS[r.language] || "var(--mute)"}"></i>${esc(r.language)}</span>` : ""}
        <span title="Stars">${ICON.star}<span class="sr-only">Stars: </span>${r.stargazers_count}</span>
        <span title="Forks">${ICON.fork}<span class="sr-only">Forks: </span>${r.forks_count}</span>
        <span>${ICON.clock}Updated ${esc(fmtDate(r.pushed_at || r.updated_at))}</span>
      </div>
    </li>`).join("") : `<li class="gh-note">No repositories in this language.</li>`;
  if (more) {
    more.hidden = filtered.length <= 6;
    more.textContent = gh.showAll ? "Show fewer" : `Show all ${filtered.length} repositories`;
    more.setAttribute("aria-expanded", String(gh.showAll));
  }
}
function renderGitHub(data, note = "") {
  const { user } = data;
  const s = ghStats(data);
  const typed = s.langs.reduce((n, [, c]) => n + c, 0);
  const langList = s.langs.map(([l, c]) => `${l} ${c}`).join(", ");
  ghPanel.setAttribute("aria-busy", "false");
  ghPanel.innerHTML = `
    <div class="gh-profile">
      <div class="gh-card">
        <div class="gh-id">
          <img src="${safeGhUrl(user.avatar_url, "githubusercontent.com")}" alt="" width="68" height="68" loading="lazy">
          <div><h4>${esc(user.name || user.login)}</h4><p>@${esc(user.login)}</p></div>
        </div>
        ${user.bio ? `<p class="gh-bio">${esc(user.bio)}</p>` : ""}
        <a class="abtn" href="${safeGhUrl(user.html_url)}" ${NEWTAB}>${ICON.github}View GitHub profile${NEWTAB_SR}</a>
      </div>
      <div class="gh-card">
        <div class="gh-stats">
          <div class="gh-stat"><b>${Number(user.public_repos) || 0}</b><span>Public repositories</span></div>
          <div class="gh-stat"><b>${s.stars}</b><span>Stars received</span></div>
          <div class="gh-stat"><b>${s.forks}</b><span>Forks</span></div>
          <div class="gh-stat"><b>${esc(fmtDate(user.created_at, { year: "numeric" }))}</b><span>On GitHub since</span></div>
        </div>
        ${typed ? `
        <div class="gh-lang">
          <h5>Primary language by repository</h5>
          <div class="lbar" role="img" aria-label="Primary languages: ${esc(langList)}">
            ${s.langs.map(([l, c]) => `<i style="flex:${c};background:${LANG_COLORS[l] || "var(--mute)"}" title="${esc(l)}: ${c}"></i>`).join("")}
          </div>
          <ul class="llegend">
            ${s.langs.map(([l, c]) => `<li><i class="ldot" style="background:${LANG_COLORS[l] || "var(--mute)"}"></i>${esc(l)} · ${c}</li>`).join("")}
            ${s.untyped ? `<li><i class="ldot" style="background:transparent"></i>No language detected · ${s.untyped}</li>` : ""}
          </ul>
        </div>` : ""}
      </div>
    </div>
    ${s.langs.length > 1 ? `
    <div class="gh-filter" role="group" aria-label="Filter repositories by language">
      ${["All", ...s.langs.map(([l]) => l)].map((l) => `<button type="button" data-lang="${esc(l)}" aria-pressed="${l === gh.lang}">${esc(l)}</button>`).join("")}
    </div>` : ""}
    <ul class="repos" id="ghRepos"></ul>
    <div class="gh-foot"><button class="chip-btn" type="button" id="ghMore" aria-controls="ghRepos" hidden></button></div>
    <p class="gh-note">${note ? esc(note) + " · " : ""}Public data from api.github.com · fetched ${esc(new Date(data.fetched).toLocaleString())}</p>`;
  renderRepos();
  ghRefresh.hidden = false;
}
function renderGitHubError(err) {
  ghPanel.setAttribute("aria-busy", "false");
  let msg = "GitHub could not be reached. Check your connection and try again.";
  if (err && (err.status === 403 || err.status === 429)) {
    const reset = Number(err.reset) ? new Date(Number(err.reset) * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : null;
    msg = `GitHub limits how often its public API can be called, and that limit has been reached on this network.${reset ? ` It resets at ${reset}.` : " Please try again later."}`;
  } else if (err && err.status === 404) {
    msg = "The GitHub profile could not be found.";
  }
  ghPanel.innerHTML = `
    <div class="gh-error" role="alert">
      <h4>Couldn't load GitHub data</h4>
      <p>${esc(msg)}</p>
      <div class="row">
        <button class="abtn solid" type="button" id="ghRetry">Try again</button>
        <a class="abtn" href="${PROFILE.github}" ${NEWTAB}>${ICON.github}Open the profile on GitHub${NEWTAB_SR}</a>
      </div>
    </div>`;
}
function showGitHub(force = false) {
  if (!gh.data || force) ghSkeleton();
  ghRefresh.disabled = true;
  return loadGitHub(force)
    .then((data) => renderGitHub(data))
    .catch((err) => {
      const cached = store.get(GH_CACHE);
      if (cached && cached.user) { gh.data = cached; gh.stale = true; renderGitHub(cached, "Live update failed, showing saved data"); }
      else renderGitHubError(err);
    })
    .finally(() => { ghRefresh.disabled = false; });
}
ghPanel.addEventListener("click", (e) => {
  const langBtn = e.target.closest("[data-lang]");
  if (langBtn) {
    gh.lang = langBtn.dataset.lang; gh.showAll = false;
    ghPanel.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b === langBtn)));
    renderRepos();
  }
  if (e.target.closest("#ghMore")) { gh.showAll = !gh.showAll; renderRepos(); }
  if (e.target.closest("#ghRetry")) showGitHub(true);
});
ghRefresh.addEventListener("click", () => showGitHub(true));
ghSkeleton();
if ("IntersectionObserver" in window) {
  const ghIO = new IntersectionObserver((entries) => {
    if (entries.some((en) => en.isIntersecting)) { ghIO.disconnect(); showGitHub(); }
  }, { rootMargin: "500px 0px" });
  ghIO.observe($("github"));
} else showGitHub();

/* =====================================================================
   6. Research dashboard (tabs) + completed studies
   ===================================================================== */
function counts(list) {
  return list.reduce((o, m) => ((o[m.status] = (o[m.status] || 0) + 1), o), {});
}
const verifiedResults = THESIS.results.filter((r) => r && r.metrics && Object.values(r.metrics).some((v) => typeof v === "number" && isFinite(v)));
const fmtPct = (v) => (typeof v === "number" && isFinite(v) ? `${v.toFixed(2)}%` : "—");
const flow = (steps) => `<ol class="flow">${steps.map((s) => `<li${s.hl ? ' class="hl"' : ""}><b>${esc(s.t)}</b><span>${esc(s.d)}</span></li>`).join("")}</ol>`;

const RTABS = [
  { id: "overview", label: "Overview", html() {
      const c = counts(THESIS.milestones), n = THESIS.milestones.length;
      return `
        <h4>Overview ${badge(THESIS.status)}</h4>
        <p>${esc(THESIS.summary)}</p>
        <div class="meter-row"><span>Research progress</span><span>${c.done || 0} of ${n} completed · ${c.progress || 0} in progress · ${c.planned || 0} planned</span></div>
        <div class="meter" role="img" aria-label="${c.done || 0} of ${n} milestones completed, ${c.progress || 0} in progress, ${c.planned || 0} planned">
          ${THESIS.milestones.map((m) => `<i class="${m.status}"></i>`).join("")}</div>
        <ul class="track">${THESIS.milestones.map((m) => `<li class="${m.status}"><span class="tick" aria-hidden="true"></span><span>${esc(m.label)}</span>${badge(m.status)}</li>`).join("")}</ul>
        <div class="tags">${THESIS.stack.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
  } },
  { id: "problem", label: "Problem & gap", html: () => `
      <h4>Research problem and gap</h4>
      <div class="rgrid">
        <div class="rbox"><h5>The problem</h5><p>${esc(THESIS.problem)}</p></div>
        <div class="rbox"><h5>The gap</h5><p>${esc(THESIS.gap)}</p></div>
      </div>` },
  { id: "objectives", label: "Objectives", html: () => `
      <h4>Research objectives</h4>
      <ol class="olist">${THESIS.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ol>` },
  { id: "data", label: "Dataset", html: () => `
      <h4>Dataset ${badge(THESIS.dataset.status)}</h4>
      <p>${esc(THESIS.dataset.text)}</p>
      <dl class="dl">${THESIS.dataset.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      <p class="muted">${esc(THESIS.dataset.note)}</p>` },
  { id: "method", label: "Methodology", html: () => `
      <h4>Methodology</h4>
      <p>The pipeline, from raw clinical records to an explained, personalised recommendation.</p>
      ${flow(THESIS.method)}` },
  { id: "models", label: "Models", html: () => `
      <h4>Machine learning models</h4>
      <div class="rgrid">${THESIS.models.map((m) => `<div class="rbox"><h5>${esc(m.name)} ${badge(m.status)}</h5><p>${esc(m.text)}</p></div>`).join("")}
        <div class="rbox"><h5>How they are compared</h5><p>Nested cross-validation: the inner loop tunes each model, the outer loop measures it on data it never saw. Probabilities are then calibrated.</p></div>
      </div>` },
  { id: "xai", label: "Explainability", html: () => `
      <h4>Explainability methods</h4>
      <div class="rgrid">${THESIS.explain.map((x) => `<div class="rbox"><h5>${esc(x.name)} ${badge(x.status)}</h5><p>${esc(x.text)}</p></div>`).join("")}</div>
      <p class="muted">Explanation plots will be added here once they come from the final models.</p>` },
  { id: "results", label: "Results", html() {
      if (!verifiedResults.length) return `
        <h4>Experiment results ${badge("planned", "Pending")}</h4>
        <div class="pending">
          <b>No results yet</b>
          <p>Final evaluation has not been run. Metrics will appear here once the nested cross-validation runs are complete. Until then, no numbers are shown.</p>
          <p class="muted">Will report: ${THESIS.metricNames.map(esc).join(", ")} for each model.</p>
        </div>`;
      const first = THESIS.metricNames.find((m) => verifiedResults.some((r) => typeof r.metrics[m] === "number")) || THESIS.metricNames[0];
      return `
        <h4>Experiment results ${badge("done", "Final")}</h4>
        <div class="mtable-wrap"><table class="mtable">
          <caption class="sr-only">Model comparison</caption>
          <thead><tr><th scope="col">Model</th>${THESIS.metricNames.map((m) => `<th scope="col">${esc(m)}</th>`).join("")}</tr></thead>
          <tbody>${verifiedResults.map((r) => `<tr><th scope="row">${esc(r.model)}</th>${THESIS.metricNames.map((m) => {
            const v = r.metrics[m];
            return typeof v === "number" ? `<td class="num">${fmtPct(v)}</td>` : `<td class="pend">—</td>`;
          }).join("")}</tr>`).join("")}</tbody>
        </table></div>
        <p class="muted">${esc(first)} by model</p>
        <div class="bars">${verifiedResults.map((r) => `<div class="row"><span>${esc(r.model)}</span><span class="rail"><span class="fill" data-w="${Math.max(0, Math.min(100, Number(r.metrics[first]) || 0))}"></span></span><span class="val">${fmtPct(r.metrics[first])}</span></div>`).join("")}</div>`;
  } },
  { id: "recs", label: "Recommendations", html: () => `
      <h4>Personalised recommendation pipeline ${badge(THESIS.recommend.status)}</h4>
      <p>Each patient's calibrated risk and its SHAP explanation are turned into diabetes-control recommendations that fit that patient.</p>
      ${flow(THESIS.recommend.steps)}` }
];

function renderResearch() {
  const dash = $("rdash");
  dash.innerHTML = `
    <div class="rdash-top">
      <div class="rdash-tags"><span class="kind">${esc(THESIS.kind)}</span>${badge(THESIS.status)}</div>
      <h3>${esc(THESIS.title)}</h3>
      <ul class="legend" aria-label="Status legend">
        <li>${badge("done")} finished work</li>
        <li>${badge("progress")} ongoing</li>
        <li>${badge("planned")} not started</li>
      </ul>
    </div>
    <div class="rdash-body">
      <div class="rtabs" role="tablist" aria-label="Thesis sections">
        ${RTABS.map((t, i) => `<button class="rtab" role="tab" type="button" id="rt-${t.id}" aria-controls="rp-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="n">${String(i + 1).padStart(2, "0")}</span>${esc(t.label)}</button>`).join("")}
      </div>
      <div class="rpanels">
        ${RTABS.map((t, i) => `<div class="rpanel" role="tabpanel" id="rp-${t.id}" aria-labelledby="rt-${t.id}" tabindex="0"${i ? " hidden" : ""}>${t.html()}</div>`).join("")}
      </div>
    </div>`;
  const tabs = [...dash.querySelectorAll(".rtab")];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    const panel = $(tab.getAttribute("aria-controls"));
    requestAnimationFrame(() => panel.querySelectorAll(".fill[data-w]").forEach((f) => { f.style.width = f.dataset.w + "%"; }));
  };
  dash.querySelector(".rtabs").addEventListener("click", (e) => { const t = e.target.closest(".rtab"); if (t) select(t); });
  dash.querySelector(".rtabs").addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const map = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    select(tabs[(map[e.key] + tabs.length) % tabs.length], true);
  });
}
renderResearch();

$("studies").innerHTML = STUDIES.map((s) => `
  <article class="rcard reveal">
    <div>
      <div class="rdash-tags"><span class="kind">${esc(s.kind)}</span>${badge(s.status)}</div>
      ${s.stat ? `<div class="stat"><b>${esc(s.stat.value)}</b><span>${esc(s.stat.label)}</span></div>` : ""}
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <div class="tags">${s.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
    <dl class="dl">${s.setup.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
  </article>`).join("");

/* =====================================================================
   7. Skills
   ===================================================================== */
$("skillGrid").innerHTML = SKILLS.map((s) => `
  <article class="skill-card reveal">
    <span class="sicon">${ICON[s.icon]}</span>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.note)}</p>
    <ul class="chips">${s.core.map((c) => `<li class="core">${esc(c)}</li>`).join("")}${s.more.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
  </article>`).join("");
$("ways").innerHTML = `
  <h3><span class="sicon">${ICON.compass}</span>Ways of working</h3>
  <ul class="chips">${WAYS.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`;

/* =====================================================================
   8. Scroll reveal (after all rendering)
   ===================================================================== */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("in"));
}

/* ---------- depth: 3D card tilt, hero parallax, particle fields ----------
   All three switch off with prefers-reduced-motion. Tilt and parallax only
   run with a mouse or trackpad. Without canvas support, the canvases are removed. */
const motionOK = () => !reduceMotion.matches && finePointer.matches;
function addTilt(el, max) {
  let frame = 0;
  el.addEventListener("pointerenter", () => { if (motionOK()) el.classList.add("tilting"); });
  el.addEventListener("pointermove", (e) => {
    if (!motionOK() || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${((x - 0.5) * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * max).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    });
  });
  el.addEventListener("pointerleave", () => {
    el.classList.remove("tilting");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}
document.querySelectorAll(".pcard").forEach((el) => addTilt(el, 7));
document.querySelectorAll(".skill-card, .lcard").forEach((el) => addTilt(el, 5));

const heroEl = $("home");
heroEl.addEventListener("pointermove", (e) => {
  if (!motionOK()) return;
  const r = heroEl.getBoundingClientRect();
  heroEl.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  heroEl.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
});
heroEl.addEventListener("pointerleave", () => { heroEl.style.setProperty("--px", "0"); heroEl.style.setProperty("--py", "0"); });

function particleField(canvas, { density = 15000, max = 70, link = 120 } = {}) {
  const ctx = canvas.getContext ? canvas.getContext("2d") : null;
  if (!ctx) { canvas.remove(); return; }
  const host = canvas.parentElement;
  let w = 0, h = 0, pts = [], visible = true, raf = 0, mouse = null;
  const rgb = () => (root.getAttribute("data-theme") === "light" ? "5,113,109" : "40,240,236");
  function draw(move) {
    const c = rgb();
    ctx.clearRect(0, 0, w, h);
    if (move) for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      if (mouse) {   // particles drift gently away from the pointer
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 150 && d > 1) { p.x += (dx / d) * 0.4; p.y += (dy / d) * 0.4; }
      }
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
        if (d2 < link * link) {
          ctx.strokeStyle = `rgba(${c},${((1 - Math.sqrt(d2) / link) * 0.26).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = `rgba(${c},.7)`;
    for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
  }
  function resize() {
    const r = host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(max, Math.round((w * h) / density));
    pts = Array.from({ length: n }, (_, i) => pts[i] || {
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.3 + 0.6
    });
    pts.forEach((p) => { if (p.x > w) p.x = Math.random() * w; if (p.y > h) p.y = Math.random() * h; });
    draw(false);
  }
  const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
  const start = () => { if (!raf && visible && !document.hidden && !reduceMotion.matches) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  resize();
  if ("ResizeObserver" in window) { const fxResize = new ResizeObserver(resize); fxResize.observe(host); }
  else window.addEventListener("resize", resize, { passive: true });
  if ("IntersectionObserver" in window) {
    const fxSeen = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); });
    fxSeen.observe(host);
  }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reduceMotion.addEventListener?.("change", () => { stop(); draw(false); start(); });
  const fxTheme = new MutationObserver(() => { if (!raf) draw(false); });
  fxTheme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  host.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; }, { passive: true });
  host.addEventListener("pointerleave", () => { mouse = null; });
  start();
}
document.querySelectorAll("canvas.fx").forEach((c) => particleField(c, c.closest(".hero") ? {} : { density: 22000, max: 45 }));

/* =====================================================================
   9. Interactive terminal
   Lines are arrays of segments: "text" or { t, c (class), href }.
   ===================================================================== */
const termEl = $("term"), termBody = $("termBody"), termOut = $("termOut"), termForm = $("termForm"), termInput = $("termInput"), termMirror = $("termMirror");
const term = { history: [], hIndex: -1, busy: false, skip: false, queue: Promise.resolve(), booted: false };
const T = {
  acc: (t) => ({ t, c: "t-acc" }), mute: (t) => ({ t, c: "t-mute" }), head: (t) => ({ t, c: "t-head" }),
  ok: (t) => ({ t, c: "t-ok" }), err: (t) => ({ t, c: "t-err" }), link: (t, href) => ({ t, href })
};
const pad = (s, n) => s + " ".repeat(Math.max(1, n - s.length));

const COMMANDS = {
  help: { desc: "list commands", run: () => [
    [T.head("Available commands")],
    ...Object.entries(COMMANDS).filter(([, c]) => !c.hidden).map(([k, c]) => ["  ", T.acc(pad(k, 11)), T.mute(c.desc)]),
    "", [T.mute("Tip: Tab completes, ↑/↓ walk through history.")]
  ] },
  about: { desc: "who I am", run: () => [
    [T.head(PROFILE.name), T.mute(" — " + PROFILE.role)],
    "CSE undergraduate (all coursework completed), American International University-Bangladesh (AIUB)",
    "",
    [T.mute(pad("location", 11)), PROFILE.location],
    [T.mute(pad("status", 11)), "All coursework completed"],
    [T.mute(pad("available", 11)), T.ok("Now, full-time remote")],
    [T.mute(pad("focus", 11)), "Analytics + AI"],
    "",
    "I build end-to-end analysis pipelines in Python, R and SQL, check models",
    "with honest error and bias analysis, and turn results into tools people use."
  ] },
  skills: { desc: "languages, ML, analytics, tools", run: () => [
    ...SKILLS.flatMap((s) => [[T.head(s.title)], ["  ", ...[...s.core.map((c) => T.acc(c)), ...s.more.map((c) => ({ t: c }))].flatMap((x, i) => (i ? [T.mute(" · "), x] : [x]))]]),
    "", [T.mute("Highlighted = main strengths. No made-up percentages.")]
  ] },
  projects: { desc: "featured work + what's in the lab", run: () => [
    [T.head("Featured projects")],
    ...PROJECTS.flatMap((p, i) => [
      [T.acc(`  ${i + 1}. ${p.title}`), T.mute(`  (${p.stack.join(", ")})`)],
      ["     ", p.text],
      ["     ", T.link(p.repo.replace("https://", ""), p.repo)]
    ]),
    "", [T.head("In the lab")],
    ...LAB.map((l) => ["  ", T.mute(`[${STATUS[l.status].toLowerCase()}] `), l.title])
  ] },
  research: { desc: "thesis and studies", run: () => {
    const c = counts(THESIS.milestones);
    return [
      [T.head("Thesis"), T.mute(` [${STATUS[THESIS.status].toLowerCase()}]`)],
      "  " + THESIS.title,
      ["  ", T.mute("stack     "), THESIS.stack.join(", ")],
      ["  ", T.mute("progress  "), `${c.done || 0} done · ${c.progress || 0} in progress · ${c.planned || 0} planned`],
      ["  ", T.mute("results   "), verifiedResults.length ? "see the research dashboard" : "pending, no metrics published yet"],
      "",
      [T.head("Completed study"), T.mute(" [unpublished]")],
      "  " + STUDIES[0].title,
      ["  ", T.ok(STUDIES[0].stat.value), " " + STUDIES[0].stat.label],
      "", ["→ ", T.link("open the research dashboard", "#research")]
    ];
  } },
  education: { desc: "degrees and results", run: () => [
    [T.acc("2022 – present"), "  B.Sc. in Computer Science and Engineering"],
    ["                AIUB, Dhaka · Major: Information System · ", T.ok("CGPA 2.99 / 4.00")],
    [T.acc("2019 – 2021   "), "  HSC · Govt. Debendra College, Manikganj · ", T.ok("GPA 5.00 / 5.00")],
    [T.acc("2017 – 2019   "), "  SSC · Manikganj Govt. High School · ", T.ok("GPA 5.00 / 5.00")]
  ] },
  github: { desc: "live stats from the GitHub API", run: async () => {
    try {
      const data = await loadGitHub();
      const s = ghStats(data);
      const latest = s.own[0];
      return [
        [T.mute("GET api.github.com/users/" + PROFILE.githubUser + " "), T.ok("200 OK")],
        [T.mute(pad("login", 14)), data.user.login],
        [T.mute(pad("public repos", 14)), String(data.user.public_repos)],
        [T.mute(pad("stars", 14)), String(s.stars)],
        [T.mute(pad("languages", 14)), s.langs.map(([l, n]) => `${l} (${n})`).join(", ") || "—"],
        ...(latest ? [[T.mute(pad("last pushed", 14)), latest.name, T.mute(` · ${fmtDate(latest.pushed_at)}`)]] : []),
        ["→ ", T.link(PROFILE.github.replace("https://", ""), PROFILE.github)]
      ];
    } catch (err) {
      return [[T.err(`GitHub request failed${err && err.status ? ` (${err.status})` : ""}.`)], ["Try again later, or visit ", T.link(PROFILE.github.replace("https://", ""), PROFILE.github)]];
    }
  } },
  contact: { desc: "how to reach me", run: () => [
    [T.mute(pad("email", 10)), T.link(PROFILE.email, "mailto:" + PROFILE.email)],
    [T.mute(pad("phone", 10)), T.link(PROFILE.phone, PROFILE.phoneHref)],
    [T.mute(pad("github", 10)), T.link(PROFILE.github.replace("https://", ""), PROFILE.github)],
    [T.mute(pad("linkedin", 10)), T.link("linkedin.com/in/samiur-rahman-357171190", PROFILE.linkedin)],
    "", ["→ or use the ", T.link("contact form", "#contact")]
  ] },
  theme: { desc: "switch light / dark", run: () => [[T.ok(`Theme set to ${toggleTheme()}.`)]] },
  clear: { desc: "clear the screen", run: () => [] },
  ls: { hidden: true, run: () => [[T.acc("projects/  research/  skills/  about/  contact/")]] },
  whoami: { hidden: true, run: () => [["visitor. Try ", T.acc("about"), " to see who I am."]] },
  sudo: { hidden: true, run: () => [[T.err("Permission denied."), T.mute(" Nice try, though.")]] },
  cv: { hidden: true, run: () => [cvAvailable === false
      ? ["CV available on request: ", T.link(PROFILE.email, `mailto:${PROFILE.email}?subject=CV%20request`)]
      : ["Download: ", T.link(PROFILE.cv, PROFILE.cv)]] }
};

function lineEl() { const d = document.createElement("div"); d.className = "term-line"; termOut.appendChild(d); return d; }
function segEl(seg) {
  const s = typeof seg === "string" ? { t: seg } : seg;
  let el;
  if (s.href) {
    el = document.createElement("a");
    el.href = s.href;
    if (/^https?:/.test(s.href)) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
  } else el = document.createElement("span");
  if (s.c) el.className = s.c;
  return { el, text: s.t || "" };
}
const scrollTerm = () => { termBody.scrollTop = termBody.scrollHeight; };
function typeInto(el, text, row, perFrame) {
  return new Promise((resolve) => {
    const cur = document.createElement("span");
    cur.className = "cursor";
    row.appendChild(cur);
    let i = 0;
    const step = () => {
      i = term.skip ? text.length : Math.min(text.length, i + perFrame);
      el.textContent = text.slice(0, i);
      scrollTerm();
      if (i < text.length) requestAnimationFrame(step); else { cur.remove(); resolve(); }
    };
    requestAnimationFrame(step);
  });
}
async function print(lines) {
  const total = lines.reduce((n, l) => n + (Array.isArray(l) ? l : [l]).reduce((m, s) => m + (typeof s === "string" ? s : s.t || "").length, 0), 0);
  const perFrame = Math.max(2, Math.ceil(total / 55));   // ~0.9 s per response, whatever its length
  for (const line of lines) {
    const row = lineEl();
    for (const seg of Array.isArray(line) ? line : [line]) {
      const { el, text } = segEl(seg);
      row.appendChild(el);
      if (reduceMotion.matches || term.skip || !text) el.textContent = text;
      else await typeInto(el, text, row, perFrame);
    }
    scrollTerm();
  }
}
function echo(cmd) {
  const row = lineEl();
  row.append(...[T.acc("visitor@sr"), ":", { t: "~", c: "t-dir" }, "$ ", cmd].map((s) => { const { el, text } = segEl(s); el.textContent = text; return el; }));
}
async function runCommand(raw) {
  const cmd = raw.trim();
  echo(cmd);
  if (!cmd) return;
  if (term.history[term.history.length - 1] !== cmd) term.history.push(cmd);
  term.hIndex = -1;
  const name = cmd.toLowerCase().split(/\s+/)[0];
  if (name === "clear") { termOut.innerHTML = ""; return; }
  const c = COMMANDS[name];
  let lines;
  if (!c) lines = [[T.err(`command not found: ${cmd.slice(0, 40)}`)], [T.mute("Type "), T.acc("help"), T.mute(" to see what's available.")]];
  else {
    if (name === "github") await print([[T.mute("fetching…")]]);
    lines = await c.run();
  }
  await print(lines);
}
function enqueue(cmd) {
  if (term.busy) term.skip = true;       // a new command fast-forwards the current one
  term.queue = term.queue.then(async () => {
    term.busy = true; termEl.classList.add("busy");
    try { await runCommand(cmd); } catch (e) { await print([[T.err("Something went wrong running that command.")]]); }
    term.busy = false; term.skip = false; termEl.classList.remove("busy");
    scrollTerm();
  });
  return term.queue;
}
termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = termInput.value;
  termInput.value = ""; termMirror.textContent = "";
  enqueue(v);
});
termInput.addEventListener("input", () => { termMirror.textContent = termInput.value; });
termInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    if (!term.history.length) return;
    e.preventDefault();
    if (e.key === "ArrowUp") term.hIndex = term.hIndex < 0 ? term.history.length - 1 : Math.max(0, term.hIndex - 1);
    else term.hIndex = term.hIndex < 0 ? -1 : term.hIndex + 1;
    if (term.hIndex >= term.history.length) term.hIndex = -1;
    termInput.value = term.hIndex < 0 ? "" : term.history[term.hIndex];
    termMirror.textContent = termInput.value;
  } else if (e.key === "Tab") {
    const v = termInput.value.trim().toLowerCase();
    if (!v) return;
    const hits = Object.keys(COMMANDS).filter((k) => !COMMANDS[k].hidden && k.startsWith(v));
    if (hits.length) e.preventDefault();
    if (hits.length === 1) { termInput.value = hits[0]; termMirror.textContent = hits[0]; }
    else if (hits.length > 1 && !term.busy) {
      echo(termInput.value);
      const row = lineEl(); row.className += " t-mute"; row.textContent = hits.join("   ");
      scrollTerm();
    }
  } else if (e.key === "l" && e.ctrlKey) {
    e.preventDefault(); termOut.innerHTML = "";
  }
});
termInput.addEventListener("focus", () => termEl.classList.add("focused"));
termInput.addEventListener("blur", () => termEl.classList.remove("focused"));
termBody.addEventListener("click", (e) => {
  if (term.busy) { term.skip = true; return; }
  if (e.target.closest("a") || String(window.getSelection() || "")) return;
  termInput.focus({ preventScroll: true });
});
$("cmdChips").innerHTML = ["help", "about", "skills", "projects", "research", "github", "contact", "clear"]
  .map((c) => `<li><button type="button" data-cmd="${c}">${c}</button></li>`).join("");
$("cmdChips").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cmd]");
  if (b) enqueue(b.dataset.cmd);
});
function bootTerminal() {
  if (term.booted) return;
  term.booted = true;
  term.queue = term.queue.then(async () => {
    term.busy = true; termEl.classList.add("busy");
    await print([
      [T.head("Samiur Rahman"), T.mute(" · portfolio shell")],
      [T.mute(`last login: ${new Date().toDateString()} from your browser`)],
      ["Type ", T.acc("help"), " to list commands, or tap one on the left."],
      ""
    ]);
    term.busy = false; term.skip = false; termEl.classList.remove("busy");
  });
}
if ("IntersectionObserver" in window) {
  const tio = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { tio.disconnect(); bootTerminal(); } }, { threshold: 0.3 });
  tio.observe(termEl);
} else bootTerminal();

/* =====================================================================
   10. Portfolio assistant — curated answers, ready for a secure backend
   ===================================================================== */
const projectLinks = () => `<ul>${PROJECTS.map((p) => `<li><b>${esc(p.title)}</b> (${esc(p.stack.join(", "))}): ${esc(p.text)} <a href="${p.repo}" ${NEWTAB}>Code${NEWTAB_SR}</a></li>`).join("")}</ul>`;
const KB = [
  { id: "greet", w: 1, keys: ["hi", "hello", "hey", "salam", "assalamualaikum", "good morning", "good evening", "good afternoon"],
    a: () => `<p>Hi! I can answer questions about Samiur's background, projects, skills, research, education and how to get in touch. What would you like to know?</p>`,
    next: ["Who is Samiur?", "What's the thesis about?", "How can I contact him?"] },
  { id: "about", w: 1, keys: ["who", "background", "yourself", "introduce", "introduction", "bio", "samiur", "summary", "himself", "overview"],
    a: () => `<p><b>Samiur Rahman</b> is a Computer Science and Engineering undergraduate at AIUB (all coursework completed), based in Dhaka, Bangladesh. His focus is data science and explainable AI.</p><p>He builds end-to-end analysis pipelines in Python, R and SQL, checks models with honest error and bias analysis, and turns results into tools people can use. He is looking for a Data Scientist (Analytics + AI) role.</p>`,
    next: ["What are his skills?", "Show me his projects", "Is he available?"] },
  { id: "education", w: 1.5, keys: ["education", "study", "studied", "studies", "university", "aiub", "degree", "cgpa", "gpa", "hsc", "ssc", "school", "college", "graduate", "graduated", "bsc", "b.sc", "academic"],
    a: () => `<p>Education:</p><ul><li><b>B.Sc. in Computer Science and Engineering</b>, American International University-Bangladesh (AIUB), Dhaka, 2022 – present. Major: Information System. CGPA 2.99 / 4.00. All coursework completed.</li><li><b>HSC</b>, Govt. Debendra College, Manikganj (2019 – 2021), GPA 5.00 / 5.00</li><li><b>SSC</b>, Manikganj Govt. High School (2017 – 2019), GPA 5.00 / 5.00</li></ul>`,
    next: ["What's the thesis about?", "What are his skills?"] },
  { id: "projects", w: 1, keys: ["project", "projects", "built", "build", "portfolio", "made", "apps", "app", "showcase"],
    a: () => `<p>Three featured projects:</p>${projectLinks()}<p>In progress: an explainable diabetic foot risk-assessment tool (his thesis). Planned: a document-intelligence system and agricultural image classification.</p>`,
    next: ["Tell me about the racing game", "What's the thesis about?", "Show his GitHub"] },
  { id: "tutor", w: 2.5, keys: ["tutor", "freelance tutor", "tutoring", "e-learning", "elearning", "booking"],
    a: () => { const p = PROJECTS[0]; return `<p><b>${p.title}</b>, a ${esc(p.context.toLowerCase())}: ${esc(p.text)}</p><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul><p>Built with ${esc(p.stack.join(", "))}. <a href="${p.repo}" ${NEWTAB}>View the code${NEWTAB_SR}</a>.</p>`; },
    next: ["Tell me about the racing game", "Tell me about the restaurant system"] },
  { id: "speedway", w: 2.5, keys: ["racing", "race", "car", "game", "games", "opengl", "speedway", "glut", "graphics"],
    a: () => { const p = PROJECTS[1]; return `<p><b>${p.title}</b>, a ${esc(p.context.toLowerCase())}: ${esc(p.text)}</p><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul><p>Built with ${esc(p.stack.join(", "))}. <a href="${p.repo}" ${NEWTAB}>View the code${NEWTAB_SR}</a>.</p>`; },
    next: ["Tell me about Freelance Tutor", "Tell me about the restaurant system"] },
  { id: "restaurant", w: 2.5, keys: ["restaurant", "pos", "desktop", "swing", "awt", "java project", "point of sale"],
    a: () => { const p = PROJECTS[2]; return `<p><b>${p.title}</b>, a ${esc(p.context.toLowerCase())}: ${esc(p.text)}</p><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul><p>Built with ${esc(p.stack.join(", "))}. <a href="${p.repo}" ${NEWTAB}>View the code${NEWTAB_SR}</a>.</p>`; },
    next: ["Tell me about the racing game", "What are his skills?"] },
  { id: "skills", w: 1, keys: ["skill", "skills", "stack", "technologies", "technology", "tech", "languages", "language", "python", "sql", "r", "java", "tools", "know", "programming", "expertise", "good at", "strengths"],
    a: () => `<ul>${SKILLS.map((s) => `<li><b>${esc(s.title)}:</b> ${esc([...s.core, ...s.more].join(", "))}</li>`).join("")}</ul><p>Main strengths: ${esc(SKILLS.flatMap((s) => s.core).join(", "))}.</p>`,
    next: ["What's the thesis about?", "Show me his projects"] },
  { id: "research", w: 1.5, keys: ["research", "thesis", "diabetic", "diabetes", "foot", "shap", "explainable", "xai", "grad-cam", "gradcam", "calibration", "xgboost", "lightgbm", "catboost", "paper", "publication", "medical", "clinical"],
    a: () => { const c = counts(THESIS.milestones); return `<p>His undergraduate thesis (in progress): <b>${esc(THESIS.title)}</b>.</p><p>${esc(THESIS.summary)}</p><p>Progress: ${c.done || 0} milestone(s) completed, ${c.progress || 0} in progress, ${c.planned || 0} planned. Final metrics aren't published yet. <a href="#research" data-close-ai>Open the research dashboard</a>.</p>`; },
    next: ["Any research results?", "Tell me about the fake news study"] },
  { id: "fakenews", w: 2.5, keys: ["fake news", "fake", "news", "nlp", "tf-idf", "tfidf", "bag-of-words", "bow", "welfake", "text classification", "misinformation"],
    a: () => { const s = STUDIES[0]; return `<p><b>${esc(s.title)}</b> (completed, unpublished).</p><p>${esc(s.text)}</p><p>Best reported result: <b>${esc(s.stat.value)}</b> ${esc(s.stat.label)}.</p>`; },
    next: ["What's the thesis about?", "What are his skills?"] },
  { id: "results", w: 2, keys: ["accuracy", "result", "results", "metric", "metrics", "score", "precision", "recall", "f1", "auc", "performance", "findings"],
    a: () => `<p>The one published number is <b>${esc(STUDIES[0].stat.value)}</b> ${esc(STUDIES[0].stat.label)}, from the fake-news study on WELFake.</p><p>The thesis is still in progress, so it has no final metrics yet. They will be added to the research dashboard once the evaluation is complete. Nothing is estimated or made up in the meantime.</p>`,
    next: ["What's the thesis about?", "Tell me about the fake news study"] },
  { id: "contact", w: 2, keys: ["contact", "email", "mail", "reach", "phone", "call", "message", "linkedin", "get in touch", "number"],
    a: () => `<ul><li>Email: <a href="mailto:${PROFILE.email}">${PROFILE.email}</a></li><li>Phone: <a href="${PROFILE.phoneHref}">${PROFILE.phone}</a></li><li><a href="${PROFILE.linkedin}" ${NEWTAB}>LinkedIn${NEWTAB_SR}</a> · <a href="${PROFILE.github}" ${NEWTAB}>GitHub${NEWTAB_SR}</a></li></ul><p>Or use the <a href="#contact" data-close-ai>contact form</a>.</p>`,
    next: ["Is he available?", "Can I get his CV?"] },
  { id: "hire", w: 2, keys: ["available", "availability", "hire", "hiring", "job", "remote", "role", "roles", "open to", "opportunity", "opportunities", "full-time", "full time", "work with", "recruit", "position"],
    a: () => `<p>Yes. Samiur is <b>available now for full-time remote work</b> in data science and analytics, and is looking for a Data Scientist (Analytics + AI) role.</p><p>Reach him at <a href="mailto:${PROFILE.email}">${PROFILE.email}</a> or through the <a href="#contact" data-close-ai>contact form</a>.</p>`,
    next: ["Can I get his CV?", "What are his skills?"] },
  { id: "github", w: 2, keys: ["github", "repo", "repos", "repository", "repositories", "code", "source", "open source"],
    a: () => {
      const s = gh.data ? ghStats(gh.data) : null;
      return `<p>${s ? `He has <b>${Number(gh.data.user.public_repos) || 0} public repositories</b> on GitHub. Primary languages: ${esc(s.langs.map(([l, n]) => `${l} (${n})`).join(", "))}.` : "His code is on GitHub."} <a href="${PROFILE.github}" ${NEWTAB}>github.com/${PROFILE.githubUser}${NEWTAB_SR}</a></p><p>You can also browse the repositories in the <a href="#github" data-close-ai>Live from GitHub</a> section.</p>`;
    },
    next: ["Show me his projects", "What are his skills?"] },
  { id: "cv", w: 3, keys: ["cv", "resume", "résumé", "curriculum"],
    a: () => cvAvailable === false
      ? `<p>The CV is available on request. Email <a href="mailto:${PROFILE.email}?subject=CV%20request">${PROFILE.email}</a> and Samiur will send it.</p>`
      : `<p>You can <a href="${PROFILE.cv}" download>download the CV here</a>.</p>`,
    next: ["Is he available?", "How can I contact him?"] },
  { id: "location", w: 1, keys: ["where", "location", "located", "based", "live", "lives", "dhaka", "bangladesh", "country", "timezone"],
    a: () => `<p>Samiur is based in <b>Dhaka, Bangladesh</b> (GMT+6) and is available for full-time remote work.</p>`,
    next: ["Is he available?", "How can I contact him?"] },
  { id: "help", w: 1, keys: ["help", "what can you", "what do you know", "options", "commands"],
    a: () => `<p>Ask me about Samiur's background, education, projects, skills, research, GitHub, availability or contact details.</p>`,
    next: ["Who is Samiur?", "Show me his projects", "What's the thesis about?"] }
];
const DEFAULT_SUGGEST = ["Who is Samiur?", "Show me his projects", "What's the thesis about?", "What are his skills?", "Is he available?", "How can I contact him?"];

function curatedAnswer(q) {
  const text = q.toLowerCase();
  const toks = text.replace(/[^a-z0-9+#.\-\s]/g, " ").split(/\s+/).filter(Boolean);
  let best = null, bestScore = 0;
  for (const entry of KB) {
    let s = 0;
    for (const k of entry.keys) {
      if (/[\s-]/.test(k)) { if (text.includes(k)) s += 1.5; }
      else if (toks.includes(k) || (k.length > 4 && toks.some((t) => t.startsWith(k)))) s += 1;
    }
    s *= entry.w;
    if (s > bestScore) { bestScore = s; best = entry; }
  }
  if (!best) return {
    html: `<p>I don't have a curated answer for that. I can tell you about Samiur's background, projects, skills, research, education and contact details.</p><p>For anything else, email <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>`,
    next: DEFAULT_SUGGEST.slice(0, 3)
  };
  return { html: best.a(), next: best.next || DEFAULT_SUGGEST.slice(0, 3) };
}
const linkify = (safe) => safe
  .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, `<a href="$1" ${NEWTAB}>$1</a>`)
  .replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br>");

/* The backend contract: POST { message, history: [{role, content}] } → { reply: "plain text" } */
async function askAssistant(q, history) {
  if (ASSISTANT.endpoint) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ASSISTANT.timeoutMs);
    try {
      const res = await fetch(ASSISTANT.endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, history: history.slice(-10) }), signal: ctl.signal
      });
      if (res.ok) {
        const j = await res.json();
        if (j && typeof j.reply === "string" && j.reply.trim()) return { html: `<p>${linkify(esc(j.reply.trim()))}</p>`, next: curatedAnswer(q).next };
      }
    } catch { /* fall back to curated answers */ }
    finally { clearTimeout(timer); }
  }
  await new Promise((r) => setTimeout(r, reduceMotion.matches ? 0 : 450 + Math.random() * 350));
  return curatedAnswer(q);
}

const ai = { fab: $("aiFab"), panel: $("aiPanel"), log: $("aiLog"), form: $("aiForm"), input: $("aiInput"), suggest: $("aiSuggest"), history: [], started: false, busy: false };
if (ASSISTANT.endpoint) $("aiFine").textContent = "Answers are generated by an AI model and may contain mistakes.";
function aiMsg(role, html) {
  const d = document.createElement("div");
  d.className = `msg ${role}`;
  d.innerHTML = html;
  ai.log.appendChild(d);
  ai.log.scrollTop = ai.log.scrollHeight;
  return d;
}
function aiSuggest(list) {
  ai.suggest.innerHTML = list.map((s) => `<button type="button">${esc(s)}</button>`).join("");
}
function openAI() {
  ai.panel.hidden = false;
  ai.fab.setAttribute("aria-expanded", "true");
  if (!ai.started) {
    ai.started = true;
    aiMsg("bot", `<p>Hi, I'm Samiur's portfolio assistant. Ask me about his projects, skills, research, education or how to reach him.</p>`);
    aiSuggest(DEFAULT_SUGGEST);
  }
  ai.input.focus({ preventScroll: true });
}
function closeAI(returnFocus = true) {
  ai.panel.hidden = true;
  ai.fab.setAttribute("aria-expanded", "false");
  if (returnFocus) ai.fab.focus({ preventScroll: true });
}
async function aiAsk(q) {
  q = q.trim().slice(0, 300);
  if (!q || ai.busy) return;
  ai.busy = true;
  aiMsg("user", `<p>${esc(q)}</p>`);
  ai.history.push({ role: "user", content: q });
  ai.suggest.innerHTML = "";
  const typing = aiMsg("bot", `<span class="typing" aria-label="Typing"><i></i><i></i><i></i></span>`);
  const ans = await askAssistant(q, ai.history);
  typing.remove();
  aiMsg("bot", ans.html);
  ai.history.push({ role: "assistant", content: ans.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() });
  aiSuggest(ans.next);
  ai.busy = false;
}
ai.fab.addEventListener("click", openAI);
$("aiClose").addEventListener("click", () => closeAI());
ai.form.addEventListener("submit", (e) => { e.preventDefault(); const q = ai.input.value; ai.input.value = ""; aiAsk(q); });
ai.suggest.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) aiAsk(b.textContent); });
ai.panel.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAI(); });
ai.log.addEventListener("click", (e) => { if (e.target.closest("[data-close-ai]") && window.matchMedia("(max-width: 640px)").matches) closeAI(false); });

/* =====================================================================
   11. Contact form — validation + Formspree + email-app fallback
   ===================================================================== */
const form = $("contactForm"), note = $("formNote"), sendBtn = $("sendBtn"), sendLabel = sendBtn.querySelector(".send-label");
const RULES = {
  cName: (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
  cEmail: (v) => (!v.trim() ? "Please enter your email address."
    : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "That email address doesn't look right. Please check it." : ""),
  cMsg: (v) => (v.trim().length < 10 ? "Please write a message of at least 10 characters." : "")
};
function checkField(id) {
  const el = $(id), msg = RULES[id](el.value);
  $(id + "Err").textContent = msg;
  if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
  return !msg;
}
Object.keys(RULES).forEach((id) => {
  const el = $(id);
  el.addEventListener("blur", () => { if (el.value) checkField(id); });
  el.addEventListener("input", () => { if (el.hasAttribute("aria-invalid")) checkField(id); });
});
const msgCount = $("cMsgCount");
$("cMsg").addEventListener("input", (e) => { msgCount.textContent = `${e.target.value.length} / 2000`; });

function mailtoHref(name, mail, msg) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${msg}\n\n— ${name} (${mail})`);
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}
function showNote(kind, html) {
  note.className = `note ${kind}`;
  note.innerHTML = `<span class="ico" aria-hidden="true">${kind === "ok" ? "✓" : "!"}</span><div>${html}</div>`;
}
function setSending(on) {
  sendBtn.disabled = on;
  sendBtn.classList.toggle("loading", on);
  sendLabel.textContent = on ? "Sending…" : "Send message";
  form.setAttribute("aria-busy", String(on));
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const ids = Object.keys(RULES);
  const bad = ids.filter((id) => !checkField(id));
  if (bad.length) {
    showNote("bad", "Please fix the highlighted field" + (bad.length > 1 ? "s" : "") + ".");
    $(bad[0]).focus();
    return;
  }
  const name = $("cName").value.trim(), mail = $("cEmail").value.trim(), msg = $("cMsg").value.trim();
  if ($("cHp").value) { form.reset(); showNote("ok", "Thanks! Your message was sent."); return; }   // bot trap

  if (!FORMSPREE_ID) {
    showNote("ok", `Your email app should open with the message ready to send. If it doesn't, <a href="${esc(mailtoHref(name, mail, msg))}">open it here</a> or write to <b>${PROFILE.email}</b>.`);
    window.location.href = mailtoHref(name, mail, msg);
    return;
  }

  setSending(true);
  note.className = "note"; note.textContent = "";
  const data = new FormData(form);
  data.append("_subject", `Portfolio message from ${name}`);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(FORMSPREE_ID)}`, {
      method: "POST", body: data, headers: { Accept: "application/json" }, signal: ctl.signal
    });
    if (res.ok) {
      form.reset();
      msgCount.textContent = "0 / 2000";
      showNote("ok", `<b>Thanks, ${esc(name.split(" ")[0])}! Your message was sent.</b><br>I'll reply to ${esc(mail)} soon.`);
    } else {
      const j = await res.json().catch(() => ({}));
      const why = Array.isArray(j.errors) && j.errors.length ? j.errors.map((x) => x.message).join(", ") : "The message could not be sent.";
      showNote("bad", `${esc(why)} You can <a href="${esc(mailtoHref(name, mail, msg))}">send it from your email app</a> instead, or write to <b>${PROFILE.email}</b>.`);
    }
  } catch {
    showNote("bad", `The message could not be sent (connection problem). You can <a href="${esc(mailtoHref(name, mail, msg))}">send it from your email app</a> instead, or write to <b>${PROFILE.email}</b>.`);
  } finally {
    clearTimeout(timer);
    setSending(false);
  }
});

/* =====================================================================
   12. CV availability check, footer year
   ===================================================================== */
let cvAvailable = null;   // null = unknown, true / false after the check
const cvBtn = $("cvBtn");
function cvMissing() {
  cvAvailable = false;
  cvBtn.removeAttribute("download");
  cvBtn.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("CV request")}`;
  cvBtn.querySelector("span").textContent = "Request CV";
  cvBtn.setAttribute("aria-label", "Request CV by email");
}
if (/^https?:$/.test(location.protocol)) {
  fetch(PROFILE.cv, { method: "HEAD", cache: "no-store" })
    .then((r) => {
      const type = r.headers.get("content-type") || "";
      if (r.ok && /pdf|octet-stream/i.test(type)) cvAvailable = true; else cvMissing();
    })
    .catch(cvMissing);
}

$("year").textContent = new Date().getFullYear();
})();
