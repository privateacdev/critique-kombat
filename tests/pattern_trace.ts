// Trace one pattern-bot match frame by frame (debugging tests/patterns.ts).
//   npx tsx tests/pattern_trace.ts <char> <bot> <stage> <difficulty index> <seed> [from] [to]
import { makeMatch, step } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { DIFFICULTY, stageLevel } from '../src/engine/difficulty';
import { ladderFor } from '../src/engine/content';
import { BOTS } from './patterns';
const [c, bot, st, di, seed, from, to] = process.argv.slice(2);
const lad = ladderFor(c); const S = Number(st);
const L = stageLevel(DIFFICULTY[Number(di)].levels, S, lad.length);
const texts = { roundCalls: ['1', '2', '3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const m = makeMatch(c, lad[S], texts, Number(seed) * 7919 + S); const P = BOTS[bot](c), A = makeAI(L);
let fr = 0; const a = Number(from ?? 0), b = Number(to ?? 1e9);
while (m.phase !== 'matchOver' && fr++ < 40000) {
  const ai = aiInput(A, m, 1);
  step(m, P(m), ai);
  if (fr >= a && fr <= b) { const [p, q] = m.f; console.log(fr, m.phase, 'P', p.state, p.move?.id ?? '', p.hp, 'CPU', q.state, q.move?.id ?? '', q.hp, 'd', Math.round(q.x - p.x), 'y', Math.round(p.y), 'pt', p.t, 'face', p.facing, q.facing, 'turtle', A.turtle.toFixed(2), 'in', Object.entries(ai).filter(([, v]) => v).map(([k]) => k).join('+')); }
}
console.log('winner', m.matchWinner, 'L', L);
