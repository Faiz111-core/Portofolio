import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS_DATA, type SkillCategory } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

type SkillFilter = 'all' | SkillCategory['id'];

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'analysis', label: 'System Analysis' },
  { id: 'frontend', label: 'Frontend Web' },
  { id: 'support', label: 'IT Support' },
  { id: 'soft', label: 'Soft Skills' },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
              05. Keahlian &amp; Tech Stack
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Kompetensi Teknis &amp; Analitis
            </h2>
          </motion.div>

          {/* Segmented Control Filter Interaktif */}
          <div
            role="tablist"
            aria-label="Filter kategori keahlian"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                  activeFilter === tab.id
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <motion.article
              key={category.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleGlassMouseMove}
              className="glass-surface flex flex-col justify-between rounded-2xl p-8"
            >
              <div>
                <div className="flex items-baseline gap-3 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs tabular-nums text-sky-300">
                    {category.index}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Daftar Keahlian Bersih dengan Hairline Separator (Tanpa Candy Pills) */}
                <ul className="mt-5 divide-y divide-white/10">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between py-3 text-sm font-medium text-slate-200 first:pt-1 last:pb-0"
                    >
                      <span>{skill}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-sky-400/70"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
