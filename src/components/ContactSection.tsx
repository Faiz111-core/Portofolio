import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { handleGlassMouseMove } from '../hooks/usePortfolioEffects';

interface ContactSectionProps {
  onNotify: (message: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(`Berhasil disalin: ${value}`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Salin manual: ${value}`);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      onNotify('Mohon lengkapi seluruh kolom formulir sebelum mengirim.');
      return;
    }

    const subject = encodeURIComponent(`Kolaborasi / Peluang dari ${trimmedName}`);
    const body = encodeURIComponent(
      `Nama: ${trimmedName}\nEmail: ${trimmedEmail}\n\nPesan:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PROFILE_DATA.contact.email}?subject=${subject}&body=${body}`;
    onNotify('Membuka aplikasi email default Anda...');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-sky-300 tabular-nums">
            06. Kontak &amp; Kolaborasi
          </p>
          <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Mari Bangun Solusi Digital Bersama
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleGlassMouseMove}
          className="glass-surface grid grid-cols-1 gap-10 rounded-2xl p-8 lg:grid-cols-12"
        >
          {/* Kolom Kiri: Informasi Kontak Langsung */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Hubungi Saya
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Terbuka untuk peluang magang, kolaborasi pengembangan website frontend,
                maupun diskusi seputar analisis kebutuhan sistem.
              </p>

              <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="text-sm font-medium text-white">
                        {PROFILE_DATA.contact.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(PROFILE_DATA.contact.email, 'email')
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/15"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Telepon / WhatsApp */}
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Telepon / WhatsApp</p>
                      <p className="font-mono text-sm font-medium tabular-nums text-white">
                        {PROFILE_DATA.contact.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(PROFILE_DATA.contact.phone, 'phone')
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/15"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={14} className="text-emerald-400" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Tautan Sosial Teks Bersih */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300">
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Tautan LinkedIn dapat diperbarui pada src/data/portfolioData.ts.'
                  )
                }
                className="underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
              >
                LinkedIn
              </button>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Tautan GitHub dapat diperbarui pada src/data/portfolioData.ts.'
                  )
                }
                className="underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
              >
                GitHub
              </button>
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
              <button
                type="button"
                onClick={() =>
                  onNotify(
                    'Tautan Portofolio eksternal dapat diperbarui pada src/data/portfolioData.ts.'
                  )
                }
                className="underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
              >
                Website Portofolio
              </button>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Pesan Langsung */}
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sender-name"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Nama Lengkap
                </label>
                <input
                  id="sender-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  required
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-email"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Email Anda
                </label>
                <input
                  id="sender-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@perusahaan.com"
                  required
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="sender-message"
                className="mb-2 block text-xs font-medium text-slate-300"
              >
                Pesan / Detail Kolaborasi
              </label>
              <textarea
                id="sender-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan peluang magang atau proyek yang ingin didiskusikan..."
                required
                className="w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 sm:w-auto"
            >
              <Send size={16} />
              <span>Kirim Pesan</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
