import { ArrowUpRight } from 'lucide-react';
import { portfolioSections } from '../data/content';
import { Reveal } from './Reveal';

export function PortfolioMap() {
  return (
    <div className="mt-10">
      <h3 className="font-display text-lg">Разделы портфолио</h3>
      <p className="mt-2 text-sm text-mist">Как в электронном портфолио Netfolio — те же направления, навигация по якорям сайта.</p>
      <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {portfolioSections.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.03}>
            <li>
              <a
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition hover:border-jade/35 hover:bg-white/[0.06]"
              >
                <span className="font-display text-parchment group-hover:text-jade">{item.label}</span>
                <ArrowUpRight size={16} className="shrink-0 text-mist transition group-hover:text-gold" />
              </a>
            </li>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}