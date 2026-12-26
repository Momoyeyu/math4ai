import type { Period } from './review';

// Keep core maths available as prerequisites on both sides of the midterm.
// Topic-specific cards use the period of the lesson that introduces them.
const shared = new Set([
  'lipschitz-gradient', 'directional-curvature', 'gram-matrix', 'geometric-series', 'matrix-power',
]);
const early = new Set([
  'bayes-posterior', 'diagonalization', 'dimension-reduction', 'gaussian-distribution',
  'gram-schmidt', 'kkt', 'lagrange', 'low-rank', 'map-mmse', 'maximum-likelihood', 'ridge',
]);

export function referencePeriod(id: string, source: string): Period | undefined {
  if (shared.has(id)) return;
  if (early.has(id)) return 'pre';
  if (source.startsWith('S3.')) return 'post';
}

export function basicsPeriod(id: string): Period | undefined {
  if (id === 'gradient-descent') return 'post';
  if (id === 'midterm' || id === 'least-squares') return 'pre';
}
