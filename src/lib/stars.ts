export type Star = { x: number; y: number; duration: number; delay: number; big: boolean };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** Deterministic twinkling stars (same output on server and client). Max 90 per brief §12. */
export function makeStars(count = 90, seed = 7): Star[] {
  const rand = rng(seed);
  return Array.from({ length: Math.min(count, 90) }, () => ({
    x: +(rand() * 100).toFixed(2),
    y: +(rand() * 100).toFixed(2),
    duration: +(2 + rand() * 4).toFixed(2),
    delay: +(rand() * 5).toFixed(2),
    big: rand() > 0.9,
  }));
}

/**
 * Static star dust as a CSS background tile: many tiny radial-gradient dots.
 * Zero DOM nodes and no animation cost, so the sky can look dense.
 */
export function makeStarDust(tile: number, count: number, seed: number): string {
  const rand = rng(seed);
  const dots: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.round(rand() * tile);
    const y = Math.round(rand() * tile);
    const r = rand() < 0.85 ? 0.6 : 1.1;
    const a = (0.35 + rand() * 0.6).toFixed(2);
    const tint = rand() < 0.2 ? "200,255,235" : rand() < 0.3 ? "200,210,255" : "255,255,255";
    dots.push(`radial-gradient(${r}px ${r}px at ${x}px ${y}px, rgba(${tint},${a}), transparent)`);
  }
  return dots.join(",");
}
