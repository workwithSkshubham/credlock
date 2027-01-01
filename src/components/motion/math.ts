export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function smoothstep(from: number, to: number, n: number) {
  const t = clamp01((n - from) / (to - from));
  return t * t * (3 - 2 * t);
}

/** Maps 0..1 onto 0..count-1, resting on each whole step before moving on. */
export function steppedProgress(progress: number, count: number) {
  const raw = clamp01(progress) * (count - 1);
  const base = Math.floor(raw);
  return base + smoothstep(0.25, 0.75, raw - base);
}
