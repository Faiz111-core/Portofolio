import { ArrowRight, Layers, LayoutGrid, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE_DATA } from '../data/portfolioData';
import { handleGlassMouseMove, scrollToSection } from '../hooks/usePortfolioEffects';

interface HeroSectionProps {
  scrollY: number;
}

const SYSTEM_STEPS = [
  {
    step: '01',
    title: 'Requirement & User Analysis',
    description: 'Memetakan kebutuhan bisnis menjadi alur sistem yang logis dan efisien.',
    icon: Layers,
  },
  {
    step: '02',
    title: 'Frontend UI Architecture',
    description: 'Membangun antarmuka website komersial yang responsif dan intuitif.',
    icon: LayoutGrid,
  },
  {
    step: '03',
    title: 'System Diagnostics & QA',
    description: 'Pengujian performa sistem serta ketahanan perangkat secara menyeluruh.',
    icon: ShieldCheck,
  },
];

export function HeroSection({ scrollY }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] items-center pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Kolom Kiri: Hierarki Tipografi & CTA Utama */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            {/* Kicker Teks Polos (Tanpa Pill & Tanpa Status Dot Berkedip) */}
            <p className="mb-4 text-sm font-medium text-sky-300">
              {PROFILE_DATA.availability}
            </p>

            <h1 className="font-display text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE_DATA.name}
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl">
              {PROFILE_DATA.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              {PROFILE_DATA.tagline}
            </p>

            {/* Tombol Aksi */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <span>Lihat Proyek Unggulan</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 backdrop-blur-md transition-all duration-150 hover:border-white/30 hover:bg-white/[0.11]"
              >
                Hubungi Saya
              </button>
            </div>

            {/* Metadata Lokasi & Institusi (Teks Bersih dengan Separator) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-6 text-sm text-slate-400">
              <span>{PROFILE_DATA.location}</span>
              <span aria-hidden="true">·</span>
              <span>S1 Sistem Informasi — UDINUS</span>
              <span aria-hidden="true">·</span>
              <span>Lulusan TKJ SMKN 1 Wirosari</span>
            </div>
          </motion.div>

          {/* Kolom Kanan: Kartu Light Glassmorphism Alur Kerja Sistem (Dengan Efek Parallax) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div
              onMouseMove={handleGlassMouseMove}
              style={{
                transform: `translate3d(0, ${Math.min(scrollY * 0.035, 28)}px, 0)`,
              }}
              className="glass-surface flex h-full flex-col justify-between rounded-2xl p-7 will-change-transform sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-display text-sm font-semibold text-white">
                    Pendekatan Pengembangan Sistem
                  </span>
                  <span className="font-mono text-xs tabular-nums text-sky-300">
                    01 — 03
                  </span>
                </div>

                {/* Daftar Alur Kerja dengan Pembatas Hairline (Tanpa Nested Cards) */}
                <div className="divide-y divide-white/10">
                  {SYSTEM_STEPS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.step}
                        className="group flex items-start gap-4 py-5 transition-transform duration-150 hover:translate-x-1"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300 transition-colors group-hover:bg-sky-400/20">
                          <Icon size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs tabular-nums text-slate-400">
                              {item.step}.
                            </span>
                            <h2 className="font-display text-base font-semibold text-white">
                              {item.title}
                            </h2>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 border-t border-white/10 pt-5">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">Fokus Utama</p>
                    <p className="mt-0.5 font-medium text-slate-100">
                      User-Centric Design
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Fondasi Teknis</p>
                    <p className="mt-0.5 font-medium text-slate-100">
                      TKJ &amp; Web Frontend
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
