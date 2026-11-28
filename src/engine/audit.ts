// Dev-only: draws every attack's first active frame with its hurtbox (blue)
// and hitbox (red), and measures how far each hitbox reaches past the art.
// In the browser console: (await import('/src/engine/audit.ts')).audit()
import { makeFighter, hitbox, hurtbox, FLOOR, type Fighter } from './sim';
import { MOVESETS, type MoveDef } from './moves';
import { loadBank, centreOffset, type Bank } from './sprites';
import { drawFighter } from './render';

const CROUCHED = new Set(['cp', 'ck', 'sweep']);
const CW = 150, CH = 170;

function spriteExtent(f: Fighter, bank: Bank, frameOf: (f: Fighter) => { img: HTMLImageElement | HTMLCanvasElement; w: number; h: number; anchorX: number } | null) {
  const fr = frameOf(f);
  if (!fr) return null;
  const c = document.createElement('canvas'); c.width = fr.w; c.height = fr.h;
  const g = c.getContext('2d')!; g.drawImage(fr.img, 0, 0);
  const d = g.getImageData(0, 0, fr.w, fr.h).data;
  const ax = fr.anchorX + centreOffset(bank);
  let front = -1e9, limbLo = 1e9, limbHi = -1e9, top = -1e9;
  for (let y = 0; y < fr.h; y++) for (let x = 0; x < fr.w; x++) {
    if (d[(y * fr.w + x) * 4 + 3] <= 40) continue;
    const wx = x - ax;                          // px in front of body centre (facing right)
    const wy = f.y + fr.h - y;                  // px above floor
    front = Math.max(front, wx); top = Math.max(top, wy);
    if (wx > 24) { limbLo = Math.min(limbLo, wy); limbHi = Math.max(limbHi, wy); }
  }
  return { front, limbLo, limbHi, top, w: fr.w, h: fr.h };
}

export async function audit() {
  const chars = ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord', 'crs', 'breton', 'isou', 'recuperator', 'bernstein', 'dejong'];
  const rows: string[] = [];
  const sheet = document.createElement('canvas');
  const cols = 15;
  sheet.width = CW * cols; sheet.height = CH * chars.length;
  const sg = sheet.getContext('2d')!;
  sg.imageSmoothingEnabled = false;
  sg.fillStyle = '#3a4a5a'; sg.fillRect(0, 0, sheet.width, sheet.height);
  const { animFrame } = await import('./render');
  for (const [ci, c] of chars.entries()) {
    const bank = await loadBank(c);
    const set = MOVESETS[c];
    const moves: MoveDef[] = [...Object.values(set.normals).filter(m => m.id !== 'throw'), ...set.specials.map(s => s.move).filter(m => !m.projectile)];
    // idle body for the hurtbox comparison
    const idle = makeFighter(0, c); idle.x = 0;
    const ie = spriteExtent(idle, bank, f => animFrame(f, bank));
    const ihb = hurtbox(idle)!;
    rows.push(`${c} IDLE sprite top ${ie?.top} front ${ie?.front} | hurtbox ±${ihb.r} h${ihb.t}`);
    const all: [string, Fighter][] = [['IDLE', idle]];
    for (const mv of moves) {
      const f = makeFighter(0, c); f.x = 0;
      f.state = 'attack'; f.move = mv; f.t = mv.startup; f.moveHit = false;
      f.crouching = CROUCHED.has(mv.id);
      if (mv.airOnly) f.y = 60; else if (mv.selfVy) f.y = 30;
      const e = spriteExtent(f, bank, ff => animFrame(ff, bank));
      const hb = hitbox(f);
      if (e && hb) {
        const over = Math.round(hb.r - e.front);
        const vOK = e.limbHi < 0 ? 'no limb past body' : `limb y ${e.limbLo}-${e.limbHi} vs box ${Math.round(hb.b)}-${Math.round(hb.t)}`;
        rows.push(`${c} ${mv.id} (${mv.anim}) box reaches ${Math.round(hb.r)} art reaches ${e.front} -> ${over > 0 ? '+' : ''}${over}; ${vOK}`);
      } else rows.push(`${c} ${mv.id} (${mv.anim}) ${e ? '' : 'NO FRAME'} ${hb ? '' : 'NO HITBOX'}`);
      all.push([mv.id, f]);
    }
    all.forEach(([label, f], i) => {
      const ox = (i % cols) * CW, oy = ci * CH;
      sg.save(); sg.beginPath(); sg.rect(ox, oy, CW, CH); sg.clip();
      sg.translate(ox + 50, oy + CH - 10 - FLOOR);
      drawFighter(sg, f, bank, 0);
      const r = (b: { l: number; r: number; b: number; t: number } | null, col: string) => { if (!b) return; sg.strokeStyle = col; sg.strokeRect(Math.round(b.l) + 0.5, Math.round(FLOOR - b.t) + 0.5, Math.round(b.r - b.l), Math.round(b.t - b.b)); };
      r(hurtbox(f), '#3aa0ff'); r(hitbox(f), '#ff3030');
      sg.restore();
      sg.fillStyle = '#fff'; sg.font = '10px monospace'; sg.fillText(`${c.slice(0, 4)} ${label}`, ox + 3, oy + 11);
    });
  }
  sheet.style.cssText = 'position:fixed;left:0;top:0;z-index:99;image-rendering:pixelated;width:' + sheet.width + 'px';
  document.body.appendChild(sheet);
  (window as unknown as { __audit: string[] }).__audit = rows;
  return rows.join('\n');
}

// Hitboxes measured from the art: the striking limb on each move's first
// active frame (the frame the renderer shows while the move is live).
// Returns the text of src/engine/boxes.gen.ts.
export async function derive(): Promise<string> {
  const { animFrame } = await import('./render');
  const out: Record<string, { stand: number; crouch: number; moves: Record<string, { x: number; y: number; w: number; h: number }> }> = {};
  const pixels = (f: Fighter, bank: Bank) => {
    const fr = animFrame(f, bank);
    if (!fr) return [];
    const c = document.createElement('canvas'); c.width = fr.w; c.height = fr.h;
    const g = c.getContext('2d')!; g.drawImage(fr.img, 0, 0);
    const d = g.getImageData(0, 0, fr.w, fr.h).data;
    const ax = fr.anchorX + centreOffset(bank);
    const ps: [number, number][] = [];
    for (let y = 0; y < fr.h; y++) for (let x = 0; x < fr.w; x++) if (d[(y * fr.w + x) * 4 + 3] > 40) ps.push([x - ax, fr.h - y]);
    return ps;
  };
  for (const c of ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord', 'crs', 'breton', 'isou', 'recuperator', 'bernstein', 'dejong']) {
    const bank = await loadBank(c);
    const idle = makeFighter(0, c);
    const crouch = makeFighter(0, c); crouch.state = 'crouch'; crouch.t = 30; crouch.crouching = true;
    const top = (ps: [number, number][]) => Math.max(...ps.map(p => p[1]));
    const entry = { stand: top(pixels(idle, bank)) - 6, crouch: top(pixels(crouch, bank)) - 4, moves: {} as Record<string, { x: number; y: number; w: number; h: number }> };
    const set = MOVESETS[c];
    const moves: MoveDef[] = [...Object.values(set.normals).filter(m => m.id !== 'throw'), ...set.specials.map(s => s.move).filter(m => !m.projectile)];
    for (const mv of moves) {
      const f = makeFighter(0, c); f.state = 'attack'; f.move = mv; f.t = mv.startup; f.crouching = CROUCHED.has(mv.id);
      const ps = pixels(f, bank);
      if (!ps.length) continue;
      // uppercuts keep their authored box: the art shows the arm straight up,
      // but the swing that gets it there passes in front of the body
      if (mv.id === 'uppercut') continue;
      const limb = ps.filter(p => p[0] > 18);
      if (limb.length < 12) continue;
      const front = Math.max(...limb.map(p => p[0]));
      const near = Math.max(6, Math.min(...limb.map(p => p[0])));
      const tip = limb.filter(p => p[0] >= near + 0.4 * (front - near));
      let lo = Math.min(...tip.map(p => p[1])) - 3, hi = Math.max(...tip.map(p => p[1])) + 3;
      if (hi - lo < 14) { const mid = (hi + lo) / 2; lo = mid - 7; hi = mid + 7; }
      const b = { x: near, y: Math.max(0, Math.round(lo)), w: front + 3 - near, h: Math.round(hi - Math.max(0, lo)) };
      // reach at least 40 px, so arms drawn close to the body still touch an
      // opponent at walk-in range
      if (b.x + b.w < 40) b.w = 40 - b.x;
      // standing high attacks reach down to 96 px: they hit any standing body
      // (shortest 117) and pass over any crouch (tallest 87)
      if (['lp', 'hp', 'hk', 'roundhouse'].includes(mv.id) && b.y > 96) { b.h += b.y - 96; b.y = 96; }
      // reach caps per move type, so nothing outranges every answer to it
      const CAP: Record<string, number> = { sweep: 82, ck: 60, cp: 46, lk: 70, hk: 62, roundhouse: 62, lp: 50, hp: 50, jp: 52, jk: 52 };
      if (CAP[mv.id] && b.x + b.w > CAP[mv.id]) b.w = CAP[mv.id] - b.x;
      entry.moves[mv.id] = b;
    }
    out[c] = entry;
  }
  return `// Generated by audit.ts derive() from the sprites: hurtbox heights and each\n// attack's hitbox (relative to the fighter's feet and body centre), with two\n// rules: reach at least 40 px; standing high attacks extend down to 96 px.\n// Uppercuts keep their authored box. Regenerate after changing any attack animation.\nexport const BOXES: Record<string, { stand: number; crouch: number; moves: Record<string, { x: number; y: number; w: number; h: number }> }> = ${JSON.stringify(out)};\n`;
}
