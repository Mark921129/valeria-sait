/**
 * Горизонтальная лента: на телефоне нативный/вложенный свайп (Lenis allowNestedScroll + data-lenis-prevent-touch).
 */
export function HorizontalScroll({ children, className = '', hint, ariaLabel }) {
  return (
    <div className={`min-w-0 w-full max-w-full ${className}`}>
      {hint && (
        <p className="mb-2 font-mono text-[0.62rem] uppercase tracking-widest text-mist md:sr-only">{hint}</p>
      )}
      <div className="relative min-w-0 -mx-5 w-[calc(100%+2.5rem)] max-w-[100vw] px-5 md:mx-0 md:w-full md:max-w-full md:px-0">
        <div
          data-lenis-prevent
          data-lenis-prevent-touch
          data-lenis-prevent-wheel
          data-h-scroll
          aria-label={ariaLabel}
          className="h-scroll flex w-full min-w-0 flex-nowrap items-stretch gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}