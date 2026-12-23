// Mutation: a small random change to the numbers of the rule, and the same numbers as text.

import type { Rule } from './model.ts';

/** A normally distributed number from a uniform source (Box-Muller). */
function normal(rnd: () => number): number {
  return Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
}

/**
 * Nudge every kernel's growth centre and width. One shared factor moves them together, which is
 * the direction in which the classic species have room (their niches are diagonal bands); a
 * smaller change of its own for each kernel moves across.
 */
export function mutate(rule: Rule, rnd: () => number, strength = 1): Rule {
  const shared = normal(rnd) * 0.035 * strength;
  return {
    ...rule,
    kernels: rule.kernels.map((k) => ({
      ...k,
      m: k.m * Math.exp(shared + normal(rnd) * 0.006 * strength),
      s: k.s * Math.exp(shared * 0.8 + normal(rnd) * 0.02 * strength),
    })),
  };
}

/** The mutable numbers as short text for a link: "m-s" per kernel in base 36, joined by dots. */
export function genes(rule: Rule): string {
  return rule.kernels.map((k) => `${Math.round(k.m * 1e5).toString(36)}-${Math.round(k.s * 1e5).toString(36)}`).join('.');
}

/** The rule with numbers read back from a link. Anything malformed or out of range is ignored. */
export function withGenes(rule: Rule, text: string): Rule {
  const parts = text.split('.');
  if (parts.length !== rule.kernels.length) return rule;
  const kernels = rule.kernels.map((k, i) => {
    const [m, s] = parts[i].split('-').map((p) => parseInt(p, 36) / 1e5);
    // A mutation walks; it does not jump. Numbers far from the published ones are not ours.
    return m > k.m / 3 && m < k.m * 3 && s > k.s / 3 && s < k.s * 3 ? { ...k, m, s } : null;
  });
  return kernels.every((k) => k) ? { ...rule, kernels: kernels as Rule['kernels'] } : rule;
}

/** Whether two rules have the same numbers, to the precision a link keeps. */
export function sameGenes(a: Rule, b: Rule): boolean {
  return genes(a) === genes(b);
}
