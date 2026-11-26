// Loads a character's animation frames and measures each one, so frames of
// different widths line up on the feet and attacks peak on the widest frame.

import { CHARACTERS } from '../assets';

export interface Frame { img: HTMLImageElement; w: number; h: number; anchorX: number }
export interface Anim { frames: Frame[]; peak: number }
export type Bank = Record<string, Anim>;

const imgCache = new Map<string, Promise<Frame | null>>();

function loadFrame(src: string): Promise<Frame | null> {
  let p = imgCache.get(src);
  if (p) return p;
  p = new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      // anchor = centre of the opaque pixels in the bottom rows (the feet);
      // fall back to the centre of all opaque pixels for airborne frames
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true })!;
      g.drawImage(img, 0, 0);
      const data = g.getImageData(0, 0, w, h).data;
      const colCentre = (y0: number, y1: number) => {
        let sum = 0, n = 0;
        for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) { sum += x; n++; }
        return n ? sum / n : null;
      };
      const feet = colCentre(Math.max(0, h - 10), h);
      const body = colCentre(0, h);
      const anchorX = Math.round(feet ?? body ?? w / 2);
      resolve({ img, w, h, anchorX });
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imgCache.set(src, p);
  return p;
}

export async function loadBank(charId: string): Promise<Bank> {
  const table = (CHARACTERS as unknown as Record<string, Record<string, string | readonly string[]>>)[charId];
  const bank: Bank = {};
  if (!table) return bank;
  await Promise.all(Object.entries(table).map(async ([key, v]) => {
    const list = Array.isArray(v) ? v : [v as string];
    const frames = (await Promise.all(list.map(loadFrame))).filter((f): f is Frame => !!f);
    if (!frames.length) return;
    let peak = 0;
    frames.forEach((f, i) => { if (f.w > frames[peak].w) peak = i; });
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
