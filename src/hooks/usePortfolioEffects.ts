import { useEffect, useState, type MouseEvent } from 'react';

/**
 * Menggulir halaman secara mulus (butter-smooth) ke elemen berdasarkan ID section.
 */
export function scrollToSection(href: string) {
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Mengukur posisi scroll secara ringan menggunakan requestAnimationFrame
 * untuk efek kedalaman parallax yang mulus tanpa membebani performa.
 */
export function useParallaxScroll(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrollY;
}

/**
 * Melacak section yang sedang aktif di viewport untuk menyorot menu navigasi.
 */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] || '');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

/**
 * Micro-interaction: memancarkan spotlight halus mengikuti posisi kursor
 * di atas permukaan kartu light glassmorphism.
 */
export function handleGlassMouseMove(event: MouseEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  event.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  event.currentTarget.style.setProperty('--mouse-y', `${y}px`);
}
