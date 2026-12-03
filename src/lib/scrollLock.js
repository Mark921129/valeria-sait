import { scrollApi } from './scrollApi';

/** Блокируем только overflow — без position:fixed, иначе после меню якорь не крутится. */
export function lockPageScroll() {
  const html = document.documentElement;
  const body = document.body;

  scrollApi.lenis?.stop();

  const prevHtml = html.style.overflow;
  const prevBody = body.style.overflow;
  html.style.overflow = 'hidden';
  body.style.overflow = 'hidden';

  return () => {
    html.style.overflow = prevHtml;
    body.style.overflow = prevBody;
    scrollApi.lenis?.start();
  };
}