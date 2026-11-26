// Computer opponent. It reads the match the way a player reads the screen,
// with a reaction delay, and plays short input macros (a few frames each).

import { NO_INPUT, rand, hitbox, type InputFrame, type Match, type Fighter } from './sim';

type Rel = Partial<Record<'fwd' | 'back' | 'up' | 'down' | 'lp' | 'hp' | 'lk' | 'hk' | 'block' | 'run', boolean>>;

export interface AIState { queue: Rel[]; wait: number; level: number }

export function makeAI(level: number): AIState { return { queue: [], wait: 30, level: Math.max(0, Math.min(1, level)) }; }

function toInput(r: Rel, f: Fighter): InputFrame {
  const fwdRight = f.facing === 1;
  return {
    ...NO_INPUT,
    up: !!r.up, down: !!r.down,
    right: fwdRight ? !!r.fwd : !!r.back,
    left: fwdRight ? !!r.back : !!r.fwd,
    lp: !!r.lp, hp: !!r.hp, lk: !!r.lk, hk: !!r.hk, block: !!r.block, run: !!r.run,
  };
}

const rep = (r: Rel, n: number): Rel[] => Array.from({ length: n }, () => ({ ...r }));

export function aiInput(ai: AIState, m: Match, side: 0 | 1): InputFrame {
  const me = m.f[side], foe = m.f[1 - side];
  if (m.phase !== 'fight' && m.phase !== 'finish') { ai.queue = []; return NO_INPUT; }
  if (m.phase === 'finish') {
    // the winner walks up and finishes; the loser does nothing
    if (m.roundWinner !== side) return NO_INPUT;
    const dist = Math.abs(me.x - foe.x);
    if (!ai.queue.length) ai.queue = dist > 60 ? rep({ fwd: true }, 10) : [{}, { fwd: true }, {}, { fwd: true }, { fwd: true, hp: true }, ...rep({}, 20)];
    return toInput(ai.queue.shift()!, me);
  }

  if (ai.queue.length) return toInput(ai.queue.shift()!, me);
  if (ai.wait > 0) { ai.wait--; return toInput({}, me); }

  const L = ai.level;
  const dist = Math.abs(me.x - foe.x);
  const r = rand(m);
  const react = Math.round(16 - 10 * L);
  ai.wait = Math.round(react * (0.6 + rand(m) * 0.8));

  // 1. Defend against a swing that is about to land.
  const fhb = hitbox(foe);
  const foeSwinging = foe.state === 'attack' && foe.move && (fhb || foe.t < foe.move.startup);
  if (foeSwinging && dist < 110 && r < 0.25 + 0.55 * L) {
    const low = foe.move?.guard === 'low';
    ai.queue = rep({ block: true, down: low }, 14);
    return toInput(ai.queue.shift()!, me);
  }
  // incoming projectile: block or jump it
  const proj = m.proj.find(p => p.owner !== side && Math.abs(p.x - me.x) < 120 && Math.sign(me.x - p.x) === Math.sign(p.vx));
  if (proj && r < 0.3 + 0.6 * L) {
    ai.queue = r < 0.5 ? rep({ block: true }, 18) : [...rep({ up: true, fwd: true }, 2), ...rep({}, 12), { hk: true }, ...rep({}, 20)];
    return toInput(ai.queue.shift()!, me);
  }
  // 2. Anti-air a jump-in.
  if ((foe.state === 'air' || (foe.state === 'attack' && foe.y > 0)) && dist < 100 && foe.vy < 2 && r < 0.2 + 0.6 * L) {
    ai.queue = [{ down: true }, { down: true, hp: true }, ...rep({ down: true }, 10)];
    return toInput(ai.queue.shift()!, me);
  }
  // 3. Punish a whiffed move in recovery.
  if (foe.state === 'attack' && foe.move && foe.t > foe.move.startup + foe.move.active && dist < 70 && r < 0.3 + 0.5 * L) {
    ai.queue = [{ down: true }, { down: true, hp: true }];
    return toInput(ai.queue.shift()!, me);
  }

  // 4. Neutral game by distance.
  const set = me.set;
  const projSpecial = set.specials.find(s => s.move.projectile);
  const myProjOut = m.proj.some(p => p.owner === side);
  const pick = rand(m);
  if (dist > 170) {
    if (projSpecial && !myProjOut && pick < 0.35 + 0.2 * L) ai.queue = [...motionMacro(projSpecial.motion), { [projSpecial.button]: true, fwd: true }, ...rep({}, 6)];
    else if (pick < 0.65) ai.queue = rep({ fwd: true, run: me.stamina > 40 && pick < 0.45 }, 14);
    else if (pick < 0.8) ai.queue = [...rep({ up: true, fwd: true }, 2), ...rep({}, 14), { hk: true }, ...rep({}, 20)];
    else ai.queue = rep({}, 10);
  } else if (dist > 70) {
    if (pick < 0.4) ai.queue = rep({ fwd: true }, 10);
    else if (pick < 0.55) ai.queue = [...rep({ up: true, fwd: true }, 2), ...rep({}, 10), { lk: true }, ...rep({}, 24)];
    else if (pick < 0.7 && dist < 100) ai.queue = [{ down: true }, { down: true, hk: true }, ...rep({ down: true }, 8)];
    else if (pick < 0.8 && set.specials[1]) { const s = set.specials[1]; ai.queue = [...motionMacro(s.motion), { [s.button]: true }, ...rep({}, 8)]; }
    else if (pick < 0.9 && projSpecial && !myProjOut) ai.queue = [...motionMacro(projSpecial.motion), { [projSpecial.button]: true }, ...rep({}, 6)];
    else ai.queue = rep({ back: true }, 8);
  } else {
    if (pick < 0.18) ai.queue = [{ lp: true }, ...rep({}, 6), { lp: true }, ...rep({}, 6), { hp: true }, ...rep({}, 10)];
    else if (pick < 0.3) ai.queue = [{ hk: true }, ...rep({}, 14)];
    else if (pick < 0.42) ai.queue = [{ down: true }, { down: true, hp: true }, ...rep({ down: true }, 14)];
    else if (pick < 0.52) ai.queue = [{ down: true }, { down: true, hk: true }, ...rep({ down: true }, 12)];
    else if (pick < 0.6 && dist < 48) ai.queue = [{ lp: true }, ...rep({}, 20)]; // throw
    else if (pick < 0.7) ai.queue = [{ down: true, lk: true }, ...rep({ down: true }, 4), { down: true, lk: true }, ...rep({ down: true }, 8)];
    else if (pick < 0.82) ai.queue = rep({ block: true }, 18);
    else if (pick < 0.9 && set.specials[2]) { const s = set.specials[2]; ai.queue = [...motionMacro(s.motion), { [s.button]: true }, ...rep({}, 10)]; }
    else ai.queue = rep({ back: true }, 12);
  }
  return toInput(ai.queue.shift()!, me);
}

function motionMacro(seq: number[]): Rel[] {
  const out: Rel[] = [];
  let prev = 0;
  for (const d of seq) {
    if (d === prev) out.push({}); // a gap between repeated taps
    const r: Rel = {};
    if (d === 2 || d === 1 || d === 3) r.down = true;
    if (d === 8 || d === 7 || d === 9) r.up = true;
    if (d === 6 || d === 3 || d === 9) r.fwd = true;
    if (d === 4 || d === 1 || d === 7) r.back = true;
    out.push(r, { ...r });
    prev = d;
  }
  return out;
}
