// Loads a character's animation frames and measures each one, so frames of
// different widths line up on the feet and attacks peak on the widest frame.

import { CHARACTERS } from '../assets';

export interface Frame { img: HTMLImageElement | HTMLCanvasElement; w: number; h: number; anchorX: number; torsoL: number; torsoR: number }
export interface Anim { frames: Frame[]; peak: number }
export type Bank = Record<string, Anim>;

// Offset from a frame's anchor to the body centre, from the first stance frame.
export function centreOffset(bank: Bank): number {
  const f = bank.IDLE?.frames[0];
  if (!f) return 0;
  return Math.round(((f.torsoR - f.anchorX) - (f.anchorX - f.torsoL)) / 2);
}

const imgCache = new Map<string, Promise<Frame | null>>();

// ---- props painted onto whole sprite sets (to match the mugshots) ----
type Edit = (d: Uint8ClampedArray, w: number, h: number) => boolean;
const px = (_d: Uint8ClampedArray, w: number, x: number, y: number) => (y * w + x) * 4;
function opaqueBox(d: Uint8ClampedArray, w: number, h: number) {
  let t = h, b = -1, l = w, r = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[px(d, w, x, y) + 3] > 40) { t = Math.min(t, y); b = Math.max(b, y); l = Math.min(l, x); r = Math.max(r, x); }
  return { t, b, l, r };
}
function paint(d: Uint8ClampedArray, w: number, x: number, y: number, rgb: [number, number, number]) {
  if (x < 0 || y < 0 || x >= w) return;
  const i = px(d, w, x, y); if (i + 3 >= d.length) return;
  d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2]; d[i + 3] = 255;
}
const STAR = ['00100', '00100', '11111', '01110', '01010'];
const PROPS: Record<string, Edit> = {
  // Maoist: the grey bladed hat repainted cap green, a red star on the front
  kunglao: (d, w, h) => {
    const bb = opaqueBox(d, w, h);
    if (bb.b < 0 || bb.b - bb.t < (bb.r - bb.l) * 0.9) return false; // upright frames only
    const limit = bb.t + Math.round((bb.b - bb.t) * 0.2);
    let n = 0, sx = 0, sy = 0;
    for (let y = bb.t; y <= limit; y++) for (let x = bb.l; x <= bb.r; x++) {
      const i = px(d, w, x, y);
      if (d[i + 3] <= 40) continue;
      const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
      if (mx - mn > 32 || mx < 70) continue; // grey metal only
      // the green of the hand-drawn mugshot's cap (79,122,41 at mid grey)
      d[i] = mx * 0.69; d[i + 1] = Math.min(255, mx * 1.06); d[i + 2] = mx * 0.36;
      n++; sx += x; sy += y;
    }
    if (n < 30) return n > 0;
    const cx = Math.round(sx / n), cy = Math.round(sy / n);
    STAR.forEach((row, ry) => [...row].forEach((v, rx) => { if (v === '1') paint(d, w, cx + rx - 2, cy + ry - 2, [212, 32, 32]); }));
    return true;
  },
  // Khayati: sunglasses just under the front of the red headband (his
  // forehead), painted only on skin within a face's width of it, so a raised
  // arm or the band's trailing tails never catch them
  liukang: (d, w, h) => {
    const bb = opaqueBox(d, w, h);
    if (bb.b < 0 || bb.b - bb.t < (bb.r - bb.l) * 0.9) return false;
    const red = (i: number) => d[i + 3] > 40 && d[i] > 140 && d[i + 1] < 90 && d[i + 2] < 90;
    let front = -1;
    for (let y = bb.t; y <= bb.t + 16; y++) for (let x = bb.l; x <= bb.r; x++) if (red(px(d, w, x, y))) front = Math.max(front, x);
    if (front < 0) return false;
    let bottom = -1;
    for (let y = bb.t; y <= bb.t + 20; y++) for (let x = front - 5; x <= front; x++) if (x >= 0 && red(px(d, w, x, y))) bottom = Math.max(bottom, y);
    if (bottom < 0) return false;
    const skin = (i: number) => d[i + 3] > 40 && d[i] > 90 && d[i] > d[i + 1] && d[i + 1] > d[i + 2];
    let n = 0;
    for (let y = bottom + 2; y <= bottom + 4; y++) for (let x = front - 9; x <= front + 1; x++) {
      if (x < 0 || x >= w) continue;
      const i = px(d, w, x, y);
      if (skin(i)) { paint(d, w, x, y, [10, 10, 10]); n++; }
    }
    return n > 0;
  },
  // Bernstein: Sonya's blonde ponytail cut to a short dark pixie cut. Found
  // from the black headband (the topmost run of 5+ dark pixels with a face
  // under its front end): the crown above it goes dark brown, the hair just
  // behind it too, and the ponytail behind the head is cut away. Frames where
  // the band isn't found (falls, flips) keep the art as drawn.
  sonya: (d, w, h) => {
    const bb = opaqueBox(d, w, h);
    if (bb.b < 0) return false;
    const op = (x: number, y: number) => d[px(d, w, x, y) + 3] > 40;
    const dark = (x: number, y: number) => { const i = px(d, w, x, y); return op(x, y) && Math.max(d[i], d[i + 1], d[i + 2]) < 70; };
    const light = (x: number, y: number) => {
      const i = px(d, w, x, y), r = d[i], g = d[i + 1], b = d[i + 2];
      if (!op(x, y)) return false;
      if (r >= 235 && g >= 215 && b >= 185) return true;   // white and cream highlights
      return r > 110 && g > 25 && b < 0.6 * g && r - g > 40; // the blonde's orange shading
    };
    const skin = (x: number, y: number) => { const i = px(d, w, x, y), r = d[i], g = d[i + 1], b = d[i + 2]; return op(x, y) && r > 150 && r - g >= 40 && r - g <= 140 && b < g; };
    let by = -1, bl = -1;
    for (let y = bb.t; y < Math.min(h, bb.t + 22) && by < 0; y++) {
      let run = 0;
      for (let x = 0; x < w; x++) { run = dark(x, y) ? run + 1 : 0; if (run >= 5) { by = y; bl = x - run + 1; break; } }
    }
    if (by < 0) return false;
    let br = bl;
    while (br + 1 < w && dark(br + 1, by)) br++;
    if (br - bl > 18) return false;
    let crown = 0, face = 0;
    for (let y = Math.max(0, by - 6); y < by; y++) for (let x = bl; x <= br; x++) if (op(x, y)) crown++;
    for (let y = by + 1; y < Math.min(h, by + 11); y++) for (let x = Math.max(0, br - 8); x < Math.min(w, br + 4); x++) if (skin(x, y)) face++;
    if (!crown || face < 6) return false;
    const darken = (x: number, y: number) => {
      const i = px(d, w, x, y), lum = (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10;
      paint(d, w, x, y, [28 + lum * 0.2, 18 + lum * 0.12, 12 + lum * 0.07]);
    };
    for (let y = Math.max(0, by - 8); y < by; y++) for (let x = Math.max(0, bl - 3); x < Math.min(w, br + 2); x++) if (op(x, y) && !dark(x, y)) darken(x, y);
    // the ponytail: light pixels behind the head plus the shading between them
    const y0 = Math.max(0, by - 8), y1 = Math.min(h, by + 16);
    const L = (x: number, y: number) => x < bl - 1 && light(x, y);
    const cut: [number, number][] = [];
    for (let y = y0; y < y1; y++) for (let x = 0; x < bl - 1; x++) {
      if (!op(x, y)) continue;
      let n = 0;
      for (let yy = Math.max(0, y - 1); yy < Math.min(h, y + 2); yy++) for (let xx = Math.max(0, x - 1); xx < Math.min(w, x + 2); xx++) if (L(xx, yy)) n++;
      if (L(x, y) || n >= 3) cut.push([x, y]);
    }
    for (const [x, y] of cut) {
      if (x >= bl - 3 && y <= by + 5) darken(x, y);
      else d[px(d, w, x, y) + 3] = 0;
    }
    return true;
  },
  // de Jong: Sindel's white hair turned long, dark and slightly curly: dark
  // brown with slanted darker strands, and a broken outline (some edge pixels
  // bitten out, some added outside). Light pixels among skin (face highlights)
  // stay as drawn.
  sindel: (d, w, h) => {
    const at = (x: number, y: number) => px(d, w, x, y);
    const op = (x: number, y: number) => d[at(x, y) + 3] > 40;
    const H = new Uint8Array(w * h), S = new Uint8Array(w * h);
    let n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!op(x, y)) continue;
      const i = at(x, y), r = d[i], g = d[i + 1], b = d[i + 2];
      if (Math.max(r, g, b) - Math.min(r, g, b) < 30 && (r * 3 + g * 6 + b) / 10 >= 88) H[y * w + x] = 1;
      if (r > 120 && r - g > 25 && g > b) S[y * w + x] = 1;
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!H[y * w + x]) continue;
      let s = 0;
      for (let yy = Math.max(0, y - 2); yy < Math.min(h, y + 3); yy++) for (let xx = Math.max(0, x - 2); xx < Math.min(w, x + 3); xx++) s += S[yy * w + xx];
      if (s >= 8) H[y * w + x] = 2; // skin highlight, not hair
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (H[y * w + x] === 1) n++;
    if (n < 20) return false;
    const hair = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && H[y * w + x] === 1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (!hair(x, y)) continue;
      const i = at(x, y);
      let lum = (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10;
      if ((x + Math.floor(y / 3) * 2 + (Math.floor(y / 6) % 2) * 3) % 5 === 0) lum *= 0.55;
      paint(d, w, x, y, [22 + lum * 0.24, 12 + lum * 0.14, 8 + lum * 0.08]);
    }
    const N4: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const clear = (x: number, y: number) => x < 0 || y < 0 || x >= w || y >= h || !op(x, y);
    const bites: number[] = [], adds: number[] = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (hair(x, y) && N4.some(([dx, dy]) => clear(x + dx, y + dy)) && (x * 7 + y * 13) % 5 === 0) bites.push(at(x, y));
      if (!op(x, y) && (x * 11 + y * 5) % 4 === 0 && N4.some(([dx, dy]) => hair(x + dx, y + dy))) adds.push(y * w + x);
    }
    for (const i of bites) d[i + 3] = 0;
    for (const k of adds) paint(d, w, k % w, Math.floor(k / w), [34, 20, 12]);
    return true;
  },
};

// ---- costume colours, remapped on every frame at load ----
// Each rule takes a pixel's hue (0-360), saturation and value (0-1) and
// returns new ones, or null to leave it. Skin, hair and eyes fall outside
// every rule. The mugshots and big portraits were repainted once with the
// same rules (the *_sos.png and mugshot PNGs).
type Tint = (h: number, s: number, v: number) => [number, number, number] | null;
const RECOLOR: Record<string, Tint> = {
  // Bureaucrat: Stryker's police blue to Party red
  stryker: (h, s, v) => (s > 0.22 && h >= 185 && h <= 255 ? [356, Math.min(1, s * 1.05), Math.min(1, v * 0.95)] : null),
  // Isou: Sub-Zero's blue to violet
  subzero: (h, s, v) => (s > 0.22 && h >= 185 && h <= 265 ? [276, Math.min(1, s * 0.9), Math.min(1, v * 1.05)] : null),
  // CRS: Sektor's red to police blue (the Bureaucrat took the red)
  sektor: (h, s, v) => (s > 0.35 && (h <= 22 || h >= 335) ? [222, Math.min(1, s * 0.95), Math.min(1, v * 1.05)] : null),
  // Breton: gold, for his epitaph, "Je cherche l'or du temps": Jax's purple
  // trousers and his steel arms
  jax: (h, s, v) => (s > 0.25 && h >= 255 && h <= 315 ? [40, Math.min(1, s * 0.9), Math.min(1, v * 1.1 + 0.05)] : s < 0.15 && v >= 0.3 && v <= 0.92 ? [44, 0.55, Math.min(1, v * 1.05)] : null),
  // Recuperator: Kano's black to navy and his steel to white; the red stays,
  // so the costume is red, white and blue
  kano: (_h, s, v) => (s >= 0.2 || v < 0.07 ? null : v < 0.42 ? [224, 0.72, 0.16 + v * 1.05] : [0, 0, Math.min(1, 0.72 + v * 0.3)]),
  // Bernstein: Sonya's green to magenta (the women stay off the gold,
  // violet, red and blue the men wear)
  sonya: (h, s, v) => (s > 0.3 && h >= 45 && h <= 115 ? [326, Math.min(1, s * 0.85), Math.min(1, v * 0.95)] : null),
  // de Jong: Sindel's purple to emerald
  sindel: (h, s, v) => (s > 0.25 && h >= 250 && h <= 315 ? [142, Math.min(1, s * 0.9), Math.min(1, v * 0.92)] : null),
};
function recolor(d: Uint8ClampedArray, tint: Tint): boolean {
  let n = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] <= 40) continue;
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn;
    let h = 0;
    if (c > 0) h = mx === r ? 60 * (((g - b) / c) % 6) : mx === g ? 60 * ((b - r) / c + 2) : 60 * ((r - g) / c + 4);
    if (h < 0) h += 360;
    const out = tint(h, mx ? c / mx : 0, mx);
    if (!out) continue;
    const [H, S, V] = out, C = V * S, X = C * (1 - Math.abs(((H / 60) % 2) - 1)), m = V - C;
    const [R, G, B] = H < 60 ? [C, X, 0] : H < 120 ? [X, C, 0] : H < 180 ? [0, C, X] : H < 240 ? [0, X, C] : H < 300 ? [X, 0, C] : [C, 0, X];
    d[i] = Math.round((R + m) * 255); d[i + 1] = Math.round((G + m) * 255); d[i + 2] = Math.round((B + m) * 255);
    n++;
  }
  return n > 0;
}

// Per-folder [width, height] scale for a different build. Bernstein is
// slight and gamine (Jo: "you know like audrey hepburn"): Sonya's frames at
// 84% width and 92% height, after the props and colours. De Jong is full
// figured (Jo: "JdJ = full figured"): Sindel's frames at 110% width.
const BUILD: Record<string, [number, number]> = { sonya: [0.84, 0.92], sindel: [1.10, 1] };

function loadFrame(src: string): Promise<Frame | null> {
  let p = imgCache.get(src);
  if (p) return p;
  p = new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const w0 = img.naturalWidth, h0 = img.naturalHeight;
      const folder = (f: string) => src.includes(`/${f}/`);
      const c0 = document.createElement('canvas');
      c0.width = w0; c0.height = h0;
      const g0 = c0.getContext('2d', { willReadFrequently: true })!;
      g0.drawImage(img, 0, 0);
      const raw = g0.getImageData(0, 0, w0, h0);
      // the creator's MS Paint props, painted onto every frame as it loads;
      // props first, on the stock colours they look for (Sonya's headband and
      // blonde, Sindel's white hair), then the costume colours
      const edit = Object.entries(PROPS).find(([f]) => folder(f))?.[1];
      const tint = Object.entries(RECOLOR).find(([f]) => folder(f))?.[1];
      const propped = edit ? edit(raw.data, w0, h0) : false;
      const tinted = tint ? recolor(raw.data, tint) : false;
      if (propped || tinted) g0.putImageData(raw, 0, 0);
      // a slighter build (Bernstein): the frame redrawn narrower and a little
      // shorter, nearest-neighbour so the pixels stay crisp
      const sc = Object.entries(BUILD).find(([f]) => folder(f))?.[1];
      const w = sc ? Math.max(1, Math.round(w0 * sc[0])) : w0, h = sc ? Math.max(1, Math.round(h0 * sc[1])) : h0;
      let c = c0, data = raw.data;
      if (sc) {
        c = document.createElement('canvas'); c.width = w; c.height = h;
        const g = c.getContext('2d', { willReadFrequently: true })!;
        g.imageSmoothingEnabled = false;
        g.drawImage(c0, 0, 0, w, h);
        data = g.getImageData(0, 0, w, h).data;
      }
      const edited = propped || tinted || !!sc;
      // anchor = the torso: the column with the most opaque pixels, smoothed
      // over 7 px. Extended arms and legs are thin, so they never win; this
      // keeps the body still while a limb moves.
      const col = new Array(w).fill(0);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) col[x]++;
      let best = Math.floor(w / 2), bestV = -1;
      for (let x = 0; x < w; x++) {
        let v = 0;
        for (let k = -3; k <= 3; k++) v += col[Math.min(w - 1, Math.max(0, x + k))];
        if (v > bestV) { bestV = v; best = x; }
      }
      const anchorX = best;
      // extents of the body band (45-60% of height), used once per character to
      // find where the body's centre sits relative to the anchor
      let torsoL = w, torsoR = 0;
      for (let y = Math.floor(h * 0.45); y < h * 0.6; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) { torsoL = Math.min(torsoL, x); torsoR = Math.max(torsoR, x); }
      resolve({ img: edited ? c : img, w, h, anchorX, torsoL, torsoR });
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imgCache.set(src, p);
  return p;
}

type Table = Record<string, string | readonly string[]>;
const TABLES = CHARACTERS as unknown as Record<string, Table>;

// Debord's original table points at single animated GIFs (a canvas draws only
// their first frame). His sprite folder follows the same naming as Khayati's,
// so derive a full table from Khayati's and keep his own entries as fallback.
const DERIVE: Record<string, [base: string, from: string, to: string]> = { debord: ['khayati', 'liukang', 'noobsaibot'] };
// Where the derived table points at frames Noob Saibot's folder lacks.
const N = (names: string[]) => names.map(n => `/assets/noobsaibot/sprites/${n}`);
const PATCH: Record<string, Table> = {
  // the table's first three jump-kick frames are a rising high kick; the jump
  // kick itself (leg out forward and down, as for everyone else) is a04-a06
  professor: {
    JUMP_ATTACK_K: ['/assets/shangtsung/sprites/kick/a04.png', '/assets/shangtsung/sprites/kick/a05.png', '/assets/shangtsung/sprites/kick/a06.png'],
  },
  debord: {
    SPECIAL_1: N(['special/101.png', 'special/102.png', 'special/103.png', 'special/104.png', 'special/105.png', 'special/106.png', 'special/107.png']),
    SPECIAL_4: N(['special/401.png', 'special/402.png', 'special/403.png']),
  },
};
// Being hit, launched, lying and getting up, from each character's
// beinghit/ and fall/ folders. The launch fall ends on the frame lying flat
// on the back (picked by eye per character); the frames after it roll back up.
const HITS: Record<string, Table> = {
  khayati: {
    HIT_STUN: ["/assets/liukang/sprites/beinghit/h01.png", "/assets/liukang/sprites/beinghit/h02.png", "/assets/liukang/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/liukang/sprites/beinghit/d01.png", "/assets/liukang/sprites/beinghit/d02.png", "/assets/liukang/sprites/beinghit/d03.png"],
    FALL: ["/assets/liukang/sprites/fall/h01.png", "/assets/liukang/sprites/fall/h02.png", "/assets/liukang/sprites/fall/h03.png", "/assets/liukang/sprites/fall/h04.png", "/assets/liukang/sprites/fall/h05.png", "/assets/liukang/sprites/fall/h06.png", "/assets/liukang/sprites/fall/h07.png", "/assets/liukang/sprites/fall/h08.png"],
    KNOCKDOWN: ["/assets/liukang/sprites/fall/h08.png"],
    GETUP: ["/assets/liukang/sprites/fall/h08.png", "/assets/liukang/sprites/fall/h09.png", "/assets/liukang/sprites/fall/h10.png", "/assets/liukang/sprites/fall/h11.png", "/assets/liukang/sprites/fall/h12.png", "/assets/liukang/sprites/fall/h13.png"],
  },
  bureaucrat: {
    HIT_STUN: ["/assets/stryker/sprites/beinghit/h01.png", "/assets/stryker/sprites/beinghit/h02.png", "/assets/stryker/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/stryker/sprites/beinghit/d01.png", "/assets/stryker/sprites/beinghit/d02.png", "/assets/stryker/sprites/beinghit/d03.png"],
    FALL: ["/assets/stryker/sprites/fall/h01.png", "/assets/stryker/sprites/fall/h02.png", "/assets/stryker/sprites/fall/h03.png", "/assets/stryker/sprites/fall/h04.png", "/assets/stryker/sprites/fall/h05.png", "/assets/stryker/sprites/fall/h06.png"],
    KNOCKDOWN: ["/assets/stryker/sprites/fall/h06.png"],
    GETUP: ["/assets/stryker/sprites/fall/h06.png", "/assets/stryker/sprites/fall/h07.png", "/assets/stryker/sprites/fall/h08.png", "/assets/stryker/sprites/fall/h09.png", "/assets/stryker/sprites/fall/h10.png", "/assets/stryker/sprites/fall/h11.png", "/assets/stryker/sprites/fall/h12.png"],
  },
  professor: {
    HIT_STUN: ["/assets/shangtsung/sprites/beinghit/h01.png", "/assets/shangtsung/sprites/beinghit/h02.png", "/assets/shangtsung/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/shangtsung/sprites/beinghit/d01.png", "/assets/shangtsung/sprites/beinghit/d02.png", "/assets/shangtsung/sprites/beinghit/d03.png"],
    FALL: ["/assets/shangtsung/sprites/fall/h01.png", "/assets/shangtsung/sprites/fall/h02.png", "/assets/shangtsung/sprites/fall/h03.png", "/assets/shangtsung/sprites/fall/h04.png"],
    KNOCKDOWN: ["/assets/shangtsung/sprites/fall/h04.png"],
    GETUP: ["/assets/shangtsung/sprites/fall/h04.png", "/assets/shangtsung/sprites/fall/h05.png", "/assets/shangtsung/sprites/fall/h06.png", "/assets/shangtsung/sprites/fall/h07.png", "/assets/shangtsung/sprites/fall/h08.png", "/assets/shangtsung/sprites/fall/h09.png", "/assets/shangtsung/sprites/fall/h10.png", "/assets/shangtsung/sprites/fall/h11.png", "/assets/shangtsung/sprites/fall/h12.png"],
  },
  maoist: {
    HIT_STUN: ["/assets/kunglao/sprites/beinghit/h01.png", "/assets/kunglao/sprites/beinghit/h02.png", "/assets/kunglao/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/kunglao/sprites/beinghit/d01.png", "/assets/kunglao/sprites/beinghit/d02.png", "/assets/kunglao/sprites/beinghit/d03.png"],
    FALL: ["/assets/kunglao/sprites/fall/h01.png", "/assets/kunglao/sprites/fall/h02.png", "/assets/kunglao/sprites/fall/h03.png", "/assets/kunglao/sprites/fall/h04.png", "/assets/kunglao/sprites/fall/h05.png", "/assets/kunglao/sprites/fall/h06.png", "/assets/kunglao/sprites/fall/h07.png"],
    KNOCKDOWN: ["/assets/kunglao/sprites/fall/h07.png"],
    GETUP: ["/assets/kunglao/sprites/fall/h07.png", "/assets/kunglao/sprites/fall/h08.png", "/assets/kunglao/sprites/fall/h09.png", "/assets/kunglao/sprites/fall/h10.png", "/assets/kunglao/sprites/fall/h11.png", "/assets/kunglao/sprites/fall/h12.png", "/assets/kunglao/sprites/fall/h13.png"],
  },
  debord: {
    HIT_STUN: ["/assets/noobsaibot/sprites/beinghit/h01.png", "/assets/noobsaibot/sprites/beinghit/h02.png", "/assets/noobsaibot/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/noobsaibot/sprites/beinghit/d01.png", "/assets/noobsaibot/sprites/beinghit/d02.png", "/assets/noobsaibot/sprites/beinghit/d03.png"],
    FALL: ["/assets/noobsaibot/sprites/fall/h01.png", "/assets/noobsaibot/sprites/fall/h02.png", "/assets/noobsaibot/sprites/fall/h03.png", "/assets/noobsaibot/sprites/fall/h04.png", "/assets/noobsaibot/sprites/fall/h05.png", "/assets/noobsaibot/sprites/fall/h06.png"],
    KNOCKDOWN: ["/assets/noobsaibot/sprites/fall/h06.png"],
    GETUP: ["/assets/noobsaibot/sprites/fall/h06.png", "/assets/noobsaibot/sprites/fall/h07.png", "/assets/noobsaibot/sprites/fall/h08.png", "/assets/noobsaibot/sprites/fall/h09.png", "/assets/noobsaibot/sprites/fall/h10.png", "/assets/noobsaibot/sprites/fall/h11.png", "/assets/noobsaibot/sprites/fall/h12.png"],
  },
  crs: {
    HIT_STUN: ["/assets/sektor/sprites/beinghit/h01.gif", "/assets/sektor/sprites/beinghit/h02.gif", "/assets/sektor/sprites/beinghit/h03.gif"],
    HIT_CROUCH: ["/assets/sektor/sprites/beinghit/d01.gif", "/assets/sektor/sprites/beinghit/d02.gif", "/assets/sektor/sprites/beinghit/d03.gif"],
    FALL: ["/assets/sektor/sprites/fall/h01.gif", "/assets/sektor/sprites/fall/h02.gif", "/assets/sektor/sprites/fall/h03.gif", "/assets/sektor/sprites/fall/h04.gif", "/assets/sektor/sprites/fall/h05.gif", "/assets/sektor/sprites/fall/h06.gif"],
    KNOCKDOWN: ["/assets/sektor/sprites/fall/h06.gif"],
    GETUP: ["/assets/sektor/sprites/fall/h06.gif", "/assets/sektor/sprites/fall/h07.gif", "/assets/sektor/sprites/fall/h08.gif", "/assets/sektor/sprites/fall/h09.gif", "/assets/sektor/sprites/fall/h10.gif", "/assets/sektor/sprites/fall/h11.gif", "/assets/sektor/sprites/fall/h12.gif"],
  },
  breton: {
    HIT_STUN: ["/assets/jax/sprites/beinghit/h01.png", "/assets/jax/sprites/beinghit/h02.gif"],
    HIT_CROUCH: ["/assets/jax/sprites/beinghit/d01.gif", "/assets/jax/sprites/beinghit/d02.gif", "/assets/jax/sprites/beinghit/d03.gif"],
    FALL: ["/assets/jax/sprites/fall/h01.png", "/assets/jax/sprites/fall/h02.png", "/assets/jax/sprites/fall/h03.png", "/assets/jax/sprites/fall/h04.png", "/assets/jax/sprites/fall/h05.png", "/assets/jax/sprites/fall/h06.png", "/assets/jax/sprites/fall/h07.png"],
    KNOCKDOWN: ["/assets/jax/sprites/fall/h07.png"],
    GETUP: ["/assets/jax/sprites/fall/h07.png", "/assets/jax/sprites/fall/h08.png", "/assets/jax/sprites/fall/h09.png", "/assets/jax/sprites/fall/h10.png", "/assets/jax/sprites/fall/h11.png", "/assets/jax/sprites/fall/h12.png", "/assets/jax/sprites/fall/h13.png"],
  },
  isou: {
    HIT_STUN: ["/assets/subzero/sprites/beinghit/h01.png", "/assets/subzero/sprites/beinghit/h02.png", "/assets/subzero/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/subzero/sprites/beinghit/d01.png", "/assets/subzero/sprites/beinghit/d02.png", "/assets/subzero/sprites/beinghit/d03.png"],
    FALL: ["/assets/subzero/sprites/fall/h01.png", "/assets/subzero/sprites/fall/h02.png", "/assets/subzero/sprites/fall/h03.png", "/assets/subzero/sprites/fall/h04.png", "/assets/subzero/sprites/fall/h05.png", "/assets/subzero/sprites/fall/h06.png"],
    KNOCKDOWN: ["/assets/subzero/sprites/fall/h06.png"],
    GETUP: ["/assets/subzero/sprites/fall/h06.png", "/assets/subzero/sprites/fall/h07.png", "/assets/subzero/sprites/fall/h08.png", "/assets/subzero/sprites/fall/h09.png", "/assets/subzero/sprites/fall/h10.png", "/assets/subzero/sprites/fall/h11.png", "/assets/subzero/sprites/fall/h12.png"],
  },
  recuperator: {
    HIT_STUN: ["/assets/kano/sprites/beinghit/h01.png", "/assets/kano/sprites/beinghit/h02.png", "/assets/kano/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/kano/sprites/beinghit/d01.png", "/assets/kano/sprites/beinghit/d02.png", "/assets/kano/sprites/beinghit/d03.png"],
    FALL: ["/assets/kano/sprites/fall/h01.png", "/assets/kano/sprites/fall/h02.png", "/assets/kano/sprites/fall/h03.png", "/assets/kano/sprites/fall/h04.png", "/assets/kano/sprites/fall/h05.png", "/assets/kano/sprites/fall/h06.png"],
    KNOCKDOWN: ["/assets/kano/sprites/fall/h06.png"],
    GETUP: ["/assets/kano/sprites/fall/h06.png", "/assets/kano/sprites/fall/h07.png", "/assets/kano/sprites/fall/h08.png", "/assets/kano/sprites/fall/h09.png", "/assets/kano/sprites/fall/h10.png", "/assets/kano/sprites/fall/h11.png", "/assets/kano/sprites/fall/h12.png"],
  },
  bernstein: {
    HIT_STUN: ["/assets/sonya/sprites/beinghit/h01.png", "/assets/sonya/sprites/beinghit/h02.png", "/assets/sonya/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/sonya/sprites/beinghit/d01.png", "/assets/sonya/sprites/beinghit/d02.png", "/assets/sonya/sprites/beinghit/d03.png"],
    FALL: ["/assets/sonya/sprites/fall/h01.png", "/assets/sonya/sprites/fall/h02.png", "/assets/sonya/sprites/fall/h03.png", "/assets/sonya/sprites/fall/h04.png", "/assets/sonya/sprites/fall/h05.png", "/assets/sonya/sprites/fall/h06.png", "/assets/sonya/sprites/fall/h07.png"],
    KNOCKDOWN: ["/assets/sonya/sprites/fall/h07.png"],
    GETUP: ["/assets/sonya/sprites/fall/h07.png", "/assets/sonya/sprites/fall/h08.png", "/assets/sonya/sprites/fall/h09.png", "/assets/sonya/sprites/fall/h10.png", "/assets/sonya/sprites/fall/h11.png", "/assets/sonya/sprites/fall/h12.png"],
  },
  dejong: {
    HIT_STUN: ["/assets/sindel/sprites/beinghit/h01.png", "/assets/sindel/sprites/beinghit/h02.png", "/assets/sindel/sprites/beinghit/h03.png"],
    HIT_CROUCH: ["/assets/sindel/sprites/beinghit/d01.png", "/assets/sindel/sprites/beinghit/d02.png", "/assets/sindel/sprites/beinghit/d03.png"],
    FALL: ["/assets/sindel/sprites/fall/h01.png", "/assets/sindel/sprites/fall/h02.png", "/assets/sindel/sprites/fall/h03.png", "/assets/sindel/sprites/fall/h04.png", "/assets/sindel/sprites/fall/h05.png"],
    KNOCKDOWN: ["/assets/sindel/sprites/fall/h05.png"],
    GETUP: ["/assets/sindel/sprites/fall/h05.png", "/assets/sindel/sprites/fall/h06.png", "/assets/sindel/sprites/fall/h07.png", "/assets/sindel/sprites/fall/h08.png", "/assets/sindel/sprites/fall/h09.png", "/assets/sindel/sprites/fall/h10.png", "/assets/sindel/sprites/fall/h11.png"],
  },
};
// The hit frame is the widest one, except an uppercut, which hits at its tallest.
const TALLEST = new Set(['UPPERCUT']);

export async function loadBank(charId: string): Promise<Bank> {
  const own = TABLES[charId];
  const bank: Bank = {};
  if (!own) return bank;
  const d = DERIVE[charId];
  const derived: Table = d ? Object.fromEntries(Object.entries(TABLES[d[0]]).map(([k, v]) => [k, (Array.isArray(v) ? v : [v as string]).map(p => p.replace(`/${d[1]}/`, `/${d[2]}/`))])) : {};
  // crouch guard: every character's block/ folder has it as d01-d03
  const blockSrc = derived.BLOCK ?? own.BLOCK;
  if (blockSrc) derived.CROUCH_BLOCK = (Array.isArray(blockSrc) ? blockSrc : [blockSrc as string]).map(p => p.replace(/\/block\/0(\d)\./, '/block/d0$1.'));
  const keys = new Set([...Object.keys(own), ...Object.keys(derived), ...Object.keys(PATCH[charId] ?? {}), ...Object.keys(HITS[charId] ?? {})]);
  await Promise.all([...keys].map(async key => {
    const load = async (v: string | readonly string[] | undefined) => v ? (await Promise.all((Array.isArray(v) ? v : [v as string]).filter(p => !p.endsWith('a1.gif')).map(loadFrame))).filter((f): f is Frame => !!f) : [];
    const chosen = HITS[charId]?.[key] ?? PATCH[charId]?.[key];
    let frames = await load(chosen ?? derived[key]);
    // fall back to the character's own table only when nothing was chosen
    // deliberately (a one-frame HITS entry such as KNOCKDOWN is intended)
    if (!chosen && frames.length < 2) { const mine = await load(own[key]); if (mine.length >= frames.length) frames = mine; }
    if (!frames.length) return;
    let peak = 0;
    frames.forEach((f, i) => { if (TALLEST.has(key) ? f.h > frames[peak].h : f.w > frames[peak].w) peak = i; });
    bank[key] = { frames, peak };
  }));
  return bank;
}

export function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
