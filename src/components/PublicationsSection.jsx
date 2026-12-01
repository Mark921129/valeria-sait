import { ArrowUpRight, FileText } from 'lucide-react';
import { publications } from '../data/content';
import { Reveal } from './Reveal';

export function PublicationsSection({ embedded = false }) {
  const inner = (
    <>
      {!embedded && (
        <Reveal>
          <p className="eyebrow">Научная деятельность</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">Публикации в «Вестник науки»</h2>
          <p className="mt-4 max-w-2xl text-mist">Автор: Дубровина В.В. · МАОУ СОШ № 20, г. Южно-Сахалинск.</p>
        </Reveal>
      )}
      {embedded && (
        <p className="mb-4 text-sm text-mist">Автор: Дубровина В.В. · МАОУ СОШ № 20</p>
      )}

      <div className={embedded ? 'space-y-4' : 'mt-8 space-y-4'}>
          {publications.map((pub, i) => (
            <Reveal key={pub.title} delay={i * 0.08}>
              <article className="glass-panel p-5 md:p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <p className="eyebrow">{pub.journal}</p>
                    <h3 className="mt-2 font-display text-xl leading-snug text-parchment">{pub.title}</h3>
                    <p className="mt-3 font-mono text-xs text-gold">{pub.meta}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a href={pub.spravka} target="_blank" rel="noopener noreferrer" className="btn-ghost gap-2 !px-4 !py-2 text-sm">
                      <FileText size={16} />
                      Справка
                    </a>
                    <a href={pub.certificate} target="_blank" rel="noopener noreferrer" className="btn-primary gap-2 !px-4 !py-2 text-sm">
                      Сертификат
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
    </>
  );

  if (embedded) return inner;

  return (
    <section id="publications" className="border-t border-slate-400/40 py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">{inner}</div>
    </section>
  );
}