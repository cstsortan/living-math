// The slide box: the creatures the app shows, in order, with a line about each and its colours.

import { PUBLISHED, type Published } from './lenia/species.ts';

export interface Slide {
  id: string;
  /** What to look for, in plain words. */
  note: string;
  /** Three pigments, thin to dense (or one per channel), and the colour of its glow. */
  inks: [string, string, string, string];
  /** Time units per second: slow rules run a little faster so nothing drags. */
  pace?: number;
  /** How many to start with at most. */
  most?: number;
  species: Published;
}

const TEAL = ['#0f6f78', '#58d2bd', '#f3f7e2', '#19a99c'] as const;
const ROSE = ['#7c1f55', '#ec6d92', '#ffe6d6', '#d13a78'] as const;
const AMBER = ['#7d4410', '#eda63a', '#fff4c8', '#d8861c'] as const;
const VIOLET = ['#3a2c92', '#9382f2', '#efe9ff', '#6452dc'] as const;
const LIME = ['#2a5f22', '#9fd551', '#f5ffd2', '#69b82c'] as const;
const ICE = ['#17498c', '#5eabf2', '#ebf6ff', '#2c7ddc'] as const;
const CORAL = ['#8a2a1c', '#f5825c', '#fff0d8', '#e0542e'] as const;

const slide = (id: string, note: string, inks: readonly string[], more: Partial<Slide> = {}): Slide =>
  ({ id, note, inks: [...inks] as Slide['inks'], species: PUBLISHED[id], ...more });

export const SLIDES: Slide[] = [
  slide('orbium', 'The best known Lenia creature. It glides in a straight line and never stops.', TEAL),
  slide('emitter', 'A glider gun. It turns on the spot and lets small gliders go, one after another.', ['#ff6f61', '#3fd7c4', '#6f7dff', '#8a7cf0'], { most: 1, pace: 4 }),
  slide('hydrogeminium', 'A long swimmer with a row of ribs.', ROSE, { most: 3 }),
  slide('aquarium', 'Three kinds of matter in one body. It divides, and the dish fills with a colony.', ['#ff5d73', '#37d8c2', '#7384ff', '#7d6ff0'], { most: 2, pace: 4 }),
  slide('gyrorbium', 'An Orbium that cannot go straight. It swims in circles.', AMBER),
  slide('hexadeca', 'Sixteen teeth around a ring of bubbles.', VIOLET, { most: 3 }),
  slide('paraptera', 'Wide wings on a hollow body. It glides.', ICE, { most: 3 }),
  slide('octadentium', 'A gear with eight teeth. It turns on the spot.', LIME, { most: 4 }),
  slide('asterium', 'A star, turning slowly.', CORAL),
  slide('hexakronium', 'Six chambers in a row, moving as one.', AMBER, { most: 3 }),
  slide('pentafolium', 'A flower that flickers.', ROSE),
  slide('velox', 'A disc with a spiral inside. It spins as it travels.', TEAL, { most: 4 }),
  slide('helicium', 'A bean with two hollows, turning like a propeller.', ICE, { most: 3 }),
  slide('aerogeminium', 'It stays where it is and pulses.', VIOLET, { most: 3 }),
  slide('trilapillium', 'A small gem with rings. Several fit in a dish.', LIME),
  slide('synorbium', 'Two Orbiums joined side by side, gliding as one.', CORAL),
  slide('gyrogeminium', 'A swimmer bent into a curve. It goes round and round.', AMBER, { most: 3 }),
];

export const slideOf = (id: string | null): Slide => SLIDES.find((s) => s.id === id) ?? SLIDES[0];

/** "#rrggbb" as three numbers in 0..1. */
export const rgb = (hex: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
