// Can a player beat the ladder by repeating one move? Runs spam bots
// (fireball, sweep, throw) as every character against the CPU at the
// STUDENT and MILITANT ladder levels (read from src/engine/difficulty.ts).
import { makeMatch, step, NO_INPUT, type Match, type InputFrame } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { DIFFICULTY } from '../src/engine/difficulty';
import { SELECT_IDS } from '../src/engine/content';
const texts = { roundCalls: ['1', '2', '3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const CH: string[] = [...SELECT_IDS];
type Kind = 'fireball' | 'sweep' | 'throw';
function bot(kind: Kind) {
  let q: Partial<InputFrame>[] = [];
  return (m: Match): InputFrame => {
    const me = m.f[0], foe = m.f[1]; if (m.phase !== 'fight') { q = []; return NO_INPUT; }
    const fwd = me.facing === 1 ? 'right' : 'left';
    if (q.length) return { ...NO_INPUT, ...q.shift()! };
    const d = Math.abs(me.x - foe.x);
    if (kind === 'fireball') q = [{ down: true }, { down: true }, { down: true, [fwd]: true }, { [fwd]: true }, { [fwd]: true, lp: true }, {}, {}];
    else if (kind === 'sweep') q = d > 80 ? [{ [fwd]: true }] : [{ down: true, hk: true }, { down: true }, { down: true }];
    else q = d > 52 ? [{ [fwd]: true }] : [{ [fwd]: true, lp: true }, {}];
    return { ...NO_INPUT, ...q.shift()! };
  };
}
// the game's own levels: first fight and boss on STUDENT and MILITANT
const LEVELS: [string, number][] = DIFFICULTY.slice(0, 2).flatMap(d => [[`${d.name} 1`, d.levels[0]], [`${d.name} boss`, d.levels[d.levels.length - 1]]] as [string, number][]);
for (const kind of ['fireball', 'sweep', 'throw'] as Kind[]) {
  const row: string[] = [];
  for (const [name, L] of LEVELS) {
    let w = 0, n = 0;
    for (let s = 1; s <= 4; s++) for (const a of CH) for (const b of CH) { if (a === b) continue; const m = makeMatch(a, b, texts, s * 31 + n); const P = bot(kind), A = makeAI(L); let fr = 0; while (m.phase !== 'matchOver' && fr++ < 30000) step(m, P(m), aiInput(A, m, 1)); n++; if (m.matchWinner === 0) w++; }
    row.push(`${name} ${Math.round(100 * w / n)}%`);
  }
  console.log(`${kind.padEnd(8)} spam wins: ${row.join('  ')}`);
}
