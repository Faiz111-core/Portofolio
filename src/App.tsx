/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  useActiveSection,
  useParallaxScroll,
} from './hooks/usePortfolioEffects';

const SECTION_IDS = [
  'hero',
  'about',
  'projects',
  'experience',
  'education',
  'skills',
  'contact',
];

export default function App() {
  const scrollY = useParallaxScroll();
  const activeSection = useActiveSection(SECTION_IDS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100">
      {/* Latar belakang dark mode elegan dengan efek kedalaman parallax */}
      <AmbientBackground scrollY={scrollY} />

      {/* Navigasi sticky dengan butter-smooth scrolling */}
      <Navbar activeSection={activeSection} isScrolled={scrollY > 24} />

      {/* Konten Utama Terstruktur Per Section */}
      <main>
        <HeroSection scrollY={scrollY} />
        <AboutSection />
        <ProjectsSection onNotify={handleNotify} />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ContactSection onNotify={handleNotify} />
      </main>

      <Footer />

      {/* Notifikasi Toast Ringan */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 rounded-xl border border-white/15 bg-[#121620]/95 px-4 py-3 text-sm font-medium text-slate-100 shadow-2xl backdrop-blur-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
