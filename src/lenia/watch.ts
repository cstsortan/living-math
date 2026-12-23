// Watching the dish: how many creatures there are and what the biggest one is doing, measured
// from the cells a few times a second. Nothing here knows which species it is looking at.

export type Doing =
  | 'gone' | 'overgrowing' | 'dissolving' | 'dividing' | 'merging'
  | 'gliding' | 'circling' | 'spinning' | 'pulsing' | 'resting';

export interface Sight {
  /** Bodies of matter big enough to be a creature. */
  alive: number;
  doing: Doing;
  /** Total matter, in cells, and the share of the world that has some. */
  mass: number;
  cover: number;
  /** The creature being followed: centre and rough radius in cells, and its own matter. */
  x: number;
  y: number;
  size: number;
  body: number;
  /** Its speed in kernel radii per unit of time, and its spin in turns per unit of time. */
  speed: number;
  spin: number;
}

interface Body { mass: number; x: number; y: number; size: number; area: number }

/** Shortest way from a to b on a ring. */
const along = (a: number, b: number, size: number) => ((b - a + size * 1.5) % size) - size / 2;

export class Watcher {
  private readonly w: number;
  private readonly h: number;
  private readonly R: number;
  private readonly block: number;
  private last: { t: number; body: Body; phase: number; fold: number; heading: number | null } | null = null;
  private speed = 0;
  private spin = 0;
  private turning = 0;
  private masses: number[] = [];
  private counts: number[] = [];
  private totals: number[] = [];
  private event: { doing: Doing; until: number } | null = null;

  constructor(w: number, h: number, R: number) {
    this.w = w; this.h = h; this.R = R;
    this.block = Math.max(2, Math.round(R / 5));
  }

  /** Forget the past, after the app itself changed the dish (a seed, a reset, a restore). */
  forget(): void {
    this.last = null; this.masses = []; this.counts = []; this.totals = []; this.event = null;
    this.speed = this.spin = this.turning = 0;
  }

  /** Look at the world (w*h*4 bytes, channels in r g b) at time t, in the rule's units of time. */
  see(bytes: Uint8Array, t: number): Sight {
    const bodies = this.bodies(bytes);
    const creatures = bodies.filter((b) => b.mass >= 0.06 * this.R * this.R);
    const mass = bodies.reduce((sum, b) => sum + b.mass, 0);
    const cover = bodies.reduce((sum, b) => sum + b.area, 0);
    this.counts.push(creatures.length); this.totals.push(mass);
    if (this.counts.length > 12) { this.counts.shift(); this.totals.shift(); }

    if (!creatures.length) {
      this.last = null;
      return { alive: 0, doing: 'gone', mass, cover, x: this.w / 2, y: this.h / 2, size: this.R, body: 0, speed: 0, spin: 0 };
    }
    // Keep following the same creature: the one nearest to where the last one was heading.
    const far = (b: Body) => (this.last ? Math.hypot(along(this.last.body.x, b.x, this.w), along(this.last.body.y, b.y, this.h)) : 0);
    let body = creatures.reduce((a, b) => (b.mass > a.mass ? b : a));
    if (this.last) {
      const near = creatures.reduce((a, b) => (far(b) < far(a) ? b : a));
      if (far(near) < 2 * this.R) body = near; else this.last = null;
    }

    const { fold, phase } = this.symmetry(bytes, body);
    if (this.last && t > this.last.t) {
      const dt = t - this.last.t;
      const dx = along(this.last.body.x, body.x, this.w), dy = along(this.last.body.y, body.y, this.h);
      const speed = Math.hypot(dx, dy) / this.R / dt, heading = speed > 0.06 ? Math.atan2(dy, dx) : null;
      this.speed += 0.4 * (speed - this.speed);
      // Spin: how fast the body's strongest symmetry turns. Only comparable if it kept its fold.
      const turned = fold && fold === this.last.fold ? along(this.last.phase, phase, (2 * Math.PI) / fold) / (2 * Math.PI) / dt : 0;
      this.spin += 0.4 * (turned - this.spin);
      const veer = heading !== null && this.last.heading !== null ? along(this.last.heading, heading, 2 * Math.PI) / dt : 0;
      this.turning += 0.4 * (veer - this.turning);
      this.last = { t, body, phase, fold, heading };
    } else if (!this.last) {
      this.last = { t, body, phase, fold, heading: null };
      this.masses = [];
    }
    this.masses.push(body.mass);
    if (this.masses.length > 16) this.masses.shift();

    return { alive: creatures.length, doing: this.doing(t, cover), mass, cover, x: body.x, y: body.y, size: body.size, body: body.mass, speed: this.speed, spin: this.spin };
  }

  private doing(t: number, cover: number): Doing {
    const counts = this.counts, n = counts.length, totals = this.totals;
    // Overgrowth settles as stripes or spots over half the dish or more (0.50 to 0.68 of it, measured
    // for four species); a dish of healthy creatures stays under a third.
    if (cover > 0.4) return 'overgrowing';
    // A change in the number of creatures that has held for two looks is an event worth a few seconds.
    if (n >= 4 && counts[n - 1] === counts[n - 2] && counts[n - 2] !== counts[n - 4]) {
      const more = counts[n - 1] > counts[n - 4];
      if (more || totals[n - 1] > 0.8 * totals[n - 4]) this.event = { doing: more ? 'dividing' : 'merging', until: t + 6 };
    }
    if (this.event && t < this.event.until) return this.event.doing;
    if (n >= 5 && totals[n - 1] < 0.7 * totals[n - 5]) return 'dissolving';
    if (this.speed > 0.08) return Math.abs(this.turning) > 0.12 ? 'circling' : 'gliding';
    if (Math.abs(this.spin) > 0.004) return 'spinning';
    const m = this.masses;
    if (m.length >= 8) {
      const mean = m.reduce((a, b) => a + b, 0) / m.length;
      if ((Math.max(...m) - Math.min(...m)) / mean > 0.05) return 'pulsing';
    }
    return 'resting';
  }

  /** Bodies of touching matter, found on a coarse grid that wraps like the world does. */
  private bodies(bytes: Uint8Array): Body[] {
    const { w, h, block } = this, gw = Math.floor(w / block), gh = Math.floor(h / block);
    const grid = new Float32Array(gw * gh);
    for (let gy = 0; gy < gh; gy++) {
      for (let gx = 0; gx < gw; gx++) {
        let sum = 0;
        for (let y = gy * block; y < (gy + 1) * block; y++) {
          for (let x = gx * block; x < (gx + 1) * block; x++) { const i = (y * w + x) * 4; sum += bytes[i] + bytes[i + 1] + bytes[i + 2]; }
        }
        grid[gy * gw + gx] = sum / 255;
      }
    }
    const seen = new Uint8Array(gw * gh), bodies: Body[] = [], floor = 0.04 * block * block;
    for (let start = 0; start < grid.length; start++) {
      if (seen[start] || grid[start] <= floor) continue;
      // Flood from here, keeping unwrapped coordinates so a body across the edge stays in one piece.
      const stack = [start % gw, Math.floor(start / gw)], cells: number[] = [];
      seen[start] = 1;
      let mass = 0, sx = 0, sy = 0;
      while (stack.length) {
        const uy = stack.pop()!, ux = stack.pop()!;
        const v = grid[(((uy % gh) + gh) % gh) * gw + (((ux % gw) + gw) % gw)];
        mass += v; sx += v * ux; sy += v * uy; cells.push(ux, uy, v);
        for (const [nx, ny] of [[ux + 1, uy], [ux - 1, uy], [ux, uy + 1], [ux, uy - 1]]) {
          const at = (((ny % gh) + gh) % gh) * gw + (((nx % gw) + gw) % gw);
          if (!seen[at] && grid[at] > floor) { seen[at] = 1; stack.push(nx, ny); }
        }
      }
      const cx = sx / mass, cy = sy / mass;
      let spread = 0;
      for (let i = 0; i < cells.length; i += 3) spread += cells[i + 2] * ((cells[i] - cx) ** 2 + (cells[i + 1] - cy) ** 2);
      bodies.push({
        mass, area: cells.length / 3 / grid.length,
        x: ((((cx + 0.5) * block) % w) + w) % w, y: ((((cy + 0.5) * block) % h) + h) % h,
        size: Math.max(block, 1.6 * Math.sqrt(spread / mass) * block),
      });
    }
    return bodies;
  }

  /** The body's strongest rotational symmetry (2 to 8 fold) and which way it points. */
  private symmetry(bytes: Uint8Array, body: Body): { fold: number; phase: number } {
    const { w, h } = this, reach = Math.ceil(body.size * 1.5), cos = new Float64Array(9), sin = new Float64Array(9);
    let weight = 0;
    for (let dy = -reach; dy <= reach; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        const r = Math.hypot(dx, dy);
        if (r > reach || r < 1) continue;
        const x = (((Math.round(body.x) + dx) % w) + w) % w, y = (((Math.round(body.y) + dy) % h) + h) % h, i = (y * w + x) * 4;
        const v = (bytes[i] + bytes[i + 1] + bytes[i + 2]) * r;
        if (!v) continue;
        const angle = Math.atan2(dy, dx);
        weight += v;
        for (let n = 2; n <= 8; n++) { cos[n] += v * Math.cos(n * angle); sin[n] += v * Math.sin(n * angle); }
      }
    }
    let fold = 0, best = 0.03 * weight;
    for (let n = 2; n <= 8; n++) { const size = Math.hypot(cos[n], sin[n]); if (size > best) { best = size; fold = n; } }
    return { fold, phase: fold ? Math.atan2(sin[fold], cos[fold]) / fold : 0 };
  }
}
