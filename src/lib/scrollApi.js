/** Shared Lenis instance for programmatic scroll (anchors, scroll controls). */
export const scrollApi = {
  lenis: null,
  /** Совпадает с `scroll-padding-top` на `html` (фиксированная шапка). */
  headerOffset: -76,

  /** Снять position:fixed после меню, иначе Lenis не довезёт до якоря. */
  ensureScrollUnlocked() {
    const body = document.body;
    const html = document.documentElement;
    if (body.style.position !== 'fixed') return;

    const y = Number(body.dataset.scrollLockY || 0);
    delete body.dataset.scrollLockY;
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    body.style.width = '';
    html.style.overflow = '';

    window.scrollTo(0, y);
    this.lenis?.start();
    this.lenis?.scrollTo(y, { immediate: true, force: true });
  },

  scrollTo(target, options = {}) {
    const opts = { offset: this.headerOffset, force: true, ...options };
    if (this.lenis) {
      this.lenis.scrollTo(target, opts);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  scrollToTop() {
    this.scrollTo(0);
  },

  scrollToBottom() {
    if (this.lenis) {
      this.scrollTo(this.lenis.limit);
      return;
    }
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
  },

  scrollToSectionId(sectionId, attempt = 0) {
    if (!sectionId) return;
    this.ensureScrollUnlocked();
    const el = document.getElementById(sectionId);
    if (!el) {
      if (attempt < 40) {
        window.setTimeout(() => this.scrollToSectionId(sectionId, attempt + 1), 50);
      }
      return;
    }

    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + this.headerOffset);
    this.lenis?.start();
    if (this.lenis) {
      this.lenis.scrollTo(top, { force: true, lock: false });
      return;
    }
    window.scrollTo({ top, behavior: 'smooth' });
  },

  /** После закрытия меню — вызывать с небольшой задержкой. */
  scheduleScrollToSection(sectionId) {
    window.setTimeout(() => this.scrollToSectionId(sectionId), 120);
  },
};