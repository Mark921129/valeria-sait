import {
  initWebGL,
  initMagneticButtons,
  initHeroParallax,
} from './dragon-bg.js?v=perf-smooth';

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

const progressBar = document.getElementById("progress-bar");
const header = document.getElementById("site-header");
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

let scrollScheduled = false;
function onScroll() {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(() => {
    scrollScheduled = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progressBar) progressBar.style.width = `${p}%`;
    header?.classList.toggle("is-scrolled", window.scrollY > 10);
  });
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const nav = document.querySelector(".nav");
const navToggle = document.getElementById("nav-toggle");
const navBackdrop = document.getElementById("nav-backdrop");
const navIndicator = document.getElementById("nav-indicator");
const navDock = document.getElementById("nav-dock");
const navLinks = [...document.querySelectorAll(".nav__link[data-nav]")];

function setNavOpen(open) {
  nav?.classList.toggle("is-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
}

navToggle?.addEventListener("click", () => setNavOpen(!nav?.classList.contains("is-open")));
navBackdrop?.addEventListener("click", () => setNavOpen(false));

navLinks.forEach((a) => {
  a.addEventListener("click", () => setNavOpen(false));
});

function moveNavIndicator(activeLink) {
  if (!navIndicator || !navDock || !activeLink) return;
  if (matchMedia("(max-width: 820px)").matches) return;
  const dr = navDock.getBoundingClientRect();
  const lr = activeLink.getBoundingClientRect();
  navIndicator.style.width = `${lr.width}px`;
  navIndicator.style.height = `${lr.height}px`;
  navIndicator.style.transform = `translate(${lr.left - dr.left}px, ${lr.top - dr.top}px)`;
}

function setActiveNavLink(link) {
  if (!link) return;
  navLinks.forEach((a) => {
    const on = a === link;
    a.classList.toggle("is-active", on);
    a.setAttribute("aria-current", on ? "location" : "false");
  });
  moveNavIndicator(link);
}

const navSections = navLinks
  .map((a) => {
    const id = a.getAttribute("href")?.slice(1);
    return id ? document.getElementById(id) : null;
  })
  .filter(Boolean);

if (navSections.length && "IntersectionObserver" in window) {
  let currentId = navSections[0]?.id;
  const navIo = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) currentId = visible.target.id;
      const active = navLinks.find((a) => a.getAttribute("href") === `#${currentId}`);
      setActiveNavLink(active || navLinks[0]);
    },
    { rootMargin: "-42% 0px -48% 0px", threshold: [0.08, 0.2, 0.35] }
  );
  navSections.forEach((s) => navIo.observe(s));
} else if (navLinks[0]) {
  setActiveNavLink(navLinks[0]);
}

navLinks.forEach((a) => {
  a.addEventListener("click", () => requestAnimationFrame(() => setActiveNavLink(a)));
});

addEventListener("resize", () => {
  const active = navLinks.find((a) => a.classList.contains("is-active"));
  moveNavIndicator(active);
}, { passive: true });
requestAnimationFrame(() => setActiveNavLink(navLinks[0]));

const revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-inview"));
}

if (!reduceMotion && !coarsePointer) {
  const tiltMax = 10;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    let tiltRaf = 0;
    const applyTilt = (clientX, clientY) => {
      if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(() => {
        tiltRaf = 0;
        const r = card.getBoundingClientRect();
        const x = (clientX - r.left) / r.width;
        const y = (clientY - r.top) / r.height;
        card.style.setProperty('--px', `${x * 100}%`);
        card.style.setProperty('--py', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * tiltMax}deg) rotateY(${(x - 0.5) * tiltMax}deg)`;
      });
    };
    card.addEventListener('pointermove', (e) => applyTilt(e.clientX, e.clientY), { passive: true });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

document.querySelectorAll('.tabs__btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  });
});

document.querySelectorAll("[data-tabs]").forEach((root) => {
  const tabs = [...root.querySelectorAll("[data-tab]")];
  const panels = [...root.querySelectorAll("[data-panel]")];
  const activate = (id) => {
    tabs.forEach((t) => {
      const on = t.getAttribute("data-tab") === id;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    panels.forEach((p) => {
      const on = p.getAttribute("data-panel") === id;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
  };
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activate(tab.getAttribute("data-tab")));
  });
});

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-open-modal");
    const dialog = id ? document.getElementById(id) : null;
    if (dialog && typeof dialog.showModal === "function") dialog.showModal();
  });
});

function animateCount(el, target) {
  if (reduceMotion) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / 900);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const stats = document.querySelectorAll("[data-stat]");
let statsDone = false;
if (stats.length && "IntersectionObserver" in window) {
  const sio = new IntersectionObserver((entries) => {
    if (statsDone) return;
    if (entries.some((e) => e.isIntersecting)) {
      statsDone = true;
      stats.forEach((btn) => {
        const num = btn.querySelector("[data-count]");
        if (num) animateCount(num, Number(num.getAttribute("data-count") || 0));
      });
      sio.disconnect();
    }
  }, { threshold: 0.35 });
  stats.forEach((s) => sio.observe(s));
}

const toast = document.getElementById("toast");
let toastTimer = 0;
function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

document.querySelectorAll('a[href="documents/placeholder.html"]').forEach((a) => {
  a.addEventListener("click", () => {
    showToast("Материал скоро появится");
  });
});

const webglCanvas = document.getElementById('webgl-canvas');
try {
  initWebGL(webglCanvas);
  initMagneticButtons();
  initHeroParallax();
  document.body.dataset.bg3d = 'globe-orbit';
} catch (err) {
  console.warn('Background 3D unavailable:', err);
}
