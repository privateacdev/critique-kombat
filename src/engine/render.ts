// Draws a Match into the 400x240 canvas. Every shape is whole pixels; the
// canvas is scaled up by the host with smoothing off.

import { W, H, FLOOR, STAGE_W, FPS, hitbox, hurtbox, type Match, type Fighter } from './sim';
import { centreOffset, type Bank, type Frame } from './sprites';
import { drawText, measureText } from './font';

export interface Scene {
  banks: [Bank, Bank];
  bg: HTMLImageElement | null;
  projImgs: Record<string, HTMLImageElement | null>;
  names: [string, string];
  hpShown: [number, number];   // lagging "damage trail" values
  debug?: boolean;             // draw hurtboxes (blue), hitboxes (red), projectile boxes (yellow)
}

export const PAL = {
  ink: '#000000',
  paper: '#f2e8cf',
  gold: '#f8c838',
  goldDark: '#a86808',
  red: '#c81c10',
  redDark: '#5c0804',
  blood: '#b80000',
  bloodDark: '#600000',
  blue: '#2858d8',
  grey: '#8a8a8a',
  white: '#ffffff',
};

function camX(m: Match): number {
  const mid = (m.f[0].x + m.f[1].x) / 2;
  return Math.round(Math.max(0, Math.min(STAGE_W - W, mid - W / 2)));
}

export function animFrame(f: Fighter, bank: Bank): Frame | null { return animFor(f, bank).frame; }

function animFor(f: Fighter, bank: Bank): { frame: Frame | null } {
  const pick = (key: string, idx: (n: number, peak: number) => number) => {
    const a = bank[key] ?? bank.IDLE;
    if (!a) return { frame: null };
    const n = a.frames.length;
    const i = Math.max(0, Math.min(n - 1, idx(n, a.peak)));
    return { frame: a.frames[i] };
  };
  const loop = (key: string, speed: number) => pick(key, n => Math.floor(f.t / speed) % n);
  const once = (key: string, speed: number) => pick(key, n => Math.min(n - 1, Math.floor(f.t / speed)));
  switch (f.state) {
    case 'idle': return loop('IDLE', 7);
    case 'walkF': return loop('WALK_FORWARD', 6);
    case 'walkB': return loop('WALK_BACKWARD', 6);
    case 'run': return loop(f.set && bankHas(bank, 'RUN') ? 'RUN' : 'WALK_FORWARD', 4);
    case 'crouch': return once('CROUCH', 3);
    case 'jumpSquat': case 'land': return pick('CROUCH', () => 0);
    case 'air': {
      const flight = Math.max(0, Math.min(1, f.t / 39));
      return pick('JUMP', n => Math.floor(flight * n));
    }
    case 'attack': {
      const mv = f.move!;
      return pick(mv.anim in bank ? mv.anim : 'ATTACK_LP', (n, peak) => {
        if (f.t < mv.startup) return Math.floor((f.t / Math.max(1, mv.startup)) * peak);
        if (mv.airOnly || f.t < mv.startup + mv.active) return peak;
        const r = (f.t - mv.startup - mv.active) / Math.max(1, mv.recovery);
        return peak + 1 + Math.floor(r * Math.max(0, n - peak - 1));
      });
    }
    case 'block': case 'blockstun': return pick(f.crouching && bank.CROUCH_BLOCK ? 'CROUCH_BLOCK' : 'BLOCK', n => n - 1);
    case 'hitstun': return pick(f.crouching && bank.HIT_CROUCH ? 'HIT_CROUCH' : 'HIT_STUN', n => Math.min(n - 1, Math.floor(f.t / 4)));
    // launched: the fall plays out over the flight and stops one frame short
    // of lying flat; the flat frame shows on landing
    case 'airHit': return pick(bank.FALL ? 'FALL' : 'KNOCKDOWN', n => Math.min(Math.max(0, n - 2), Math.floor(f.t / 4)));
    case 'knockdown': return pick('KNOCKDOWN', n => n - 1);
    case 'getup': return bank.GETUP ? pick('GETUP', n => Math.min(n - 1, Math.floor(f.t / 4))) : pick('KNOCKDOWN', n => Math.max(0, n - 1 - Math.floor(f.t / 3)));
    case 'throwing': return once('THROW', 4);
    case 'thrown': return loop('GRABBED', 5);
    case 'dizzy': return loop('DIZZY', 9);
    case 'victory': case 'finisher': return once('VICTORY', 6);
    case 'defeat': case 'finished': return once('DEFEAT', 6);
  }
  return loop('IDLE', 7);
}
const bankHas = (b: Bank, k: string) => !!b[k];

export function drawFighter(ctx: CanvasRenderingContext2D, f: Fighter, bank: Bank, cx: number) {
  const { frame } = animFor(f, bank);
  const sx = Math.round(f.x - cx);
  // shadow on the floor
  const sw = Math.max(10, 30 - Math.round(f.y / 6));
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(sx - sw / 2, FLOOR - 1, sw, 3);
  if (!frame) {
    ctx.fillStyle = f.side === 0 ? PAL.gold : PAL.red;
    ctx.fillRect(sx - 14, FLOOR - Math.round(f.y) - 110, 28, 110);
    return;
  }
  const y = Math.round(FLOOR - f.y - frame.h);
  const ax = frame.anchorX + centreOffset(bank); // body centre within the frame
  ctx.save();
  if (f.facing === 1) {
    ctx.drawImage(frame.img, sx - ax, y);
  } else {
    const x = sx - (frame.w - ax);
    ctx.translate(x + frame.w, y);
    ctx.scale(-1, 1);
    ctx.drawImage(frame.img, 0, 0);
  }
  ctx.restore();
}

// --- HUD pieces -------------------------------------------------------------

function box(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, border = PAL.ink) {
  ctx.fillStyle = border; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}

function healthBar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, frac: number, trail: number, flip: boolean) {
  const h = 9;
  box(ctx, x, y, w, h, PAL.redDark);
  const tw = Math.round(w * Math.max(0, trail));
  const fw = Math.round(w * Math.max(0, frac));
  // bars drain toward the centre of the screen
  const ax = (len: number) => (flip ? x + w - len : x);
  ctx.fillStyle = PAL.red; ctx.fillRect(ax(tw), y, tw, h);
  ctx.fillStyle = PAL.gold; ctx.fillRect(ax(fw), y, fw, h);
  ctx.fillStyle = '#fff4b0'; ctx.fillRect(ax(fw), y + 1, fw, 2);
  ctx.fillStyle = PAL.goldDark; ctx.fillRect(ax(fw), y + h - 2, fw, 2);
}

function meterBar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, frac: number, flip: boolean) {
  box(ctx, x, y, w, 3, '#101828');
  const fw = Math.round(w * frac);
  ctx.fillStyle = frac >= 1 ? (Math.floor(Date.now() / 120) % 2 ? '#a0d0ff' : PAL.blue) : PAL.blue;
  ctx.fillRect(flip ? x + w - fw : x, y, fw, 3);
}

function winMarks(ctx: CanvasRenderingContext2D, x: number, y: number, wins: number, flip: boolean) {
  for (let i = 0; i < wins; i++) {
    const cx = flip ? x - i * 10 : x + i * 10;
    // a small round medallion: dark rim, gold face, one highlight pixel
    ctx.fillStyle = PAL.ink; ctx.fillRect(cx - 3, y - 2, 7, 5); ctx.fillRect(cx - 2, y - 3, 5, 7);
    ctx.fillStyle = PAL.gold; ctx.fillRect(cx - 2, y - 2, 5, 5);
    ctx.fillStyle = '#fff4b0'; ctx.fillRect(cx - 1, y - 1, 1, 1);
  }
}

export function drawMatch(ctx: CanvasRenderingContext2D, m: Match, s: Scene) {
  ctx.imageSmoothingEnabled = false;
  const cx = camX(m);
  const shakeX = m.shake > 0 ? Math.round((Math.random() - 0.5) * m.shake) : 0;
  const shakeY = m.shake > 0 ? Math.round((Math.random() - 0.5) * m.shake * 0.6) : 0;

  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(shakeX, shakeY);

  // A full arena shot (with its own floor) fills the screen, bottom-aligned.
  // A smaller backdrop sits behind a drawn flagstone floor instead.
  const fullScene = !!s.bg && s.bg.naturalHeight >= H;
  if (s.bg && fullScene) {
    const h = Math.round(s.bg.naturalHeight * W / s.bg.naturalWidth);
    ctx.drawImage(s.bg, 0, H - h, W, h);
  } else if (s.bg) {
    // slide only as far as the image is wider than the screen
    const spare = Math.max(0, s.bg.naturalWidth - W);
    const bx = Math.round(-spare * (cx / Math.max(1, STAGE_W - W)));
    ctx.drawImage(s.bg, bx, FLOOR - s.bg.naturalHeight + 30);
  }
  if (!fullScene) {
    // floor: two-tone flagstones, 1px mortar lines
    ctx.fillStyle = '#2a2018'; ctx.fillRect(0, FLOOR, W, H - FLOOR);
    ctx.fillStyle = '#3a2c20';
    for (let i = -1; i < W / 32 + 2; i++) {
      const x = Math.round(i * 32 - (cx % 32));
      ctx.fillRect(x + 1, FLOOR + 2, 30, 6);
      ctx.fillRect(x + 17, FLOOR + 10, 30, 6);
    }
    ctx.fillStyle = '#120c08'; ctx.fillRect(0, FLOOR, W, 1);
  }

  // fighters: the one attacking is drawn in front
  const order = [...m.f].sort((a, b) => (a.state === 'attack' ? 1 : 0) - (b.state === 'attack' ? 1 : 0));
  for (const f of order) if (!f.set.inert) drawFighter(ctx, f, s.banks[f.side], cx);

  // projectiles
  for (const p of m.proj) {
    const px = Math.round(p.x - cx), py = Math.round(FLOOR - p.y);
    const img = p.def.sprite ? s.projImgs[p.def.sprite] : null;
    if (img) {
      // sprites are drawn 1:1 and match the collision box (def.w x def.h)
      const w = img.naturalWidth, h = img.naturalHeight;
      ctx.save();
      ctx.translate(px, py);
      if (p.vx < 0) ctx.scale(-1, 1);
      ctx.drawImage(img, -Math.round(w / 2), -Math.round(h / 2));
      ctx.restore();
    } else {
      const w = p.def.w, h = p.def.h;
      ctx.fillStyle = PAL.ink; ctx.fillRect(px - w / 2 - 1, py - h / 2 - 1, w + 2, h + 2);
      ctx.fillStyle = p.def.color; ctx.fillRect(px - w / 2, py - h / 2, w, h);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(px - w / 2 + 2, py - h / 2 + 2, Math.max(2, w / 3), 2);
      // trail
      for (let k = 1; k <= 3; k++) { ctx.fillStyle = p.def.color; ctx.globalAlpha = 0.5 / k; ctx.fillRect(px - Math.sign(p.vx) * (w / 2 + k * 5) - 2, py - 1, 4, 3); }
      ctx.globalAlpha = 1;
    }
  }

  if (s.debug) drawBoxes(ctx, m, cx);

  // effects
  for (const e of m.fx) {
    const ex = Math.round(e.x - cx), ey = Math.round(FLOOR - e.y);
    if (e.kind === 'spark') { ctx.fillStyle = e.t < 3 ? PAL.white : PAL.gold; ctx.fillRect(ex, ey, 2, 2); }
    else if (e.kind === 'blood') { ctx.fillStyle = e.t % 6 < 3 ? PAL.blood : PAL.bloodDark; ctx.fillRect(ex, ey, 2, 2); }
    else if (e.kind === 'block') { ctx.fillStyle = e.t < 4 ? PAL.white : '#90b8ff'; ctx.fillRect(ex, ey, 2, 2); }
    else { ctx.fillStyle = '#7a6a58'; ctx.fillRect(ex, ey, 3, 2); }
  }
  ctx.restore();

  // ---- HUD ----
  const [a, b] = m.f;
  const barW = 158;
  for (const i of [0, 1] as const) {
    const f = m.f[i];
    const target = f.hp / f.set.maxHp;
    s.hpShown[i] = s.hpShown[i] > target ? Math.max(target, s.hpShown[i] - 0.006) : target;
  }
  healthBar(ctx, 10, 10, barW, a.hp / a.set.maxHp, s.hpShown[0], true);
  healthBar(ctx, W - 10 - barW, 10, barW, b.hp / b.set.maxHp, s.hpShown[1], false);
  drawText(ctx, s.names[0], 11, 23, { color: PAL.white });
  drawText(ctx, s.names[1], W - 11, 23, { color: PAL.white, align: 'right' });
  winMarks(ctx, 14, 36, a.wins, false);
  winMarks(ctx, W - 15, 36, b.wins, true);
  // the run meter, as in MK3: drains while running, refills when not
  meterBar(ctx, 10, H - 8, 90, a.stamina / 100, false);
  meterBar(ctx, W - 100, H - 8, 90, b.stamina / 100, true);
  drawText(ctx, 'RUN', 10, H - 17, { color: '#90b8ff' });
  drawText(ctx, 'RUN', W - 10, H - 17, { color: '#90b8ff', align: 'right' });

  // timer
  const secs = Math.max(0, Math.ceil(m.timer / FPS));
  box(ctx, W / 2 - 13, 6, 26, 19, '#1a1208');
  drawText(ctx, String(secs).padStart(2, '0'), W / 2, 9, { color: secs <= 10 && Math.floor(m.frame / 15) % 2 ? PAL.red : PAL.gold, scale: 2, align: 'center' });

  // combo counter on the attacker's side
  if (m.comboShow && m.comboShow.hits >= 2) {
    const left = m.comboShow.side === 0;
    const x = left ? 12 : W - 12;
    const titles = m.texts.comboTitles[m.comboShow.side];
    const title = titles.length ? titles[Math.min(titles.length - 1, m.comboShow.hits - 2)] : '';
    drawText(ctx, `${m.comboShow.hits} HITS`, x, 52, { color: PAL.gold, scale: 2, align: left ? 'left' : 'right' });
    if (title) drawText(ctx, title, x, 70, { color: PAL.white, align: left ? 'left' : 'right' });
  }

  // announcer
  if (m.announce && m.announce.t < 150) {
    const { text, t, big } = m.announce;
    const scale = big ? (measureText(text, 4) > W - 20 ? 3 : 4) : 2;
    const pop = t < 6 ? scale + 1 : scale; // one-frame-step "slam" in
    const y = big ? 86 : 104;
    drawText(ctx, text, W / 2 + 2, y + 2, { color: PAL.ink, shadow: null, scale: pop, align: 'center' });
    drawText(ctx, text, W / 2, y, { color: big ? PAL.gold : PAL.white, shadow: PAL.redDark, scale: pop, align: 'center' });
  }
}

// Collision boxes over the scene, for checking hitboxes against the art.
export function drawBoxes(ctx: CanvasRenderingContext2D, m: Match, cx: number) {
  const rect = (b: { l: number; r: number; b: number; t: number }, c: string) => {
    ctx.strokeStyle = c; ctx.lineWidth = 1;
    ctx.strokeRect(Math.round(b.l - cx) + 0.5, Math.round(FLOOR - b.t) + 0.5, Math.round(b.r - b.l), Math.round(b.t - b.b));
  };
  for (const f of m.f) {
    const hu = hurtbox(f); if (hu) rect(hu, '#3aa0ff');
    const hi = hitbox(f); if (hi) rect(hi, '#ff3030');
  }
  for (const p of m.proj) rect({ l: p.x - p.def.w / 2, r: p.x + p.def.w / 2, b: p.y - p.def.h / 2, t: p.y + p.def.h / 2 }, '#ffe040');
}
