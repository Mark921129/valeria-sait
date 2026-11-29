import { ChevronDown, ChevronUp } from 'lucide-react';
import { scrollApi } from '../lib/scrollApi';

export function ScrollControls({ progress = 0 }) {
  const atTop = progress < 0.02;
  const atBottom = progress > 0.98;

  return (
    <div
      className="fixed bottom-6 right-5 z-[70] flex flex-col gap-2 md:bottom-8 md:right-8"
      role="toolbar"
      aria-label="Быстрая прокрутка"
    >
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-ink/85 text-parchment shadow-glass backdrop-blur-glass transition hover:border-jade/45 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-35"
        aria-label="В начало страницы"
        disabled={atTop}
        onClick={() => scrollApi.scrollToTop()}
      >
        <ChevronUp size={22} strokeWidth={1.75} aria-hidden />
      </button>
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-ink/85 text-parchment shadow-glass backdrop-blur-glass transition hover:border-jade/45 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-35"
        aria-label="В конец страницы"
        disabled={atBottom}
        onClick={() => scrollApi.scrollToBottom()}
      >
        <ChevronDown size={22} strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  );
}