/** Shared Lenis instance for programmatic scroll (anchors, scroll controls). */
export const scrollApi = {
  lenis: null,
  /** Совпадает с `scroll-padding-top` на `html` (фиксированная шапка). */
  headerOffset: -76,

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
};