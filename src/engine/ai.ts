// Computer opponent. It reads the match the way a player reads the screen,
// with a reaction delay: it defends against swings it has time to see, ducks
// high attacks, blocks lows, punishes moves in recovery, anti-airs jump-ins,
// breaks throws, and adapts when the player repeats one move (but not when
// a beginner just leans on a favourite button on the easy settings).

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
  thrown: number;                  // times thrown this match
  guard: { rel: Rel; until: number; firm?: boolean } | null; // a guard kept up until a frame (firm: also through a swing that starts under it)
  moves: string[];                 // the enemy's last ten moves (for patterns)
  long: string[];                  // and the last 24 (for a favourite button)
  turtle: number;                  // how much of the time lately the enemy just blocks (0..1)
  upFrame: number;                 // the last frame it was still getting up
  wokeHit: number;                 // times hit just after getting up (a timed wake-up attack)
  wokeHigh: boolean;               // and whether the last such hit had to be blocked standing
  walkIns: boolean[];              // for each recent enemy move: started straight out of a walk or run in
  foeWas: string;                  // the enemy's state last frame
  meWas: string;                   // its own state last frame
}

export function makeAI(level: number): AIState {
  return { queue: [], wait: 20, level: Math.max(-1.6, Math.min(1, level)), decided: new Map(), hold: null, seen: [], thrown: 0, guard: null, moves: [], long: [], turtle: 0, upFrame: -999, wokeHit: 0, wokeHigh: false, walkIns: [], foeWas: 'idle', meWas: 'idle' };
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
// 0 at or below a, 1 at or above b, a straight line between
const ramp = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));

// What counts as spam and as a favourite button (see aiInput).
const SPAM_OF_TEN = 8;            // one move this many times in the last ten
const FAV_FROM = 0.28;            // share of the last 24 moves where a favourite starts to count
const FAV_FULL = 0.4;             // and where it counts in full
const FAV_NEAR_SPAM = 0.7;        // above this share it fades back out
const FAV_SPAM = 0.85;            // and is gone: that is spam with a few stray moves
const FAV_VARIETY = 4;            // different moves in the last 24 where it counts half (5 or more: in full); fewer is a loop, not a mash
const READS_FROM = -1.1;          // CPU level where it starts reading a favourite
const READS_FULL = -0.4;          // and where it reads one in full (SITUATIONIST's first fight)

export function aiInput(ai: AIState, m: Match, side: 0 | 1): InputFrame {
  const me = m.f[side], foe = m.f[1 - side];
  if (m.phase !== 'fight' && m.phase !== 'finish') { ai.queue = []; ai.hold = null; return NO_INPUT; }
  if (m.phase === 'finish') {
    if (m.roundWinner !== side) return NO_INPUT;
    const dist = Math.abs(me.x - foe.x);
    if (!ai.queue.length) ai.queue = dist > 60 ? rep({ fwd: true }, 10) : [{}, { fwd: true }, {}, { fwd: true }, { fwd: true, hp: true }, ...rep({}, 20)];
    return toInput(ai.queue.shift()!, me);
  }

  const fm = foe.move;

  // remember what the enemy keeps doing (first, so throws count too)
  if (fm && foe.t === 1 && (foe.state === 'attack' || foe.state === 'throwing')) {
    const id = foe.state === 'throwing' ? 'throw' : fm.id;
    ai.seen.push(id); if (ai.seen.length > 6) ai.seen.shift();
    ai.moves.push(id); if (ai.moves.length > 10) ai.moves.shift();
    ai.long.push(id); if (ai.long.length > 24) ai.long.shift();
    ai.walkIns.push(ai.foeWas === 'walkF' || ai.foeWas === 'run'); if (ai.walkIns.length > 6) ai.walkIns.shift();
  }
  ai.foeWas = foe.state;

  // level 0..1 sets skill; below 0 the CPU gets sloppier: slower to react,
  // slower to start things, and less likely to defend or punish at all.
  //
  // What the player keeps doing comes in three kinds.
  // Spam: a short loop that has come round twice (predictNext), or one move
  //   for eight of the last ten. The CPU reads it at every difficulty, and
  //   plays it as a competent opponent would.
  // A favourite: one move is more than a quarter of the last 24, but not nearly
  //   all of them, and the player still uses five or more different moves. That
  //   is a beginner leaning on a button (the favourite-button novices in
  //   tests/difficulty.ts look like this, ordinary mashing does not). Reading it
  //   makes the game very hard for exactly that player, so STUDENT and MILITANT
  //   treat it as ordinary play. `keen` is how much of its pattern-reading the
  //   CPU brings: all of it from SITUATIONIST up, none at STUDENT's first fight.
  // Anything else: read as before, at any difficulty.
  const counts = new Map<string, number>(); for (const id of ai.moves) counts.set(id, (counts.get(id) ?? 0) + 1);
  const top = [...counts.values()].sort((a, b) => b - a);
  const pred = predictNext(ai.moves);
  const spam = !!pred || (ai.moves.length >= 10 && top[0] >= SPAM_OF_TEN);
  const longCounts = new Map<string, number>(); for (const id of ai.long) longCounts.set(id, (longCounts.get(id) ?? 0) + 1);
  const share = ai.long.length >= 12 ? Math.max(...longCounts.values()) / ai.long.length : 0;
  const favourite = ai.long.length < 12 ? 0
    : ramp(share, FAV_FROM, FAV_FULL) * (1 - ramp(share, FAV_NEAR_SPAM, FAV_SPAM)) * ramp(longCounts.size, FAV_VARIETY - 1, FAV_VARIETY + 1);
  const keen = spam ? 1 : 1 - favourite * (1 - ramp(ai.level, READS_FROM, READS_FULL));
  // two or three moves in the last ten, or mostly two: a pattern worth a competent answer
  const patterned = ai.moves.length >= 10 && (counts.size <= 3 || top[0] + (top[1] ?? 0) >= 8) && keen >= 0.5;
  const level = patterned ? Math.max(ai.level, -0.2) : ai.level;
  // sk scales the odds of defending, punishing and guarding. Below level -1 it goes
  // negative, which drags down the odds it is added to (adapt, the run-in after a
  // long recovery). Only a player who leans on a favourite gets that extra
  // sloppiness; anyone else meets a CPU whose skill stops at zero. Without this
  // a first-timer who uses every button wins 87-90% of STUDENT first fights as
  // Khayati, Debord or the CRS (target 60-85) once favourites are no longer read.
  const L = Math.max(0, level), ease = Math.max(0, -level), sk = ease > 1 ? (1 - ease) * favourite : 1 - ease;
  const dist = Math.abs(me.x - foe.x);
  const canAct = ['idle', 'walkF', 'walkB', 'run', 'crouch', 'block', 'land'].includes(me.state);
  const react = Math.round(15 - 9 * L + 14 * ease);          // frames before it notices a swing
  const inst = fm ? `${m.frame - foe.t}:${fm.id}` : '';
  const once = (key: string, p: number, yes: string, no = 'no') => {
    if (!ai.decided.has(key)) ai.decided.set(key, rand(m) < p ? yes : no);
    if (ai.decided.size > 64) ai.decided.delete(ai.decided.keys().next().value!);
    return ai.decided.get(key)!;
  };

  // a player who keeps walking in and attacking or throwing at close range:
  // stick out a jab as they come (any difficulty catches on)
  const walkInHabit = ai.walkIns.filter(Boolean).length;
  // hit right as it got up: the enemy is timing attacks on its wake-up
  if (me.state === 'getup') ai.upFrame = m.frame;
  // (counted on the frame the hit lands, before the hit freeze)
  const justHit = (me.state === 'hitstun' || me.state === 'airHit') && ai.meWas !== me.state;
  ai.meWas = me.state;
  if (justHit && m.frame - ai.upFrame < 20) { ai.wokeHit++; ai.wokeHigh = foe.move?.guard === 'overhead' || foe.y > 0; }
  // a turtle: an enemy who spends most of the last few seconds blocking
  ai.turtle += ((foe.state === 'block' || foe.state === 'blockstun' ? 1 : 0) - ai.turtle) / 240;
  // A player looping a short pattern (one move, or a string of two to four
  // that repeats): the CPU sees what comes next. Any difficulty catches on
  // (this is the `spam` above).
  // (late in a round and behind, the CPU stops waiting and goes in; behind
  // by a clear margin it starts sooner, so a lead can't simply be run out)
  const mustAttack = (m.timer < 25 * 60 && me.hp <= foe.hp) || (m.timer < 50 * 60 && me.hp < foe.hp - 4);
  const turtling = ai.turtle > 0.45 && foe.y <= 0;
  const pressing = me.hp < foe.hp - 4 && (patterned || m.timer < 60 * 60);

  // 0. Break throws.
  if (me.state === 'thrown') {
    const k = `throw:${m.frame - me.t}`;
    // the more often it has been thrown lately, the readier it is to break one
    if (me.t === 1) ai.thrown++;
    const throwHabit = Math.min(0.85, 0.2 * ai.thrown);
    if (me.t >= 3 && once(k, Math.max(0, sk * (0.3 + 0.55 * L)) + throwHabit, 'tech') === 'tech') return toInput({ lp: true }, me);
    return NO_INPUT;
  }

  // a guard already decided stays up until its frame (no flickering), unless
  // the move it was guarding against is now recovering: then hit back
  // (a firm guard, against a predicted move, stays up until a swing that
  // starts under it is over)
  if (ai.guard?.firm && m.frame < ai.guard.until && fm && foe.state === 'attack' && foe.t < fm.startup + fm.active) ai.guard.until = Math.max(ai.guard.until, m.frame + fm.startup + fm.active - foe.t + 2);
  if (ai.guard && m.frame < ai.guard.until && (canAct || me.state === 'blockstun') && !(mustAttack && me.state !== 'blockstun' && foe.state !== 'attack')) {
    if (canAct && fm && foe.state === 'attack' && foe.y <= 0 && foe.t >= fm.startup + fm.active) {
      const left = fm.startup + fm.active + fm.recovery - foe.t;
      // from a crouch against a quick poke, the crouching jab is the sure answer
      const p = ai.guard.rel.down && left <= 10 && reachOf(me.set.normals.cp) >= dist ? { down: true, lp: true } : bestPunish(me, left, dist, foe.crouching);
      if (p) { ai.guard = null; ai.queue = [p, ...rep(p.down ? { down: true } : {}, 6)]; return toInput(ai.queue.shift()!, me); }
    }
    return toInput(ai.guard.rel, me);
  }
  if (ai.guard && m.frame >= ai.guard.until) ai.guard = null;

  const repeats = fm ? ai.seen.filter(id => id === fm.id).length : 0;
  // adapting to a repeated move does not depend on difficulty: an easy CPU is
  // sloppy at first but still catches on, unless the repeat is only a
  // beginner's favourite button (keen, above)
  // (grows with every repeat: 2 -> 0.15, 3 -> 0.3, 5+ -> 0.6)
  const adapt = Math.min(0.6, 0.15 * Math.max(0, repeats - 1)) * keen;
  // jump attacks repeated lately (for neutral-jump and landing answers)
  const airHabit = Math.min(0.7, 0.25 * Math.max(0, ai.seen.filter(id => id === 'jk' || id === 'jp').length - 1));
  // The player's habit: the kind of attack (by height) they have used most in
  // their last six. Once it is most of what they do the CPU guards against it
  // before it comes, at any difficulty (4 of 6 -> 0.3, 5 -> 0.6, 6 -> 0.9),
  // except for a favourite button (keen); mixed play stays below that.
  const moveOf = (id: string) => Object.values(foe.set.normals).find(n => n.id === id) ?? foe.set.specials.find(sp => sp.move.id === id)?.move;
  const kindOf = (id: string) => { const mv = moveOf(id); return id === 'throw' ? 'throw' : !mv ? '' : mv.projectile ? 'proj' : mv.airOnly ? 'air' : (mv.guard ?? 'high'); };
  const kinds = new Map<string, { n: number; reach: number }>();
  for (const id of ai.seen) {
    const k = kindOf(id); if (!k) continue;
    const e = kinds.get(k) ?? { n: 0, reach: 0 }; e.n++;
    const mv = moveOf(id); if (mv && !mv.projectile) e.reach = Math.max(e.reach, reachOf(mv)); kinds.set(k, e);
  }
  let habitKind = '', habitN = 0, habitReach = 0;
  for (const [k, e] of kinds) if (e.n > habitN) { habitKind = k; habitN = e.n; habitReach = e.reach + 12; }
  // a mix of standing highs and mids (no single kind dominant) is answered
  // by blocking standing, which stops both
  const hi = kinds.get('high'), mid = kinds.get('mid');
  let mixed = false;
  if (habitN < 4 && hi && mid && hi.n + mid.n >= 5) { habitKind = 'mid'; habitN = hi.n + mid.n; habitReach = Math.max(hi.reach, mid.reach) + 12; mixed = true; }
  // (a mix is answered half as surely: it is closer to ordinary play)
  const habitP = habitN >= 4 && !mustAttack ? Math.min(0.9, 0.3 * (habitN - 3)) * (mixed && !patterned ? 0.5 : 1) * keen : 0;
  // highs are ducked under (a crouch-block also stops lows); mids, overheads,
  // jump-ins and throws are blocked standing
  const habitRel: Rel = habitKind === 'high' || habitKind === 'low' ? { block: true, down: true } : { block: true };

  // Even a sloppy CPU learns to handle a player who keeps throwing them.
  const projIds = foe.set.specials.filter(sp => sp.move.projectile).map(sp => sp.move.id);
  const projHabit = ai.seen.filter(id => projIds.includes(id)).length;
  const proj = m.proj.find(p => p.owner !== side && Math.abs(p.x - me.x) < 110 && Math.sign(me.x - p.x) === Math.sign(p.vx));
  const dodgeP = Math.max(sk * (0.3 + 0.6 * L), projHabit >= 2 ? Math.min(0.9, 0.5 + 0.1 * projHabit) : 0);
  if (proj && once(`pr:${proj.t === 0 ? m.frame : m.frame - proj.t}`, dodgeP, 'dodge') === 'dodge') {
    // far away: jump over it and come down kicking; close: block it
    const jump = dist > 140 && rand(m) < (projHabit >= 2 ? 0.75 : 0.5);
    if (jump && canAct) { ai.queue = [...rep({ up: true, fwd: true }, 2), ...rep({}, 14), { hk: true }, ...rep({}, 20)]; return toInput(ai.queue.shift()!, me); }
    // block until it has hit or gone (keeps the guard up every frame)
    if (!jump && (canAct || me.state === 'blockstun')) { ai.queue = []; return toInput({ block: true }, me); }
  }

  // A thrower in the wind-up: once it has seen a couple, guard on sight (a
  // point-blank throw lands faster than anyone can react).
  if (fm?.projectile && foe.state === 'attack' && foe.t < fm.startup && dist < 130 && projHabit >= 2 && canAct
    && once(`pw:${inst}`, Math.min(0.9, 0.5 + 0.12 * projHabit), 'guard') === 'guard') {
    ai.queue = []; return toInput({ block: true }, me);
  }
  // A move in long recovery that ended out of reach (a blocked sweep, a
  // thrown fireball): run in and hit before it ends. The more the player
  // repeats it, the surer the CPU gets.
  if (fm && foe.state === 'attack' && !fm.airOnly && foe.y <= 0 && foe.t >= fm.startup + fm.active && canAct && !proj) {
    const left = fm.startup + fm.active + fm.recovery - foe.t;
    const runFrames = Math.max(0, Math.ceil((dist - 64) / 4.4));
    const habit = Math.max(projHabit, repeats * keen);
    if ((runFrames > 0 || habit >= 2) && left > runFrames + 8 && once(`run-in:${inst}`, Math.min(0.9, 0.15 + 0.15 * habit + 0.4 * sk), 'go') === 'go') {
      ai.queue = [...rep({ fwd: true, run: true }, runFrames), { down: true, hk: true }, ...rep({ down: true }, 8)];
      return toInput(ai.queue.shift()!, me);
    }
  }

  // 1. Keep a guard up that was already decided.
  if (ai.hold) {
    const stillSwinging = foe.state === 'attack' && inst === ai.hold.until && !!fm && foe.t < fm.startup + fm.active;
    if (stillSwinging || me.state === 'blockstun') return toInput(ai.hold.rel, me);
    ai.hold = null;
  }

  // 1c. Anti-air beats blocking a jump-in: uppercut as they come down.
  const airborneFoe = foe.state === 'air' || (foe.state === 'attack' && foe.y > 0);
  const comingAtMe = Math.sign(foe.vx) === Math.sign(me.x - foe.x) && Math.abs(foe.vx) > 0.5;
  // A straight-up jump (or one about to leave the ground) close by: its kick
  // can only hit on the way down (sim.ts), right on top of a standing body,
  // so block it standing and punish the landing lag; further out, step back.
  const njDecide = (foe.state === 'jumpSquat' || (airborneFoe && !comingAtMe)) && canAct && dist < 85;
  const njKey = `nj:${foe.state === 'jumpSquat' ? m.frame - foe.t : m.frame - foe.t - 100}`;
  if (njDecide && Math.abs(foe.vx) < 0.5 && once(njKey, sk * (0.3 + 0.6 * L) + airHabit, 'back') === 'back') {
    if (dist < 76) { ai.queue = []; return toInput({ block: true }, me); }
    return toInput({ back: true }, me);
  }
  if (airborneFoe && canAct && comingAtMe && dist < 95 && foe.vy < 4 && foe.y < 90) {
    const k = `aa:${m.frame - foe.t}`;
    if (once(k, sk * (0.25 + 0.6 * L) + Math.max(adapt, airHabit * 1.3), 'aa') === 'aa') {
      ai.queue = [{ down: true, hp: true }, ...rep({ down: true }, 10)];
      return toInput(ai.queue.shift()!, me);
    }
  }
  // 1e. A jump-back attack that has spent its active frames: run in under it
  // and be there for the landing lag (the answer to retreating jump kicks).
  const awayJump = foe.y > 0 && Math.abs(foe.vx) > 0.5 && Math.sign(foe.vx) !== Math.sign(me.x - foe.x);
  const spent = foe.state === 'attack' && !!fm && foe.t >= fm.startup + fm.active;
  if (awayJump && spent && canAct && dist > 40 && (airHabit > 0 || patterned || pressing) && me.stamina > 10) {
    return toInput({ fwd: true, run: true }, me);
  }
  // 1d. Punish a landing: an air attack leaves 8 frames of landing lag.
  if (foe.state === 'land' && foe.airMove && canAct && dist < 70 && once(`land:${m.frame - foe.t}`, sk * (0.3 + 0.6 * L) + airHabit, 'go') === 'go') {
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
    if (me.state === 'getup' && me.t === 1) ai.decided.set('wake', rand(m) < Math.max(sk * (0.3 + 0.6 * L), habitP, Math.min(0.9, 0.35 * ai.wokeHit)) ? 'yes' : 'no');
    if (ai.decided.get('wake') === 'yes') {
      // (a crouching guard stops lows, mids and projectiles alike)
      const rel = ai.wokeHit > 0 ? (ai.wokeHigh ? { block: true } : { block: true, down: true }) : habitP > 0 ? habitRel : guardRel;
      if (me.state === 'getup') ai.guard = { rel, until: m.frame + (18 - me.t) + 16 };
      return toInput(rel, me);
    }
  }
  // The next move of a looped pattern is coming: guard against it before it
  // starts (and the guard code above punishes it as it ends); a looped throw
  // is met with a poke as the thrower walks in.
  if (pred && canAct && !ai.queue.length && foe.y <= 0 && ['idle', 'walkF', 'walkB', 'run', 'crouch', 'block', 'land'].includes(foe.state)) {
    const pmv = moveOf(pred), pk = kindOf(pred);
    if (pred === 'throw') {
      if (dist < 72 && (foe.state === 'walkF' || foe.state === 'run' || foe.state === 'idle') && once(`pt:${m.frame >> 3}`, 0.75, 'poke') === 'poke') {
        const r: Rel = dist <= reachOf(me.set.normals.lp) - 4 ? { lp: true } : { lk: true };
        ai.queue = [r, ...rep({}, 8)]; return toInput(ai.queue.shift()!, me);
      }
    } else if (pmv && pk !== 'proj' && pk !== 'air' && !pmv.selfVy && !mustAttack && dist < Math.min(84, reachOf(pmv) + 16) && once(`pg2:${m.frame >> 4}`, 0.8, 'guard') === 'guard') {
      const rel: Rel = pk === 'low' || pk === 'high' ? { block: true, down: true } : { block: true };
      ai.guard = { rel, until: m.frame + 14, firm: true };
      return toInput(rel, me);
    }
  }
  const foeReach = Math.max(...[foe.set.normals.hk, foe.set.normals.sweep, foe.set.normals.uppercut].map(reachOf));
  if (dist < foeReach + 4 && !recovering && foe.y <= 0 && foe.state !== 'hitstun' && foe.state !== 'blockstun' && foe.state !== 'knockdown' && !ai.queue.length && me.state !== 'attack') {
    // a crouching enemy up close threatens uppercuts, sweeps and low jabs: crouch-guard
    if (foe.crouching && dist < 75 && once(`cclose:${m.frame >> 3}`, sk * (0.3 + 0.5 * L), 'guard') === 'guard') return toInput({ block: true, down: true }, me);
    if (once(`close:${m.frame >> 3}`, sk * (0.1 + 0.3 * L), 'guard') === 'guard') return toInput(guardRel, me);
    // the player's favourite move is in reach: guard against it in advance
    // a thrower walking in: hit them first (guarding only invites the throw)
    if (habitKind === 'throw' && habitP > 0 && dist < 72 && (foe.state === 'walkF' || foe.state === 'idle' || foe.state === 'run') && once(`thr:${m.frame >> 3}`, habitP, 'poke') === 'poke') {
      const r: Rel = dist <= reachOf(me.set.normals.lp) - 4 ? { lp: true } : { lk: true };
      ai.queue = [r, ...rep({}, 8)];
      return toInput(ai.queue.shift()!, me);
    }
    if (habitKind !== 'throw' && habitP > 0 && dist < habitReach && (foe.state === 'walkF' || foe.state === 'idle' || foe.state === 'run' || foe.state === 'crouch' || (foe.state === 'attack' && !!fm && foe.t < fm.startup)) && once(`habit:${m.frame >> 4}`, habitP, 'guard') === 'guard') {
      ai.guard = { rel: habitRel, until: m.frame + 16, firm: patterned };
      return toInput(habitRel, me);
    }
    // or stuff a walk-in / throw attempt with a jab
    // (a jab if it reaches, else a front kick; the more it gets thrown, the likelier)
    const thrownLately = Math.min(4, ai.thrown);
    if (dist < 68 && (foe.state === 'walkF' || foe.state === 'idle' || foe.state === 'run') && once(`stuff:${m.frame >> 3}`, sk * (0.2 + 0.4 * L) + 0.15 * thrownLately + (walkInHabit >= 3 ? 0.2 * (walkInHabit - 2) : 0), 'jab') === 'jab') {
      const jabReach = reachOf(me.set.normals.lp) - 4;
      const r: Rel = foe.crouching ? { down: true, lp: true } : dist <= jabReach ? { lp: true } : { lk: true };
      ai.queue = [r, ...rep(foe.crouching ? { down: true } : {}, 8)];
      return toInput(ai.queue.shift()!, me);
    }
  }

  // 2a. Under pressure (close, and the enemy attacked a moment ago), guard in
  // advance against the move they keep using, then answer with a fast jab.
  const lastSeen = ai.seen[ai.seen.length - 1];
  const lastWasThrow = ai.seen[ai.seen.length - 1] === 'throw';
  // a thrower walking back in counts as pressure too
  const recentAttack = foe.state === 'attack' || (foe.state === 'idle' && foe.t < 10) || foe.state === 'land' || (lastWasThrow && (foe.state === 'walkF' || foe.state === 'idle' || foe.state === 'run') && dist < 75);
  const pressured = dist < 90 && recentAttack && ai.seen.length >= 2 && ai.seen.slice(-3).every(id => id === lastSeen);
  if (pressured && me.state !== 'attack' && !ai.queue.length) {
    const mvSeen = Object.values(foe.set.normals).find(n => n.id === lastSeen) ?? foe.set.specials.find(sp => sp.move.id === lastSeen)?.move;
    let runLen = 0; for (let i = ai.seen.length - 1; i >= 0 && ai.seen[i] === lastSeen; i--) runLen++;
    if (mvSeen && once(`pg:${m.frame >> 4}`, Math.max(sk * (0.25 + 0.6 * L), Math.min(0.9, 0.25 * (runLen - 1)) * keen), 'guard') === 'guard') {
      if (foe.state === 'attack' && fm && foe.t >= fm.startup + fm.active && canAct) {
        // their move is ending: hit them before the next one starts
        // (with a margin: a quick repeated move comes out again on its first free frame)
        const left = fm.startup + fm.active + fm.recovery - foe.t;
        const p = bestPunish(me, left, dist, foe.crouching);
        if (p) { ai.queue = [p, ...rep(p.down ? { down: true } : {}, 4)]; return toInput(ai.queue.shift()!, me); }
      }
      // duck a repeated high, unless ducking keeps getting it thrown: then stand and block
      const rel: Rel = mvSeen.guard === 'low' ? { block: true, down: true } : mvSeen.guard === 'high' && ai.thrown < 2 ? { down: true } : { block: true };
      return toInput(rel, me);
    }
  }

  // 2. Defend a swing it can see coming.
  if (fm && foe.state === 'attack' && !fm.projectile && foe.t >= react && foe.t < fm.startup + fm.active) {
    const threat = dist < reachOf(fm) + 24 || foe.y > 0;
    if (threat) {
      const choice = once(inst, Math.min(0.95, sk * (0.3 + 0.55 * L) + adapt + (pred === fm.id ? 0.5 : 0)), 'defend');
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
      if (pick && once('p' + inst, sk * (0.25 + 0.65 * L) + adapt + (pred ? 0.5 : 0), 'punish') === 'punish') {
        ai.queue = [pick, ...rep(pick.down ? { down: true } : {}, 6)];
        return toInput(ai.queue.shift()!, me);
      }
    }
  }

  // 3c. The enemy is stuck (a broken throw, a blocked swing) for longer than
  // a reaching attack takes to land: hit them.
  if (canAct && (foe.state === 'blockstun' || foe.state === 'hitstun') && foe.y <= 0 && foe.stun > 4) {
    const p = bestPunish(me, foe.stun, dist, foe.crouching);
    if (p && once(`stun:${m.frame - foe.t}`, Math.max(0.25 + 0.5 * sk, 0.2 * Math.min(4, ai.thrown)), 'go') === 'go') { ai.queue = [p, ...rep(p.down ? { down: true } : {}, 6)]; return toInput(ai.queue.shift()!, me); }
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

  // Only plan when free to act; inputs during stun are thrown away by the game.
  if (!canAct) { if (me.state !== 'attack' && me.state !== 'air' && me.state !== 'jumpSquat') ai.queue = []; return toInput(ai.queue.length ? ai.queue.shift()! : {}, me); }
  if (ai.queue.length) return toInput(ai.queue.shift()!, me);
  if (ai.wait > 0) {
    // between decisions, keep to a comfortable spacing instead of standing still
    ai.wait--;
    // behind on health against a player who keeps away (or loops a pattern):
    // walk them down into the corner instead of letting the clock run
    if (pressing && dist > 64) return toInput({ fwd: true, run: dist > 140 && me.stamina > 40 }, me);
    // against a turtle, wait outside the range of its answers
    if (turtling) return toInput(dist > 130 ? { fwd: true } : dist < 84 ? { back: true } : { block: true }, me);
    if (dist > 110) return toInput({ fwd: true }, me);
    if (dist < 34 && rand(m) < 0.2) return toInput({ back: true }, me);
    return toInput({}, me);
  }
  ai.wait = Math.round((14 - 8 * L) * (1 + 2.5 * ease) * (0.5 + rand(m)) * (turtling ? 0.5 : 1));

  // 6. Offense by distance.
  const set = me.set;
  const projSpecial = set.specials.find(s => s.move.projectile);
  const myProjOut = m.proj.some(p => p.owner === side);
  const pick = rand(m);
  const foeBusy = foe.state === 'hitstun' || foe.state === 'blockstun' || foe.state === 'knockdown' || foe.state === 'getup';
  if (turtling) {
    // A player who only blocks and waits to counter: throws beat a block, so
    // run in and throw; from range, chip with projectiles. Ahead on health,
    // the CPU can wait too: the clock is on its side.
    const ahead = me.hp > foe.hp;
    const runIn = Math.max(0, Math.ceil((dist - 46) / 4.4));
    if (dist <= 50) ai.queue = [{ fwd: true, lp: true }, ...rep({}, 6)];
    else if (ahead && pick < 0.5) ai.queue = projSpecial && !myProjOut && dist > 100 ? [...motionMacro(projSpecial.motion), { [projSpecial.button]: true }, ...rep({}, 6)] : rep({ block: true }, 16);
    else if (pick < 0.55 && me.stamina > 30) ai.queue = [...rep({ fwd: true, run: true }, runIn), { fwd: true, lp: true }, ...rep({}, 6)];
    else if (projSpecial && !myProjOut && dist > 100) ai.queue = [...motionMacro(projSpecial.motion), { [projSpecial.button]: true }, ...rep({}, 6)];
    else if (dist < 84) ai.queue = rep({ back: true }, 8);
    else ai.queue = rep({ block: true }, 10);
    return toInput(ai.queue.shift()!, me);
  }
  if (projHabit >= 3 && dist > 120 && !m.proj.some(p => p.owner !== side)) {
    // a fireball thrower: close the distance between throws
    ai.queue = rand(m) < 0.5 ? rep({ fwd: true, run: me.stamina > 30 }, 16) : [...rep({ up: true, fwd: true }, 2), ...rep({}, 14), { hk: true }, ...rep({}, 20)];
  } else if (dist > 170) {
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

// The next move of a short loop the enemy keeps repeating, or null. A loop of
// p moves counts once it has come round twice and started a third time.
function predictNext(h: string[]): string | null {
  for (let p = 1; p <= 4; p++) {
    const need = Math.max(4, 2 * p + 1);
    if (h.length < need) continue;
    let ok = true;
    for (let i = h.length - need + p; i < h.length && ok; i++) if (h[i] !== h[i - p]) ok = false;
    if (ok) return h[h.length - p];
  }
  return null;
}
