import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function DocumentList({ items, compact = false }) {
  return (
    <ul className="surface-card divide-y divide-slate-300/70">
      {items.map((doc, i) => (
        <Reveal key={doc.href} delay={compact ? i * 0.02 : i * 0.04}>
          <li>
            <a
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col gap-2 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between ${
                compact ? 'px-4 py-2.5 md:px-5' : 'px-4 py-3.5 md:px-6'
              }`}
            >
              <span className={`min-w-0 break-words font-display group-hover:text-jade ${compact ? 'text-base' : 'text-lg'}`}>
                {doc.title}
              </span>
              <span className="flex items-center gap-3 font-mono text-xs text-mist">
                {!compact && doc.topic && <span>{doc.topic}</span>}
                <span className="rounded-full border border-slate-400/45 bg-surface-muted/60 px-2 py-0.5">{doc.format}</span>
                <ArrowUpRight size={16} className="text-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}