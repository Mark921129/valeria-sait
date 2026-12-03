import { scrollApi } from './scrollApi';

/** Блокировка фона без ломания прокрутки внутри выпадающих меню (iOS). */
export function lockPageScroll() {
  const y = window.scrollY;
  const body = document.body;
  const html = document.documentElement;

  scrollApi.lenis?.stop();

  body.dataset.scrollLockY = String(y);
  body.style.position = 'fixed';
  body.style.top = `-${y}px`;
  body.style.left = '0';
  body.style.right = '0';
  body.style.width = '100%';
  html.style.overflow = 'hidden';

  return () => {
    const pendingSection = body.dataset.pendingScrollSection;
    const restoreY = Number(body.dataset.scrollLockY || 0);
    delete body.dataset.scrollLockY;
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    body.style.width = '';
    html.style.overflow = '';

    scrollApi.lenis?.start();

    if (pendingSection) {
      delete body.dataset.pendingScrollSection;
      window.setTimeout(() => scrollApi.scrollToSectionId(pendingSection), 0);
      return;
    }

    window.scrollTo(0, restoreY);
    scrollApi.lenis?.scrollTo(restoreY, { immediate: true, force: true });
  };
}