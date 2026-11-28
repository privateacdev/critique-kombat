// CPU difficulty, kept free of browser code so the tests can use the same
// numbers the game does.

// CPU skill at four points of the ladder (first fight, two middle points,
// boss), stretched over its length by stageLevel(). Tuned with
// tests/difficulty.ts against stand-in players. STUDENT: a first-timer wins
// the first fight about 75% of the time and the boss about 45%. MILITANT: a
// casual player wins the first about 85% and the boss about 50%. Levels below
// -1 are allowed (makeAI clamps at -1.6). The CPU reads single-move spam and
// short loops at every level (tests/spam_ladder.ts, tests/patterns.ts), but not
// a beginner's favourite button below SITUATIONIST: reading that made STUDENT
// very hard for a player who uses one or two buttons (tests/first_fight.ts runs
// those novices, see `keen` in ai.ts). SITUATIONIST is for people who know
// fighting games. Each continue makes the CPU sloppier.
export const DIFFICULTY = [
  { name: 'STUDENT', levels: [-1.3, -1.15, -1.02, -0.92] },
  { name: 'MILITANT', levels: [-1.05, -0.9, -0.72, -0.58] },
  { name: 'SITUATIONIST', levels: [-0.4, -0.2, 0, 0.2] },
];

// The four tuned points (first stage, two middle points, boss) stretched over
// a ladder of any length, linearly between them.
export function stageLevel(levels: number[], stage: number, ladderLen: number): number {
  const t = ladderLen > 1 ? Math.min(1, stage / (ladderLen - 1)) * (levels.length - 1) : 0;
  const i = Math.min(levels.length - 2, Math.floor(t));
  return levels[i] + (levels[i + 1] - levels[i]) * (t - i);
}
