// How often does the novice stand-in look "patterned" to the CPU (ai.ts)?
import { makeMatch, step } from '../src/engine/sim';
import { makeAI, aiInput } from '../src/engine/ai';
import { humanBot, PROFILES } from './difficulty';
const texts = { roundCalls: ['R1', 'R2', 'R3'], fight: 'F', ko: 'KO', timeUp: 'T', draw: 'D', finish: 'FIN', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
for (const prof of ['novice', 'casual']) { let pat = 0, tot = 0; const hist: Record<number, number> = {};
  for (let s = 1; s <= 20; s++) { const m = makeMatch('khayati', 'bureaucrat', texts, s); const H = humanBot(PROFILES[prof], s), A = makeAI(-1.3); let fr = 0;
    while (m.phase !== 'matchOver' && fr++ < 30000) { step(m, H(m, 0), aiInput(A, m, 1)); if (A.moves.length >= 10) { tot++; const k = new Set(A.moves).size; hist[k] = (hist[k] ?? 0) + 1; const c: Record<string, number> = {}; for (const x of A.moves) c[x] = (c[x] ?? 0) + 1; const top = Object.values(c).sort((a, b) => b - a); if (k <= 3 || top[0] + (top[1] ?? 0) >= 8) pat++; } } }
  console.log(prof, 'patterned frames', (100 * pat / tot).toFixed(1) + '%', JSON.stringify(hist)); }
