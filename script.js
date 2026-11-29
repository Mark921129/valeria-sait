import {
  initWebGL,
  initCursorGlow,
  initMagneticButtons,
  initHeroParallax,
  coarsePointer,
} from './effects.js';

const canvas = document.getElementById('webgl-canvas');
initWebGL(canvas);
initCursorGlow();
initMagneticButtons();
initHeroParallax();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const progressBar = document.getElementById("progress-bar");
const header = document.getElementById("site-header");
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progressBar) progressBar.style.width = `${p}%`;
  header?.classList.toggle("is-scrolled", window.scrollY > 10);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const nav = document.querySelector(".nav");
const navToggle = document.getElementById("nav-toggle");
navToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(open)));
});
nav?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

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

if (!reduceMotion) {
  const tiltMax = coarsePointer ? 7 : 12;
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    const applyTilt = (clientX, clientY) => {
      const r = card.getBoundingClientRect();
      const x = (clientX - r.left) / r.width;
      const y = (clientY - r.top) / r.height;
      card.style.setProperty('--px', `${x * 100}%`);
      card.style.setProperty('--py', `${y * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * tiltMax}deg) rotateY(${(x - 0.5) * tiltMax}deg)`;
    };
    card.addEventListener('pointermove', (e) => applyTilt(e.clientX, e.clientY));
    card.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (t) applyTilt(t.clientX, t.clientY);
    }, { passive: true });
    const reset = () => { card.style.transform = ''; };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('touchend', reset);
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
