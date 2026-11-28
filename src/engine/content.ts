// Every piece of player-facing text and the art each screen uses, in one place.
// The story scenes still come from narrative.ts; this file adds the roster,
// announcer, finishers, bonus stage and menus.

import { SCENARIOS, LOSE_SCENARIOS, ENDING_SCENARIO, type Scenario } from '../narrative';
import { NEW_CHARACTERS, NEW_SCENARIOS, NEW_PLAYER_SCENARIOS, NEW_LOSE_SCENARIOS, ENDINGS, FINISH_CALLS } from '../narrative_new';
import { SI_CHARACTERS, SI_SCENARIOS, SI_LOSE_SCENARIOS, SI_ENDINGS, SI_FINISH_CALLS } from '../narrative_si';
import { CHARACTER_DATA } from '../assets';
import type { MatchTexts } from './sim';
import { MOVESETS } from './moves';

export interface RosterEntry {
  id: string; name: string; archetype: string;
  mug: string;        // 48x59 select-screen portrait
  versus: string;     // large versus portrait
  combo: string[];
  meter: string;
}

// Big portraits (select, versus and story screens): MK3 originals with the
// same MS Paint props as the mugshots, in *_sos.png copies.
const VS: Record<string, string> = {
  khayati: '/assets/liukang/versus_sos.png',
  bureaucrat: '/assets/stryker/versus_sos.png',
  professor: '/assets/shangtsung/versus_sos.png',
  maoist: '/assets/kunglao/versus_sos.png',
  debord: '/assets/noobsaibot/versus_sos.png',
  crs: '/assets/sektor/versus_sos.png',
  breton: '/assets/jax/versus_sos.png',
  isou: '/assets/subzero/versus_sos.png',
  recuperator: '/assets/kano/versus_sos.png',
  bernstein: '/assets/bernstein/versus_sos.png',
  dejong: '/assets/sindel/versus_sos.png',
};

export const ROSTER_IDS = ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord'] as const;
// The select grid, rows of 4, 3 and 4 (SELECT_ROWS), Debord in the middle
// between Bernstein and de Jong. Debord and the bottom row start locked (see
// Game.locked); the bottom four unlock when beaten on the ladder.
export const SELECT_IDS = ['khayati', 'bureaucrat', 'professor', 'maoist', 'bernstein', 'debord', 'dejong', 'crs', 'breton', 'isou', 'recuperator'] as const;
export const SELECT_ROWS = [4, 3, 4];
// Characters added later, with their sprite folders
export const OPPONENT_IDS: Record<string, string> = { crs: 'sektor', breton: 'jax', isou: 'subzero', recuperator: 'kano', bernstein: 'kitana', dejong: 'sindel' };
// Locked on the select grid until beaten on the ladder
export const UNLOCKABLE_IDS = ['crs', 'breton', 'isou', 'recuperator'];
// Women: the announcer says HER, not HIM
const WOMEN = new Set(['bernstein', 'dejong']);
const NEW_TEXT = { ...NEW_CHARACTERS, ...SI_CHARACTERS };

// Display text that replaces what CHARACTER_DATA (src/assets.ts) carries.
// Names, the Maoist archetype, and the Professor and Debord meters stay as they are.
const OVERRIDES: Record<string, Partial<{ name: string; archetype: string; meter: string; combo: string[] }>> = {
  khayati: { archetype: 'Pamphleteer', meter: 'Union Funds', combo: ['ELECTED', 'FUNDS SPENT', '10,000 COPIES', 'SCANDAL', 'DISSOLVE AFGES'] },
  bureaucrat: { archetype: 'Ends Strikes', meter: 'Party Dues', combo: ['TABLED', 'SECONDED', 'UNANIMOUS', 'LIQUIDATED', 'REHABILITATED'] },
  professor: { archetype: 'Participant Observer', combo: ['CNRS GRANT', 'IN ARGUMENTS', 'THESES LIFTED', 'NANTERRE CHAIR', 'MAY EXPLAINED'] },
  maoist: { meter: 'Correct Line', combo: ['QUOTED', 'CRITICIZED', 'CAPPED', 'SENT DOWN', 'ONE INTO TWO'] },
  debord: { archetype: 'Never Worked', combo: ['NOTED', 'DENOUNCED', 'SUMMONED', 'EXCLUDED', 'NEVER REPLIED'] },
};

// Mugshots repainted for this game (the Bureaucrat in Party red)
const MUG: Record<string, string> = { bureaucrat: '/assets/mugshots/bureaucrat.png' };

export const ROSTER: Record<string, RosterEntry> = Object.fromEntries(ROSTER_IDS.map((id): [string, RosterEntry] => {
  const d = CHARACTER_DATA[id];
  const o = OVERRIDES[id] ?? {};
  return [id, {
    id, name: o.name ?? d.name, archetype: o.archetype ?? d.archetype,
    mug: MUG[id] ?? d.portrait ?? '/assets/mugshots/questionmark.png',
    versus: VS[id],
    combo: o.combo ?? d.comboTitles ?? [],
    meter: o.meter ?? d.meterName,
  }];
}).concat(Object.keys(OPPONENT_IDS).map((id): [string, RosterEntry] => {
  const t = NEW_TEXT[id];
  return [id, { id, name: t.name, archetype: t.archetype, mug: `/assets/mugshots/${id}.png`, versus: VS[id], combo: t.combo, meter: t.meter }];
})));

// Opponents before the boss, easiest first. Players never fight themselves;
// Debord's own ladder ends with Khayati instead of himself.
export const BASE_LADDER = ['bureaucrat', 'professor', 'bernstein', 'recuperator', 'khayati', 'dejong', 'maoist', 'isou', 'breton', 'crs'];
export const FINAL_BOSS = 'debord';
const LADDER_FIGHTS = 7; // before the boss

// Ten candidates for seven slots. Every ladder keeps its first fight (the
// first in BASE_LADDER that isn't the player), both women, and every
// unlockable still locked, so each can be beaten and unlocked; the slots left
// go to the rest in BASE_LADDER order. Once the bottom row is unlocked the
// slots it frees go back to Khayati, the Professor and the Maoist.
export function ladderFor(player: string, unlocked: ReadonlySet<string> = new Set()): string[] {
  const boss = player === FINAL_BOSS ? 'khayati' : FINAL_BOSS;
  // (only characters that have a move set yet)
  const pool = BASE_LADDER.filter(id => id !== player && id !== boss && MOVESETS[id]);
  const keep = new Set([pool[0], ...pool.filter(id => WOMEN.has(id) || (UNLOCKABLE_IDS.includes(id) && !unlocked.has(id)))]);
  for (const id of pool) if (keep.size < LADDER_FIGHTS) keep.add(id);
  return [...pool.filter(id => keep.has(id)).slice(0, LADDER_FIGHTS), boss];
}

export function scenarioFor(p: string, e: string): Scenario {
  return SCENARIOS[`${p}_vs_${e}`] ?? NEW_SCENARIOS[`${p}_vs_${e}`] ?? NEW_PLAYER_SCENARIOS[`${p}_vs_${e}`] ?? SI_SCENARIOS[`${p}_vs_${e}`] ?? {
    id: `${p}_vs_${e}`, title: 'UNSCHEDULED MEETING', backgroundClass: '', actors: [],
    dialogue: [
      { speaker: ROSTER[p]?.name ?? p, text: "This was not on anyone's agenda." },
      { speaker: ROSTER[e]?.name ?? e, text: 'Good. Nothing on the agenda ever happens.' },
    ],
  };
}
export const loseScenario = (p: string): Scenario | undefined => LOSE_SCENARIOS[p] ?? NEW_LOSE_SCENARIOS[p] ?? SI_LOSE_SCENARIOS[p];
const SPEAKER: Record<string, string> = { khayati: 'KHAYATI', bureaucrat: 'BUREAUCRAT', professor: 'PROFESSOR', maoist: 'MAOIST', debord: 'DEBORD', crs: 'CRS', breton: 'BRETON', isou: 'ISOU', recuperator: 'RECUPERATOR', bernstein: 'BERNSTEIN', dejong: 'DE JONG' };
// The ending is spoken by the last boss. Debord's own ladder ends with Khayati.
export function endingFor(player: string): Scenario {
  if (player === 'debord') return {
    ...ENDING_SCENARIO,
    actors: [{ characterId: 'khayati', position: 'center', action: 'IDLE', direction: 1 }],
    dialogue: [
      { speaker: 'KHAYATI', text: 'You have beaten everyone. Who is left in the organization?' },
      { speaker: 'DEBORD', text: 'Sanguinetti. For now.' },
      { speaker: 'KHAYATI', text: 'And when he goes?' },
      { speaker: 'DEBORD', text: 'Then the organization will have succeeded.' },
      { speaker: 'NARRATOR', text: 'IN 1971 THE FRENCH STATE EXPELLED SANGUINETTI, WITHOUT ASKING DEBORD. IN 1972 THE TWO SIGNED THE END OF THE SI.' },
    ],
  };
  // each character has its own ending; the shared one is a fallback
  return ENDINGS[player] ?? SI_ENDINGS[player] ?? { ...ENDING_SCENARIO, dialogue: ENDING_SCENARIO.dialogue.map(l => (l.speaker === 'The Winner' ? { ...l, speaker: SPEAKER[player] ?? l.speaker } : l)) };
}

// Full MK3 arena shots (left, centre or right view), one per ladder stage;
// the boss fights in the cave.
export const STAGE_BGS = [
  '/assets/arenas/waterfront/2.png',
  '/assets/arenas/scorpionslair/2.png',
  '/assets/arenas/jadesdesert/2.png',
  '/assets/arenas/scislacbusorez/2.png',
  '/assets/arenas/waterfront/3.png',
  '/assets/arenas/scorpionslair/1.png',
  '/assets/arenas/jadesdesert/1.png',
  '/assets/arenas/thecave/2.png',
];
export const STORY_BG = '/assets/backgrounds/versus.png';

export const UI = {
  pressStart: 'PRESS ENTER',
  selectTitle: 'SELECT YOUR REPRESENTATION',
  locked: 'LOCKED',
  advance: 'ENTER',
  vs: 'VS',
  stage: (n: number, of: number) => `STAGE ${n} OF ${of}`,
  bonusTitle: 'BONUS STAGE',
  bonusHint: 'SMASH THE COMMODITY',
  continueQ: 'CONTINUE?',
  gameOver: 'BACK TO WORK',
  paused: 'PAUSED',
  pauseHelp: 'ENTER RESUME   BACKSPACE QUIT',
  moveList: 'MOVES',
  controls: 'ARROWS MOVE  Q/A PUNCH  E/D KICK  W BLOCK  →+S RUN',
  credits: 'INSERT COIN',
};

export const BONUS_STATES = ['FULL PRICE', 'ON SALE', 'CLEARANCE', 'FREE'];

const CALLS = { ...FINISH_CALLS, ...SI_FINISH_CALLS };
// the call names the loser: HER for a woman
const addressed = (call: string, loser: string) => (WOMEN.has(loser) ? call.replace(/\bHIM\b/g, 'HER') : call);

export function matchTexts(playerId: string, opponentId: string): MatchTexts {
  return {
    roundCalls: ['ROUND 1', 'ROUND 2', 'FINAL ROUND'],
    fight: 'FIGHT!',
    ko: 'K.O.',
    timeUp: 'DEAD TIME',
    draw: 'REAL SPLIT',
    // the announcer's call fits whoever won the round
    finish: addressed(CALLS[playerId] ?? 'EXCLUDE HIM!', opponentId),
    finishLoss: addressed(CALLS[opponentId] ?? 'FINISH HIM!', playerId),
    finisherDone: '',
    wins: (n: string) => `${n} WINS`,
    perfect: 'FLAWLESS',
    comboTitles: [ROSTER[playerId]?.combo ?? [], ROSTER[opponentId]?.combo ?? []],
    bonusDone: "NOW IT'S FREE",
    bonusFail: 'DEAD TIME',
  };
}

export interface FinisherText { critique: string; final: string; prop?: string }
export const FINISHERS: Record<string, FinisherText> = {
  // CPU-only opponents: text from narrative_new.ts, their projectile as the prop
  ...Object.fromEntries(Object.entries(NEW_TEXT).map(([id, t]) => [id, { critique: t.finisher.critique, final: t.finisher.final, prop: ({ crs: '/assets/proj/canister.png', breton: '/assets/proj/corpse.png', isou: '/assets/proj/glyph.png', recuperator: '/assets/proj/poster.png', bernstein: '/assets/proj/soldier.png', dejong: '/assets/proj/ball.png' } as Record<string, string>)[id] }])),
  khayati: { critique: 'ON THE POVERTY OF YOUR LIFE, CONSIDERED IN ITS ECONOMIC, POLITICAL, PSYCHOLOGICAL, SEXUAL, AND PARTICULARLY INTELLECTUAL ASPECTS. 10,000 COPIES, PRINTED AT YOUR EXPENSE.', final: 'A MODEST REMEDY', prop: '/assets/proj/pamphlets.png' },
  bureaucrat: { critique: "ONE MUST KNOW HOW TO END A STRIKE. THOREZ, JUNE 1936. YOU ARE THE STRIKE. THE RETURN TO WORK WAS VOTED BY SHOW OF HANDS. YOURS WAS RAISED FOR YOU.", final: 'UNANIMOUS', prop: '/assets/proj/memo.png' },
  professor: { critique: 'YOUR FOURTEEN THESES ON THE COMMUNE APPEAR UNDER MY NAME IN THE LAST ISSUE OF ARGUMENTS. FOR THE ACKNOWLEDGMENTS, HOW MANY AUTHORS DID YOU HAVE? THANK YOU. I HAVE ROUNDED DOWN.', final: 'N = 0', prop: '/assets/proj/survey.png' },
  maoist: { critique: 'ONE DIVIDES INTO TWO. THE CELL HAS NOW DIVIDED YOU INTO TWO. BOTH HALVES ARE REVISIONIST.', final: 'ONE INTO TWO', prop: '/assets/proj/redbook.png' },
  debord: { critique: 'DEAR COMRADE. THE SITUATIONIST INTERNATIONAL NO LONGER INCLUDES YOU. DO NOT REPLY. YOUR REPLY HAS BEEN PUBLISHED AS EVIDENCE.', final: 'EXCLUDED', prop: '/assets/proj/reel.png' },
};
