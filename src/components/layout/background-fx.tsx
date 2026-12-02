"use client";

/**
 * Ambient backdrop for the midnight theme: deep blue / cyan / purple colour
 * fields, a faint grid and slow drift. Pure CSS so it never blocks paint.
 */
export function BackgroundFX() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_8%_-12%,rgba(37,99,235,0.28),transparent_62%),radial-gradient(1000px_620px_at_92%_4%,rgba(124,58,237,0.26),transparent_62%),radial-gradient(900px_700px_at_50%_108%,rgba(34,211,238,0.14),transparent_62%)]" />

      {/* Drifting colour fields */}
      <div className="absolute -left-28 top-24 h-72 w-72 rounded-full bg-[var(--lilac)] opacity-30 blur-3xl animate-float-slow" />
      <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[var(--forest)] opacity-30 blur-3xl animate-float" />
      <div className="absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-[var(--lime)] opacity-15 blur-3xl animate-drift" />

      {/* Faint grid */}
      <div className="absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_72%)]" />
    </div>
  );
}

export default BackgroundFX;