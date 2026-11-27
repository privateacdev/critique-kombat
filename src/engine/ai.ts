// Computer opponent. It reads the match the way a player reads the screen,
// with a reaction delay: it defends against swings it has time to see, ducks
// high attacks, blocks lows, punishes moves in recovery, anti-airs jump-ins,
// breaks throws, and adapts when the player repeats one move.

import { NO_INPUT, rand, type InputFrame, type Match, type Fighter } from './sim';
import type { MoveDef } from './moves';

type Rel = Partial<Record<'fwd' | 'back' | 'up' | 'down' | 'lp' | 'hp' | 'lk' | 'hk' | 'block' | 'run', boolean>>;

export interface AIState {
  queue: Rel[];
  wait: number;
  level: number;
  decided: Map<string, string>;    // per enemy move instance: what we chose to do
  hold: { rel: Rel; until: string } | null; // keep a guard up through an attack
  seen: string[];                  // enemy's recent move ids
}

export function makeAI(level: number): AIState {
  return { queue: [], wait: 20, level: Math.max(-1, Math.min(1, level)), decided: new Map(), hold: null, seen: [] };
}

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
const reachOf = (mv: MoveDef) => (mv.hitbox ? mv.hitbox.x + mv.hitbox.w + 22 : 0) + (mv.selfVxActive ?? 0) * mv.active;

export function aiInput(ai: AIState, m: Match, side: 0 | 1): InputFrame {
  const me = m.f[side], foe = m.f[1 - side];
  if (m.phase !== 'fight' && m.phase !== 'finish') { ai.queue = []; ai.hold = null; return NO_INPUT; }
  if (m.phase === 'finish') {
    if (m.roundWinner !== side) return NO_INPUT;
    const dist = Math.abs(me.x - foe.x);
    if (!ai.queue.length) ai.queue = dist > 60 ? rep({ fwd: true }, 10) : [{}, { fwd: true }, {}, { fwd: true }, { fwd: true, hp: true }, ...rep({}, 20)];
    return toInput(ai.queue.shift()!, me);
  }

  // level 0..1 sets skill; below 0 the CPU gets sloppier: slower to react,
  // slower to start things, and less likely to defend or punish at all.
  const L = Math.max(0, ai.level), ease = Math.max(0, -ai.level), sk = 1 - ease;
  const dist = Math.abs(me.x - foe.x);
  const canAct = ['idle', 'walkF', 'walkB', 'run', 'crouch', 'block', 'land'].includes(me.state);
  const react = Math.round(15 - 9 * L + 14 * ease);          // frames before it notices a swing
  const fm = foe.move;
  const inst = fm ? `${m.frame - foe.t}:${fm.id}` : '';
  const once = (key: string, p: number, yes: string, no = 'no') => {
    if (!ai.decided.has(key)) ai.decided.set(key, rand(m) < p ? yes : no);
    if (ai.decided.size > 64) ai.decided.delete(ai.decided.keys().next().value!);
    return ai.decided.get(key)!;
  };

  // 0. Break throws.
  if (me.state === 'thrown') {
    const k = `throw:${m.frame - me.t}`;
    const throwHabit = ai.seen.filter(id => id === 'throw').length >= 2 ? 0.25 : 0;
    if (me.t >= 3 && once(k, sk * (0.3 + 0.55 * L) + throwHabit, 'tech') === 'tech') return toInput({ lp: true }, me);
    return NO_INPUT;
  }

  // remember what the enemy keeps doing
  if (fm && foe.t === 1 && (foe.state === 'attack' || foe.state === 'throwing')) { ai.seen.push(foe.state === 'throwing' ? 'throw' : fm.id); if (ai.seen.length > 6) ai.seen.shift(); }
  const repeats = fm ? ai.seen.filter(id => id === fm.id).length : 0;
  const adapt = repeats >= 3 ? 0.3 * sk : 0;

  // 1. Keep a guard up that was already decided.
  if (ai.hold) {
    const stillSwinging = foe.state === 'attack' && inst === ai.hold.until && !!fm && foe.t < fm.startup + fm.active;
    if (stillSwinging || me.state === 'blockstun') return toInput(ai.hold.rel, me);
    ai.hold = null;
  }

  // 1c. Anti-air beats blocking a jump-in: uppercut as they come down.
  const airborneFoe = foe.state === 'air' || (foe.state === 'attack' && foe.y > 0);
  const comingAtMe = Math.sign(foe.vx) === Math.sign(me.x - foe.x) && Math.abs(foe.vx) > 0.5;
  // a straight-up jump: step out of reach and wait for the landing lag
  if (airborneFoe && canAct && !comingAtMe && dist < 85 && once(`nj:${m.frame - foe.t}`, sk * (0.3 + 0.6 * L), 'back') === 'back') {
    return toInput({ back: true }, me);
  }
  if (airborneFoe && canAct && comingAtMe && dist < 95 && foe.vy < 4 && foe.y < 90) {
    const k = `aa:${m.frame - foe.t}`;
    if (once(k, sk * (0.25 + 0.6 * L) + adapt, 'aa') === 'aa') {
      ai.queue = [{ down: true, hp: true }, ...rep({ down: true }, 10)];
      return toInput(ai.queue.shift()!, me);
    }
  }
  // 1d. Punish a landing: an air attack leaves 8 frames of landing lag.
  if (foe.state === 'land' && foe.airMove && canAct && dist < 70 && once(`land:${m.frame - foe.t}`, sk * (0.3 + 0.6 * L), 'go') === 'go') {
    const p = bestPunish(me, 8 - foe.t, dist, false);
    if (p) { ai.queue = [p, ...rep(p.down ? { down: true } : {}, 6)]; return toInput(ai.queue.shift()!, me); }
  }

  // 1b. Getting up, or standing right next to an enemy who isn't recovering:
  // guard by default (no one can react to a 7-frame move), against the
  // kind of attack they have been using most.
  const recovering = foe.state === 'attack' && !!fm && foe.t >= fm.startup + fm.active;
  const lows = ai.seen.filter(id => ['sweep', 'ck', 'cp'].includes(id) || foe.set.specials.some(sp => sp.move.id === id && sp.move.guard === 'low')).length;
  const guardRel: Rel = lows * 2 > ai.seen.length ? { block: true, down: true } : { block: true };
  if ((me.state === 'getup' || (me.state === 'idle' && me.t < 6 && ai.decided.get('wake') === 'yes')) && dist < 100) {
    if (me.state === 'getup' && me.t === 1) ai.decided.set('wake', rand(m) < sk * (0.3 + 0.6 * L) ? 'yes' : 'no');
    if (ai.decided.get('wake') === 'yes') return toInput(guardRel, me);
  }
  const foeReach = Math.max(...[foe.set.normals.hk, foe.set.normals.sweep, foe.set.normals.uppercut].map(reachOf));
  if (dist < foeReach + 4 && !recovering && foe.y <= 0 && foe.state !== 'hitstun' && foe.state !== 'blockstun' && foe.state !== 'knockdown' && !ai.queue.length && me.state !== 'attack') {
    // a crouching enemy up close threatens uppercuts, sweeps and low jabs: crouch-guard
    if (foe.crouching && dist < 75 && once(`cclose:${m.frame >> 3}`, sk * (0.3 + 0.5 * L), 'guard') === 'guard') return toInput({ block: true, down: true }, me);
    if (once(`close:${m.frame >> 3}`, sk * (0.1 + 0.3 * L), 'guard') === 'guard') return toInput(guardRel, me);
    // or stuff a walk-in / throw attempt with a jab
    if (dist < 68 && (foe.state === 'walkF' || foe.state === 'idle') && once(`stuff:${m.frame >> 3}`, sk * (0.2 + 0.4 * L), 'jab') === 'jab') {
      ai.queue = [foe.crouching ? { down: true, lp: true } : { lp: true }, ...rep(foe.crouching ? { down: true } : {}, 6)];
      return toInput(ai.queue.shift()!, me);
    }
  }

  // 2a. Under pressure (close, and the enemy attacked a moment ago), guard in
  // advance against the move they keep using, then answer with a fast jab.
  const lastSeen = ai.seen[ai.seen.length - 1];
  const recentAttack = foe.state === 'attack' || (foe.state === 'idle' && foe.t < 10) || foe.state === 'land';
  const pressured = dist < 90 && recentAttack && ai.seen.length >= 2 && ai.seen.slice(-3).every(id => id === lastSeen);
  if (pressured && me.state !== 'attack' && !ai.queue.length) {
    const mvSeen = Object.values(foe.set.normals).find(n => n.id === lastSeen) ?? foe.set.specials.find(sp => sp.move.id === lastSeen)?.move;
    if (mvSeen && once(`pg:${m.frame >> 4}`, sk * (0.25 + 0.6 * L), 'guard') === 'guard') {
      if (foe.state === 'attack' && fm && foe.t >= fm.startup + fm.active && canAct) {
        // their move is ending: hit them before the next one starts
        const left = fm.startup + fm.active + fm.recovery - foe.t;
        const p = bestPunish(me, left, dist, foe.crouching);
        if (p) { ai.queue = [p, ...rep(p.down ? { down: true } : {}, 4)]; return toInput(ai.queue.shift()!, me); }
      }
      const rel: Rel = mvSeen.guard === 'low' ? { block: true, down: true } : mvSeen.guard === 'high' ? { down: true } : { block: true };
      return toInput(rel, me);
    }
  }

  // 2. Defend a swing it can see coming.
  if (fm && foe.state === 'attack' && !fm.projectile && foe.t >= react && foe.t < fm.startup + fm.active) {
    const threat = dist < reachOf(fm) + 24 || foe.y > 0;
    if (threat) {
      const choice = once(inst, Math.min(0.95, sk * (0.3 + 0.55 * L) + adapt), 'defend');
      if (choice === 'defend') {
        let rel: Rel;
        if (fm.guard === 'low') rel = { block: true, down: true };
        else if (fm.guard === 'overhead' || foe.y > 0) rel = { block: true };
        else if (fm.guard === 'high' && rand(m) < sk * (0.5 + 0.3 * L)) rel = { down: true };   // duck under it
        else rel = { block: true, down: fm.guard === 'mid' && rand(m) < 0.3 };
        ai.hold = { rel, until: inst };
        ai.queue = [];
        return toInput(rel, me);
      }
    }
  }

  // 3. Punish a move in recovery with the fastest attack that reaches.
  if (fm && foe.state === 'attack' && !fm.airOnly && foe.y <= 0 && canAct) {
    const left = fm.startup + fm.active + fm.recovery - foe.t;
    if (foe.t >= fm.startup + fm.active && left > 4) {
      const pick = bestPunish(me, left, dist, foe.crouching);
      if (pick && once('p' + inst, sk * (0.25 + 0.65 * L), 'punish') === 'punish') {
        ai.queue = [pick, ...rep(pick.down ? { down: true } : {}, 6)];
        return toInput(ai.queue.shift()!, me);
      }
    }
  }

  // 4. Anti-air.
  if ((foe.state === 'air' || (foe.state === 'attack' && foe.y > 0)) && dist < 105 && foe.vy < 1.5) {
    const k = `aa:${m.frame - foe.t}`;
    if (once(k, sk * (0.2 + 0.6 * L) + adapt, 'aa') === 'aa') {
      ai.queue = [{ down: true }, { down: true, hp: true }, ...rep({ down: true }, 10)];
      return toInput(ai.queue.shift()!, me);
    }
  }

  // 5. Incoming projectile: block it or jump over.
  const proj = m.proj.find(p => p.owner !== side && Math.abs(p.x - me.x) < 110 && Math.sign(me.x - p.x) === Math.sign(p.vx));
  if (proj && once(`pr:${proj.t === 0 ? m.frame : m.frame - proj.t}`, sk * (0.3 + 0.6 * L), 'dodge') === 'dodge') {
    ai.queue = dist > 140 && rand(m) < 0.5 ? [...rep({ up: true, fwd: true }, 2), ...rep({}, 14), { hk: true }, ...rep({}, 20)] : rep({ block: true }, 16);
    return toInput(ai.queue.shift()!, me);
  }

  // Only plan when free to act; inputs during stun are thrown away by the game.
  if (!canAct) { if (me.state !== 'attack' && me.state !== 'air' && me.state !== 'jumpSquat') ai.queue = []; return toInput(ai.queue.length ? ai.queue.shift()! : {}, me); }
  if (ai.queue.length) return toInput(ai.queue.shift()!, me);
  if (ai.wait > 0) {
    // between decisions, keep to a comfortable spacing instead of standing still
    ai.wait--;
    if (dist > 110) return toInput({ fwd: true }, me);
    if (dist < 34 && rand(m) < 0.2) return toInput({ back: true }, me);
    return toInput({}, me);
  }
  ai.wait = Math.round((14 - 8 * L) * (1 + 2.5 * ease) * (0.5 + rand(m)));

  // 6. Offense by distance.
  const set = me.set;
  const projSpecial = set.specials.find(s => s.move.projectile);
  const myProjOut = m.proj.some(p => p.owner === side);
  const pick = rand(m);
  const foeBusy = foe.state === 'hitstun' || foe.state === 'blockstun' || foe.state === 'knockdown' || foe.state === 'getup';
  if (dist > 170) {
    if (projSpecial && !myProjOut && pick < sk * (0.3 + 0.2 * L)) ai.queue = [...motionMacro(projSpecial.motion), { [projSpecial.button]: true, fwd: true }, ...rep({}, 6)];
    else if (pick < 0.7) ai.queue = rep({ fwd: true, run: me.stamina > 40 && pick < 0.45 }, 14);
    else if (pick < 0.82) ai.queue = [...rep({ up: true, fwd: true }, 2), ...rep({}, 14), { hk: true }, ...rep({}, 20)];
    else ai.queue = rep({ block: true }, 10);
  } else if (dist > 75) {
    if (pick < 0.35) ai.queue = rep({ fwd: true }, 10);
    else if (pick < 0.45) ai.queue = [...rep({ up: true, fwd: true }, 2), ...rep({}, 10), { lk: true }, ...rep({}, 24)];
    else if (pick < 0.58 && dist < 95) ai.queue = [{ down: true }, { down: true, hk: true }, ...rep({ down: true }, 8)];
    else if (pick < 0.7 && reaching(set.specials, dist).length) { const s = reaching(set.specials, dist)[0]; ai.queue = [...motionMacro(s.motion), { [s.button]: true }, ...rep({}, 8)]; }
    else if (pick < 0.8 && projSpecial && !myProjOut) ai.queue = [...motionMacro(projSpecial.motion), { [projSpecial.button]: true }, ...rep({}, 6)];
    else if (pick < 0.9) ai.queue = rep({ block: true }, 12);
    else ai.queue = rep({ back: true }, 8);
  } else if (foe.crouching) {
    if (pick < 0.3) ai.queue = [{ down: true, lk: true }, ...rep({ down: true }, 5), { down: true, hk: true }, ...rep({ down: true }, 10)];
    else if (pick < 0.5) ai.queue = [{ lk: true }, ...rep({}, 12)];
    else if (pick < 0.65) ai.queue = [{ down: true, lp: true }, ...rep({ down: true }, 4), { down: true, lp: true }, ...rep({ down: true }, 8)];
    else if (pick < 0.8) ai.queue = rep({ down: true, block: true }, 14);
    else ai.queue = [{ down: true }, { down: true, hp: true }, ...rep({ down: true }, 14)];
  } else {
    if (foeBusy && pick < 0.5) ai.queue = [{ hp: true }, ...rep({}, 12)];
    else if (pick < 0.22) {
      // one of its button strings, a press every 9 frames
      const chains = set.chains ?? [['lp', 'lp', 'hp']];
      const c = chains[Math.floor(rand(m) * chains.length)];
      const btn: Record<string, Rel> = { lp: { lp: true }, hp: { hp: true }, lk: { lk: true }, hk: { hk: true }, uppercut: { down: true, hp: true } };
      ai.queue = c.flatMap(id => [btn[id] ?? { lp: true }, ...rep({}, 8)]);
    }
    else if (pick < 0.34) ai.queue = [{ down: true, lk: true }, ...rep({ down: true }, 5), { down: true, hk: true }, ...rep({ down: true }, 10)];
    else if (pick < 0.44) ai.queue = [{ hk: true }, ...rep({}, 14)];
    else if (pick < 0.52 && dist < 58 && foe.state !== 'attack') ai.queue = [{ fwd: true, lp: true }, ...rep({}, 20)]; // throw
    else if (pick < 0.62) ai.queue = rep({ block: true }, 16);
    else if (pick < 0.7) ai.queue = rep({ down: true, block: true }, 14);
    else if (pick < 0.78 && reaching(set.specials, dist).length) { const r = reaching(set.specials, dist); const s = r[Math.floor(rand(m) * r.length)]; ai.queue = [...motionMacro(s.motion), { [s.button]: true }, ...rep({}, 10)]; }
    else if (pick < 0.86) ai.queue = [{ down: true }, { down: true, hp: true }, ...rep({ down: true }, 14)];
    else ai.queue = rep({ back: true }, 12);
  }
  return toInput(ai.queue.shift()!, me);
}

// The most damaging normal that starts in time and reaches, or null.
function bestPunish(me: Fighter, left: number, dist: number, foeLow = false): Rel | null {
  const n = me.set.normals;
  const options: [MoveDef, Rel][] = [
    [n.uppercut, { down: true, hp: true }], [n.sweep, { down: true, hk: true }], [n.hk, { hk: true }],
    [n.lk, { lk: true }], [n.hp, { hp: true }], [n.ck, { down: true, lk: true }], [n.lp, { lp: true }],
  ];
  // high attacks pass over a crouching enemy
  const ok = options.filter(([mv]) => mv.startup < left && reachOf(mv) - 4 >= dist && !(foeLow && mv.guard === 'high'));
  ok.sort((a, b) => b[0].damage - a[0].damage);
  return ok.length ? ok[0][1] : null;
}

function reaching(specials: { move: MoveDef; motion: number[]; button: string }[], dist: number) {
  return specials.filter(s => !s.move.projectile && reachOf(s.move) >= dist && reachOf(s.move) - dist < 70);
}

function motionMacro(seq: number[]): Rel[] {
  const out: Rel[] = [];
  let prev = 0;
  for (const d of seq) {
    if (d === prev) out.push({});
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
