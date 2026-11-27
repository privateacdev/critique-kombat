// Loads a character's animation frames and measures each one, so frames of
// different widths line up on the feet and attacks peak on the widest frame.

import { CHARACTERS } from '../assets';

export interface Frame { img: HTMLImageElement; w: number; h: number; anchorX: number; torsoL: number; torsoR: number }
export interface Anim { frames: Frame[]; peak: number }
export type Bank = Record<string, Anim>;

// Offset from a frame's anchor to the body centre, from the first stance frame.
export function centreOffset(bank: Bank): number {
  const f = bank.IDLE?.frames[0];
  if (!f) return 0;
  return Math.round(((f.torsoR - f.anchorX) - (f.anchorX - f.torsoL)) / 2);
}

const imgCache = new Map<string, Promise<Frame | null>>();

function loadFrame(src: string): Promise<Frame | null> {
  let p = imgCache.get(src);
  if (p) return p;
  p = new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      // anchor = the torso: the column with the most opaque pixels, smoothed
      // over 7 px. Extended arms and legs are thin, so they never win; this
      // keeps the body still while a limb moves.
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0);
      const data = g.getImageData(0, 0, w, h).data;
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
      resolve({ img, w, h, anchorX, torsoL, torsoR });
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
  debord: {
    SPECIAL_1: N(['special/101.png', 'special/102.png', 'special/103.png', 'special/104.png', 'special/105.png', 'special/106.png', 'special/107.png']),
    SPECIAL_4: N(['special/401.png', 'special/402.png', 'special/403.png']),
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
  const keys = new Set([...Object.keys(own), ...Object.keys(derived), ...Object.keys(PATCH[charId] ?? {})]);
  await Promise.all([...keys].map(async key => {
    const load = async (v: string | readonly string[] | undefined) => v ? (await Promise.all((Array.isArray(v) ? v : [v as string]).filter(p => !p.endsWith('a1.gif')).map(loadFrame))).filter((f): f is Frame => !!f) : [];
    let frames = await load(PATCH[charId]?.[key] ?? derived[key]);
    if (frames.length < 2) { const mine = await load(own[key]); if (mine.length >= frames.length) frames = mine; }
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
