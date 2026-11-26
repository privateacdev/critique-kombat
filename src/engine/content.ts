// Every piece of player-facing text and the art each screen uses, in one place.
// The story scenes still come from narrative.ts; this file adds the roster,
// announcer, finishers, bonus stage and menus.

import { SCENARIOS, LOSE_SCENARIOS, ENDING_SCENARIO, type Scenario } from '../narrative';
import { CHARACTER_DATA } from '../assets';
import type { MatchTexts } from './sim';

export interface RosterEntry {
  id: string; name: string; archetype: string;
  mug: string;        // 48x59 select-screen portrait
  versus: string;     // large versus portrait
  combo: string[];
  meter: string;
}

const VS: Record<string, string> = {
  khayati: '/assets/liukang/versus.png',
  bureaucrat: '/assets/stryker/versus.png',
  professor: '/assets/shangtsung/versus.png',
  maoist: '/assets/kunglao/versus.png',
  debord: '/assets/noobsaibot/versus.png',
};

export const ROSTER_IDS = ['khayati', 'bureaucrat', 'professor', 'maoist', 'debord'] as const;

export const ROSTER: Record<string, RosterEntry> = Object.fromEntries(ROSTER_IDS.map(id => {
  const d = CHARACTER_DATA[id];
  return [id, {
    id, name: d.name, archetype: d.archetype,
    mug: d.portrait ?? '/assets/mugshots/questionmark.png',
    versus: VS[id],
    combo: d.comboTitles ?? [],
    meter: d.meterName,
  }];
}));

export const BASE_LADDER = ['bureaucrat', 'professor', 'maoist'];
export const FINAL_BOSS = 'debord';
export const BONUS_AFTER = 2; // bonus stage after this many wins

export function ladderFor(player: string): string[] {
  const rest = BASE_LADDER.filter(id => id !== player);
  if (player !== 'khayati' && rest.length < 3) rest.unshift('khayati');
  const boss = player === FINAL_BOSS ? 'khayati' : FINAL_BOSS;
  return [...rest.filter(id => id !== boss).slice(0, 3), boss];
}

export function scenarioFor(p: string, e: string): Scenario {
  return SCENARIOS[`${p}_vs_${e}`] ?? {
    id: `${p}_vs_${e}`, title: 'THE CHALLENGE', backgroundClass: '', actors: [],
    dialogue: [
      { speaker: ROSTER[p]?.name ?? p, text: 'Let us settle this.' },
      { speaker: ROSTER[e]?.name ?? e, text: 'Prove your critique.' },
    ],
  };
}
export const loseScenario = (p: string): Scenario | undefined => LOSE_SCENARIOS[p];
export const endingScenario = ENDING_SCENARIO;

export const STAGE_BGS = [
  '/assets/arenas/scislacbusorez/p_bg.png',
  '/assets/arenas/scorpionslair/p_bg.png',
  '/assets/arenas/jadesdesert/p_bg.png',
  '/assets/arenas/scislacbusorez/p_bg.png',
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
  bonusHint: 'DESTROY THE COMMODITY',
  continueQ: 'CONTINUE?',
  gameOver: 'GAME OVER',
  paused: 'PAUSED',
  pauseHelp: 'ENTER RESUME   BACKSPACE QUIT',
  moveList: 'MOVES',
  controls: 'ARROWS MOVE  A W PUNCH  S E KICK  Q BLOCK  SHIFT RUN  ESC PAUSE',
  credits: 'INSERT COIN',
};

export const BONUS_STATES = ['FULL PRICE', 'ON SALE', 'CLEARANCE', 'FREE'];

export function matchTexts(playerId: string): MatchTexts {
  return {
    roundCalls: ['ROUND 1', 'ROUND 2', 'FINAL ROUND'],
    fight: 'FIGHT!',
    ko: 'K.O.',
    timeUp: 'TIME',
    draw: 'DRAW',
    finish: 'FINISH HIM',
    finisherDone: '',
    wins: (n: string) => `${n} WINS`,
    perfect: 'FLAWLESS',
    comboTitles: ROSTER[playerId]?.combo ?? [],
    bonusDone: 'DEMYSTIFIED',
    bonusFail: 'TIME',
  };
}

export interface FinisherText { critique: string; final: string; prop?: string }
export const FINISHERS: Record<string, FinisherText> = {
  khayati: { critique: 'THE STUDENT IS THE MOST UNIVERSALLY DESPISED CREATURE IN FRANCE.', final: 'IMPOVERISHED BY STUDENT LIFE', prop: '/assets/liukang/sprites/special/book-sprites.png' },
  bureaucrat: { critique: 'ALL FORMS ARE REQUISITE. ALL PROCEDURES MUST BE FOLLOWED.', final: 'PROCESSED', prop: '/assets/props/finalities/bureaucrat-finality-paperwork.png' },
  professor: { critique: 'YOUR METHODOLOGY IS FLAWED. YOUR CITATIONS ARE INSUFFICIENT.', final: 'FAILED TO PUBLISH', prop: '/assets/props/finalities/professor-finality-paper.png' },
  maoist: { critique: 'THE PARTY LINE IS ABSOLUTE. SELF-CRITICISM IS INSUFFICIENT.', final: 'RE-EDUCATED', prop: '/assets/props/finalities/little-red-book.png' },
  debord: { critique: 'ALL THAT ONCE WAS DIRECTLY LIVED HAS BECOME MERE REPRESENTATION.', final: 'CONSUMED BY THE SPECTACLE', prop: '/assets/props/finalities/film-strip-finality.png' },
};
