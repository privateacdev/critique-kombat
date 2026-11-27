// The novice stand-in (tests/difficulty.ts) against each character's real
// first ladder opponent, at STUDENT and MILITANT.
//   npx tsx tests/first_fight.ts [seeds]
import { makeMatch, step } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { humanBot, PROFILES } from './difficulty';
const texts = { roundCalls: ['R1', 'R2', 'R3'], fight: 'F', ko: 'KO', timeUp: 'T', draw: 'D', finish: 'FIN', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
import { ladderFor } from '../src/engine/content';
import { DIFFICULTY, stageLevel } from '../src/engine/difficulty';
const ALL = ['khayati','bureaucrat','professor','maoist','debord','crs','breton','isou','recuperator'];
for (const prof of ['novice']) for (const di of [0, 1]) {
  const out: string[] = [];
  for (const c of ALL) { const lad = ladderFor(c); for (const st of [0]) { const L = stageLevel(DIFFICULTY[di].levels, st, lad.length); let w = 0; const N = Number(process.argv[2] ?? 300); // 30 seeds read 47-90% for the same matchup; 300 is stable
    for (let s = 1; s <= N; s++) { const m = makeMatch(c, lad[st], texts, s * 101); const H = humanBot(PROFILES[prof], s * 7), A = makeAI(L); let fr = 0; while (m.phase !== 'matchOver' && fr++ < 30000) step(m, H(m, 0), aiInput(A, m, 1)); if (m.matchWinner === 0) w++; }
    out.push(`${c} v ${lad[st]} ${Math.round(100 * w / N)}%`); } }
  console.log(`${prof} ${DIFFICULTY[di].name} first fight:`, out.join(', '));
}
