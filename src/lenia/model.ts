// The Lenia rule, as published.
//
//   A(t + 1/T) = clip( A(t) + 1/T * sum_k h_k * G_k( K_k * A_c0(k) ) )
//
// K_k is a ring-shaped kernel, G_k a bump-shaped growth function. Classic Lenia has one kernel and
// one channel (Chan 2019); the expanded universe has several of each (Chan 2020). The function
// shapes follow the two reference programs the species were published with: Chakazul/Lenia
// (LeniaND.py) for the classic species, and the OpenLenia tutorial notebook for the expanded ones.

/** Kernel core: the cross-section of one ring, on 0..1. */
export type Core = 'poly' | 'bell';
/** Growth function: how a neighbourhood sum becomes growth. */
export type Growth = 'poly' | 'gauss';

export interface Kernel {
  /** Ring heights, from the centre outwards (the paper's beta). */
  b: number[];
  /** Growth centre (mu) and width (sigma). */
  m: number;
  s: number;
  /** Weight of this kernel's growth (eta). */
  h: number;
  /** Radius relative to R (rho). */
  r: number;
  /** Channel read, channel written. */
  c0: number;
  c1: number;
}

export interface Rule {
  /** Kernel radius in cells, and steps per unit of time. */
  R: number;
  T: number;
  core: Core;
  growth: Growth;
  kernels: Kernel[];
  channels: number;
  /** Channels that move towards a target instead of growing ("asymptotic update"). */
  target?: boolean[];
  /** Squash the state with a sigmoid instead of clipping it to 0..1. */
  soft?: boolean;
}

export const MAX_KERNELS = 16;

const CORE: Record<Core, (r: number) => number> = {
  // LeniaND.py kernel_core[0], which is what kn=1 selects there.
  poly: (r) => (4 * r * (1 - r)) ** 4,
  // The tutorial's bell(r, 0.5, 0.15).
  bell: (r) => Math.exp(-(((r - 0.5) / 0.15) ** 2) / 2),
};

/** The growth function scaled to 0..1 (the growth itself is twice this, minus one). */
export function bump(growth: Growth, u: number, m: number, s: number): number {
  const d = u - m;
  // LeniaND.py growth_func[0] (gn=1), and the tutorial's bell(u, m, s).
  return growth === 'poly' ? Math.max(0, 1 - (d * d) / (9 * s * s)) ** 4 : Math.exp(-(d * d) / (2 * s * s));
}

/** Kernel height at a distance of `dist` cells from the centre, before normalising. */
export function shell(core: Core, k: Kernel, R: number, dist: number): number {
  const r = dist / (R * k.r);
  if (r >= 1) return 0;
  const B = k.b.length, Br = B * r;
  return k.b[Math.min(Math.floor(Br), B - 1)] * CORE[core](Math.min(Br % 1, 1));
}

/** How far the widest kernel reaches, in whole cells. */
export function reach(rule: Rule): number {
  return Math.ceil(rule.R * Math.max(...rule.kernels.map((k) => k.r)));
}

/**
 * Every kernel, sampled on one quadrant of the grid and normalised to sum to one over the disc.
 * The kernels are rings, so a weight at (dx, dy) is the weight at its three quarter-turns as well.
 * Layout: weights[((dy * (n + 1)) + dx) * MAX_KERNELS + k], with n = reach(rule).
 */
export function quadrant(rule: Rule): { n: number; weights: Float32Array } {
  const n = reach(rule), side = n + 1;
  const weights = new Float32Array(side * side * MAX_KERNELS);
  rule.kernels.forEach((k, ki) => {
    let sum = 0;
    for (let dy = 0; dy <= n; dy++) {
      for (let dx = 0; dx <= n; dx++) {
        const w = shell(rule.core, k, rule.R, Math.hypot(dx, dy));
        weights[(dy * side + dx) * MAX_KERNELS + ki] = w;
        // The centre counts once; a cell with dx >= 1 stands for four.
        sum += dx === 0 ? (dy === 0 ? w : 0) : 4 * w;
      }
    }
    for (let i = ki; i < weights.length; i += MAX_KERNELS) weights[i] /= sum;
  });
  return { n, weights };
}

/** The same rule at another cell size. The creature must be resampled by the same factor. */
export function scaled(rule: Rule, R: number): Rule {
  return { ...rule, R };
}

/** Parse the species lists' ring heights, e.g. "1/2,1,2/3". */
export function fractions(text: string): number[] {
  return text.split(',').map((f) => {
    const [a, b] = f.split('/').map(Number);
    return b ? a / b : a;
  });
}
