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

  scrollToSectionId(sectionId) {
    if (!sectionId) return;
    const run = () => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      this.scrollTo(el, { offset: this.headerOffset });
    };
    requestAnimationFrame(() => requestAnimationFrame(run));
  },
};