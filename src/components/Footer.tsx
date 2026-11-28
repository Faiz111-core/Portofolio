import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { scrollToSection } from '../hooks/usePortfolioEffects';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE_DATA.name}.{' '}
          {PROFILE_DATA.location}.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection('#hero')}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
        >
          <span>Kembali ke Atas</span>
          <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
