interface AmbientBackgroundProps {
  scrollY: number;
}

/**
 * Latar belakang dark mode yang elegan namun tidak mencolok:
 * - Kanvas obsidian pekat (#090B10)
 * - Grid arsitektural tipis dengan radial mask agar memudar di tepi
 * - Lapisan kedalaman parallax lembut (aksen biru langit & indigo)
 */
export function AmbientBackground({ scrollY }: AmbientBackgroundProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#090B10]"
      aria-hidden="true"
    >
      {/* Lapisan grid arsitektural halus */}
      <div
        className="architectural-grid absolute inset-0 opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 30%, black 35%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 30%, black 35%, transparent 90%)',
        }}
      />

      {/* Lapisan parallax 1: Cahaya lembut bagian kiri atas */}
      <div
        className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full opacity-20 blur-[120px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.38) 0%, transparent 70%)',
          transform: `translate3d(0, ${scrollY * 0.06}px, 0)`,
        }}
      />

      {/* Lapisan parallax 2: Cahaya lembut bagian kanan tengah */}
      <div
        className="absolute -right-40 top-[26%] h-[580px] w-[580px] rounded-full opacity-15 blur-[130px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.36) 0%, transparent 70%)',
          transform: `translate3d(0, ${scrollY * -0.07}px, 0)`,
        }}
      />

      {/* Lapisan parallax 3: Cahaya halus bagian bawah */}
      <div
        className="absolute -bottom-44 left-[28%] h-[480px] w-[480px] rounded-full opacity-15 blur-[120px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(45, 212, 191, 0.28) 0%, transparent 70%)',
          transform: `translate3d(0, ${scrollY * 0.04}px, 0)`,
        }}
      />
    </div>
  );
}
