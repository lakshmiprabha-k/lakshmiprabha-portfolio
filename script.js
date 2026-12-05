/* =========================================================
   LAKSHMI PRABHA K — PORTFOLIO SCRIPT
   ---------------------------------------------------------
   PART A: YOUR CONTENT  → edit these lists to update the site
   PART B: SITE FEATURES → animations, theme, menu (no need to edit)
   ========================================================= */


/* =========================================================
   PART A — YOUR CONTENT
   ========================================================= */

/* ---------- Technical skills ---------- */
const SKILLS = [
  { icon: "⌨", title: "Programming Languages", items: ["Python", "Java", "C"] },
  { icon: "◈", title: "Web Development",       items: ["HTML", "CSS"] },
  { icon: "⛁", title: "Database Technologies", items: ["SQL", "MongoDB"] },
  { icon: "✎", title: "Tools & Software",      items: ["VS Code", "GitHub", "Canva", "MS Office"] },
];

/* ---------- Rotating words under your title ("Exploring ...") ---------- */
const ROTATING_WORDS = [
  "Web Development",
  "Databases",
  "Cybersecurity",
  "Data Analysis",
  "Creative Digital Solutions",
];

/* ---------- Projects ----------
   To add a project: copy one { ... } block, paste it at the end,
   and change the text. "compact: true" makes a shorter card. */
const PROJECTS = [
  {
    title: "Security Risk Assessment Tool",
    illustration: "shield",
    compact: true,
    subtitle: "Cybersecurity Web Application",
    description:
      "A web app that evaluates users' cybersecurity practices through a structured questionnaire, " +
      "then shows their risk results, security recommendations, assessment history and downloadable PDF reports.",
    tech: ["Python", "Flask", "HTML", "CSS", "SQLite"],
    link: "", // optional: paste a GitHub or live link here
  },
  {
    title: "Feastify",
    illustration: "food",
    compact: true,
    subtitle: "Hotel Digital Marketing & Online Ordering",
    description:
      "A digital marketing and online ordering solution built for a hotel, helping it reach " +
      "more customers and making food ordering simple.",
    tech: [], // add technologies here later, e.g. ["HTML", "CSS"]
    link: "",
  },
];

/* ---------- Internships ----------
   To add one: copy a { ... } block, paste it, and change the text.
   "certificate": path to the internship certificate PDF in assets
   (leave "" and the button is simply hidden). */
const INTERNSHIPS = [
  {
    company: "Adventure Technology Solutions Pvt Ltd, Chennai",
    role: "Cybersecurity Intern",
    duration: "03 Jun 2026 – 03 Jul 2026",
    points: [
      "Completed an offline internship in Cybersecurity.",
      "Gained practical exposure to security concepts and risk assessment.",
    ],
    certificate: "assets/internship-cybersecurity-adventure.pdf",
  },
  {
    company: "Techvolt Software Pvt Ltd, Coimbatore",
    role: "Data Science with Machine Learning Intern",
    duration: "16 Dec 2025 – 31 Dec 2025",
    points: [
      "Completed an internship in Data Science with Machine Learning.",
      "Gained practical exposure to data analysis and machine learning concepts.",
    ],
    certificate: "assets/internship-data-science-techvolt.pdf",
  },
];

/* ---------- Certificates ----------
   Put the PDF in the assets folder, then copy a { ... } block below.
   "extra" is optional: a second button for a related document. */
const CERTIFICATES = [
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    date: "08 Aug 2026",
    file: "assets/cert-ethical-hacker-cisco.pdf",
    extra: { label: "Course Completion", file: "assets/cert-ethical-hacker-cisco-course.pdf" },
  },
  {
    title: "MongoDB Overview: Core Concepts and Architecture",
    issuer: "MongoDB",
    date: "08 Aug 2026",
    file: "assets/cert-mongodb-overview.pdf",
  },
  {
    title: "Developing and Deploying Software in the Cloud",
    issuer: "IBM SkillsBuild",
    date: "08 Aug 2026",
    file: "assets/cert-ibm-cloud-software.pdf",
  },
  {
    title: "GenAI in Data Analytics",
    issuer: "Meta · Coursera",
    date: "22 Nov 2025",
    file: "assets/cert-genai-data-analytics-meta.pdf",
  },
];

/* ---------- Achievements & activities ---------- */
const ACTIVITIES = [
  {
    icon: "❀",
    title: "Women Welfare Club",
    text: "Member — participates in club activities and initiatives.",
  },
  {
    icon: "✧",
    title: "Internships Completed",
    text: "Two industry internships — Cybersecurity and Data Science with Machine Learning.",
  },
  {
    icon: "✦",
    title: "Certifications Earned",
    text: "Four certifications from Cisco, MongoDB, IBM SkillsBuild and Meta (Coursera).",
  },
];

/* ---------- Contact details ----------
   Leave "" for anything you don't want shown. */
const CONTACT = {
  email: "lakshmiprabhak1@gmail.com",
  linkedin: "https://www.linkedin.com/in/lakshmi-prabha-k-177382357",
  github: "https://github.com/lakshmiprabha-k",
};


/* =========================================================
   PART B — SITE FEATURES (no need to edit below)
   ========================================================= */

/* Small helper: shows a dashed "to be added" note when a list is empty */
const todoNote = (what) =>
  `<div class="todo-note reveal"><strong>Coming soon.</strong> ${what}</div>`;

/* Simple line-art illustrations for project cards */
const ILLUSTRATIONS = {
  shield: `<svg viewBox="0 0 120 120" fill="none" stroke="#FFF8EE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60 10 L100 26 V58 C100 84 82 102 60 110 C38 102 20 84 20 58 V26 Z" fill="rgba(255,248,238,0.12)"/>
      <rect x="44" y="54" width="32" height="26" rx="4"/>
      <path d="M50 54 V46 a10 10 0 0 1 20 0 V54"/>
      <circle cx="60" cy="66" r="3" fill="#FFF8EE"/>
    </svg>`,
  food: `<svg viewBox="0 0 120 120" fill="none" stroke="#FFF8EE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 70 H102" />
      <path d="M24 70 a36 36 0 0 1 72 0" fill="rgba(255,248,238,0.12)"/>
      <circle cx="60" cy="30" r="4" fill="#FFF8EE"/>
      <path d="M14 82 H106"/>
      <path d="M48 52 q6 -8 12 0 q6 8 12 0"/>
    </svg>`,
  default: `<svg viewBox="0 0 120 120" fill="none" stroke="#FFF8EE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="18" y="26" width="84" height="64" rx="8" fill="rgba(255,248,238,0.12)"/>
      <path d="M48 50 L38 60 L48 70 M72 50 L82 60 L72 70 M64 46 L56 74"/>
    </svg>`,
};

/* ---------- Render: skills ---------- */
document.getElementById("skillsGrid").innerHTML = SKILLS.map((s) => `
  <div class="skill-card reveal">
    <div class="skill-icon">${s.icon}</div>
    <h3>${s.title}</h3>
    <div class="badges">${s.items.map((i) => `<span class="badge">${i}</span>`).join("")}</div>
  </div>`).join("");

/* ---------- Render: projects ---------- */
document.getElementById("projectsGrid").innerHTML = PROJECTS.map((p, idx) => `
  <article class="project-card reveal ${p.compact ? "compact" : ""}">
    <div class="project-visual">
      <span class="project-num">${String(idx + 1).padStart(2, "0")}</span>
      ${ILLUSTRATIONS[p.illustration] || ILLUSTRATIONS.default}
    </div>
    <div class="project-body">
      <h3>${p.title}</h3>
      ${p.subtitle ? `<p class="project-sub">${p.subtitle}</p>` : ""}
      <p>${p.description}</p>
      ${p.areas ? `<h4>${p.areasTitle}</h4><ul class="project-list">${p.areas.map((a) => `<li>${a}</li>`).join("")}</ul>` : ""}
      ${p.features ? `<h4>${p.featuresTitle}</h4><ul class="project-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>` : ""}
      ${p.tech && p.tech.length ? `<h4>Technologies</h4><div class="badges">${p.tech.map((t) => `<span class="badge">${t}</span>`).join("")}</div>` : ""}
      ${p.link ? `<a href="${p.link}" class="btn btn-outline" target="_blank" rel="noopener" style="margin-top:22px">View Project →</a>` : ""}
    </div>
  </article>`).join("");

/* ---------- Render: internships ---------- */
document.getElementById("timeline").innerHTML = INTERNSHIPS.length
  ? INTERNSHIPS.map((i) => `
    <div class="timeline-item reveal">
      <h3>${i.role}</h3>
      <p class="timeline-meta">${i.company}${i.duration ? " · " + i.duration : ""}</p>
      ${i.points && i.points.length ? `<ul>${i.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>` : ""}
      ${i.certificate ? `<a href="${i.certificate}" class="btn btn-outline timeline-btn" target="_blank" rel="noopener">View Certificate</a>` : ""}
    </div>`).join("")
  : todoNote("Internship details will be added here.");

/* ---------- Render: certificates ---------- */
document.getElementById("certGrid").innerHTML = CERTIFICATES.length
  ? CERTIFICATES.map((c) => `
    <div class="cert-card reveal">
      <div class="cert-icon">✦</div>
      <h3>${c.title}</h3>
      <p>${c.issuer}</p>
      <p class="cert-date">${c.date || "&nbsp;"}</p>
      <div class="cert-actions">
        <a href="${c.file}" class="btn btn-outline" target="_blank" rel="noopener">View Certificate</a>
        ${c.extra ? `<a href="${c.extra.file}" class="cert-link" target="_blank" rel="noopener">${c.extra.label} →</a>` : ""}
      </div>
    </div>`).join("")
  : todoNote("Certificates will be added here.");

/* ---------- Render: activities ---------- */
document.getElementById("activityGrid").innerHTML = ACTIVITIES.map((a) => `
  <div class="activity-card reveal">
    <div class="activity-icon">${a.icon}</div>
    <h3>${a.title}</h3>
    <p>${a.text}</p>
  </div>`).join("");

/* ---------- Render: contact ---------- */
const contactItems = [
  { key: "email",    icon: "✉", label: "Email",    href: CONTACT.email ? `mailto:${CONTACT.email}` : "", show: CONTACT.email },
  { key: "linkedin", icon: "in", label: "LinkedIn", href: CONTACT.linkedin, show: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, "") },
  { key: "github",   icon: "⌥", label: "GitHub",   href: CONTACT.github,   show: CONTACT.github.replace(/^https?:\/\/(www\.)?/, "") },
];
document.getElementById("contactCards").innerHTML = contactItems.map((c) => c.href
  ? `<a class="contact-card" href="${c.href}" target="_blank" rel="noopener">
       <div class="c-icon">${c.icon}</div><h4>${c.label}</h4><p>${c.show}</p></a>`
  : `<div class="contact-card pending">
       <div class="c-icon">${c.icon}</div><h4>${c.label}</h4><p>To be added</p></div>`
).join("");

/* "Let's Connect" opens email if available, else LinkedIn */
const connectBtn = document.getElementById("connectBtn");
if (CONTACT.email) connectBtn.href = `mailto:${CONTACT.email}`;
else if (CONTACT.linkedin) { connectBtn.href = CONTACT.linkedin; connectBtn.target = "_blank"; }

/* ---------- Letter-by-letter name reveal ---------- */
const nameEl = document.getElementById("heroName");
const nameText = nameEl.textContent;
nameEl.setAttribute("aria-label", nameText);
// Keep "Prabha K" together so the lone initial never wraps onto its own line
const words = nameText.trim().split(" ");
const groups = words.length > 2 ? [...words.slice(0, -2), words.slice(-2).join(" ")] : words;
let letterIndex = 0;
nameEl.innerHTML = groups.map((group) =>
  `<span class="word">${[...group].map((ch) => {
    const delay = 0.25 + letterIndex++ * 0.07;
    return ch === " "
      ? `<span class="space"></span>`
      : `<span class="letter" aria-hidden="true" style="animation-delay:${delay}s">${ch}</span>`;
  }).join("")}</span>`
).join(" ");

/* ---------- Light / dark theme (remembers your choice) ---------- */
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");
} catch (e) { /* storage unavailable — default light theme */ }

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* ---------- Mobile menu ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

/* ---------- Navbar style, active link & back-to-top on scroll ---------- */
const navbar = document.getElementById("navbar");
const backToTop = document.getElementById("backToTop");
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 40);
  backToTop.classList.toggle("show", y > 500);

  let current = "home";
  sections.forEach((s) => { if (y >= s.offsetTop - 140) current = s.id; });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current)
  );
}, { passive: true });

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Scroll-reveal animations ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${(i % 4) * 0.08}s`;
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
      // clear the stagger delay afterwards so hover effects respond instantly
      setTimeout(() => { entry.target.style.transitionDelay = ""; }, 1300);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Preloader: fade out once everything has loaded ---------- */
const preloader = document.getElementById("preloader");
const hidePreloader = () => preloader && preloader.classList.add("hide");
window.addEventListener("load", () => setTimeout(hidePreloader, 350));
setTimeout(hidePreloader, 3500); // safety net on slow connections

/* After the name animation ends, letters can wiggle on hover */
setTimeout(() => nameEl.querySelectorAll(".letter").forEach((l) => l.classList.add("done")), 2600);

/* ---------- Rotating typewriter words ---------- */
const rotatorEl = document.getElementById("rotator");
(function typeLoop(wordIdx = 0, charIdx = 0, deleting = false) {
  const word = ROTATING_WORDS[wordIdx];
  rotatorEl.textContent = word.slice(0, charIdx);
  let delay = deleting ? 45 : 85;
  if (!deleting && charIdx === word.length) { delay = 1700; deleting = true; }
  else if (deleting && charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % ROTATING_WORDS.length; delay = 350; }
  else charIdx += deleting ? -1 : 1;
  setTimeout(() => typeLoop(wordIdx, charIdx, deleting), delay);
})();

/* ---------- Skills marquee (built from your SKILLS list) ---------- */
const allSkills = SKILLS.flatMap((s) => s.items);
const ribbon = allSkills.map((s) => `<span>${s}</span>`).join("");
document.getElementById("marqueeTrack").innerHTML = ribbon + ribbon; // doubled for a seamless loop

/* ---------- Count-up numbers in the stats strip ---------- */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1400;
    (function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target) + (t === 1 ? suffix : "");
      if (t < 1) requestAnimationFrame(tick);
    })(start);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

/* ---------- Scroll progress bar ---------- */
const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
}, { passive: true });

/* ---------- Mouse-following glow + 3D tilt cards (desktop only) ---------- */
const mouse = { x: -9999, y: -9999 };
if (finePointer && !reduceMotion) {
  const glow = document.getElementById("cursorGlow");
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    glow.classList.add("on");
  }, { passive: true });
  document.addEventListener("mouseleave", () => { glow.classList.remove("on"); mouse.x = mouse.y = -9999; });

  document.querySelectorAll(".skill-card, .cert-card, .edu-card, .project-card, .activity-card").forEach((card) => {
    card.classList.add("tilt");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const strength = card.classList.contains("project-card") ? 4 : 8; // big cards tilt less
      card.classList.add("tilting");
      card.style.transform =
        `perspective(900px) rotateX(${(0.5 - py) * strength}deg) rotateY(${(px - 0.5) * strength}deg) translateY(-8px)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
    card.addEventListener("mouseleave", () => {
      card.classList.remove("tilting");
      card.style.transform = "";
    });
  });
}

/* ---------- Constellation particles: drift, connect, and react to the mouse ---------- */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
const LINK_DISTANCE = 120;

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = window.innerWidth < 600 ? 30 : 65; // fewer on phones for speed
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2 + 0.7,
    dx: (Math.random() - 0.5) * 0.3,
    dy: -(Math.random() * 0.3 + 0.06),
    a: Math.random() * 0.5 + 0.3,
    pulse: Math.random() * Math.PI * 2,
  }));
}

function drawParticles() {
  const w = window.innerWidth, h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);
  const dark = root.getAttribute("data-theme") === "dark";
  const dotRGB = dark ? "231, 200, 150" : "150, 108, 78";

  particles.forEach((p) => {
    // gentle push away from the mouse
    const mx = p.x - mouse.x, my = p.y - mouse.y;
    const md = Math.hypot(mx, my);
    if (md < 140 && md > 0) { p.x += (mx / md) * 1.2; p.y += (my / md) * 1.2; }

    p.x += p.dx; p.y += p.dy; p.pulse += 0.03;
    if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
    if (p.x < -10) p.x = w + 10;
    if (p.x > w + 10) p.x = -10;
  });

  // faint lines between nearby particles
  ctx.lineWidth = 0.7;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK_DISTANCE) {
        ctx.strokeStyle = `rgba(${dotRGB}, ${(1 - d / LINK_DISTANCE) * 0.22})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
  }

  // glowing dots that softly pulse
  ctx.shadowBlur = 12;
  ctx.shadowColor = "rgba(201, 164, 108, 0.9)";
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r + Math.sin(p.pulse) * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${dotRGB}, ${p.a})`;
    ctx.fill();
  });
  ctx.shadowBlur = 0;

  requestAnimationFrame(drawParticles);
}

if (!reduceMotion) {
  sizeCanvas();
  drawParticles();
  window.addEventListener("resize", sizeCanvas);
}

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
