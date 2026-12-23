// The gallery: which published creatures the app shows, and what it says about them.

import { decodeAll, resize, type Cells } from './cells.ts';
import { fractions, type Rule } from './model.ts';
import { PUBLISHED } from './published.ts';

/** A creature as its source gives it. */
export interface Published {
  name: string;
  /** "list" is Chan's species list (animals.json), "tutorial" the OpenLenia notebook. */
  from: 'list' | 'tutorial';
  /** Its code in the species list. */
  code?: string;
  R: number;
  T: number;
  /** The kernel and growth shapes of the program it was published with. */
  functions: 'poly' | 'bell';
  target?: boolean[];
  soft?: boolean;
  kernels: { b: string; m: number; s: number; h: number; r: number; c0: number; c1: number }[];
  cells: string[];
}

export function ruleOf(p: Published): Rule {
  return {
    R: p.R, T: p.T,
    core: p.functions, growth: p.functions === 'poly' ? 'poly' : 'gauss',
    kernels: p.kernels.map((k) => ({ ...k, b: fractions(k.b) })),
    channels: p.cells.length,
    target: p.target, soft: p.soft,
  };
}

/** The creature and its rule at a cell size of R (the published size if left out). */
export function at(p: Published, R = p.R): { rule: Rule; cells: Cells } {
  return { rule: { ...ruleOf(p), R }, cells: resize(decodeAll(p.cells), R / p.R) };
}

export { PUBLISHED };
