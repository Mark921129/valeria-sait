import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../Reveal';

/** Кратко: что указано в приказе/справке именно по Дубровиной В.В. */
export function AssignmentRegistry({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-3">
      {items.map((row, i) => (
        <Reveal key={row.id} delay={i * 0.03}>
          <li className="surface-card p-4 md:p-5">
            <p className="font-mono text-[0.68rem] uppercase tracking-widest text-gold">{row.order}</p>
            <h4 className="mt-1 font-display text-lg text-parchment">{row.title}</h4>
            <p className="mt-2 text-sm font-medium text-jade">{row.role}</p>
            {row.detail && <p className="mt-1 text-sm text-mist">{row.detail}</p>}
            {row.href && (
              <a
                href={row.href}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-chip mt-3 inline-flex"
              >
                Копия документа
                <ArrowUpRight size={14} />
              </a>
            )}
          </li>
        </Reveal>
      ))}
    </ul>
  );
}