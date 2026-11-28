import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
            03. Pengalaman Kerja
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Pengalaman Praktis &amp; Layanan Teknis
          </h2>
        </motion.div>

        <div className="space-y-8">
          {EXPERIENCE_DATA.map((exp) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onMouseMove={handleGlassMouseMove}
              className="glass-surface rounded-2xl p-8"
            >
              {/* Header Pengalaman: Judul, Perusahaan & Metadata Unboxed */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-sky-300">
                    {exp.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
                  <span>{exp.location}</span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-200">
                    {exp.period}
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="text-slate-300">{exp.type}</span>
                </div>
              </div>

              {/* 3 Kolom Tanggung Jawab (Tanpa Nested Cards, Dipisah Garis Tipis) */}
              <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
                {exp.responsibilities.map((item, idx) => (
                  <div key={item.title} className="space-y-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs tabular-nums text-sky-300">
                        0{idx + 1}
                      </span>
                      <h4 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
