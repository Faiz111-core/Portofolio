import { motion } from 'motion/react';
import { ABOUT_DATA } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
            01. Tentang Saya
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Memadukan Logika Analisis Sistem dengan Antarmuka Web Modern
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Narasi Utama */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleGlassMouseMove}
            className="glass-surface flex flex-col justify-between rounded-2xl p-8 lg:col-span-6"
          >
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {ABOUT_DATA.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-sm text-slate-400">
              Berorientasi pada kejelasan arsitektur informasi, efisiensi alur pengguna,
              dan keandalan sistem di lapangan.
            </div>
          </motion.article>

          {/* Tiga Pilar Kompetensi dalam Satu Kartu Glassmorphism (Tanpa Nested Cards) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleGlassMouseMove}
            className="glass-surface flex flex-col justify-between rounded-2xl p-8 lg:col-span-6"
          >
            <div className="divide-y divide-white/10">
              {ABOUT_DATA.pillars.map((pillar) => (
                <div key={pillar.index} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-sky-300">
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
