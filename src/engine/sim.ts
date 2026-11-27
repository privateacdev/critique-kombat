// Fight simulation: pure logic, no DOM. One call to step() = one 1/60 s frame.
// Everything a fighter does is decided here from frame data; the renderer only
// draws what this file says happened. Deterministic given the same inputs.

import { MOVESETS, type MoveDef, type MoveSet, type ProjDef } from './moves';

export const W = 400;            // internal screen width (arcade resolution)
export const H = 240;
export const FLOOR = 224;        // screen y of the ground line
export const STAGE_W = 640;      // stage wider than the screen; camera scrolls
export const WALL_L = 26;
export const WALL_R = STAGE_W - 26;
export const FPS = 60;
export const ROUND_SECONDS = 99;
export const WINS_NEEDED = 2;

const GRAV = 0.38;
const JUMP_VY = 7.4;
const JUMP_VX = 2.6;
const WALK_F = 2.1;
const WALK_B = 1.7;
const RUN_V = 4.4;
const PUSH_HALF = 22;              // half the body width, measured from the sprites' torsos
const THROW_RANGE = 54;            // centre-to-centre distance for a throw
const THROW_TECH = 10;             // frames after a grab in which a punch breaks it
const MAX_JUGGLE = 3;
const BUFFER = 24;                 // frames of input history kept for motions
export const FINISHER_FRAMES = 330; // length of the finisher sequence

// ---------- input ----------
export interface InputFrame {
  up: boolean; down: boolean; left: boolean; right: boolean;
  lp: boolean; hp: boolean; lk: boolean; hk: boolean; block: boolean; run: boolean;
}
export const NO_INPUT: InputFrame = { up: false, down: false, left: false, right: false, lp: false, hp: false, lk: false, hk: false, block: false, run: false };

// Numpad notation relative to facing: 6 = toward the opponent, 4 = away,
// 2 = down, 8 = up, 3 = down-forward, and so on.
export function dirOf(i: InputFrame, facing: 1 | -1): number {
  const fwd = facing === 1 ? i.right : i.left;
  const back = facing === 1 ? i.left : i.right;
  const h = fwd && !back ? 1 : back && !fwd ? -1 : 0;
  const v = i.up && !i.down ? 1 : i.down && !i.up ? -1 : 0;
  return 5 + h + 3 * v;
}

interface HistEntry { dir: number; press: Partial<Record<'lp' | 'hp' | 'lk' | 'hk', boolean>> }

// ---------- fighter ----------
export type FState =
  | 'idle' | 'walkF' | 'walkB' | 'run' | 'crouch' | 'jumpSquat' | 'air' | 'land'
  | 'attack' | 'block' | 'blockstun' | 'hitstun' | 'airHit' | 'knockdown' | 'getup'
  | 'throwing' | 'thrown' | 'dizzy' | 'victory' | 'defeat' | 'finisher' | 'finished';

export interface Fighter {
  side: 0 | 1;
  charId: string;
  set: MoveSet;
  x: number; y: number; vx: number; vy: number;
  facing: 1 | -1;
  hp: number; meter: number; stamina: number;
  state: FState;
  t: number;                 // frames spent in the current state
  crouching: boolean;
  move: MoveDef | null;
  moveHit: boolean;          // this swing already connected
  chain: string[];           // moves of the current button string so far
  stopQueue: { press: HistEntry['press']; dir: number }[]; // buttons tapped during hitstop, in order, with the stick at the time
  queuedDir: number | null;  // the stick direction of a hitstop tap coming out this frame
  chainNext: MoveDef | null; // next move of the string, pressed early
  chainAfter: MoveDef | null; // and the one after it, when the player taps ahead
  stun: number;              // remaining hit/block stun
  juggle: number;
  invuln: number;
  combo: number;             // hits taken in the current combo (shown for the attacker)
  wins: number;
  hist: HistEntry[];
  prev: InputFrame;
  airMove: boolean;          // used the air attack this jump
}

export interface Projectile {
  owner: 0 | 1; x: number; y: number; vx: number; def: ProjDef; t: number; alive: boolean;
}

export type FxKind = 'spark' | 'blood' | 'block' | 'dust';
export interface Fx { kind: FxKind; x: number; y: number; t: number; vx: number; vy: number; life: number }

export type Phase = 'intro' | 'fight' | 'ko' | 'timeup' | 'finish' | 'finisher' | 'roundOver' | 'matchOver';

export interface SoundEvent { id: string; vol?: number }

// Optional event log for the balance lab (tests/balance.ts); off in the game.
export interface SimEvent {
  k: 'start' | 'hit' | 'block' | 'whiff' | 'throw' | 'projWhiff' | 'tech';
  side: 0 | 1; move: string; frame: number;
  dmg?: number; combo?: number; dist?: number;
  punish?: boolean;      // defender was recovering from their own move
  counter?: boolean;     // defender was in the startup of their own move
  air?: boolean;         // defender was airborne
}
function ev(m: Match, e: Omit<SimEvent, 'frame'>) { if (m.events) m.events.push({ ...e, frame: m.frame }); }

export interface Match {
  events?: SimEvent[];
  f: [Fighter, Fighter];
  proj: Projectile[];
  fx: Fx[];
  phase: Phase;
  phaseT: number;
  round: number;
  timer: number;             // frames left
  hitstop: number;
  shake: number;
  announce: { text: string; t: number; big: boolean } | null;
  comboShow: { side: 0 | 1; hits: number; dmg: number; t: number } | null;
  roundWinner: 0 | 1 | null;
  koFrame?: number;          // frame of the last KO, to catch double KOs
  toasty?: number;           // frame the TOASTY! easter egg last popped
  matchWinner: 0 | 1 | null;
  sounds: SoundEvent[];      // drained by the host each frame
  frame: number;
  rng: number;               // xorshift seed, so AI and fx are reproducible
  texts: MatchTexts;
  opts: MatchOpts;
}

export interface MatchTexts {
  roundCalls: string[];      // e.g. ['ROUND 1', 'FIGHT!']
  fight: string;
  ko: string;
  timeUp: string;
  draw: string;
  finish: string;            // the "finish him" call, when the player won
  finishLoss?: string;       // the same call when the CPU won
  finisherDone: string;
  bonusDone?: string;
  bonusFail?: string;
  wins: (name: string) => string;
  perfect: string;
  comboTitles: [string[], string[]];   // per side
}

export function rand(m: Match): number {
  let x = m.rng | 0;
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  m.rng = x | 0;
  return ((x >>> 0) % 100000) / 100000;
}

export function makeFighter(side: 0 | 1, charId: string): Fighter {
  const set = MOVESETS[charId] ?? MOVESETS.khayati;
  return {
    side, charId, set,
    x: side === 0 ? STAGE_W / 2 - 70 : STAGE_W / 2 + 70, y: 0, vx: 0, vy: 0,
    facing: side === 0 ? 1 : -1,
    hp: set.maxHp, meter: 0, stamina: 100,
    state: 'idle', t: 0, crouching: false,
    move: null, moveHit: false, chain: [], stopQueue: [], queuedDir: null, chainNext: null, chainAfter: null, stun: 0, juggle: 0, invuln: 0, combo: 0,
    wins: 0, hist: [], prev: { ...NO_INPUT }, airMove: false,
  };
}

export interface MatchOpts { seconds?: number; bonus?: boolean }

export function makeMatch(p1: string, p2: string, texts: MatchTexts, seed = 12345, opts: MatchOpts = {}): Match {
  const m: Match = {
    opts,
    f: [makeFighter(0, p1), makeFighter(1, p2)],
    proj: [], fx: [], phase: 'intro', phaseT: 0, round: 1,
    timer: (opts.seconds ?? ROUND_SECONDS) * FPS, hitstop: 0, shake: 0, announce: null, comboShow: null,
    roundWinner: null, matchWinner: null, sounds: [], frame: 0, rng: seed || 1, texts,
  };
  startRound(m);
  return m;
}

export function startRound(m: Match) {
  for (const f of m.f) {
    const wins = f.wins;
    Object.assign(f, makeFighter(f.side, f.charId));
    f.wins = wins;
  }
  m.proj = []; m.fx = []; m.hitstop = 0; m.shake = 0; m.comboShow = null;
  m.timer = (m.opts?.seconds ?? ROUND_SECONDS) * FPS;
  if (m.f[1].set.inert) m.f[1].x = STAGE_W / 2 + 80;
  m.phase = 'intro'; m.phaseT = 0; m.roundWinner = null;
  m.announce = { text: m.texts.roundCalls[Math.min(m.round, m.texts.roundCalls.length) - 1] ?? `ROUND ${m.round}`, t: 0, big: true };
  m.sounds.push({ id: 'roundStart' });
}

// ---------- helpers ----------
function setState(f: Fighter, s: FState) { f.state = s; f.t = 0; }
const grounded = (f: Fighter) => f.y <= 0 && f.state !== 'air' && f.state !== 'airHit';
// landing after a jump attack is 8 frames of lag that cannot be cancelled,
// so a jump-in that whiffs or is blocked can be punished; a plain landing is free
const actionable = (f: Fighter) => f.state === 'land' ? !f.airMove : ['idle', 'walkF', 'walkB', 'run', 'crouch', 'block'].includes(f.state);

interface Box { l: number; r: number; b: number; t: number }
function overlap(a: Box, b: Box) { return a.l < b.r && a.r > b.l && a.b < b.t && a.t > b.b; }

export function hurtbox(f: Fighter): Box | null {
  if (f.state === 'knockdown' || f.state === 'getup' || f.state === 'thrown' || f.state === 'finished' || f.invuln > 0) return null;
  if (f.set.inert) return f.hp > 0 ? { l: f.x - 34, r: f.x + 34, b: 0, t: 120 } : null;
  const hw = PUSH_HALF;
  if (f.state === 'air' || f.state === 'airHit' || f.state === 'jumpSquat') return { l: f.x - hw, r: f.x + hw, b: f.y + 14, t: f.y + 100 };
  const h = f.crouching ? (f.set.crouchHeight ?? 66) : (f.set.height ?? 112);
  return { l: f.x - hw, r: f.x + hw, b: f.y, t: f.y + h };
}

export function hitbox(f: Fighter): Box | null {
  const mv = f.move;
  if (!mv || f.state !== 'attack' || f.moveHit || !mv.hitbox) return null;
  if (f.t < mv.startup || f.t >= mv.startup + mv.active) return null;
  // a straight-up jump's attack connects only on the way down
  if (mv.airOnly && f.vx === 0 && f.vy > 0) return null;
  const hb = mv.hitbox;
  const near = f.x + f.facing * hb.x;
  const far = f.x + f.facing * (hb.x + hb.w);
  return { l: Math.min(near, far), r: Math.max(near, far), b: f.y + hb.y, t: f.y + hb.y + hb.h };
}

function pushHist(f: Fighter, inp: InputFrame) {
  const press: HistEntry['press'] = {};
  for (const b of ['lp', 'hp', 'lk', 'hk'] as const) if (inp[b] && !f.prev[b]) press[b] = true;
  // one press tapped during the last hitstop comes out per frame, in order
  // (with the direction held when it was tapped, so a down+HP in the freeze is an uppercut)
  const q = f.stopQueue.shift();
  if (q) Object.assign(press, q.press);
  f.queuedDir = q && q.dir !== 5 ? q.dir : null;
  f.hist.push({ dir: dirOf(inp, f.facing), press });
  if (f.hist.length > BUFFER) f.hist.shift();
}

// Did the player just enter `seq` (numpad dirs, in order)? The history is
// compressed into runs of one direction and matched from the newest run back.
// Arcade rules: the final direction must have started within the last 8
// frames, the whole motion must fit in the window, and only short (<= 3 frame)
// runs of other directions may come between steps; a repeated direction (F,F)
// is a double tap, so up to 8 neutral frames may come between the two taps
// and the window grows to 22. Diagonals count for the cardinals next to them.
function motion(f: Fighter, seq: number[], window?: number): boolean {
  const repeats = seq.some((d, i) => i > 0 && d === seq[i - 1]);
  const h = f.hist.slice(-(window ?? (repeats ? 22 : 16)));
  if (!h.length) return false;
  const runs: { dir: number; start: number; end: number }[] = [];
  h.forEach((e, i) => {
    const last = runs[runs.length - 1];
    if (last && last.dir === e.dir) last.end = i;
    else runs.push({ dir: e.dir, start: i, end: i });
  });
  const matches = (want: number, got: number) => {
    if (want === got) return true;
    if (want === 2) return got === 1 || got === 3;
    if (want === 6) return got === 3 || got === 9;
    if (want === 4) return got === 1 || got === 7;
    if (want === 8) return got === 7 || got === 9;
    return false;
  };
  let r = runs.length - 1;
  // the button may come a frame or two after letting go of the last direction
  if (!matches(seq[seq.length - 1], runs[r].dir)) {
    // only a brief release to neutral (or a neighbouring diagonal) is forgiven;
    // pressing a button while holding some other direction is that direction's move
    const fin = seq[seq.length - 1];
    const near = runs[r].dir === 5 || matches(fin, runs[r].dir);
    if (r > 0 && near && runs[r].end - runs[r].start < 2) r--; else return false;
  }
  if (runs[r].start < h.length - 8) return false;
  let k = seq.length - 1;
  let gap = 0;
  for (; r >= 0 && k >= 0; r--) {
    if (matches(seq[k], runs[r].dir)) { k--; gap = 0; continue; }
    gap += runs[r].end - runs[r].start + 1;
    if (gap > (k + 1 < seq.length && seq[k] === seq[k + 1] ? 8 : 3)) return false;
  }
  return k < 0;
}

function pressedNow(f: Fighter): HistEntry['press'] {
  return f.hist.length ? f.hist[f.hist.length - 1].press : {};
}

// A button pressed a few frames before the fighter could act still counts,
// so a press during recovery or stun comes out on the first free frame.
const PRESS_BUFFER = 4;
function pressedRecent(f: Fighter): HistEntry['press'] {
  const out: HistEntry['press'] = {};
  for (const h of f.hist.slice(-PRESS_BUFFER)) Object.assign(out, h.press);
  return out;
}
function consumePresses(f: Fighter) { for (const h of f.hist.slice(-PRESS_BUFFER)) h.press = {}; }

function startMove(m: Match, f: Fighter, mv: MoveDef) {
  ev(m, { k: 'start', side: f.side, move: mv.id, dist: Math.round(Math.abs(f.x - m.f[1 - f.side].x)) });
  f.move = mv; f.moveHit = false; f.chain = []; f.chainNext = null; f.chainAfter = null;
  consumePresses(f);
  setState(f, 'attack');
  if (mv.selfVx) f.vx = mv.selfVx * f.facing;
  if (mv.meterCost) f.meter = Math.max(0, f.meter - mv.meterCost);
  m.sounds.push({ id: mv.whiff ?? 'whoosh', vol: 0.5 });
}

// ---------- input -> action ----------
// The ground normal a button press asks for, given the stick direction.
function normalFor(set: MoveSet, press: HistEntry['press'], d: number): MoveDef | null {
  const n = set.normals;
  if (d === 1 || d === 2 || d === 3) return press.hp ? n.uppercut : press.hk ? n.sweep : press.lp ? n.cp : press.lk ? n.ck : null;
  const backward = d === 4 || d === 7;
  return press.hk ? (backward ? n.roundhouse : n.hk) : press.lk ? n.lk : press.hp ? n.hp : press.lp ? n.lp : null;
}

function chainContinues(f: Fighter): boolean {
  return !!f.set.chains?.some(c => c.length > f.chain.length && f.chain.every((id, i) => c[i] === id));
}

function readInput(m: Match, f: Fighter, o: Fighter, inp: InputFrame) {
  const press = pressedRecent(f);
  const d = f.queuedDir ?? dirOf(inp, f.facing);
  const set = f.set;

  // Specials first (motion + button), from any actionable ground state.
  // (jumpSquat too: a D,U special's button lands a frame or two after up)
  if ((actionable(f) || f.state === 'jumpSquat') && grounded(f)) {
    for (const sp of set.specials) {
      if (press[sp.button] && motion(f, sp.motion) && f.meter >= (sp.move.meterCost ?? 0)) {
        if (sp.move.projectile && m.proj.some(p => p.owner === f.side && p.alive)) continue;
        startMove(m, f, sp.move);
        return;
      }
    }
  }

  // Dial-a-combo: the next button in one of the character's strings cancels
  // the current move once it has connected (hit or block). A press made
  // early, while the move is still coming out, is kept until then.
  if (f.state === 'attack' && f.move && f.chain.length) {
    const next = normalFor(set, press, d);
    const fits = (pre: string[], id: string) => !!set.chains?.some(c => c.length > pre.length && pre.every((x, i) => c[i] === x) && c[pre.length] === id);
    if (next && !f.chainNext && fits(f.chain, next.id)) { f.chainNext = next; consumePresses(f); }
    // a player tapping at a steady rate can be a button ahead of the string
    else if (next && f.chainNext && !f.chainAfter && fits([...f.chain, f.chainNext.id], next.id)) { f.chainAfter = next; consumePresses(f); }
    if (f.chainNext && f.moveHit && f.t < f.move.startup + f.move.active + Math.min(12, f.move.recovery)) {
      const chain = [...f.chain, f.chainNext.id];
      const after = f.chainAfter;
      startMove(m, f, f.chainNext);
      f.chain = chain; f.chainNext = after;
      return;
    }
  }

  if (f.state === 'air') {
    if (!f.airMove && (press.lp || press.hp)) { consumePresses(f); ev(m, { k: 'start', side: f.side, move: 'jp' }); f.airMove = true; f.move = set.normals.jp; f.moveHit = false; f.state = 'attack'; f.t = 0; m.sounds.push({ id: 'whoosh', vol: 0.4 }); }
    else if (!f.airMove && (press.lk || press.hk)) { consumePresses(f); ev(m, { k: 'start', side: f.side, move: 'jk' }); f.airMove = true; f.move = set.normals.jk; f.moveHit = false; f.state = 'attack'; f.t = 0; m.sounds.push({ id: 'whoosh', vol: 0.4 }); }
    return;
  }
  if (!actionable(f)) return;

  const down = d === 1 || d === 2 || d === 3;
  const dist = Math.abs(f.x - o.x);

  // Throw: toward + low punch up close against a grounded, open opponent.
  // (A plain jab up close stays a jab.)
  if (press.lp && (d === 6 || d === 9) && dist <= THROW_RANGE && grounded(o) && ['idle', 'walkF', 'walkB', 'crouch', 'run', 'land', 'block'].includes(o.state) && o.invuln === 0) {
    ev(m, { k: 'throw', side: f.side, move: 'throw', dmg: set.normals.throw.damage });
    consumePresses(f);
    setState(f, 'throwing'); setState(o, 'thrown');
    f.move = set.normals.throw; o.vx = 0; f.vx = 0;
    m.sounds.push({ id: 'grab' });
    return;
  }

  const normal = normalFor(set, press, d);
  if (normal) { startMove(m, f, normal); f.chain = [normal.id]; return; }

  // Movement
  f.crouching = down;
  if (inp.block) { if (f.state !== 'block') setState(f, 'block'); f.vx = 0; return; }
  if (down) { if (f.state !== 'crouch') setState(f, 'crouch'); f.vx = 0; return; }
  if (d >= 7) {
    setState(f, 'jumpSquat');
    f.vx = d === 9 ? JUMP_VX * f.facing : d === 7 ? -JUMP_VX * f.facing : 0;
    return;
  }
  if (d === 6 && inp.run && f.stamina > 2) {
    if (f.state !== 'run') setState(f, 'run');
    f.vx = RUN_V * f.facing; f.stamina -= 0.9; return;
  }
  if (d === 6) { if (f.state !== 'walkF') setState(f, 'walkF'); f.vx = WALK_F * f.facing; return; }
  if (d === 4) { if (f.state !== 'walkB') setState(f, 'walkB'); f.vx = -WALK_B * f.facing; return; }
  if (f.state !== 'idle') setState(f, 'idle');
  f.vx = 0;
}

// ---------- per-fighter physics + state timers ----------
function updateFighter(m: Match, f: Fighter) {
  f.t++;
  if (f.invuln > 0) f.invuln--;
  if (f.state !== 'run' && f.stamina < 100) f.stamina = Math.min(100, f.stamina + 0.35);

  switch (f.state) {
    case 'jumpSquat':
      if (f.t >= 4) { setState(f, 'air'); f.vy = JUMP_VY; f.airMove = false; f.crouching = false; m.sounds.push({ id: 'jump', vol: 0.4 }); }
      break;
    case 'land':
      if (f.t >= (f.airMove ? 8 : 3)) { setState(f, 'idle'); f.airMove = false; }
      break;
    case 'attack': {
      const mv = f.move!;
      // projectile spawns on the first active frame
      if (mv.projectile && f.t === mv.startup) {
        m.proj.push({ owner: f.side, x: f.x + f.facing * mv.projectile.spawnX, y: f.y + mv.projectile.spawnY, vx: mv.projectile.speed * f.facing, def: mv.projectile, t: 0, alive: true });
        m.sounds.push({ id: mv.projectile.sound ?? 'fireball' });
      }
      if (mv.selfVy && f.t === mv.startup - 1) { f.vy = mv.selfVy; }
      // a leaping special stops travelling once it connects: it drops in front
      // of the defender (punishable on block) instead of sailing over them
      if (mv.selfVxActive && f.t >= mv.startup && f.t < mv.startup + mv.active) f.vx = mv.selfVy && f.moveHit ? 0 : mv.selfVxActive * f.facing;
      const airborne = f.y > 0 || f.vy !== 0;
      if (!airborne || !mv.airOnly) {
        if (f.t >= mv.startup + mv.active + mv.recovery) {
          if (!f.moveHit && !mv.projectile) ev(m, { k: 'whiff', side: f.side, move: mv.id });
          f.move = null; f.vx = 0;
          setState(f, f.y > 0 ? 'air' : f.crouching && mv.crouch ? 'crouch' : 'idle');
          if ((f.state as FState) === 'air') f.airMove = true;
        }
      }
      break;
    }
    case 'blockstun':
    case 'hitstun':
      if (--f.stun <= 0) { setState(f, f.crouching ? 'crouch' : 'idle'); f.combo = 0; f.juggle = 0; }
      break;
    case 'knockdown':
      f.vx *= 0.8;
      // a KO'd fighter stays down (the finish window re-dazes its loser separately)
      if (f.t >= 38 && f.hp > 0) { setState(f, 'getup'); f.invuln = 18; }
      break;
    case 'getup':
      // block held while getting up guards from the first standing frame
      // (inputs are read before this update, so it would otherwise come a frame late)
      if (f.t >= 18) { setState(f, f.prev.block ? 'block' : 'idle'); if (f.prev.block) f.crouching = f.prev.down; f.combo = 0; f.juggle = 0; }
      break;
    case 'throwing':
      if (f.t >= (f.move?.recovery ?? 28)) { setState(f, 'idle'); f.move = null; }
      break;
    case 'thrown':
      // released if the throw never completes (the thrower was interrupted)
      if (f.t > 40) { setState(f, 'airHit'); f.y = 1; f.vy = 2; }
      break;
  }

  // gravity
  if (f.state === 'air' || f.state === 'airHit' || (f.state === 'attack' && (f.y > 0 || f.vy !== 0))) {
    f.vy -= f.state === 'airHit' ? GRAV * (1 + f.juggle * 0.15) : GRAV;
    f.y += f.vy;
    if (f.y <= 0) {
      f.y = 0; f.vy = 0;
      if (f.state === 'airHit') { setState(f, 'knockdown'); m.shake = Math.max(m.shake, 4); m.sounds.push({ id: 'land', vol: 0.6 }); spawnFx(m, 'dust', f.x, 2, 6); }
      else if (f.state === 'attack' && f.move && !f.move.airOnly) { f.vx = 0; /* a rising special lands into its own recovery */ }
      else if (f.state === 'air' || f.state === 'attack') { if (f.state === 'attack' && f.move && !f.moveHit && !f.move.projectile) ev(m, { k: 'whiff', side: f.side, move: f.move.id }); const attacked = f.state === 'attack' || f.airMove; setState(f, 'land'); f.airMove = attacked; f.vx = 0; f.move = null; }
    }
  }

  // horizontal motion; friction only on the ground
  f.x += f.vx;
  if (f.y <= 0 && (f.state === 'hitstun' || f.state === 'blockstun' || f.state === 'knockdown')) f.vx *= 0.82;
  if (f.state === 'attack' && f.y <= 0 && !f.move?.selfVxActive) f.vx *= 0.75;
  if (Math.abs(f.vx) < 0.05) f.vx = 0;
}

// ---------- hits ----------
function spawnFx(m: Match, kind: FxKind, x: number, y: number, n: number) {
  for (let i = 0; i < n; i++) {
    const a = rand(m) * Math.PI * 2;
    const s = kind === 'blood' ? 1 + rand(m) * 2.6 : 0.6 + rand(m) * 1.8;
    m.fx.push({ kind, x, y, t: 0, vx: Math.cos(a) * s, vy: Math.abs(Math.sin(a)) * s + (kind === 'blood' ? 1.2 : 0.3), life: kind === 'blood' ? 34 + rand(m) * 20 : 10 + rand(m) * 6 });
  }
}

function blocks(def: Fighter, guard: MoveDef['guard']): boolean {
  if (!(def.state === 'block' || def.state === 'blockstun' || (def.state === 'crouch' && def.prev.block))) return false;
  if (guard === 'unblockable') return false;
  if (guard === 'low') return def.crouching;
  if (guard === 'overhead') return !def.crouching;
  return true;
}

function applyHit(m: Match, att: Fighter, def: Fighter, mv: MoveDef | ProjDef, contactX: number, contactY: number, isProj: boolean) {
  const guard = mv.guard;
  const mvId = 'id' in mv ? mv.id : 'proj';
  const dm = def.move;
  const punish = def.state === 'attack' && !!dm && def.t >= dm.startup + dm.active;
  const counter = def.state === 'attack' && !!dm && def.t < dm.startup;
  const wasAir = def.y > 0;
  // A plain hit on the dazed loser during the finish window ends the match
  // there: knocked down, no finisher.
  if (m.phase === 'finish' && def.side !== m.roundWinner) {
    setState(def, 'airHit'); def.y = 1; def.vy = 4; def.vx = -att.facing * 3;
    m.hitstop = 8; m.shake = 6;
    m.sounds.push({ id: 'hitHeavy' });
    spawnFx(m, 'blood', contactX, contactY, 10);
    endMatch(m, false);
    return;
  }
  if (def.set.inert) {
    const dmg = Math.max(1, mv.damage);
    def.hp = Math.max(0, def.hp - dmg);
    att.meter = Math.min(100, att.meter + 3);
    m.hitstop = dmg >= 10 ? 8 : 5;
    if (dmg >= 10) m.shake = Math.max(m.shake, 5);
    spawnFx(m, 'spark', contactX, contactY, 8);
    spawnFx(m, 'dust', contactX, contactY, 4);
    m.sounds.push({ id: dmg >= 10 ? 'hitHeavy' : 'hitLight' });
    m.comboShow = { side: att.side, hits: (m.comboShow?.hits ?? 0) + 1, dmg: 0, t: 0 };
    if (def.hp <= 0 && m.phase === 'fight') {
      m.phase = 'matchOver'; m.phaseT = 0; m.matchWinner = att.side;
      m.announce = { text: m.texts.bonusDone ?? 'DESTROYED', t: 0, big: true };
      m.sounds.push({ id: 'ko' }); m.shake = 12;
      spawnFx(m, 'spark', def.x, 60, 30);
    }
    if (!isProj) pushBackAttacker(att, def, 0);
    return;
  }
  if (blocks(def, guard)) {
    def.hp = Math.max(1, def.hp - Math.round((mv.chip ?? 0)));
    setState(def, 'blockstun'); def.stun = mv.blockstun;
    // pushback on block is smaller than on hit, so blocked pokes stay punishable
    def.vx = -def.facing * (mv.push ?? 2.2) * 0.6;
    att.meter = Math.min(100, att.meter + 2); def.meter = Math.min(100, def.meter + 3);
    m.hitstop = 5;
    spawnFx(m, 'block', contactX, contactY, 5);
    m.sounds.push({ id: 'block', vol: 0.6 });
    if (!isProj) pushBackAttacker(att, def, mv.push ?? 2.2);
    ev(m, { k: 'block', side: att.side, move: mvId, dmg: mv.chip ?? 0 });
    return;
  }
  // combo scaling: each extra hit in a combo does 10% less, floor 50%
  const scale = Math.max(0.5, 1 - def.combo * 0.1);
  const dmg = Math.max(1, Math.round(mv.damage * scale));
  def.hp = Math.max(0, def.hp - dmg);
  def.combo++;
  ev(m, { k: 'hit', side: att.side, move: mvId, dmg, combo: def.combo, punish, counter, air: wasAir });
  att.meter = Math.min(100, att.meter + (('meter' in mv && mv.meter) || 4));
  def.meter = Math.min(100, def.meter + 3);
  def.move = null;
  const airborne = def.y > 0 || def.state === 'airHit' || def.state === 'air';
  const knock = 'knock' in mv ? mv.knock : undefined;
  if (knock === 'launch' || (airborne && def.juggle < MAX_JUGGLE)) {
    setState(def, 'airHit');
    def.juggle++;
    def.vy = knock === 'launch' ? ('launchVy' in mv && mv.launchVy) || 8.2 : 4.2;
    def.vx = -def.facing * (('launchVx' in mv && mv.launchVx) || 1.6);
    def.y = Math.max(def.y, 1);
  } else if (airborne) {
    setState(def, 'airHit'); def.vy = 1; def.vx = -def.facing * 2;
  } else if (knock === 'trip') {
    setState(def, 'airHit'); def.vy = 2.6; def.vx = -def.facing * 0.6; def.y = 1;
  } else if (knock === 'blowback') {
    setState(def, 'airHit'); def.vy = 4.6; def.vx = -def.facing * 4.2; def.y = 1;
  } else {
    setState(def, 'hitstun'); def.stun = mv.hitstun;
    // mid-string hits push less, so the rest of the string stays in reach
    const push = (mv.push ?? 2.6) * (!isProj && chainContinues(att) ? 0.35 : 1);
    def.vx = -def.facing * push;
    if (!isProj) pushBackAttacker(att, def, push);
  }
  const heavy = mv.damage >= 10;
  m.hitstop = heavy ? 10 : 7;
  if (heavy) m.shake = Math.max(m.shake, 6);
  spawnFx(m, 'spark', contactX, contactY, heavy ? 8 : 5);
  spawnFx(m, 'blood', contactX, contactY, heavy ? 10 : 4);
  m.sounds.push({ id: heavy ? 'hitHeavy' : 'hitLight' });
  if (def.combo >= 2) m.comboShow = { side: att.side, hits: def.combo, dmg: 0, t: 0 };
  // TOASTY! now and then on an uppercut or a long combo, as in MK
  // (frequent enough to see most fights: a third of uppercuts, half of 4-hit
  // combos, a tenth of special hits; at most once every 5 seconds)
  if (m.phase === 'fight' && m.frame - (m.toasty ?? -999) > 300 && ((mvId === 'uppercut' && rand(m) < 0.35) || (def.combo === 4 && rand(m) < 0.5) || (/^s\d$/.test(mvId) && rand(m) < 0.1))) {
    m.toasty = m.frame; m.sounds.push({ id: 'toasty' });
  }
  if (def.hp <= 0) onKO(m, att, def);
}

// If the defender is against a wall, the attacker takes the pushback instead.
function pushBackAttacker(att: Fighter, def: Fighter, push: number) {
  const atWall = def.x <= WALL_L + PUSH_HALF + 1 || def.x >= WALL_R - PUSH_HALF - 1;
  if (atWall) att.vx = -att.facing * push * 1.2;
}

function checkHits(m: Match) {
  const [a, b] = m.f;
  const ha = hitbox(a), hb = hitbox(b);
  const ua = hurtbox(a), ub = hurtbox(b);
  const aHits = ha && ub && overlap(ha, ub);
  const bHits = hb && ua && overlap(hb, ua);
  // resolve both before applying, so simultaneous hits trade
  const moveA = a.move, moveB = b.move;
  if (aHits && moveA) { a.moveHit = true; applyHit(m, a, b, moveA, (Math.max(ha!.l, ub!.l) + Math.min(ha!.r, ub!.r)) / 2, (ha!.b + ha!.t) / 2, false); }
  if (bHits && moveB) { b.moveHit = true; applyHit(m, b, a, moveB, (Math.max(hb!.l, ua!.l) + Math.min(hb!.r, ua!.r)) / 2, (hb!.b + hb!.t) / 2, false); }

  // projectiles
  for (const p of m.proj) {
    if (!p.alive) continue;
    const box: Box = { l: p.x - p.def.w / 2, r: p.x + p.def.w / 2, b: p.y - p.def.h / 2, t: p.y + p.def.h / 2 };
    for (const q of m.proj) {
      if (q === p || !q.alive || q.owner === p.owner) continue;
      if (Math.abs(q.x - p.x) < (q.def.w + p.def.w) / 2 && Math.abs(q.y - p.y) < (q.def.h + p.def.h) / 2) {
        p.alive = q.alive = false; spawnFx(m, 'spark', (p.x + q.x) / 2, p.y, 8); m.sounds.push({ id: 'block' });
      }
    }
    if (!p.alive) continue;
    const target = m.f[1 - p.owner];
    const hu = hurtbox(target);
    if (hu && overlap(box, hu)) {
      p.alive = false;
      applyHit(m, m.f[p.owner], target, p.def, p.x, p.y, true);
    }
  }
}

// ---------- throws ----------
function updateThrow(m: Match, att: Fighter, def: Fighter) {
  if (att.state !== 'throwing') return;
  if (att.t === 14 && def.state === 'thrown') {
    // toss over the shoulder: defender lands behind the attacker
    def.x = att.x - att.facing * 40;
    def.facing = att.facing; // landed behind: turn to face the thrower
    setState(def, 'airHit'); def.y = 30; def.vy = 3; def.vx = -att.facing * 2.6; def.juggle = MAX_JUGGLE;
    const dmg = att.move?.damage ?? 12;
    def.hp = Math.max(0, def.hp - dmg);
    m.hitstop = 6; m.shake = 6;
    m.sounds.push({ id: 'hitHeavy' });
    spawnFx(m, 'dust', def.x, 4, 6);
    if (def.hp <= 0) onKO(m, att, def);
  }
}

// ---------- round flow ----------
function onKO(m: Match, att: Fighter, def: Fighter) {
  // both fighters fell on the same frame (a trade): nobody wins the round
  if ((m.phase === 'ko' || m.phase === 'finish') && m.koFrame === m.frame && m.roundWinner !== null && m.roundWinner !== att.side) {
    m.f[m.roundWinner].wins--; m.roundWinner = null;
    m.phase = 'ko'; m.phaseT = 0;
    m.announce = { text: m.texts.draw, t: 0, big: true };
    return;
  }
  if (m.phase !== 'fight') return;
  m.koFrame = m.frame;
  att.wins++;
  m.roundWinner = att.side;
  const perfect = att.hp === att.set.maxHp;
  if (att.wins >= WINS_NEEDED) {
    // last round: the loser is left standing, dazed, for the finisher
    def.hp = 0;
    m.phase = 'finish'; m.phaseT = 0;
    m.announce = { text: att.side === 0 || !m.texts.finishLoss ? m.texts.finish : m.texts.finishLoss, t: 0, big: true };
    m.sounds.push({ id: 'finishHim' });
  } else {
    m.phase = 'ko'; m.phaseT = 0;
    m.announce = { text: perfect ? m.texts.perfect : m.texts.ko, t: 0, big: true };
    m.sounds.push({ id: 'ko' });
  }
}

function timeUp(m: Match) {
  const [a, b] = m.f;
  if (b.set.inert) {
    m.phase = 'matchOver'; m.phaseT = 0; m.matchWinner = null;
    m.announce = { text: m.texts.bonusFail ?? 'TIME', t: 0, big: true };
    return;
  }
  m.phase = 'timeup'; m.phaseT = 0;
  if (a.hp === b.hp) { m.roundWinner = null; m.announce = { text: m.texts.draw, t: 0, big: true }; }
  else {
    const w = a.hp > b.hp ? a : b;
    w.wins++; m.roundWinner = w.side;
    m.announce = { text: m.texts.timeUp, t: 0, big: true };
  }
}

function faceEachOther(m: Match) {
  const [a, b] = m.f;
  for (const [f, o] of [[a, b], [b, a]] as const) {
    if (f.set.inert) continue;
    if (!actionable(f) && f.state !== 'jumpSquat') continue;
    const want: 1 | -1 = o.x >= f.x ? 1 : -1;
    if (want !== f.facing && f.y <= 0) f.facing = want;
  }
}

function resolvePush(m: Match) {
  const [a, b] = m.f;
  for (const f of m.f) f.x = Math.max(WALL_L, Math.min(WALL_R, f.x));
  const bothSolid = ![a, b].some(f => f.state === 'thrown' || f.state === 'knockdown' || f.state === 'getup' || f.state === 'finished');
  const vertical = Math.abs(a.y - b.y) < 46;
  if (!bothSolid || !vertical) return;
  const gap = Math.abs(a.x - b.x);
  const min = b.set.inert ? PUSH_HALF + 34 : PUSH_HALF * 2;
  if (gap >= min) return;
  const over = (min - gap) / 2;
  const dir = a.x <= b.x ? 1 : -1;
  if (b.set.inert) { a.x -= dir * over * 2; return; }
  a.x -= dir * over; b.x += dir * over;
  // wall: push the other one out instead of overlapping
  if (a.x < WALL_L) { b.x += WALL_L - a.x; a.x = WALL_L; }
  if (b.x < WALL_L) { a.x += WALL_L - b.x; b.x = WALL_L; }
  if (a.x > WALL_R) { b.x -= a.x - WALL_R; a.x = WALL_R; }
  if (b.x > WALL_R) { a.x -= b.x - WALL_R; b.x = WALL_R; }
}

// ---------- the frame ----------
export function step(m: Match, in1: InputFrame, in2: InputFrame) {
  m.frame++;
  if (m.announce) m.announce.t++;
  if (m.comboShow && ++m.comboShow.t > 70) m.comboShow = null;
  if (m.shake > 0) m.shake = Math.max(0, m.shake - 0.5);

  // effects keep moving even during hitstop so hits read as impacts
  for (const e of m.fx) { e.t++; e.x += e.vx; e.y += e.vy; if (e.kind === 'blood') e.vy -= 0.22; }
  m.fx = m.fx.filter(e => e.t < e.life && e.y > -2);

  if (m.hitstop > 0) {
    // the game freezes on impact, but a tap made during the freeze still counts
    m.hitstop--;
    [in1, in2].forEach((inp, i) => {
      const f = m.f[i];
      if (m.phase !== 'fight') return;
      const press: HistEntry['press'] = {};
      for (const b of ['lp', 'hp', 'lk', 'hk'] as const) { if (inp[b] && !f.prev[b]) press[b] = true; f.prev[b] = inp[b]; }
      if (Object.keys(press).length) f.stopQueue.push({ press, dir: dirOf(inp, f.facing) });
      // the stick keeps being read through the freeze, so motions started in it count
      f.hist.push({ dir: dirOf(inp, f.facing), press: {} });
      if (f.hist.length > BUFFER) f.hist.shift();
    });
    return;
  }
  m.phaseT++;

  const [a, b] = m.f;
  const inputs: [InputFrame, InputFrame] = [in1, in2];
  const live = m.phase === 'fight';
  const finishing = m.phase === 'finish';

  if (m.phase === 'intro' && m.phaseT === 70) { m.announce = { text: m.texts.fight, t: 0, big: true }; m.sounds.push({ id: 'fight' }); }
  if (m.phase === 'intro' && m.phaseT >= 100) { m.phase = 'fight'; m.phaseT = 0; }

  for (const f of m.f) {
    const o = m.f[1 - f.side];
    const inp = inputs[f.side];
    const active = live || (finishing && f.side === m.roundWinner);
    pushHist(f, active ? inp : NO_INPUT);
    if (f.set.inert) { f.prev = { ...NO_INPUT }; continue; }
    if (live && f.state === 'thrown' && f.t <= THROW_TECH && (pressedNow(f).lp || pressedNow(f).hp)) {
      // a broken throw leaves the thrower off balance
      setState(f, 'blockstun'); f.stun = 8; f.vx = -f.facing * 3.2;
      setState(o, 'blockstun'); o.stun = 16; o.vx = -o.facing * 3.2; o.move = null;
      m.sounds.push({ id: 'block' }); spawnFx(m, 'block', (f.x + o.x) / 2, 80, 6);
      ev(m, { k: 'tech', side: f.side, move: 'tech' });
      f.prev = { ...inp }; continue;
    }
    if (live) readInput(m, f, o, inp);
    else if (finishing && f.side === m.roundWinner) readFinisher(m, f, o, inp);
    f.prev = { ...inp };
    if (!f.crouching || !(inp.down)) f.crouching = f.state === 'crouch' || (f.state === 'attack' && !!f.move?.crouch) || (f.state === 'blockstun' && f.crouching && inp.down);
  }

  for (const f of m.f) if (!f.set.inert) updateFighter(m, f);
  updateThrow(m, a, b); updateThrow(m, b, a);
  resolvePush(m);
  faceEachOther(m);

  for (const p of m.proj) { p.x += p.vx; p.t++; if (p.x < -40 || p.x > STAGE_W + 40) { p.alive = false; ev(m, { k: 'projWhiff', side: p.owner, move: 'proj' }); } }
  if (live || finishing) checkHits(m);
  m.proj = m.proj.filter(p => p.alive);

  // loser stays dazed during the finish window
  if (finishing) {
    const loser = m.f[1 - (m.roundWinner as 0 | 1)];
    if (loser.state !== 'finished' && loser.state !== 'dizzy' && grounded(loser) && loser.state !== 'knockdown' && loser.state !== 'airHit') { setState(loser, 'dizzy'); loser.vx = 0; }
    if (loser.state === 'knockdown' && loser.t > 20) { setState(loser, 'dizzy'); }
    if (m.phaseT > 6 * FPS && m.phase === 'finish') endMatch(m, false);
  }

  if (live) {
    if (--m.timer <= 0) timeUp(m);
  }

  if (m.phase === 'ko' || m.phase === 'timeup') {
    if (m.phaseT === 40 && m.roundWinner !== null) {
      const w = m.f[m.roundWinner];
      m.announce = { text: m.texts.wins(w.set.shortName), t: 0, big: false };
      if (grounded(w)) setState(w, 'victory');
    }
    if (m.phaseT >= 170) {
      // as in MK, a match cannot draw forever: after five rounds it ends
      if (a.wins >= WINS_NEEDED || b.wins >= WINS_NEEDED || m.round >= 5) endMatch(m, false);
      else { m.round++; startRound(m); }
    }
  }
  if (m.phase === 'finisher') {
    if (m.phaseT >= FINISHER_FRAMES) endMatch(m, true);
  }
}

// Finisher: forward, forward, then high punch, up close, during the finish window.
// Any normal hit simply finishes the match without the special animation.
function readFinisher(m: Match, f: Fighter, o: Fighter, inp: InputFrame) {
  const press = pressedRecent(f);
  const close = Math.abs(f.x - o.x) <= 80;
  // the finisher input cancels whatever the winner is doing
  if (close && press.hp && motion(f, [6, 6], 24) && (actionable(f) || f.state === 'attack')) {
    consumePresses(f);
    m.phase = 'finisher'; m.phaseT = 0;
    setState(f, 'finisher'); setState(o, 'finished');
    m.announce = null;
    m.sounds.push({ id: 'fatality' });
    spawnFx(m, 'blood', o.x, 80, 30);
    m.shake = 10;
    return;
  }
  readInput(m, f, o, { ...inp });
}

function endMatch(m: Match, withFinisher: boolean) {
  if (m.phase === 'matchOver') return;
  const [a, b] = m.f;
  m.matchWinner = a.wins >= WINS_NEEDED ? 0 : b.wins >= WINS_NEEDED ? 1 : a.wins > b.wins ? 0 : b.wins > a.wins ? 1 : (m.roundWinner ?? null);
  m.phase = 'matchOver'; m.phaseT = 0;
  if (withFinisher) m.announce = { text: m.texts.finisherDone, t: 0, big: true };
}
