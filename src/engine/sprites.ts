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
};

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
      const imgData = g.getImageData(0, 0, w, h);
      const data = imgData.data;
      // the creator's MS Paint props, painted onto every frame as it loads
      const edit = Object.entries(PROPS).find(([folder]) => src.includes(`/${folder}/`))?.[1];
      const edited = edit ? edit(data, w, h) : false;
      if (edited) g.putImageData(imgData, 0, 0);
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
