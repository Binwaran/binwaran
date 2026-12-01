export type Star = { x: number; y: number; duration: number; delay: number; big: boolean };

/** Deterministic star field (same output on server and client, no hydration mismatch). Max 90 per brief §12. */
export function makeStars(count = 90, seed = 7): Star[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: Math.min(count, 90) }, () => ({
    x: +(rand() * 100).toFixed(2),
    y: +(rand() * 100).toFixed(2),
    duration: +(2 + rand() * 4).toFixed(2),
    delay: +(rand() * 5).toFixed(2),
    big: rand() > 0.9,
  }));
}
