import { CarFront, ExternalLink, Github, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

interface ProjectsSectionProps {
  onNotify: (message: string) => void;
}

type VehicleFilter = 'Semua' | 'SUV' | 'Sedan' | 'Hatchback';

export function ProjectsSection({ onNotify }: ProjectsSectionProps) {
  const project = PROJECTS_DATA[0];
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilter>('Semua');
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>(['unit-1']);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  const filteredUnits =
    vehicleFilter === 'Semua'
      ? project.sampleUnits
      : project.sampleUnits.filter((unit) => unit.type === vehicleFilter);

  const toggleCompare = (id: string) => {
    setSelectedCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length >= 2
          ? [prev[1], id]
          : [...prev, id]
    );
  };

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
            02. Proyek Unggulan
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Studi Kasus &amp; Implementasi Digital
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Menggabungkan analisis kebutuhan alur pelanggan dan pengembangan antarmuka web komersial.
          </p>
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleGlassMouseMove}
          className="glass-surface grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
        >
          {/* Kiri: Preview Interaktif Katalog Showroom */}
          <div className="flex flex-col justify-between border-b border-white/10 pb-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-display text-sm font-semibold text-white">
                  Simulasi Filter Katalog Unit
                </span>
                <div
                  role="tablist"
                  aria-label="Filter kategori kendaraan"
                  className="inline-flex rounded-lg bg-white/[0.06] p-1"
                >
                  {(['Semua', 'SUV', 'Sedan', 'Hatchback'] as VehicleFilter[]).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={vehicleFilter === tab}
                        onClick={() => setVehicleFilter(tab)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          vehicleFilter === tab
                            ? 'bg-sky-400 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Daftar Unit Katalog (Hairline Dividers, Tanpa Nested Cards) */}
              <div className="divide-y divide-white/10">
                {filteredUnits.map((unit) => {
                  const isCompared = selectedCompareIds.includes(unit.id);
                  return (
                    <div
                      key={unit.id}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-sky-300">
                          <CarFront size={18} />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-semibold text-white">
                            {unit.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {unit.type} · {unit.year} · {unit.transmission}
                          </p>
                          <p className="mt-1 font-mono text-xs tabular-nums text-sky-300">
                            {unit.price}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCompare(unit.id)}
                        className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          isCompared
                            ? 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-400/40'
                            : 'bg-white/[0.06] text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {isCompared ? 'Dipilih' : 'Bandingkan'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span>
                Unit dipilih untuk perbandingan:{' '}
                <strong className="font-mono tabular-nums text-slate-200">
                  {selectedCompareIds.length}/2
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setIsCaseStudyOpen(true)}
                className="font-medium text-sky-300 underline-offset-4 hover:underline"
              >
                Buka Perbandingan
              </button>
            </div>
          </div>

          {/* Kanan: Detail Proyek & Dampak */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Metadata Unboxed dengan Separator */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-sky-300">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{project.period}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-300">
                Peran: {project.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                {project.highlights.map((item) => (
                  <div key={item.label} className="text-sm leading-relaxed text-slate-300">
                    <span className="font-semibold text-white">{item.label}: </span>
                    {item.detail}
                  </div>
                ))}
              </div>

              {/* Tech Stack Unboxed */}
              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/10 pt-5 font-mono text-xs text-slate-300">
                <span className="text-slate-400">Tech Stack:</span>
                {project.techStack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < project.techStack.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCaseStudyOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-300"
              >
                <ExternalLink size={16} />
                <span>Lihat Detail &amp; Perbandingan</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Repositori GitHub dapat dihubungkan pada file src/data/portfolioData.ts.'
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
              >
                <Github size={16} />
                <span>GitHub Repository</span>
              </button>
            </div>
          </div>
        </motion.article>
      </div>

      {/* Modal Detail & Perbandingan Spesifikasi Unit */}
      {isCaseStudyOpen && (
        <ProjectComparisonModal
          project={project}
          selectedIds={selectedCompareIds}
          onClose={() => setIsCaseStudyOpen(false)}
        />
      )}
    </section>
  );
}

function ProjectComparisonModal({
  project,
  selectedIds,
  onClose,
}: {
  project: ProjectItem;
  selectedIds: string[];
  onClose: () => void;
}) {
  const unitsToCompare = project.sampleUnits.filter((u) =>
    selectedIds.includes(u.id)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-surface w-full max-w-2xl rounded-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs text-sky-300">{project.category}</p>
            <h3
              id="modal-project-title"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              Perbandingan Spesifikasi — {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/15"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5">
          {unitsToCompare.length === 0 ? (
            <p className="text-sm text-slate-300">
              Pilih minimal satu unit kendaraan pada daftar simulasi katalog untuk melihat
              perbandingan spesifikasi.
            </p>
          ) : (
            <div className="divide-y divide-white/10">
              {unitsToCompare.map((unit) => (
                <div key={unit.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-white">
                      {unit.name}
                    </h4>
                    <span className="font-mono text-sm tabular-nums text-sky-300">
                      {unit.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {unit.type} · Tahun {unit.year} · {unit.transmission}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{unit.specs}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-sky-400 px-5 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
}
