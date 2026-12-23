// Creatures as grids of cells: reading the published files, resizing, turning.

export interface Cells {
  w: number;
  h: number;
  /** One Float32Array of w*h values in 0..1 per channel. */
  data: Float32Array[];
}

/**
 * Decode Lenia's run-length format, as written by Chakazul/Lenia (Board.rle2arr): values 0..255,
 * "." is 0, "A".."X" are 1..24, a prefix "p".."y" adds 24 per letter, "o" is 255, "$" ends a row,
 * a number repeats what follows.
 */
export function decode(rle: string): { w: number; h: number; data: Float32Array } {
  const rows: number[][] = [[]];
  let count = '', prefix = '';
  for (const ch of rle.replace(/!$/, '')) {
    if (ch >= '0' && ch <= '9') { count += ch; continue; }
    if (ch >= 'p' && ch <= 'y') { prefix = ch; continue; }
    const n = count ? Number(count) : 1;
    if (ch === '$') for (let i = 0; i < n; i++) rows.push([]);
    else {
      let v: number;
      if (ch === '.' || ch === 'b') v = 0;
      else if (ch === 'o') v = 255;
      else if (prefix) v = (prefix.charCodeAt(0) - 112) * 24 + ch.charCodeAt(0) - 65 + 25;
      else v = ch.charCodeAt(0) - 65 + 1;
      const row = rows[rows.length - 1];
      for (let i = 0; i < n; i++) row.push(v / 255);
    }
    count = ''; prefix = '';
  }
  const h = rows.length, w = Math.max(...rows.map((r) => r.length));
  const data = new Float32Array(w * h);
  rows.forEach((row, y) => data.set(row, y * w));
  return { w, h, data };
}

/** The inverse of decode, for creatures the app captures. */
export function encode(w: number, h: number, data: ArrayLike<number>): string {
  const rows: string[] = [];
  for (let y = 0; y < h; y++) {
    let row = '', run = 0, last = -1;
    const flush = () => {
      if (!run) return;
      const ch = last === 0 ? '.' : last < 25 ? String.fromCharCode(64 + last)
        : String.fromCharCode(112 + Math.floor((last - 25) / 24)) + String.fromCharCode(65 + ((last - 25) % 24));
      row += (run > 1 ? run : '') + ch;
    };
    for (let x = 0; x < w; x++) {
      const v = Math.round(Math.min(1, Math.max(0, data[y * w + x])) * 255);
      if (v === last) run++;
      else { flush(); last = v; run = 1; }
    }
    if (last !== 0) flush();          // trailing zeros are implied
    rows.push(row);
  }
  return rows.join('$').replace(/\$+$/, '') + '!';
}

/** Several channels of the same creature, padded to one size. */
export function decodeAll(rles: string[]): Cells {
  const parts = rles.map(decode);
  const w = Math.max(...parts.map((p) => p.w)), h = Math.max(...parts.map((p) => p.h));
  return {
    w, h,
    data: parts.map((p) => {
      const out = new Float32Array(w * h);
      for (let y = 0; y < p.h; y++) out.set(p.data.subarray(y * p.w, (y + 1) * p.w), y * w);
      return out;
    }),
  };
}

/** Resize one axis with a triangle filter that widens when shrinking, so nothing aliases. */
function resizeAxis(src: Float32Array, w: number, h: number, nw: number): Float32Array {
  const out = new Float32Array(nw * h), scale = w / nw, support = Math.max(1, scale);
  for (let x = 0; x < nw; x++) {
    const centre = (x + 0.5) * scale;
    const lo = Math.max(0, Math.floor(centre - support)), hi = Math.min(w - 1, Math.ceil(centre + support));
    const weights: number[] = [];
    let sum = 0;
    for (let i = lo; i <= hi; i++) {
      const k = Math.max(0, 1 - Math.abs((i + 0.5 - centre) / support));
      weights.push(k); sum += k;
    }
    for (let y = 0; y < h; y++) {
      let v = 0;
      for (let i = lo; i <= hi; i++) v += src[y * w + i] * weights[i - lo];
      out[y * nw + x] = v / sum;
    }
  }
  return out;
}

function transpose(src: Float32Array, w: number, h: number): Float32Array {
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out[x * h + y] = src[y * w + x];
  return out;
}

/** The creature at `factor` times its size. */
export function resize(cells: Cells, factor: number): Cells {
  if (Math.abs(factor - 1) < 1e-6) return cells;
  const w = Math.max(1, Math.round(cells.w * factor)), h = Math.max(1, Math.round(cells.h * factor));
  return {
    w, h,
    data: cells.data.map((d) => {
      const wide = resizeAxis(d, cells.w, cells.h, w);
      return transpose(resizeAxis(transpose(wide, w, cells.h), cells.h, w, h), h, w);
    }),
  };
}

/** The creature turned by `angle` radians, on a canvas big enough to hold it. */
export function turn(cells: Cells, angle: number, flip = false): Cells {
  if (!angle && !flip) return cells;
  const c = Math.cos(angle), s = Math.sin(angle);
  const w = Math.ceil(Math.abs(cells.w * c) + Math.abs(cells.h * s)) + 2;
  const h = Math.ceil(Math.abs(cells.w * s) + Math.abs(cells.h * c)) + 2;
  const at = (d: Float32Array, x: number, y: number) => (x < 0 || y < 0 || x >= cells.w || y >= cells.h ? 0 : d[y * cells.w + x]);
  return {
    w, h,
    data: cells.data.map((d) => {
      const out = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x + 0.5 - w / 2, dy = y + 0.5 - h / 2;
          let sx = c * dx + s * dy;
          const sy = -s * dx + c * dy + cells.h / 2 - 0.5;
          if (flip) sx = -sx;
          sx += cells.w / 2 - 0.5;
          const x0 = Math.floor(sx), y0 = Math.floor(sy), fx = sx - x0, fy = sy - y0;
          out[y * w + x] = (at(d, x0, y0) * (1 - fx) + at(d, x0 + 1, y0) * fx) * (1 - fy)
            + (at(d, x0, y0 + 1) * (1 - fx) + at(d, x0 + 1, y0 + 1) * fx) * fy;
        }
      }
      return out;
    }),
  };
}
