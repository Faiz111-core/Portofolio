import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

export function EducationSection() {
  return (
    <section id="education" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
            04. Pendidikan
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Latar Belakang Akademik
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {EDUCATION_DATA.map((edu, index) => (
            <motion.article
              key={edu.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onMouseMove={handleGlassMouseMove}
              className="glass-surface flex flex-col justify-between rounded-2xl p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
                    <GraduationCap size={20} />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-sky-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white sm:text-2xl">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-200">
                  {edu.degree}
                </p>
                <p className="mt-1 text-sm text-slate-400">{edu.location}</p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-slate-400">
                  {edu.focusLabel}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {edu.topics.map((topic) => (
                    <li key={topic} className="flex items-baseline gap-2.5">
                      <span aria-hidden="true" className="text-sky-400">
                        —
                      </span>
                      <span>{topic}</span>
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
