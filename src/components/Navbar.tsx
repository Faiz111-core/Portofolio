import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_LINKS, PROFILE_DATA } from '../data/portfolioData';
import { scrollToSection } from '../hooks/usePortfolioEffects';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
}

/**
 * Navigasi sticky dengan 3 zona bersih:
 * 1. Wordmark nama (satu baris)
 * 2. Tautan navigasi teks (tanpa pill/kapsul)
 * 3. Tombol aksi utama (Contact)
 */
export function Navbar({ activeSection, isScrolled }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'border-b border-white/10 bg-[#090B10]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zona 1: Wordmark Tunggal */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="font-display text-lg font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:text-sky-300"
        >
          {PROFILE_DATA.shortName}
        </a>

        {/* Zona 2: Tautan Navigasi Desktop (Clean Typography) */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-sky-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-sky-400 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zona 3: Aksi Utama */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className="hidden rounded-lg bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 md:inline-flex"
          >
            Contact
          </button>

          {/* Tombol Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-slate-100 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Drawer Navigasi Mobile */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0D1017]/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-sky-300'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-sky-400 px-4 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
