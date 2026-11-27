import { makeMatch, step } from '../src/engine/sim.ts';
import { makeAI, aiInput } from '../src/engine/ai.ts';
const texts = { roundCalls: ['1','2','3'], fight: 'F', ko: 'K', timeUp: 'T', draw: 'D', finish: 'F', finisherDone: '', wins: (n: string) => n, perfect: 'P', comboTitles: [[], []] as [string[], string[]] };
const C = ['khayati','bureaucrat','professor','maoist','debord','crs','breton','isou','recuperator'];
const L = Number(process.argv[2] ?? 0.6), N = Number(process.argv[3] ?? 10);
const tot: Record<string, [number, number]> = {};
for (const a of C) for (const b of C) { if (a === b) continue; for (let s = 1; s <= N; s++) { const m = makeMatch(a, b, texts, s * 13 + a.length * 7 + b.length); const A = makeAI(L), B = makeAI(L); let fr = 0; while (m.phase !== 'matchOver' && fr++ < 30000) step(m, aiInput(A, m, 0), aiInput(B, m, 1));
  for (const [c, side] of [[a, 0], [b, 1]] as const) { const t = (tot[c] ??= [0, 0]); t[1]++; if (m.matchWinner === side) t[0]++; } } }
console.log(`AI ${L} vs AI ${L}, win rate per character:`, C.map(c => `${c} ${Math.round(100 * tot[c][0] / tot[c][1])}%`).join(', '));
