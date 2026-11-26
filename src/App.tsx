import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import NinjaRenderer from './NinjaRenderer';
import StatBar from './StatBar';
import DamageNumber from './DamageNumber';
import { SCENARIOS, LOSE_SCENARIOS, ENDING_SCENARIO, ROUND_START_TEXT, type Scenario, type ScenarioActor } from './narrative';
import Fatality from './Fatality';
import { STAGES, CHARACTER_DATA, MAX_HP, MAX_METER, MOVE_SPEED, GRAVITY, JUMP_FORCE, STAGE_LEFT_BOUND, STAGE_RIGHT_BOUND } from './assets';
import type { ActionType, MoveData } from './assets';
import audioManager, { initializeAudio } from './audioManager';
import { useGameLoop } from './hooks/useGameLoop';
import { updateAI, getInitialAIContext, type AIContext } from './services/aiService';
import type { FighterState, Projectile } from './types';
import { getStyleModifiers, isAttackAction } from './utils';
import { HURTBOX_SIZES, THROW_RANGE, checkHitboxCollision, isInActiveFrames, resolvePushWithBounds } from './physics';

// Randomly select a stage
const STAGE_LIST = Object.values(STAGES);
const RANDOM_STAGE = STAGE_LIST[Math.floor(Math.random() * STAGE_LIST.length)];
const BLOOD_SPRITES = [
  "/assets/props/effects/blood/2025/blood5_04.png",
  "/assets/props/effects/blood/2025/blood5_05.png",
  "/assets/props/effects/blood/2025/blood5_06.png",
  "/assets/props/effects/blood/2025/blood5_07.png",
  "/assets/props/effects/blood/2025/blood5_10.png",
  "/assets/props/effects/blood/2025/blood5_11.png"
];
const SPARK_SPRITES = [
  "/assets/props/effects/fire01.png",
  "/assets/props/effects/fire02.png",
  "/assets/props/effects/fire03.png"
];
const SMOKE_SPRITES = [
  "/assets/props/effects/smoke01.gif",
  "/assets/props/effects/smoke02.png",
  "/assets/props/effects/smoke03.png"
];
const BLOCK_SPARK_SPRITES = [
  "/assets/props/effects/explosion01.png",
  "/assets/props/effects/explosion02.png",
  "/assets/props/effects/explosion03.png"
];
// Default combo labels used if a character has no specific comboTitles
const COMBO_TEXT_MAP: Record<number, string> = {
  3: "NICE!",
  5: "BRUTAL!",
  7: "SAVAGE!",
  10: "DEVASTATING!",
  15: "LEGENDARY!"
};
const ARENA_MUSIC = ['arenaMusic1', 'arenaMusic2', 'arenaMusic3', 'arenaMusic4', 'arenaMusic5'];
const STORY_BACKGROUNDS = [
  "/assets/backgrounds/versus.png",
  "/assets/backgrounds/buyin.png",
  "/assets/backgrounds/blueportal.png",
  "/assets/backgrounds/orangeportal.png"
];
const CABINET_MAX_HP = 400;
const DEBUG_LOG = false;
const dbg = (...args: unknown[]) => {
  if (!DEBUG_LOG) return;
  // Drop spammy frame logs when actors are idling/walking
  const payload = (args[1] ?? args[0]) as { action?: unknown } | null | undefined;
  const action = typeof payload === 'object' && payload !== null ? payload.action : undefined;
  if (typeof action === 'string' && (action === 'IDLE' || action.includes('WALK'))) return;
  console.log('[CRITIQUE]', ...args);
};
// A direction tap only counts toward a special / DOWN+punch move for this long.
const INPUT_WINDOW_MS = 350;
// A hit chain is dropped after this many frames without a new hit.
const COMBO_WINDOW_FRAMES = 90;
const STAGE_MAP: Record<string, string> = {
  bureaucrat: STAGES.scorpionsLair,
  professor: STAGES.scislacBusorez,
  maoist: STAGES.jadesDesert,
  debord: STAGES.rooftop
};
const BANNER_TEXT: Record<string, string> = {
  bureaucrat: 'Disciplinary Hearing',
  professor: 'Tenure Review',
  maoist: 'Sectarian Split',
  debord: 'The Spectacle'
};

const getMoveDataForAction = (fighterId: string, action: ActionType): MoveData | null => {
  const data = CHARACTER_DATA[fighterId];
  return data?.moves[action] || null;
};
const getMoveData = (fighter: FighterState): MoveData | null => getMoveDataForAction(fighter.id, fighter.action);
const isAttacking = (fighter: FighterState): boolean => isAttackAction(fighter.action);
// Poses a fighter holds until the round resets
const isFinalPose = (action: ActionType): boolean => action === 'DEFEAT' || action === 'VICTORY' || action === 'DIZZY';

// Losing cutscene for a defeated player; characters without their own scene get a short generic one
const getLoseScenario = (playerId: string): Scenario => {
  const scenario = LOSE_SCENARIOS[playerId];
  if (scenario) return scenario;
  const name = CHARACTER_DATA[playerId]?.name || 'Challenger';
  return {
    id: `lose_${playerId}`,
    title: 'THE RECUPERATION',
    backgroundClass: 'bg-black',
    actors: [{ characterId: playerId, position: 'center', action: 'DEFEAT', direction: 1 }],
    dialogue: [
      { speaker: name, text: 'I have been recuperated.' },
      { speaker: 'Narrator', text: 'The critique has become another commodity.' }
    ]
  };
};

interface BloodEffectData {
  id: string;
  x: number;
  y: number;
  src: string;
}

interface SparkEffectData {
  id: string;
  x: number;
  y: number;
  src: string;
}

interface SmokeEffectData {
  id: string;
  x: number;
  y: number;
  src: string;
}

interface DamageNumberData {
  id: string;
  damage: number;
  x: number;
  y: number;
  isBlocked: boolean;
}

interface ComboTextData {
  id: string;
  text: string;
  x: number;
  y: number;
}

type GameState = 'TITLE' | 'CHAR_SELECT' | 'INTRO_CUTSCENE' | 'FIGHTING' | 'ROUND_START' | 'ROUND_END' | 'FINISH_HIM' | 'GAME_OVER' | 'BONUS_STAGE' | 'LOSE_CUTSCENE' | 'ENDING_CUTSCENE';

function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [timer, setTimer] = useState(99);
  const [message, setMessage] = useState('');
  const [currentScenario, setCurrentScenario] = useState<Scenario>(() => {
    const keys = Object.keys(SCENARIOS);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    return SCENARIOS[randomKey] || SCENARIOS['khayati_vs_bureaucrat'];
  });
  const [cutsceneIndex, setCutsceneIndex] = useState(0);
  const [bloodEffects, setBloodEffects] = useState<BloodEffectData[]>([]);
  const [sparkEffects, setSparkEffects] = useState<SparkEffectData[]>([]);
  const [smokeEffects, setSmokeEffects] = useState<SmokeEffectData[]>([]);
  const [damageNumbers, setDamageNumbers] = useState<DamageNumberData[]>([]);
  const [comboTexts, setComboTexts] = useState<ComboTextData[]>([]);
  const [finishTimer, setFinishTimer] = useState(0); // Frames while in FINISH_HIM
  const [fatalityTriggered, setFatalityTriggered] = useState(false);
  const [ladderIndex, setLadderIndex] = useState(0);
  const [lastWinner, setLastWinner] = useState<'player' | 'enemy' | null>(null);
  const [stageBg, setStageBg] = useState<string>(RANDOM_STAGE);
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [unlockedDebord, setUnlockedDebord] = useState(false);
  const [stageBanner, setStageBanner] = useState<string>('');
  const [toasty, setToasty] = useState(false);
  const [toastyPopup, setToastyPopup] = useState(false);
  const [toastyKey, setToastyKey] = useState(0); // force re-render to restart animation
  const [cabinetHp, setCabinetHp] = useState(CABINET_MAX_HP);
  // Cabinet positioned center-left of stage for bonus stage
  const [cabinetX] = useState(1150);
  const [currentOpponentId, setCurrentOpponentId] = useState<keyof typeof CHARACTER_DATA>('bureaucrat');
  const [fatalityVictim, setFatalityVictim] = useState<string | null>(null);
  const [screenShake, setScreenShake] = useState({ x: 0, y: 0 }); // Screen shake offset
  const fatalityActiveRef = useRef(false);
  const fatalityAttackerRef = useRef<string | null>(null); // Store attacker ID to avoid state timing issues
  const bonusHitLock = useRef<{ action: ActionType | null } | null>(null); // Prevent multi-hit per swing in bonus stage
  const rootRef = useRef<HTMLDivElement | null>(null);
  // Source of truth for both fighters while a fight runs. Every write goes through
  // writePlayer / writeEnemy, which update the ref first and then publish it to React state,
  // so a tick can never overwrite a hit that was applied between two renders.
  const playerRef = useRef<FighterState | null>(null);
  const enemyRef = useRef<FighterState | null>(null);
  const projectilesRef = useRef<Projectile[]>([]);
  const selectedPlayerRef = useRef<keyof typeof CHARACTER_DATA>('khayati');
  // Prevent multiple hits from the same attack state
  const lastHitAction = useRef<{ player: ActionType | null; enemy: ActionType | null }>({ player: null, enemy: null });
  const toastyTimers = useRef<{ text?: number; popup?: number }>({});
  // True from the moment a KO / time-over is decided until the next round starts
  const roundOverRef = useRef(false);
  const hitstopRef = useRef(0); // Frames the game is frozen after a hit
  const tickRef = useRef(0); // Frames since the fight started, for the combo window
  const comboExpiry = useRef<{ player: number; enemy: number }>({ player: 0, enemy: 0 });
  const matchMusicRef = useRef<string>('arenaMusic1'); // One arena track per match
  const finishResolvedRef = useRef(false); // FINISH_HIM timer expiry handled once
  // Bonus stage
  const cabinetHpRef = useRef(CABINET_MAX_HP);
  const cabinetDestroyedRef = useRef(false);
  const bonusTimerRef = useRef<number | null>(null);
  const pendingOpponentRef = useRef<keyof typeof CHARACTER_DATA | null>(null);
  // Latest versions of handlers that run from timers, effects or window listeners
  const handleTimeOverRef = useRef<() => void>(() => {});
  const handleFatalityCompleteRef = useRef<() => void>(() => {});
  const finishBonusStageRef = useRef<() => void>(() => {});
  const handleKeyDownRef = useRef<(e: KeyboardEvent) => void>(() => {});
  const handleKeyUpRef = useRef<(e: KeyboardEvent) => void>(() => {});

  // Initialize audio on mount
  useEffect(() => {
    initializeAudio();
    return () => {
      audioManager.dispose();
    };
  }, []);

  useEffect(() => {
    fatalityActiveRef.current = fatalityTriggered;
  }, [fatalityTriggered]);

  const [player, setPlayer] = useState<FighterState>({
    id: 'khayati',
    x: 1000,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    hp: MAX_HP,
    meter: 0,
    action: 'IDLE',
    actionFrame: 0,
    facingLeft: false,
    roundsWon: 0,
    comboCount: 0,
    isBlocking: false,
    stunFrames: 0,
    spectacleMode: false,
    spectacleFrames: 0,
    styleIndex: 0,
    stamina: 100,
    isJuggled: false,
    juggleCount: 0,
    juggleGravity: GRAVITY
  });

  const [enemy, setEnemy] = useState<FighterState>({
    id: 'bureaucrat',
    x: 1400,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    hp: MAX_HP,
    meter: 0,
    action: 'IDLE',
    actionFrame: 0,
    facingLeft: true,
    roundsWon: 0,
    comboCount: 0,
    isBlocking: false,
    stunFrames: 0,
    spectacleMode: false,
    spectacleFrames: 0,
    styleIndex: 0,
    stamina: 100,
    isJuggled: false,
    juggleCount: 0,
    juggleGravity: GRAVITY
  });
  // Initialize refs once state is created
  if (!playerRef.current) playerRef.current = player;
  if (!enemyRef.current) enemyRef.current = enemy;

  const writePlayer = (next: FighterState) => {
    playerRef.current = next;
    setPlayer(next);
  };
  const writeEnemy = (next: FighterState) => {
    enemyRef.current = next;
    setEnemy(next);
  };
  const modPlayer = (patch: Partial<FighterState>) => writePlayer({ ...playerRef.current!, ...patch });
  const modEnemy = (patch: Partial<FighterState>) => writeEnemy({ ...enemyRef.current!, ...patch });

  const aiContextRef = useRef<AIContext>(getInitialAIContext());
  const [selectedPlayerId, setSelectedPlayerId] = useState<keyof typeof CHARACTER_DATA>('khayati');

  const BASE_LADDER: (keyof typeof CHARACTER_DATA)[] = ['bureaucrat', 'professor', 'maoist']; // Debord becomes final boss
  const [ladderOrder, setLadderOrder] = useState<(keyof typeof CHARACTER_DATA)[]>(BASE_LADDER);

  // Roster for select screen (debord unlock gates his slot)
  const roster = useMemo(
    () => (Object.keys(CHARACTER_DATA) as (keyof typeof CHARACTER_DATA)[]).filter(id => id !== 'debord' || unlockedDebord),
    [unlockedDebord]
  );

  // Keep ref in sync with selection state
  useEffect(() => {
    selectedPlayerRef.current = selectedPlayerId;
  }, [selectedPlayerId]);

  const handleCharSelectNav = useCallback((dir: 'left' | 'right' | 'up' | 'down') => {
    const cols = 2; // simple grid navigation
    const idx = roster.indexOf(selectedPlayerId);
    if (idx === -1) return;
    let nextIdx = idx;
    if (dir === 'left') nextIdx = (idx - 1 + roster.length) % roster.length;
    if (dir === 'right') nextIdx = (idx + 1) % roster.length;
    if (dir === 'up') nextIdx = (idx - cols + roster.length) % roster.length;
    if (dir === 'down') nextIdx = (idx + cols) % roster.length;
    const nextId = roster[nextIdx] || selectedPlayerId;
    selectedPlayerRef.current = nextId;
    setSelectedPlayerId(nextId);
    audioManager.play('menuMove', { volume: 0.7 });
  }, [roster, selectedPlayerId]);

  const keysPressed = useRef<Set<string>>(new Set());
  // Attack taps are captured on keydown (no repeat) and consumed once per update
  const attackTaps = useRef<Set<string>>(new Set());
  // Direction taps with a timestamp, so DOWN+punch and special-move inputs expire
  const inputBuffer = useRef<{ dir: string; t: number }[]>([]);
  // One style toggle per V press, consumed by the next player update
  const styleTap = useRef(false);

  const clearInputs = useCallback(() => {
    keysPressed.current.clear();
    attackTaps.current.clear();
    inputBuffer.current = [];
    styleTap.current = false;
  }, []);

  // Get character data
  const playerData = CHARACTER_DATA[player.id];
  const enemyData = CHARACTER_DATA[enemy.id];

  const selectScenario = (pId: string, eId: string): Scenario => {
    const key = `${pId}_vs_${eId}`;
    if (SCENARIOS[key]) return SCENARIOS[key];
    // Fallback: synthesize a minimal scenario so player/enemy stay correct
    return {
      id: key,
      title: 'THE CHALLENGE',
      backgroundClass: 'bg-black',
      actors: [
        { characterId: pId as keyof typeof CHARACTER_DATA, position: 'left', action: 'IDLE', direction: 1 },
        { characterId: eId as keyof typeof CHARACTER_DATA, position: 'right', action: 'IDLE', direction: -1 }
      ],
      dialogue: [
        { speaker: CHARACTER_DATA[pId]?.name || 'Challenger', text: 'Let’s settle this.' },
        { speaker: CHARACTER_DATA[eId]?.name || 'Opponent', text: 'Prove your critique.' }
      ]
    };
  };

  // Round start countdown
  useEffect(() => {
    // Auto-focus game container so key events register
    const t = setTimeout(() => rootRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, []);

  // No arena music on the menus: it keeps playing after a time-over exit otherwise
  useEffect(() => {
    if (gameState === 'TITLE' || gameState === 'CHAR_SELECT' || gameState === 'GAME_OVER') {
      audioManager.stopMusic();
    }
  }, [gameState]);

  // Keep preview/player state in sync with current selection during character select
  useEffect(() => {
    if (gameState !== 'CHAR_SELECT') return;
    const preview: FighterState = {
      ...playerRef.current!,
      id: selectedPlayerId,
      action: 'IDLE',
      actionFrame: 0,
      comboCount: 0,
      roundsWon: 0
    };
    playerRef.current = preview;
    setPlayer(preview);
  }, [gameState, selectedPlayerId]);

  useEffect(() => {
    if (gameState === 'ROUND_START') {
      // Show full Situationist round intro: THESIS > ANTITHESIS > SYNTHESIZE!
      setMessage(ROUND_START_TEXT[0]);
      audioManager.play('roundStart', { volume: 0.5 });
      const t1 = setTimeout(() => setMessage(ROUND_START_TEXT[1] || 'ANTITHESIS...'), 800);
      const t2 = setTimeout(() => setMessage(ROUND_START_TEXT[2] || 'SYNTHESIZE!'), 1600);
      const t3 = setTimeout(() => {
        setGameState('FIGHTING');
        setMessage('');
        // Arena music: one track per match, so later rounds keep playing instead of restarting
        audioManager.playMusic(matchMusicRef.current, 0.4);
      }, 2400);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [gameState]);

  // Timer countdown. The updater only counts down; time-over is handled by the effect below.
  useEffect(() => {
    if (gameState !== 'FIGHTING') return;
    const interval = setInterval(() => {
      setTimer(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  // Time over: decide the round from the live HP in the refs, outside any state updater
  useEffect(() => {
    if (gameState === 'FIGHTING' && timer === 0) {
      handleTimeOverRef.current();
    }
  }, [gameState, timer]);

  // Message timer ref to prevent overwriting important messages
  const messageTimerRef = useRef<number | null>(null);

  const showMessage = (text: string, duration: number = 1000, priority: boolean = false) => {
    // If a priority message is showing (e.g. DEMYSTIFIED), don't overwrite with low priority (DAMAGED)
    if (message === 'COMMODITY-FORM DEMYSTIFIED' && !priority) return;
    
    setMessage(text);
    if (messageTimerRef.current) clearTimeout(messageTimerRef.current);
    
    if (duration > 0) {
      messageTimerRef.current = window.setTimeout(() => {
        setMessage('');
        messageTimerRef.current = null;
      }, duration);
    }
  };

  // Game loop - 60fps
  useGameLoop(() => {
    // Handle hitstop countdown
    if (hitstopRef.current > 0) {
      hitstopRef.current--;
      return; // Don't update game during hitstop
    }

    // Decay screen shake
    if (screenShake.x !== 0 || screenShake.y !== 0) {
      setScreenShake(prev => {
        if (Math.abs(prev.x) < 0.5 && Math.abs(prev.y) < 0.5) return { x: 0, y: 0 };
        return { x: prev.x * 0.8, y: prev.y * 0.8 };
      });
    }

    // ROUND_END keeps simulating physics and animation (input and AI are off) so a KO'd
    // fighter finishes falling instead of hanging in mid-air.
    if (gameState === 'FIGHTING' || gameState === 'BONUS_STAGE' || gameState === 'FINISH_HIM' || gameState === 'ROUND_END') {
      updateGame();
    }
    if (gameState === 'FINISH_HIM') {
      setFinishTimer(prev => Math.max(0, prev - 1));
    }
  }, gameState === 'FIGHTING' || gameState === 'BONUS_STAGE' || gameState === 'FINISH_HIM' || gameState === 'ROUND_END');



  // Character select navigation via arrow keys
  useEffect(() => {
    if (gameState !== 'CHAR_SELECT') return;
    const onKey = (e: KeyboardEvent) => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const map: Record<string, 'left' | 'right' | 'up' | 'down'> = {
        ArrowLeft: 'left',
        ArrowRight: 'right',
        ArrowUp: 'up',
        ArrowDown: 'down'
      };
      handleCharSelectNav(map[e.key]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, roster, handleCharSelectNav]);

  // Clears everything left over from the previous round or stage
  const clearFightLeftovers = () => {
    setBloodEffects([]);
    setSparkEffects([]);
    setSmokeEffects([]);
    setDamageNumbers([]);
    setComboTexts([]);
    projectilesRef.current = [];
    setProjectiles([]);
    aiContextRef.current = getInitialAIContext();
    lastHitAction.current = { player: null, enemy: null };
    bonusHitLock.current = null;
    hitstopRef.current = 0;
    tickRef.current = 0;
    comboExpiry.current = { player: 0, enemy: 0 };
    setScreenShake({ x: 0, y: 0 });
  };

  const freshFighter = (base: FighterState, id: string, x: number, facingLeft: boolean): FighterState => ({
    ...base,
    id,
    x,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    hp: MAX_HP,
    meter: 0,
    action: 'IDLE',
    actionFrame: 0,
    facingLeft,
    roundsWon: 0,
    comboCount: 0,
    isBlocking: false,
    stunFrames: 0,
    spectacleMode: false,
    spectacleFrames: 0,
    styleIndex: 0,
    stamina: 100,
    isJuggled: false,
    juggleCount: 0,
    juggleGravity: GRAVITY
  });

  const startRoundFromScenario = (scenarioOverride?: Scenario) => {
    const scenario = scenarioOverride || currentScenario;
    // Prefer tracked opponent to avoid scenario mismatch
    const scenarioEnemy = scenario.actors.find((a: ScenarioActor) => a.position === 'right') ?? scenario.actors[1];

    // ALWAYS use latest selected player id
    const rawPlayerId = selectedPlayerRef.current || selectedPlayerId || playerRef.current!.id;
    const rawEnemyId = currentOpponentId || scenarioEnemy?.characterId || enemyRef.current!.id;

    const playerId = CHARACTER_DATA[rawPlayerId] ? rawPlayerId : 'khayati';
    const enemyId = CHARACTER_DATA[rawEnemyId] ? rawEnemyId : 'bureaucrat';
    dbg('START ROUND FROM SCENARIO', { playerId, enemyId });

    const mappedStage = STAGE_MAP[enemyId];
    const randomStage = STAGE_LIST[Math.floor(Math.random() * STAGE_LIST.length)];
    setStageBg(mappedStage || randomStage);
    setStageBanner(BANNER_TEXT[enemyId] || 'FIGHT!');

    // Clear any lingering fatality state
    setFatalityVictim(null);
    fatalityActiveRef.current = false;
    fatalityAttackerRef.current = null;
    setFatalityTriggered(false);
    setLastWinner(null);
    roundOverRef.current = false;
    finishResolvedRef.current = false;
    clearFightLeftovers();
    clearInputs();

    // One arena track per match
    matchMusicRef.current = ARENA_MUSIC[Math.floor(Math.random() * ARENA_MUSIC.length)];

    writePlayer(freshFighter(playerRef.current!, playerId, 1000, false));
    writeEnemy(freshFighter(enemyRef.current!, enemyId, 1400, true));

    setMessage(ROUND_START_TEXT[0]);
    setTimer(99);
    setCutsceneIndex(0);
    setGameState('ROUND_START');
  };

  const clearBonusTimer = () => {
    if (bonusTimerRef.current !== null) {
      clearTimeout(bonusTimerRef.current);
      bonusTimerRef.current = null;
    }
  };

  const startBonusStage = (nextOpponent: keyof typeof CHARACTER_DATA) => {
    dbg('Triggering bonus stage');
    clearBonusTimer();
    pendingOpponentRef.current = nextOpponent;
    cabinetHpRef.current = CABINET_MAX_HP;
    cabinetDestroyedRef.current = false;
    setCabinetHp(CABINET_MAX_HP);
    clearFightLeftovers();
    setStageBg("/assets/mklk/cabinet_umk3.png");
    setMessage('SMASH THE COMMODITY');
    setGameState('BONUS_STAGE');
    // Reset player position for bonus
    modPlayer({ x: 900, y: 0, velocityX: 0, velocityY: 0, action: 'IDLE', actionFrame: 0, stunFrames: 0 });
  };

  // Runs once, 4 seconds after the cabinet is destroyed
  const finishBonusStage = () => {
    bonusTimerRef.current = null;
    const nextEnemy = pendingOpponentRef.current || 'maoist';
    pendingOpponentRef.current = null;
    dbg('Bonus stage complete! Next enemy:', nextEnemy);
    setCurrentOpponentId(nextEnemy);
    setLadderIndex(2);
    setCurrentScenario(selectScenario(playerRef.current!.id, nextEnemy));

    // Reset rounds won for new match
    const resetForMatch = { roundsWon: 0, hp: MAX_HP, meter: 0, stamina: 100, isJuggled: false, juggleCount: 0, juggleGravity: GRAVITY };
    modPlayer(resetForMatch);
    modEnemy(resetForMatch);

    setGameState('INTRO_CUTSCENE');
    setCutsceneIndex(0);
  };

  // Single place where the commodity takes damage (melee or projectile)
  const damageCabinet = (damage: number) => {
    if (cabinetDestroyedRef.current) return;
    spawnSparkEffect(cabinetX, 200, true);
    audioManager.play('hitLight', { volume: 0.25 });
    const newHp = Math.max(0, cabinetHpRef.current - damage);
    cabinetHpRef.current = newHp;
    setCabinetHp(newHp);
    if (newHp > 0) {
      showMessage('COMMODITY DAMAGED', 400);
      return;
    }
    dbg('Cabinet destroyed');
    cabinetDestroyedRef.current = true;
    showMessage('COMMODITY-FORM DEMYSTIFIED', 4000, true);
    clearBonusTimer();
    bonusTimerRef.current = window.setTimeout(() => finishBonusStageRef.current(), 4000);
  };

  // Stable callback for fatality completion to prevent component remounting.
  // The logic lives in handleFatalityCompleteRef so it always sees the latest state.
  const handleFatalityComplete = useCallback(() => {
    handleFatalityCompleteRef.current();
  }, []);

  const handleFatalityCompleteLatest = () => {
    dbg('Fatality onComplete called');

    // Clear fatality refs
    fatalityAttackerRef.current = null;
    setFatalityVictim(null);

    // If enemy performed fatality on player
    if (lastWinner === 'enemy') {
      setCurrentScenario(getLoseScenario(playerRef.current!.id));
      setCutsceneIndex(0);
      setMessage('GAME OVER');
      setGameState('LOSE_CUTSCENE');
      return;
    }

    const nextIndex = ladderIndex + 1;
    dbg('Advancing ladder', { currentIndex: ladderIndex, nextIndex, ladderOrder });

    if (nextIndex >= ladderOrder.length) {
      dbg('Ladder complete!');
      setUnlockedDebord(true);
      setCurrentScenario(ENDING_SCENARIO);
      setCutsceneIndex(0);
      setGameState('ENDING_CUTSCENE');
      return;
    }

    setLadderIndex(nextIndex);

    // Trigger bonus stage after second fight
    if (nextIndex === 2) {
      startBonusStage(ladderOrder[nextIndex]);
      return;
    }

    const nextEnemy = ladderOrder[nextIndex];
    setCurrentOpponentId(nextEnemy);
    setCurrentScenario(selectScenario(playerRef.current!.id, nextEnemy));
    setLastWinner(null);
    setFatalityTriggered(false);

    // Reset rounds won for new match
    const resetForMatch = { roundsWon: 0, hp: MAX_HP, meter: 0, stamina: 100, isJuggled: false, juggleCount: 0, juggleGravity: GRAVITY };
    modPlayer(resetForMatch);
    modEnemy(resetForMatch);

    setGameState('INTRO_CUTSCENE');
    setCutsceneIndex(0);
  };

  const beginLadder = (playerId: keyof typeof CHARACTER_DATA) => {
    const baseList = (unlockedDebord ? [...BASE_LADDER, 'debord'] : BASE_LADDER);
    const opponents = baseList.filter(id => id !== playerId);
    // Debord is the final boss, unless the player picked him (no mirror match)
    const opponentsWithBoss = (opponents.includes('debord') || playerId === 'debord') ? opponents : [...opponents, 'debord'];
    dbg('Begin ladder', { playerId, opponentsWithBoss });
    const opponentId = opponentsWithBoss[0] || 'debord';
    selectedPlayerRef.current = playerId;
    setSelectedPlayerId(playerId);
    setLadderOrder(opponentsWithBoss);
    setLadderIndex(0);
    setCurrentOpponentId(opponentId);

    // Clear any lingering fatality state from previous matches
    setFatalityVictim(null);
    fatalityActiveRef.current = false;
    clearBonusTimer();

    // Immediately set player/enemy IDs so the intro and first round use the selection
    writePlayer(freshFighter(playerRef.current!, playerId, 850, false));
    writeEnemy(freshFighter(enemyRef.current!, opponentId, 1250, true));

    const scenario = selectScenario(playerId, opponentId);
    setCurrentScenario(scenario);
    setGameState('INTRO_CUTSCENE');
    setCutsceneIndex(0);
  };

  const advanceLadder = () => {
    const nextIndex = ladderIndex + 1;
    if (nextIndex >= ladderOrder.length) {
      setMessage('YOU ARE THE SITUATION');
      setGameState('GAME_OVER');
      setUnlockedDebord(true);
      // After beating Debord, unlock and return to select
      setTimeout(() => {
        setGameState('CHAR_SELECT');
      }, 5000);
      return;
    }
    // Trigger bonus stage after second fight
    if (nextIndex === 2) {
      startBonusStage(ladderOrder[nextIndex]);
      return;
    }
    setLadderIndex(nextIndex);
    const nextEnemy = ladderOrder[nextIndex];
    setCurrentOpponentId(nextEnemy);
    setCurrentScenario(selectScenario(playerRef.current!.id, nextEnemy));
    setLastWinner(null);
    setFatalityTriggered(false);
    setGameState('INTRO_CUTSCENE');
    setCutsceneIndex(0);
  };

  const advanceCutscene = () => {
    if (!currentScenario) return;
    const lastIdx = Math.max(0, currentScenario.dialogue.length - 1);
    if (cutsceneIndex >= lastIdx) {
      setCutsceneIndex(lastIdx);

      if (gameState === 'ENDING_CUTSCENE') {
        setGameState('TITLE');
      } else if (gameState === 'LOSE_CUTSCENE') {
        // Reset game state when returning to title after loss
        setGameState('TITLE');
        setLastWinner(null);
        setLadderIndex(0);
      } else {
        startRoundFromScenario();
      }
      return;
    }
    setCutsceneIndex(prev => Math.min(lastIdx, prev + 1));
  };

  // Keyboard controls. The handlers are re-pointed on every render (see the effect below the
  // game logic) and the window listeners are registered once, so they never see stale state.
  const handleKeyDown = (e: KeyboardEvent) => {
    dbg('KEYDOWN', { key: e.key, gameState });
    if (e.key === 'Enter') {
      // A held Enter must not skip through menus and cutscenes
      if (e.repeat) return;
      if (gameState === 'TITLE') {
        setGameState('CHAR_SELECT');
        return;
      }
      if (gameState === 'INTRO_CUTSCENE' || gameState === 'LOSE_CUTSCENE' || gameState === 'ENDING_CUTSCENE') {
        advanceCutscene();
        return;
      }
      if (gameState === 'CHAR_SELECT') {
        beginLadder(selectedPlayerRef.current);
        return;
      }
    }

    // Allow inputs during fighting, bonus, and finish windows
    if (!(gameState === 'FIGHTING' || gameState === 'BONUS_STAGE' || gameState === 'FINISH_HIM')) return;
    // Controls: a=LP, w=RP, s=LK, e=RK (case insensitive). Keys are stored lowercased.
    const key = e.key.toLowerCase();
    const attackKey = ['a', 'w', 's', 'e'].includes(key);
    // Ignore key repeat for attack buttons so we only queue one attack per tap
    if (attackKey && e.repeat) return;

    const alreadyHeld = keysPressed.current.has(key);
    keysPressed.current.add(key);

    // Queue an attack only when the key goes up -> down. handlePlayerInput resolves it on the
    // next tick (specials first, then normals), so a tap is never consumed twice.
    if (attackKey && !alreadyHeld) {
      attackTaps.current.add(key);
    }

    // Style switch: one toggle per press, not one per frame while held
    if (key === 'v' && !e.repeat) {
      styleTap.current = true;
    }

    // Direction taps feed the DOWN+punch and special-move inputs. OS key repeat is ignored.
    if (['arrowleft', 'arrowright', 'arrowdown', 'arrowup'].includes(key) && !e.repeat) {
      inputBuffer.current.push({ dir: key.replace('arrow', '').toUpperCase(), t: performance.now() });
      if (inputBuffer.current.length > 12) inputBuffer.current.shift();
    }
  };

  const handleKeyUp = (e: KeyboardEvent) => {
    keysPressed.current.delete(e.key.toLowerCase());
  };

  const updateGame = () => {
    tickRef.current++;

    if (gameState === 'BONUS_STAGE') {
      playerRef.current = updateFighter(playerRef.current!, true);
      handleBonusStageHits(playerRef.current);
      updateProjectiles();
      setPlayer(playerRef.current);
      return;
    }

    // Each fighter starts from the ref, which always holds the latest state (including hits
    // applied since the last render), and the result goes straight back into the ref.
    playerRef.current = updateFighter(playerRef.current!, true);
    enemyRef.current = updateFighter(enemyRef.current!, false);

    // Resolve push collision, then clamp to the stage. A fighter pinned against a wall pushes
    // the other one back out, so nobody stays overlapped in a corner.
    const { p1x, p2x } = resolvePushWithBounds(playerRef.current, enemyRef.current, STAGE_LEFT_BOUND, STAGE_RIGHT_BOUND);
    playerRef.current = { ...playerRef.current, x: p1x };
    enemyRef.current = { ...enemyRef.current, x: p2x };

    // A fighter that is no longer swinging can start a fresh swing that hits again
    if (!isAttacking(playerRef.current)) lastHitAction.current.player = null;
    if (!isAttacking(enemyRef.current)) lastHitAction.current.enemy = null;

    checkCollisions();
    updateProjectiles();

    // Combo counters time out when no new hit arrives within the combo window
    const tick = tickRef.current;
    if (playerRef.current.comboCount > 0 && tick > comboExpiry.current.player) {
      playerRef.current = { ...playerRef.current, comboCount: 0 };
    }
    if (enemyRef.current.comboCount > 0 && tick > comboExpiry.current.enemy) {
      enemyRef.current = { ...enemyRef.current, comboCount: 0 };
    }

    setPlayer(playerRef.current);
    setEnemy(enemyRef.current);
  };

  const updateProjectiles = () => {
    if (projectilesRef.current.length === 0) return;
    const remaining: Projectile[] = [];

    for (const proj of projectilesRef.current) {
      const p: Projectile = {
        ...proj,
        x: proj.x + proj.vx,
        y: proj.y + (proj.vy || 0),
        vy: proj.vy !== undefined && proj.gravity ? proj.vy + proj.gravity : proj.vy,
        frame: proj.totalFrames ? ((proj.frame ?? 0) + 1) % proj.totalFrames : proj.frame
      };
      if (!(p.x > STAGE_LEFT_BOUND && p.x < STAGE_RIGHT_BOUND && p.y > 0 && p.y < 800)) continue;

      if (gameState === 'BONUS_STAGE') {
        // Only the cabinet can be hit in the bonus stage
        if (p.fromPlayer) {
          const cabinetLeft = cabinetX - 220;
          const cabinetRight = cabinetX + 220;
          const cabinetBottom = 80;
          const cabinetTop = 620;
          if (p.x >= cabinetLeft && p.x <= cabinetRight && p.y >= cabinetBottom && p.y <= cabinetTop) {
            damageCabinet(p.damage);
            continue; // consume projectile
          }
        }
        remaining.push(p);
        continue;
      }

      // Once the round is decided nothing can be hurt any more; projectiles just fly out
      if (roundOverRef.current) {
        remaining.push(p);
        continue;
      }

      const target = p.fromPlayer ? enemyRef.current! : playerRef.current!;
      const distance = Math.abs(p.x - target.x);
      const vertical = Math.abs((80 + target.y + 120) - p.y); // center mass

      // If it overlaps, it hits.
      if (distance < 90 && vertical < 140) {
        const moveStub: MoveData = {
          name: 'Projectile',
          damage: p.damage,
          meterGain: 5,
          startup: 0,
          active: 1,
          recovery: 0,
          hitStun: 12,
          rangeX: 0,
          rangeY: 0,
          type: 'mid',
          knockback: 10
        };
        const owner = p.fromPlayer ? playerRef.current! : enemyRef.current!;
        applyHit(owner, moveStub, p.fromPlayer, true);
      } else {
        remaining.push(p);
      }
    }

    projectilesRef.current = remaining;
    setProjectiles(remaining);
  };

  const handleBonusStageHits = (fighterState: FighterState) => {
    if (cabinetDestroyedRef.current) return;

    // Cabinet hurtbox
    const cabinetLeft = cabinetX - 220;
    const cabinetRight = cabinetX + 220;
    const cabinetBottom = 80;
    const cabinetTop = 620; // generous height to match sprite

    // Reset lock when not attacking
    if (!isAttacking(fighterState)) {
      bonusHitLock.current = null;
      return;
    }

    let playerMove = getMoveData(fighterState);
    if (!playerMove) {
      // Fallback generic move for bonus stage so every swing counts
      playerMove = {
        name: 'BonusSwing',
        damage: 8,
        meterGain: 0,
        startup: 0,
        active: 10,
        recovery: 5,
        hitStun: 0,
        rangeX: 240,
        rangeY: 320,
        type: 'mid',
        knockback: 0
      } as MoveData;
    }

    // In the bonus stage every frame of a swing counts, so the cabinet always registers hits,
    // but each swing hits at most once.
    const hitLeft = fighterState.x - playerMove.rangeX / 2;
    const hitRight = fighterState.x + playerMove.rangeX / 2;
    const hitBottom = 80 + fighterState.y;
    const hitTop = hitBottom + Math.max(playerMove.rangeY, 220); // widen vertical for cabinet

    const overlaps =
      hitRight >= cabinetLeft &&
      hitLeft <= cabinetRight &&
      hitTop >= cabinetBottom &&
      hitBottom <= cabinetTop;

    if (overlaps && bonusHitLock.current?.action !== fighterState.action) {
      bonusHitLock.current = { action: fighterState.action };
      damageCabinet(playerMove.damage);
    }
  };

  const updateFighter = (fighter: FighterState, isPlayer: boolean): FighterState => {
    const newState = { ...fighter };
    const opponent = (isPlayer ? enemyRef.current : playerRef.current)!;

    // Lock loser in dizzy during FINISH_HIM, until the fatality takes over
    const isLoser = (isPlayer && lastWinner === 'enemy') || (!isPlayer && lastWinner === 'player');
    if (gameState === 'FINISH_HIM' && isLoser && !fatalityActiveRef.current) {
      newState.action = 'DIZZY';
      newState.stunFrames = 999;
      newState.velocityX = 0;
      newState.velocityY = 0;
    }

    // Update action frame
    newState.actionFrame++;

    // Regen Stamina
    if (newState.action !== 'RUN' && newState.stamina < 100) {
      newState.stamina = Math.min(100, newState.stamina + 0.5);
    }

    // Handle Spectacle Mode countdown
    if (newState.spectacleMode) {
      newState.spectacleFrames--;
      if (newState.spectacleFrames <= 0) {
        newState.spectacleMode = false;
        newState.spectacleFrames = 0;
      }
    }

    // Handle stun (but keep loser frozen during FINISH_HIM)
    if (!(gameState === 'FINISH_HIM' && !isPlayer)) {
      if (newState.stunFrames > 0) {
        newState.stunFrames--;
        // A KO'd (or victorious) fighter stays in their final pose when the stun runs out
        if (newState.stunFrames === 0 && !isFinalPose(newState.action)) {
          newState.action = 'IDLE';
          newState.actionFrame = 0;
        }
      }
    }

    // Parry (SPACE while stunned, costs 50 meter). Read here because normal input is off while stunned.
    if (
      isPlayer &&
      newState.stunFrames > 0 &&
      (gameState === 'FIGHTING' || gameState === 'BONUS_STAGE') &&
      !roundOverRef.current &&
      keysPressed.current.has(' ') &&
      newState.meter >= 50
    ) {
      newState.meter -= 50;
      newState.stunFrames = 0;
      newState.action = 'IDLE';
      newState.actionFrame = 0;
      newState.velocityX = newState.facingLeft ? 10 : -10; // Push back
      showMessage('CO-OPTED!', 500);
      audioManager.play('parry', { volume: 0.7 });
    }

    // Apply physics
    if (newState.y > 0 || newState.velocityY !== 0) {
      // Use juggle gravity during juggle combos for slower fall
      const gravityToApply = newState.isJuggled ? newState.juggleGravity : GRAVITY;
      newState.velocityY -= gravityToApply;
      newState.y += newState.velocityY;

      if (newState.y <= 0) {
        newState.y = 0;
        newState.velocityY = 0;

        // Reset juggle state on landing
        newState.isJuggled = false;
        newState.juggleCount = 0;
        newState.juggleGravity = GRAVITY;

        // Handle landing from knockdown - stay grounded
        if (newState.action === 'KNOCKDOWN') {
          // Character is now on the ground knocked down, they stay stunned
          // The move completion logic will handle transitioning to IDLE
        } else if (newState.action === 'JUMP' || newState.action.includes('JUMP_ATTACK')) {
          newState.action = 'IDLE';
          newState.actionFrame = 0;
        }
      } else if (!isAttacking(newState)) {
        // Keep a clean airborne idle pose while rising/falling if not attacking
        if (newState.action !== 'JUMP' && newState.action !== 'KNOCKDOWN' && !isFinalPose(newState.action)) {
          newState.action = 'JUMP';
          newState.actionFrame = 0;
        }
      }
    }

    // Apply horizontal velocity. Friction slows knockback and ground movement, but a fighter
    // who is jumping under their own control keeps their momentum until they land.
    if (newState.velocityX !== 0) {
      newState.x += newState.velocityX;
      const airborneUnderControl = newState.y > 0 && newState.stunFrames === 0 && !newState.isJuggled;
      if (!airborneUnderControl) {
        newState.velocityX *= 0.8; // Friction
        if (Math.abs(newState.velocityX) < 0.1) newState.velocityX = 0;
      }
    }

    // Bounds checking - use stage bounds from assets
    newState.x = Math.max(STAGE_LEFT_BOUND, Math.min(STAGE_RIGHT_BOUND, newState.x));

    // Handle player input; allow control during FINISH_HIM even if previously stunned
    const allowPlayerControl = gameState === 'FINISH_HIM'
      ? lastWinner === 'player'
      : (gameState === 'FIGHTING' || gameState === 'BONUS_STAGE') && newState.stunFrames === 0;

    if (isPlayer && allowPlayerControl) {
      handlePlayerInput(newState);
    } else if (isPlayer) {
      attackTaps.current.clear(); // drop buffered taps if player can't act
      styleTap.current = false;
    }

    // Handle AI
    // (the AI stands still once its fatality overlay has started)
    const canAIAct = !isPlayer && (gameState === 'FIGHTING' || (gameState === 'FINISH_HIM' && lastWinner === 'enemy' && !fatalityActiveRef.current));
    if (canAIAct) {
      const { ctx, updates } = updateAI(aiContextRef.current, newState, playerRef.current!);
      aiContextRef.current = ctx;

      const newAction = updates.action;
      if (newAction && newAction !== newState.action) {
        // AI triggers fatality check
        let fatalityStarted = false;
        if (gameState === 'FINISH_HIM' && !fatalityActiveRef.current && lastWinner === 'enemy') {
          if (newAction.includes('ATTACK')) {
            // If fatality triggered, don't execute the normal attack animation,
            // let the Fatality component take over the overlay
            fatalityStarted = tryTriggerFatality(newState, playerRef.current!, false);
            if (fatalityStarted) delete updates.action; // consume action
          }
        }

        // If AI initiates an attack/special that has move data, use performAttack to handle effects
        if (!fatalityStarted && getMoveDataForAction(newState.id, newAction)) {
          performAttack(newState, newAction, false);
          delete updates.action;
          delete updates.actionFrame;
        }
      }
      Object.assign(newState, updates);
    }

    // Check move completion
    const moveData = getMoveData(newState);
    const preserveDizzy = gameState === 'FINISH_HIM' && !isPlayer && (newState.action === 'DIZZY' || newState.action === 'DEFEAT');
    // Trim buffer so attacks return to idle promptly
    const animBuffer = moveData && isAttacking(newState) ? 2 : 0;
    if (!preserveDizzy && moveData && newState.actionFrame >= moveData.startup + moveData.active + moveData.recovery + animBuffer) {
      newState.action = 'IDLE';
      newState.actionFrame = 0;
    }

    // Update facing direction - only flip when past opponent's center (add small deadzone to prevent jitter)
    if (newState.action === 'IDLE' || newState.action.includes('WALK')) {
      const FLIP_DEADZONE = 20; // pixels - prevents flipping at sprite edges
      if (newState.x > opponent.x + FLIP_DEADZONE) {
        newState.facingLeft = true; // I'm to the right, face left
      } else if (newState.x < opponent.x - FLIP_DEADZONE) {
        newState.facingLeft = false; // I'm to the left, face right
      }
      // Within deadzone: keep current facing
    }

    return newState;
  };

  const tryTriggerFatality = (attacker: FighterState, victim: FighterState, attackerIsPlayer: boolean) => {
    const distance = Math.abs(attacker.x - victim.x);
    const inRange = distance < 350;

    dbg('TRY FATALITY', { attackerId: attacker.id, victimId: victim.id, distance, inRange, lastWinner });

    if (inRange) {
      // FATALITY TRIGGERED!
      dbg('Fatality triggered!', { distance, attackerX: attacker.x, victimX: victim.x });
      fatalityActiveRef.current = true;
      setFatalityTriggered(true);
      // Do NOT overwrite lastWinner here; rely on round end result
      setFinishTimer(999); // keep window alive during the overlay

      // Capture positions for effects
      const targetX = victim.x;
      const targetY = victim.y;

      // CHARACTER-SPECIFIC FATALITIES
      const attackerId = attacker.id;

      // Set character-specific message
      const fatalityMessages: Record<string, string> = {
        khayati: 'THE PAMPHLET OF DOOM',
        bureaucrat: 'RED TAPE ANNIHILATION',
        professor: 'GRADED TO DEATH',
        maoist: 'GREAT LEAP TO OBLIVION',
        debord: 'THE SPECTACLE CONSUMES'
      };
      setMessage(fatalityMessages[attackerId] || 'FATALITY');

      // Spawn initial visual effects during fatality trigger
      if (attackerId === 'bureaucrat') {
        for (let i = 0; i < 12; i++) {
          setTimeout(() => {
            spawnBloodEffect(targetX + (Math.random() * 100 - 50), 80 + targetY + Math.random() * 60);
            spawnSmokeEffect(targetX + (Math.random() * 80 - 40), 80 + targetY + Math.random() * 40);
          }, i * 80);
        }
      } else if (attackerId === 'professor') {
        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            spawnSparkEffect(targetX, 80 + targetY + i * 20, false);
          }, i * 100);
        }
      } else if (attackerId === 'maoist') {
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            spawnSmokeEffect(targetX, 80 + targetY);
            spawnBloodEffect(targetX, 80 + targetY + 60);
          }, i * 200);
        }
      } else if (attackerId === 'debord') {
        for (let i = 0; i < 20; i++) {
          setTimeout(() => {
            const angle = (i / 20) * Math.PI * 2;
            const radius = 60;
            spawnBloodEffect(
              targetX + Math.cos(angle) * radius,
              80 + targetY + 100 + Math.sin(angle) * radius
            );
          }, i * 30);
        }
      } else {
        for (let i = 0; i < 8; i++) {
          spawnBloodEffect(targetX + (Math.random() * 80 - 40), 120 + targetY + Math.random() * 40);
        }
      }

      // Set victim to defeated state
      const defeated = { hp: 0, action: 'DEFEAT' as ActionType, actionFrame: 0, stunFrames: 0 };
      if (attackerIsPlayer) modEnemy(defeated);
      else modPlayer(defeated);

      // Store both victim AND attacker to avoid state timing issues
      setFatalityVictim(victim.id);

      // Store attacker ID in a ref to ensure correct fatality display
      fatalityAttackerRef.current = attacker.id;

      return true;
    } else {
      if (attackerIsPlayer) {
         setMessage('GET CLOSER!');
         setTimeout(() => setMessage(''), 500);
      }
      return false;
    }
  };

  const handlePlayerInput = (newState: FighterState) => {
    const keys = keysPressed.current;
    const attackKeys = attackTaps.current;
    const data = CHARACTER_DATA[newState.id];
    const speedMod = getStyleModifiers(newState).speed;

    // Style switch (V): one toggle per key press
    if (styleTap.current) {
      styleTap.current = false;
      const styles = data.styles || ['STYLE A', 'STYLE B'];
      newState.styleIndex = (newState.styleIndex + 1) % styles.length;
      showMessage(`STYLE: ${styles[newState.styleIndex]}`, 800);
    }

    // FINISH_HIM state allows free movement - no special handling here
    // Fatality trigger is handled in the attack section below

    // Spectacle Mode activation (Down + Space with full meter)
    if (keys.has('arrowdown') && keys.has(' ') && newState.meter >= 100 && !newState.spectacleMode) {
      newState.spectacleMode = true;
      newState.spectacleFrames = 300; // 5 seconds at 60fps
      newState.meter = 0;
      showMessage('THE SITUATION HAS BEEN CONSTRUCTED!', 1500, true);
      audioManager.play('spectacle', { volume: 0.8 });
      return;
    }

    // Air control - allow slight horizontal movement while airborne
    if (newState.y > 0 && !isAttacking(newState)) {
      if (keys.has('arrowleft')) {
        newState.velocityX = Math.max(newState.velocityX - 0.5, -MOVE_SPEED * data.stats.speed * speedMod * 1.2);
      } else if (keys.has('arrowright')) {
        newState.velocityX = Math.min(newState.velocityX + 0.5, MOVE_SPEED * data.stats.speed * speedMod * 1.2);
      }
    }

    // Crouch
    const isCrouching = keys.has('arrowdown') && newState.y === 0 && !isAttacking(newState);

    // Run Logic (Shift)
    const isRunning = keys.has('shift') && newState.stamina > 0;
    const runMult = isRunning ? 2.0 : 1.0;

    // Movement
    if (keys.has('arrowleft') && newState.y === 0 && !isAttacking(newState) && !isCrouching) {
      newState.x -= MOVE_SPEED * data.stats.speed * speedMod * runMult;
      newState.action = isRunning ? 'RUN' : 'WALK_BACKWARD';
      if (isRunning) newState.stamina = Math.max(0, newState.stamina - 1.5); // Drain stamina
      newState.facingLeft = true;
    } else if (keys.has('arrowright') && newState.y === 0 && !isAttacking(newState) && !isCrouching) {
      newState.x += MOVE_SPEED * data.stats.speed * speedMod * runMult;
      newState.action = isRunning ? 'RUN' : 'WALK_FORWARD';
      if (isRunning) newState.stamina = Math.max(0, newState.stamina - 1.5); // Drain stamina
      newState.facingLeft = false;
    }

    // Jump (with horizontal momentum)
    let jumped = false;
    if (keys.has('arrowup') && newState.y === 0 && !isAttacking(newState) && !isCrouching) {
      jumped = true;
      newState.velocityY = JUMP_FORCE;
      newState.action = 'JUMP';
      newState.actionFrame = 0;

      // Add horizontal momentum based on direction keys
      if (keys.has('arrowleft')) {
        newState.velocityX = -MOVE_SPEED * data.stats.speed * speedMod * 1.2; // Jump backward
      } else if (keys.has('arrowright')) {
        newState.velocityX = MOVE_SPEED * data.stats.speed * speedMod * 1.2; // Jump forward
      }
    }

    // Block - now on Q (allows Crouch Block)
    const blockHeld = keys.has('q');
    if (blockHeld && newState.y === 0 && !isAttacking(newState)) {
      newState.isBlocking = true;
      if (!isCrouching) {
        newState.action = 'BLOCK';
      }
      // If crouching, visual action stays CROUCH, but isBlocking=true
    } else {
      newState.isBlocking = false;
    }

    // Crouch pose
    if (isCrouching) {
      newState.action = 'CROUCH';
    }

    // Back to IDLE once the keys behind a walk / run / crouch / block pose are released
    if (newState.y === 0 && !jumped && !isAttacking(newState)) {
      const walking = (keys.has('arrowleft') || keys.has('arrowright')) && !isCrouching;
      const a = newState.action;
      if (
        ((a === 'WALK_FORWARD' || a === 'WALK_BACKWARD' || a === 'RUN') && !walking) ||
        (a === 'CROUCH' && !isCrouching) ||
        (a === 'BLOCK' && !blockHeld)
      ) {
        newState.action = 'IDLE';
        newState.actionFrame = 0;
      }
    }

    // Attacks. Taps are resolved here, once per tap: specials first, then normals.
    if (!jumped) {
      if (gameState !== 'FINISH_HIM' && checkSpecialMoves(newState, attackKeys)) {
        // special move started
      } else if (!isAttacking(newState)) {
        if (gameState === 'FINISH_HIM') {
          // FINISH_HIM: A triggers the fatality instead of a normal attack
          if (attackKeys.has('a') && newState.y === 0 && !isCrouching && !fatalityActiveRef.current && lastWinner === 'player') {
            tryTriggerFatality(newState, enemyRef.current!, true);
          }
        } else {
          const key = ['a', 'w', 's', 'e'].find(k => attackKeys.has(k));
          if (key) {
            performAttack(newState, resolveAttackAction(newState, key), true);
          }
        }
      }
    }

    // Consume attack taps after processing so holding the button doesn't repeat
    attackKeys.clear();
  };

  // Which attack a tap of a/w/s/e means in the current stance
  const resolveAttackAction = (fighter: FighterState, key: string): ActionType => {
    const keys = keysPressed.current;
    const isPunch = key === 'a' || key === 'w';

    if (fighter.y > 0) return isPunch ? 'JUMP_ATTACK_P' : 'JUMP_ATTACK_K';

    // MK-style: DOWN + HP = UPPERCUT, DOWN + LK = SWEEP. DOWN may be held or tapped within the
    // input window, so the two buttons do not have to land on the same frame.
    const now = performance.now();
    const downHeld = keys.has('arrowdown');
    const downTapped = inputBuffer.current.some(i => i.dir === 'DOWN' && now - i.t <= INPUT_WINDOW_MS);
    if ((downHeld || downTapped) && (key === 'w' || key === 's')) {
      inputBuffer.current = inputBuffer.current.filter(i => i.dir !== 'DOWN');
      return key === 'w' ? 'UPPERCUT' : 'SWEEP';
    }
    if (downHeld) return key === 'a' ? 'CROUCH_ATTACK_P' : 'CROUCH_ATTACK_K';

    if (key === 'a') {
      // Block + punch within grab range is a throw
      const foe = enemyRef.current;
      const dist = foe ? Math.abs(fighter.x - foe.x) : Infinity;
      return keys.has('q') && dist <= THROW_RANGE ? 'THROW' : 'ATTACK_LP';
    }
    if (key === 'w') return 'ATTACK_RP';
    if (key === 's') return 'ATTACK_LK';
    return 'ATTACK_RK';
  };

  // Returns true if a special move was started
  function checkSpecialMoves(newState: FighterState, attackKeys: Set<string>): boolean {
    // Only direction taps from the last INPUT_WINDOW_MS count toward a special
    const now = performance.now();
    inputBuffer.current = inputBuffer.current.filter(i => now - i.t <= INPUT_WINDOW_MS);
    const buffer = inputBuffer.current.map(i => i.dir).join(',');
    const forward = newState.facingLeft ? 'LEFT' : 'RIGHT';
    const back = newState.facingLeft ? 'RIGHT' : 'LEFT';

    let special: ActionType | null = null;
    // QCF (Down, Down-Forward, Forward) + Punch = SPECIAL_1
    if (buffer.includes(`DOWN,${forward}`) && (attackKeys.has('a') || attackKeys.has('w'))) {
      special = 'SPECIAL_1';
    }
    // QCB (Down, Down-Back, Back) + Kick = SPECIAL_2
    else if (buffer.includes(`DOWN,${back}`) && (attackKeys.has('s') || attackKeys.has('e'))) {
      special = 'SPECIAL_2';
    }
    // DP (Forward, Down, Down-Forward) + Punch = SPECIAL_3
    else if (buffer.includes(`${forward},DOWN,${forward}`) && (attackKeys.has('a') || attackKeys.has('w'))) {
      special = 'SPECIAL_3';
    }
    // HCF (Back, Down-Back, Down, Down-Forward, Forward) + Kick = SPECIAL_4
    else if (buffer.includes(`${back},DOWN,${forward}`) && (attackKeys.has('s') || attackKeys.has('e'))) {
      special = 'SPECIAL_4';
    }

    if (!special) return false;
    performAttack(newState, special, true);
    inputBuffer.current = [];
    return true;
  }

  function performAttack(fighter: FighterState, action: ActionType, isPlayer: boolean) {
    const moveData = getMoveDataForAction(fighter.id, action);
    if (moveData) {
      dbg('Performing attack', { fighter: fighter.id, action, move: moveData.name });
      fighter.action = action;
      fighter.actionFrame = 0;
      // A new swing may hit once, even if the previous swing was the same move
      lastHitAction.current[isPlayer ? 'player' : 'enemy'] = null;
      if (isPlayer) bonusHitLock.current = null;
      if (moveData.isProjectile) {
        // Don't apply powerMod here, it's applied on hit. Just pass base damage.
        const speed = 14 + getStyleModifiers(fighter).speed * 4;
        spawnProjectile(fighter, speed, moveData.damage, isPlayer);
      }
    }
  }

  // The move a fighter's current swing would land, or null if it is not in its active frames
  // or does not overlap the defender. Uses the same startup / active-frame and hitbox path for
  // the player and the AI.
  const swingConnects = (attacker: FighterState, defender: FighterState): MoveData | null => {
    const move = getMoveData(attacker);
    if (!move) return null;
    if (!isInActiveFrames(attacker, move)) return null;
    // Allow hits even during stun so combos can continue; only gate defeated defenders
    if (defender.action === 'DEFEAT') return null;
    return checkHitboxCollision(attacker, defender, move) ? move : null;
  };

  const checkCollisions = () => {
    // FINISH_HIM: Disable all collision detection - only fatality trigger matters.
    // Once a round is decided nothing else can land either.
    if (gameState === 'FINISH_HIM' || roundOverRef.current) {
      return;
    }

    const currentPlayer = playerRef.current!;
    const currentEnemy = enemyRef.current!;

    // Work out both swings from the same snapshot first, so a trade lands for both fighters
    const playerMove = swingConnects(currentPlayer, currentEnemy);
    const enemyMove = swingConnects(currentEnemy, currentPlayer);

    if (playerMove) applyHit(currentPlayer, playerMove, true);
    if (enemyMove) applyHit(currentEnemy, enemyMove, false);
  };

  const spawnBloodEffect = (x: number, y: number) => {
    const src = BLOOD_SPRITES[Math.floor(Math.random() * BLOOD_SPRITES.length)];
    const id = `blood-${Date.now()}-${Math.random()}`;
    const effect: BloodEffectData = { id, x, y, src };
    setBloodEffects(prev => [...prev, effect]);
    setTimeout(() => {
      setBloodEffects(prev => prev.filter(b => b.id !== id));
    }, 500);
  };

  const spawnSparkEffect = (x: number, y: number, isBlock = false) => {
    const id = `spark-${Date.now()}-${Math.random()}`;
    const sourceList = isBlock ? BLOCK_SPARK_SPRITES : SPARK_SPRITES;
    const src = sourceList[Math.floor(Math.random() * sourceList.length)];
    const effect: SparkEffectData = { id, x, y, src };
    setSparkEffects(prev => [...prev, effect]);
    setTimeout(() => {
      setSparkEffects(prev => prev.filter(s => s.id !== id));
    }, 250);
  };

  const spawnSmokeEffect = (x: number, y: number) => {
    const id = `smoke-${Date.now()}-${Math.random()}`;
    const src = SMOKE_SPRITES[Math.floor(Math.random() * SMOKE_SPRITES.length)];
    const effect: SmokeEffectData = { id, x, y, src };
    setSmokeEffects(prev => [...prev, effect]);
    setTimeout(() => {
      setSmokeEffects(prev => prev.filter(s => s.id !== id));
    }, 600);
  };

  function spawnProjectile(owner: FighterState, speed: number, damage: number, fromPlayer: boolean) {
    const data = CHARACTER_DATA[owner.id];
    const sprite = data.projectileSprite || "/assets/props/effects/fire02.png";
    const dir = owner.facingLeft ? -1 : 1;
    const id = `proj-${Date.now()}-${Math.random()}`;
    
    // Use character-specific offset or default
    const origin = data.projectileOrigin || { x: 130, y: 220 };
    // Adjust height if airborne? Maybe slightly, but let's stick to config for now.
    // Ideally origin.y is relative to 80+y.
    
    const arc = false; 
    const proj: Projectile = {
      id,
      ownerId: owner.id,
      fromPlayer,
      x: owner.x + dir * origin.x,
      y: 80 + owner.y + origin.y,
      vx: speed * dir,
      vy: arc ? 4 : 0,
      gravity: arc ? 0.4 : 0,
      sprite,
      damage
    };
    // Special sprite for Khayati projectile – single large book frame
    if (owner.id === 'khayati') {
      proj.totalFrames = 1;
      proj.frame = 0;
      proj.frameWidth = 256;
      proj.frameHeight = 112;
      proj.sheetWidth = 256;
      proj.sheetHeight = 112;
      proj.scale = 1.2; // make the book visibly large
    }
    projectilesRef.current = [...projectilesRef.current, proj];
    setProjectiles(projectilesRef.current);
    audioManager.play('projectile', { volume: 0.4 });
  };

  const spawnDamageNumber = (damage: number, x: number, y: number, isBlocked: boolean) => {
    const id = `dmg-${Date.now()}-${Math.random()}`;
    const dmgNum: DamageNumberData = { id, damage, x, y, isBlocked };
    setDamageNumbers(prev => [...prev, dmgNum]);
  };

  const triggerToasty = () => {
    if (toastyTimers.current.text) clearTimeout(toastyTimers.current.text);
    if (toastyTimers.current.popup) clearTimeout(toastyTimers.current.popup);
    setToasty(true);
    setToastyPopup(true);
    setToastyKey(k => k + 1);
    toastyTimers.current.text = window.setTimeout(() => setToasty(false), 1500);
    toastyTimers.current.popup = window.setTimeout(() => setToastyPopup(false), 1700);
  };

  // Stable identity: DamageNumber's timer effect depends on it, so a new function every render
  // would restart the fade-out on every frame and the number would never disappear.
  const removeDamageNumber = useCallback((id: string) => {
    setDamageNumbers(prev => prev.filter(d => d.id !== id));
  }, []);

  const spawnComboText = (fighterId: string, comboCount: number, x: number, y: number) => {
    const titles = CHARACTER_DATA[fighterId]?.comboTitles;
    const thresholds = [3, 5, 7, 10, 15];
    const thresholdIndex = thresholds.findIndex(t => comboCount === t);
    const hasCustom = titles && titles.length > thresholdIndex && thresholdIndex >= 0;
    const text = hasCustom
      ? titles![thresholdIndex].toUpperCase()
      : COMBO_TEXT_MAP[comboCount];
    if (!text) return;

    const id = `combo-${Date.now()}-${Math.random()}`;
    const comboText: ComboTextData = { id, text, x, y };
    setComboTexts(prev => [...prev, comboText]);
    audioManager.play('combo', { volume: 0.8 });
    // Trigger Debord-style Toasty popup on combo milestones (rarely)
    if (comboCount >= 5 && Math.random() < 0.2) {
      triggerToasty();
    }

    // Auto-remove after animation (1.5 seconds)
    setTimeout(() => {
      setComboTexts(prev => prev.filter(c => c.id !== id));
    }, 1500);
  };

  // Applies one hit. `attacker` is the swinging fighter as it was when the hit connected; the
  // defender (and the attacker's meter / combo) are read from the refs so nothing is lost.
  // Everything here runs once per hit: state updates go through the refs, never through
  // updater functions, so StrictMode cannot double any side effect.
  const applyHit = (
    attacker: FighterState,
    move: MoveData,
    attackerIsPlayer: boolean,
    isProjectileHit: boolean = false
  ) => {
    // Nothing lands once the round is decided (also covers late projectiles and double KOs)
    if (roundOverRef.current) return;

    // Suppress further damage once a fatality is underway to avoid stray ticks
    if (gameState === 'FINISH_HIM' && fatalityActiveRef.current) {
      dbg('Suppressing damage during fatality sequence');
      return;
    }

    const side = attackerIsPlayer ? 'player' : 'enemy';
    const defender = (attackerIsPlayer ? enemyRef.current : playerRef.current)!;
    if (defender.action === 'DEFEAT') return;

    // Each melee swing hits at most once. Checked first, so a repeat tick has no effects at all
    // (no blood, numbers, hitstop or meter). Projectiles are separate objects and always hit.
    if (!isProjectileHit) {
      if (lastHitAction.current[side] === attacker.action) return;
      lastHitAction.current[side] = attacker.action;
    }

    // Check if defender is blocking (handle high/low). Grabs cannot be blocked.
    let isBlocked = false;
    if (defender.isBlocking && !move.isGrab) {
      const isCrouchingBlock = defender.action === 'CROUCH';
      if (move.type === 'low') {
        // Lows only blocked by crouching
        if (isCrouchingBlock) isBlocked = true;
      } else {
        // Mids/Highs blocked by standing or crouching
        isBlocked = true;
      }
    }

    // Calculate damage with blocking reduction
    const atkMods = getStyleModifiers(attacker);
    const defMods = getStyleModifiers(defender);

    let damage = move.damage * CHARACTER_DATA[attacker.id].stats.power * atkMods.power;
    damage /= defMods.defense;
    if (isBlocked) {
      damage *= 0.25; // Blocking reduces damage to 25%

      // Spawn block effect at character's center/torso (using same coordinate system as character rendering)
      spawnSparkEffect(defender.x, 80 + defender.y + 110, true);
    } else {
      // Spawn blood splatter on clean hits
      spawnBloodEffect(defender.x, 80 + defender.y + 100);
      // Toasty only on big damage (chance)
      if (damage >= 25 && Math.random() < 0.15) {
        triggerToasty();
      }
    }

    // HITSTOP: Freeze game on hit for impact
    const hitstopDuration = isBlocked ? 2 : Math.min(8, Math.floor(damage / 5));
    hitstopRef.current = Math.max(hitstopRef.current, hitstopDuration);

    // SCREEN SHAKE: Shake on heavy hits
    if (!isBlocked && damage >= 12) {
      const shakeIntensity = Math.min(15, damage / 2);
      setScreenShake({
        x: (Math.random() - 0.5) * shakeIntensity,
        y: (Math.random() - 0.5) * shakeIntensity
      });
    }

    // Spawn damage number (position it near the defender's head, using bottom coordinate system)
    const damageY = 80 + defender.y + 180; // Above character's head
    spawnDamageNumber(damage, defender.x, damageY, isBlocked);

    audioManager.play(isBlocked ? 'block' : move.damage > 15 ? 'hitHeavy' : 'hitLight', { volume: isBlocked ? 0.5 : 0.7 });

    // Reduce stun/knockback when blocking
    const stunMultiplier = isBlocked ? 0.3 : 1.0;
    const knockbackMultiplier = isBlocked ? 0.2 : 1.0;

    const knockdown = !isBlocked && (move.knockback > 15 || move.hitStun > 20 || move.groundBounce);
    const launch = !isBlocked && (move.launchForce !== undefined) && defender.y <= 0;
    const isGrabbed = !isBlocked && move.isGrab;

    // JUGGLE SYSTEM: Allow hitting airborne opponents with reduced juggle count limit
    const isAirborne = defender.y > 0;
    const canJuggle = isAirborne && defender.isJuggled && defender.juggleCount < 4; // Max 4 juggle hits
    const startJuggle = launch && !isAirborne; // Uppercut launches start juggle state

    if (knockdown) {
      spawnSmokeEffect(defender.x, 80 + defender.y);
    }

    // Determine action based on hit type
    let newAction: ActionType = defender.action;
    if (!isBlocked) {
      if (isGrabbed) newAction = 'GRABBED';
      else if (knockdown) newAction = 'KNOCKDOWN';
      else newAction = 'HIT_STUN'; // includes being juggled in the air
    }

    const newDefender: FighterState = {
      ...defender,
      hp: Math.max(0, defender.hp - damage),
      // Defender gains meter when hit, and a bonus for blocking
      meter: Math.min(MAX_METER, defender.meter + (isBlocked ? 10 : 0) + 5),
      action: newAction,
      actionFrame: 0,
      stunFrames: Math.floor(move.hitStun * stunMultiplier),
      velocityX: move.knockback * knockbackMultiplier * (attacker.facingLeft ? -1 : 1),
      velocityY: launch ? (move.launchForce || 15) : knockdown ? 10 : canJuggle ? 22 : defender.velocityY,
      comboCount: 0, // Reset defender combo
      isJuggled: startJuggle || (canJuggle && defender.isJuggled), // Start or continue juggle
      juggleCount: startJuggle ? 1 : (canJuggle ? defender.juggleCount + 1 : defender.juggleCount),
      juggleGravity: (startJuggle || canJuggle) ? GRAVITY * 0.6 : GRAVITY // Slower fall during juggle but not moon gravity
    };

    const currentAttacker = (attackerIsPlayer ? playerRef.current : enemyRef.current)!;
    const newCombo = isBlocked ? currentAttacker.comboCount : currentAttacker.comboCount + 1;
    const newAttacker: FighterState = {
      ...currentAttacker,
      meter: Math.min(MAX_METER, currentAttacker.meter + move.meterGain),
      comboCount: newCombo
    };
    if (!isBlocked) comboExpiry.current[side] = tickRef.current + COMBO_WINDOW_FRAMES;

    if (attackerIsPlayer) {
      writePlayer(newAttacker);
      writeEnemy(newDefender);
    } else {
      writeEnemy(newAttacker);
      writePlayer(newDefender);
    }

    // Spawn combo text at milestone combos
    if (!isBlocked && newCombo >= 3) {
      spawnComboText(attacker.id, newCombo, attacker.x, 80 + attacker.y + 220);
    }

    // Check for KO
    if (newDefender.hp <= 0) {
      handleRoundEnd(attackerIsPlayer);
    }
  };

  const handleRoundEnd = (playerWon: boolean) => {
    // Only the first KO / time-over of a round counts
    if (roundOverRef.current) return;
    roundOverRef.current = true;

    const p = playerRef.current!;
    const e = enemyRef.current!;
    const winnerRounds = (playerWon ? p.roundsWon : e.roundsWon) + 1;
    const matchWon = winnerRounds >= 2; // best of three
    dbg('ROUND END', { playerWon, winnerRounds, matchWon });

    setLastWinner(playerWon ? 'player' : 'enemy');
    if (playerWon) {
      writePlayer({ ...p, roundsWon: winnerRounds, action: 'IDLE', actionFrame: 0 });
      writeEnemy({ ...e, action: 'DEFEAT', actionFrame: 0 });
    } else {
      writeEnemy({ ...e, roundsWon: winnerRounds, action: 'VICTORY', actionFrame: 0 });
      writePlayer({ ...p, action: 'DEFEAT', actionFrame: 0 });
    }

    if (matchWon) {
      // Match is decided: go straight to FINISH_HIM, skip ROUND_END
      setMessage(playerWon ? 'CRITIQUE HIM!' : 'YOU ARE FINISHED!');
      setFinishTimer(300); // 5 seconds at 60fps
      fatalityActiveRef.current = false;
      finishResolvedRef.current = false;
      setFatalityTriggered(false);
      setGameState('FINISH_HIM');
      audioManager.play('finishHim', { volume: 0.7 });

      // The loser is dizzy and frozen, the winner is free
      if (playerWon) {
        modEnemy({ action: 'DIZZY', actionFrame: 0, stunFrames: 999 });
        modPlayer({ stunFrames: 0 });
      } else {
        modPlayer({ action: 'DIZZY', actionFrame: 0, stunFrames: 999 });
        modEnemy({ stunFrames: 0 });
      }
    } else {
      setGameState('ROUND_END');
      setMessage(`${CHARACTER_DATA[(playerWon ? p : e).id].name.toUpperCase()} WINS ROUND`);
      setTimeout(() => resetRound(), 2000);
    }
  };

  const handleTimeOver = () => {
    if (roundOverRef.current) return;
    const p = playerRef.current!;
    const e = enemyRef.current!;
    setGameState('ROUND_END');

    if (p.hp > e.hp) {
      handleRoundEnd(true);
    } else if (e.hp > p.hp) {
      handleRoundEnd(false);
    } else {
      roundOverRef.current = true;
      setMessage('MUTUAL DESTRUCTION');
      setTimeout(() => resetRound(), 2000);
    }
  };

  // Auto-end FINISH_HIM if timer expires; also safety-complete if fatality was triggered but overlay failed
  useEffect(() => {
    if (gameState === 'FINISH_HIM' && finishTimer === 0) {
      if (finishResolvedRef.current) return; // handle the expiry once
      finishResolvedRef.current = true;
      dbg('FINISH_HIM timer expired', { lastWinner, fatalityTriggered });

      if (!fatalityTriggered) {
        // Timer ran out without fatality being performed
        if (lastWinner === 'player') {
          // Player won but didn't perform fatality
          modEnemy({ action: 'DEFEAT', actionFrame: 0, hp: 0 });
          setMessage('TIME OVER');
          setTimeout(() => setGameState('GAME_OVER'), 800);
        } else {
          // Enemy won but didn't perform fatality
          modPlayer({ action: 'DEFEAT', actionFrame: 0, hp: 0 });
          setMessage('YOU ARE FINISHED!');
          setTimeout(() => {
            setCurrentScenario(getLoseScenario(player.id));
            setCutsceneIndex(0);
            setGameState('LOSE_CUTSCENE');
          }, 800);
        }
      } else {
        // Fatality was triggered but overlay might have failed - force-complete
        if (!fatalityVictim) {
          dbg('FINISH_HIM timer expired with fatalityTriggered=true but no overlay - forcing completion');
          setFatalityVictim(lastWinner === 'player' ? enemy.id : player.id);
        }
        setTimeout(() => {
          setFatalityVictim(null);
          if (lastWinner === 'player') {
            setGameState('GAME_OVER');
            advanceLadder();
          } else {
            // Enemy performed fatality - go to lose cutscene
            setCurrentScenario(getLoseScenario(player.id));
            setCutsceneIndex(0);
            setGameState('LOSE_CUTSCENE');
          }
        }, 1200);
      }
    }
  }, [finishTimer, gameState, fatalityTriggered, fatalityVictim, enemy.id, lastWinner, player.id]);

  // Advance ladder on win at game over
  useEffect(() => {
    if (gameState === 'GAME_OVER' && lastWinner === 'player') {
      setTimeout(() => {
        advanceLadder();
      }, 1200);
    }
    // Note: LOSE_CUTSCENE exits to TITLE through advanceCutscene() when player presses Enter
  }, [gameState, lastWinner]);

  const resetRound = () => {
    const p = playerRef.current!;
    const e = enemyRef.current!;

    // Clear any lingering fatality state
    setFatalityVictim(null);
    fatalityActiveRef.current = false;
    roundOverRef.current = false;
    clearFightLeftovers();

    writePlayer({
      ...p,
      x: 1000,
      y: 0,
      velocityX: 0,
      velocityY: 0,
      hp: MAX_HP,
      meter: p.meter, // Keep meter between rounds
      action: 'IDLE',
      actionFrame: 0,
      facingLeft: false,
      isBlocking: false,
      stunFrames: 0,
      comboCount: 0,
      spectacleMode: false,
      spectacleFrames: 0,
      styleIndex: 0,
      stamina: 100,
      isJuggled: false,
      juggleCount: 0,
      juggleGravity: GRAVITY
    });

    writeEnemy({
      ...e,
      x: 1400,
      y: 0,
      velocityX: 0,
      velocityY: 0,
      hp: MAX_HP,
      meter: e.meter,
      action: 'IDLE',
      actionFrame: 0,
      facingLeft: true,
      isBlocking: false,
      stunFrames: 0,
      comboCount: 0,
      spectacleMode: false,
      spectacleFrames: 0,
      styleIndex: 0,
      stamina: 100,
      isJuggled: false,
      juggleCount: 0,
      juggleGravity: GRAVITY
    });

    setTimer(99);
    const roundsPlayed = Math.max(p.roundsWon, e.roundsWon);
    setMessage(ROUND_START_TEXT[roundsPlayed % ROUND_START_TEXT.length] ?? `ROUND ${roundsPlayed + 1}`);
    setGameState('ROUND_START');
  };

  const getSpecialInstructions = (id: string) => {
    if (id === 'khayati') return 'SPECIALS: QCF+A (Pamphlet) | QCB+S (Scandal) | DP+A (Bicycle) | HCF+S (Flying Dragon)';
    if (id === 'bureaucrat') return 'SPECIALS: QCF+A (Red Tape) | QCB+S (Compromise) | DP+A (Baton Rush) | HCF+S (Arrest)';
    if (id === 'professor') return 'SPECIALS: QCF+A (Bell Curve) | QCB+S (Sabbatical) | DP+A (Citation) | HCF+S (Tenure)';
    if (id === 'maoist') return 'SPECIALS: QCF+A (Book Throw) | QCB+S (Hat Toss) | DP+A (Great Leap) | HCF+S (Self Crit)';
    if (id === 'debord') return 'SPECIALS: QCF+A (Image) | QCB+S (Invisible Hand) | DP+A (Shadows) | HCF+S (Negation)';
    return '';
  };

  // Point the long-lived callbacks (timers, window listeners, Fatality overlay) at this render's handlers
  useEffect(() => {
    handleKeyDownRef.current = handleKeyDown;
    handleKeyUpRef.current = handleKeyUp;
    handleTimeOverRef.current = handleTimeOver;
    handleFatalityCompleteRef.current = handleFatalityCompleteLatest;
    finishBonusStageRef.current = finishBonusStage;
  });

  // Keyboard listeners are registered once. Held keys, taps and the input buffer are dropped when
  // the window loses focus, otherwise a key released elsewhere stays "held" forever.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => handleKeyDownRef.current(e);
    const onKeyUp = (e: KeyboardEvent) => handleKeyUpRef.current(e);
    const onVisibility = () => {
      if (document.hidden) clearInputs();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [clearInputs]);

  // Never leave the bonus-stage timer running after unmount
  useEffect(() => () => {
    if (bonusTimerRef.current !== null) clearTimeout(bonusTimerRef.current);
  }, []);

  if ((gameState === 'INTRO_CUTSCENE' || gameState === 'LOSE_CUTSCENE' || gameState === 'ENDING_CUTSCENE') && currentScenario) {
    const currentLine = currentScenario.dialogue[cutsceneIndex] ?? currentScenario.dialogue[currentScenario.dialogue.length - 1];
    const playerActor = currentScenario.actors.find((a: ScenarioActor) => a.position === 'left') ?? currentScenario.actors[0];
    const enemyActor = currentScenario.actors.find((a: ScenarioActor) => a.position === 'right') ?? currentScenario.actors[1];
    const storyBg = gameState === 'ENDING_CUTSCENE' ? "/assets/backgrounds/blueportal.png" : STORY_BACKGROUNDS[ladderIndex % STORY_BACKGROUNDS.length];

    // Header, VS card, dialogue box and hint are stacked in a column (not overlaid) and sized in vh,
    // so the dialogue box can never cover the VS card, whatever the window height.
    return (
      <div
        className="w-full h-screen relative overflow-hidden text-white cursor-pointer flex flex-col"
        onClick={advanceCutscene}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${storyBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
        <div className="relative shrink-0 w-full flex flex-col items-center gap-1 pt-4">
          <img src="/assets/wordmark.png" alt="Society of the Smacktacle" className="w-auto max-h-[14vh] drop-shadow-[0_0_16px_rgba(0,0,0,0.8)]" />
          <div className="font-black tracking-[0.3em] text-center" style={{ fontFamily: 'Orbitron, monospace', textShadow: '0 0 12px #000', fontSize: 'clamp(1.5rem, 5vh, 2.25rem)' }}>
            {currentScenario.title}
          </div>
        </div>
        {/* VS Card (compact) */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center">
          <div className="flex items-center gap-6 bg-black/60 border-2 border-yellow-500 px-6 py-3 shadow-2xl">
            <div className="flex flex-col items-center gap-1">
              {playerActor && CHARACTER_DATA[playerActor.characterId]?.portrait && (
                <div className="border-2 border-yellow-500 bg-black" style={{ width: 'min(6rem, 13vh)', height: 'min(6rem, 13vh)' }}>
                  <img src={CHARACTER_DATA[playerActor.characterId].portrait} alt={playerActor.characterId} className="w-full h-full object-contain" />
                </div>
              )}
              <div className="text-sm tracking-[0.2em]" style={{ fontFamily: 'Teko, sans-serif' }}>{playerActor?.characterId}</div>
            </div>
            <div className="font-black text-yellow-300 drop-shadow-[0_0_10px_#000]" style={{ fontFamily: 'Orbitron, monospace', letterSpacing: '0.3em', fontSize: 'clamp(2rem, 7vh, 3rem)' }}>
              VS
            </div>
            <div className="flex flex-col items-center gap-1">
              {enemyActor && CHARACTER_DATA[enemyActor.characterId]?.portrait && (
                <div className="border-2 border-yellow-500 bg-black" style={{ width: 'min(6rem, 13vh)', height: 'min(6rem, 13vh)' }}>
                  <img src={CHARACTER_DATA[enemyActor.characterId].portrait} alt={enemyActor.characterId} className="w-full h-full object-contain" />
                </div>
              )}
              <div className="text-sm tracking-[0.2em]" style={{ fontFamily: 'Teko, sans-serif' }}>{enemyActor?.characterId}</div>
            </div>
          </div>
        </div>
        {/* Dialogue bar */}
        <div className="relative shrink-0 w-full flex items-end justify-center px-6">
          <div className="w-full max-w-7xl bg-black/85 border-4 border-yellow-500/80 shadow-2xl p-5 flex gap-6 items-center">
            {playerActor && CHARACTER_DATA[playerActor.characterId]?.portrait && (
              <div className="border-4 border-yellow-500 bg-black flex-shrink-0" style={{ width: 'clamp(4rem, 13vh, 8rem)', height: 'clamp(4rem, 13vh, 8rem)' }}>
                <img src={CHARACTER_DATA[playerActor.characterId].portrait} alt={playerActor.characterId} className="w-full h-full object-contain" />
              </div>
            )}
            <div className="flex-1">
              {currentLine && (
                <>
                  <div className="text-lg uppercase tracking-[0.3em] text-yellow-300 mb-2">{currentLine.speaker}</div>
                  <div className="leading-snug" style={{ fontSize: 'clamp(1.25rem, 4vh, 2.25rem)' }}>{currentLine.text}</div>
                  <div className="text-base text-gray-300 mt-2">{cutsceneIndex + 1} / {currentScenario.dialogue.length}</div>
                </>
              )}
            </div>
            {enemyActor && CHARACTER_DATA[enemyActor.characterId]?.portrait && (
              <div className="border-4 border-yellow-500 bg-black flex-shrink-0" style={{ width: 'clamp(4rem, 13vh, 8rem)', height: 'clamp(4rem, 13vh, 8rem)' }}>
                <img src={CHARACTER_DATA[enemyActor.characterId].portrait} alt={enemyActor.characterId} className="w-full h-full object-contain" />
              </div>
            )}
          </div>
        </div>
        <div className="relative shrink-0 w-full text-center text-yellow-300 text-lg font-semibold tracking-[0.25em] drop-shadow-[0_0_6px_#000] py-2">
          CLICK OR PRESS ENTER TO ADVANCE
        </div>
      </div>
    );
  }

  if (gameState === 'TITLE') {
    return (
      <div
        className="w-full h-screen text-white flex flex-col items-center justify-center gap-10 relative overflow-hidden"
        style={{
          backgroundImage: "url('/assets/backgrounds/versus.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/60 to-black/85" />
        <div className="absolute inset-0 opacity-25 mix-blend-overlay" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)',
        }} />
        <img
          src="/assets/logo.png"
          alt="Society of the Smacktacle: Detournament"
          className="w-auto h-auto max-h-[68vh] max-w-[80vw] drop-shadow-[0_10px_0_rgba(0,0,0,0.9)]"
        />
        <div
          className="relative text-5xl uppercase font-black text-yellow-300 px-6 py-4 tracking-[0.4em]"
          style={{
            fontFamily: 'monospace',
            imageRendering: 'pixelated',
            textShadow: '1px 1px 0 #000, -1px -1px 0 #000, 2px 2px 4px rgba(0,0,0,0.6), 0 0 20px rgba(255,215,0,0.4)',
            WebkitTextStroke: '1px #000',
            letterSpacing: '0.35em',
            filter: 'blur(0.4px) contrast(140%) saturate(70%)'
          }}
        >
          PRESS ENTER TO START
          <div className="absolute inset-0 border-4 border-yellow-500/80 animate-pulse pointer-events-none" style={{ boxShadow: '0 0 20px rgba(255,215,0,0.8)' }} />
        </div>
      </div>
    );
  }

  if (gameState === 'CHAR_SELECT') {
    return (
      <div className="relative w-full h-screen bg-gradient-to-b from-black via-slate-900 to-black text-white flex flex-col p-12 gap-8 animate-fade-in overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/assets/backgrounds/versus.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/90" />
        <div className="pointer-events-none absolute inset-0 opacity-10 mix-blend-screen" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)',
        }} />
        {/* Dragon watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10">
          <div
            className="w-[320px] h-[320px]"
            style={{
              backgroundImage: "url('/assets/props/effects/misc/dragon-emblem.png')",
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center'
            }}
          />
        </div>
        <div className="text-6xl font-black tracking-[0.35em] mb-4 text-yellow-200 text-center self-center" style={{ fontFamily: 'Orbitron, monospace', textShadow: '0 0 18px rgba(0,0,0,0.7)' }}>
          SELECT YOUR REPRESENTATION
        </div>
        <div className="grid gap-10 w-full max-w-[1600px] self-center animate-pop-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(24rem, 1fr))' }}>
          {roster.map(id => {
            const data = CHARACTER_DATA[id];
            const isSelected = selectedPlayerId === id;
            return (
              <button
                key={id}
                onClick={() => {
                  selectedPlayerRef.current = id;
                  setSelectedPlayerId(id);
                  audioManager.play('menuMove', { volume: 0.7 });
                }}
                className={`relative min-w-[22rem] border-2 ${isSelected ? 'border-yellow-400' : 'border-gray-700'} bg-gradient-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#1a1a1a] p-8 flex items-center gap-6 hover:border-yellow-400 transition shadow-2xl w-full animate-card`}
                style={{
                  boxShadow: isSelected ? '0 0 24px rgba(234,179,8,0.45), 0 0 12px rgba(255,0,0,0.25)' : '0 0 14px rgba(0,0,0,0.6)',
                  transform: isSelected ? 'scale(1.03)' : undefined,
                  backgroundImage: 'linear-gradient(135deg, rgba(255,215,0,0.04), rgba(255,0,0,0.06), rgba(0,0,0,0))'
                }}
              >
                {/* Accent bar MK-style */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500/60 via-yellow-400/80 to-red-500/60 opacity-80" />
                {data.portrait && (
                  <img src={data.portrait} alt={data.name} className="w-28 h-28 object-cover border-2 border-gray-600 shadow-[0_0_12px_rgba(0,0,0,0.6)]" />
                )}
                <div className="flex flex-col items-start w-full text-left">
                  <div className="text-2xl md:text-3xl font-black uppercase leading-tight drop-shadow-[0_0_12px_rgba(0,0,0,0.8)]">{data.name}</div>
                  <div className="text-sm md:text-base text-gray-300 leading-tight">{data.archetype}</div>
                </div>
                {/* Coin icon when selected */}
                {isSelected && (
                  <div className="absolute -right-3 -top-3 w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 border-2 border-yellow-600 shadow-[0_0_18px_rgba(255,140,0,0.6)] flex items-center justify-center text-black font-black" style={{ fontFamily: 'Orbitron, monospace' }}>
                    ★
                  </div>
                )}
              </button>
            );
          })}
        </div>
      <button
        onClick={() => {
          selectedPlayerRef.current = selectedPlayerId;
          audioManager.play('menuConfirm', { volume: 0.8 });
          beginLadder(selectedPlayerId);
        }}
        className="mt-auto self-start px-8 py-4 bg-yellow-500 text-black font-black tracking-[0.35em] hover:bg-yellow-400 text-2xl shadow-xl"
        style={{ fontFamily: 'Orbitron, monospace' }}
      >
          REIFY
        </button>
        <div
          className="absolute bottom-8 w-full text-center text-yellow-300 text-3xl font-black tracking-[0.3em] drop-shadow-[0_0_16px_rgba(255,191,0,0.6)]"
          style={{ fontFamily: 'Orbitron, monospace', textShadow: '0 0 20px rgba(255,69,0,0.8)' }}
        >
          PRESS ENTER TO REIFY
        </div>

        <style>
          {`
            @keyframes fade-in {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes pop-grid {
              0% { transform: scale(0.98); opacity: 0.7; }
              50% { transform: scale(1.01); opacity: 1; }
              100% { transform: scale(1); opacity: 1; }
            }
            @keyframes card-pulse {
              0% { box-shadow: 0 0 0 rgba(234, 179, 8, 0.0); transform: translateY(0); }
              50% { box-shadow: 0 0 18px rgba(234, 179, 8, 0.25); transform: translateY(-2px) scale(1.01); }
              100% { box-shadow: 0 0 0 rgba(234, 179, 8, 0.0); transform: translateY(0); }
            }
            .animate-fade-in {
              animation: fade-in 0.4s ease-out both;
            }
            .animate-pop-grid {
              animation: pop-grid 0.5s ease-out both;
            }
            .animate-card:hover {
              animation: card-pulse 0.9s ease-out;
            }
          `}
        </style>
      </div>
    );
  }

  // Calculate camera position - center between the two fighters
  const cameraX = (player.x + enemy.x) / 2;
  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const cameraOffset = Math.max(0, Math.min(cameraX - screenWidth / 2, STAGE_RIGHT_BOUND - screenWidth));
  const showBoxes = false; // enable when debugging hit/hurt boxes
  const showDebug = false; // enable for runtime state overlay

  const computeHurtbox = (f: FighterState) => {
    const baseBottom = 80 + f.y;
    const isCrouching = f.action === 'CROUCH' || f.action.includes('CROUCH_ATTACK');
    const isAirborne = f.y > 0;
    const base = HURTBOX_SIZES[f.id] || { width: 50, height: 50 };
    const hurtWidth = isCrouching ? base.width * 0.8 : base.width;
    const hurtHeight = isCrouching ? base.height * 0.6 : isAirborne ? base.height * 0.8 : base.height;
    return {
      left: f.x - hurtWidth / 2,
      bottom: baseBottom,
      width: hurtWidth,
      height: hurtHeight
    };
  };

  const computeAttackBox = (f: FighterState) => {
    const move = getMoveData(f);
    if (!move) return null;
    const width = move.rangeX + 150;
    const height = move.rangeY + 150;
    // Bias less forward so the debug box hugs the fighter more
    const forwardBias = width * 0.25;
    const centerX = f.x + (f.facingLeft ? -forwardBias : forwardBias);
    const bottom = 80 + f.y;
    return {
      left: centerX - width / 2,
      bottom,
      width,
      height
    };
  };


  const debugKeys = Array.from(keysPressed.current);

  return (
    <div
      ref={rootRef}
  className="w-full h-screen overflow-hidden bg-black relative"
  tabIndex={0}
  onClick={e => (e.currentTarget as HTMLDivElement).focus()}
  style={{ outline: 'none' }}
>
      {/* Debord Toasty popup (bottom-right, head/shoulders) */}
      {toastyPopup && (
        <div
          key={`toasty-${toastyKey}`}
          className="pointer-events-none fixed right-3 bottom-3 z-50"
          style={{ animation: 'debordToastySlide 0.7s ease-out forwards' }}
        >
          <div className="relative w-64 h-64 overflow-hidden">
            <img
              src="/assets/noobsaibot/debord-toasty.png"
              alt="Debord Toasty"
              className="w-96 h-96 object-cover drop-shadow-[0_0_12px_rgba(0,0,0,0.9)]"
              style={{
                // No flip; show the original orientation
                objectPosition: 'center 5%' // focus on head/shoulders
              }}
            />
          </div>
          <style>
            {`
              @keyframes debordToastySlide {
                0% { transform: translate(140%, 20%) scale(0.9); opacity: 0; }
                20% { opacity: 1; }
                70% { transform: translate(0%, 0%) scale(1); opacity: 1; }
                100% { transform: translate(140%, 20%) scale(0.9); opacity: 0; }
              }
            `}
          </style>
        </div>
      )}

  {/* HUD - Fixed on screen, doesn't scroll */}
  <div className="absolute top-0 left-0 right-0 z-50 flex justify-between items-start p-4">
        <StatBar
          health={player.hp}
          meter={player.meter}
          meterName={playerData.meterName}
          roundsWon={player.roundsWon}
          side="left"
          characterName={playerData.name}
          portrait={playerData.portrait}
          styleLabel={(playerData.styles && playerData.styles[player.styleIndex]) || undefined}
        />

        <div className="flex flex-col items-center gap-2">
          <div className="mk-text text-white text-6xl font-black" style={{ fontFamily: 'Orbitron, monospace', textShadow: '0 0 20px rgba(255,255,255,0.5), 3px 3px 0 #000' }}>
            {timer}
          </div>
          {gameState === 'BONUS_STAGE' && (
            <div className="text-yellow-300 text-xl font-black tracking-[0.2em]" style={{ fontFamily: 'Teko, sans-serif' }}>
              COMMODITY HP: {cabinetHp}
            </div>
          )}
          <div className="text-2xl md:text-3xl text-gray-200 uppercase tracking-[0.2em] max-w-xl text-center leading-tight" style={{ fontFamily: 'Teko, sans-serif' }}>
            Stage {ladderIndex + 1} / {ladderOrder.length || 1} — {currentScenario?.title || 'Situation'}
          </div>
          {message && (
            <div className="mk-glow text-yellow-400 text-5xl font-black animate-pulse" style={{
              fontFamily: 'Orbitron, monospace',
              WebkitTextStroke: '2px #000',
              letterSpacing: '0.1em',
              textShadow: '0 0 30px #fbbf24, 0 0 60px #fbbf24, 3px 3px 0 #000, -2px -2px 0 #000'
            }}>
              {message}
            </div>
          )}
          {stageBanner && gameState === 'ROUND_START' && (
            <div className="text-3xl text-red-400 font-black uppercase tracking-[0.3em]" style={{ fontFamily: 'Teko, sans-serif' }}>
              {stageBanner}
            </div>
          )}
          {gameState === 'FINISH_HIM' && (
            <div className="flex flex-col items-center gap-1">
              <div className="text-red-500 text-5xl font-black tracking-[0.25em]" style={{ fontFamily: 'Teko, sans-serif' }}>
                CRITIQUE HIM!
              </div>
              <div className="text-red-400 text-2xl font-black" style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.1em' }}>
                TIMER: {Math.ceil(finishTimer / 60)} | GET CLOSE + PRESS A (PUNCH)
              </div>
              {Math.abs(player.x - enemy.x) < 350 && (
                <div className="text-green-400 text-3xl font-black animate-pulse" style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.15em', textShadow: '0 0 20px #0f0' }}>
                  ★ IN RANGE - PRESS A! ★
                </div>
              )}
            </div>
          )}
          {toasty && (
            <div className="flex items-center gap-2">
              <div className="text-orange-400 text-4xl font-black animate-pulse" style={{ fontFamily: 'Teko, sans-serif', letterSpacing: '0.15em', textShadow: '0 0 12px #000' }}>
                TOASTY!
              </div>
            </div>
          )}
        </div>

        <StatBar
          health={enemy.hp}
          meter={enemy.meter}
          meterName={enemyData.meterName}
          roundsWon={enemy.roundsWon}
          side="right"
          characterName={enemyData.name}
          portrait={enemyData.portrait}
          styleLabel={(enemyData.styles && enemyData.styles[enemy.styleIndex]) || undefined}
        />
      </div>

      {/* Debug overlay (hidden by default) */}
      {showDebug && (
        <div className="absolute bottom-4 left-4 z-50 text-xs text-green-200 bg-black/70 p-2 border border-green-500" style={{ fontFamily: 'monospace' }}>
          <div>Game: {gameState}</div>
          <div>P: x{Math.round(player.x)} y{Math.round(player.y)} act:{player.action}</div>
          <div>E: x{Math.round(enemy.x)} y{Math.round(enemy.y)} act:{enemy.action}</div>
          <div>Keys: [{debugKeys.join(',')}]</div>
        </div>
      )}

      {/* Game world container - translates based on camera + screen shake */}
      <div
        className="absolute inset-0 transition-transform duration-100"
        style={{
          transform: `translateX(-${cameraOffset}px) translate(${screenShake.x}px, ${screenShake.y}px)`,
        }}
      >
        {/* Background (MK stage art provides ground) */}
        <div
          className="absolute inset-0"
          style={{
            width: '2400px',
            height: '1080px',
            backgroundImage: `url(${stageBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
          }}
        />
        {gameState === 'BONUS_STAGE' && (
          <div
            className="absolute"
            style={{
              left: `${cabinetX - 162}px`,
              bottom: '80px',
              width: '351px',
              height: '648px',
              backgroundImage: "url('/assets/mklk/cabinet_umk3.png')",
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              opacity: Math.max(0, cabinetHp / CABINET_MAX_HP)
            }}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-52 h-3 bg-red-900 border-2 border-yellow-500 shadow-lg">
              <div
                className="h-full bg-green-400"
                style={{ width: `${Math.max(0, (cabinetHp / CABINET_MAX_HP) * 100)}%`, transition: 'width 0.08s linear' }}
              />
            </div>
            {/* Hitbox visualization */}
            <div
              className="absolute inset-0 pointer-events-none border-2 border-yellow-500/50"
              style={{ boxShadow: '0 0 12px rgba(234,179,8,0.7)' }}
            />
            {/* Damage overlay */}
            {cabinetHp < CABINET_MAX_HP && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,0,0,0.25) 0%, rgba(0,0,0,0) 60%)',
                  mixBlendMode: 'multiply',
                  opacity: 0.8
                }}
              />
            )}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center text-yellow-300 text-sm font-black tracking-[0.15em]" style={{ fontFamily: 'Teko, sans-serif' }}>
              {cabinetHp > CABINET_MAX_HP * 0.66 ? 'INTACT' : cabinetHp > CABINET_MAX_HP * 0.33 ? 'CRACKED' : 'SHATTERED'}
            </div>
          </div>
        )}

      {/* Spectacle Mode Visual Overlay */}
      {(player.spectacleMode || enemy.spectacleMode) && (
        <div className="absolute inset-0 pointer-events-none z-5">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10 animate-pulse" />
          <div className="mk-glow absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-green-400 text-4xl font-black opacity-40" style={{
            fontFamily: 'Orbitron, monospace',
            letterSpacing: '0.15em',
            textShadow: '0 0 20px #4ade80, 0 0 40px #4ade80'
          }}>
            SPECTACLE MODE
          </div>
        </div>
      )}

      {/* Player */}
      <div
        className="absolute transition-all duration-75"
        style={{
          left: `${player.x}px`,
          bottom: `${80 + player.y}px`,
          transform: 'translateX(-50%)',
          filter: player.spectacleMode ? 'hue-rotate(120deg) saturate(2)' : undefined,
          outline: showBoxes ? '2px solid rgba(0,255,0,0.4)' : undefined,
          opacity: fatalityVictim ? 0 : 1 // Hide during fatality but keep in DOM
        }}
      >
        <NinjaRenderer
          charId={player.id}
          action={player.action === 'DIZZY' && gameState === 'FINISH_HIM' ? 'DIZZY' : player.action}
          frameTick={player.actionFrame}
          facingLeft={player.facingLeft}
        />
        {player.spectacleMode && (
          <div className="absolute inset-0 border-2 border-green-400 pointer-events-none animate-pulse" />
        )}
        {showBoxes && (
          <>
            {(() => {
              const hb = computeHurtbox(player);
              const atk = computeAttackBox(player);
              return (
                <>
                  <div
                    className="absolute"
                    style={{
                      left: `${hb.left - player.x}px`,
                      bottom: `${hb.bottom - (80 + player.y)}px`,
                      width: `${hb.width}px`,
                      height: `${hb.height}px`,
                      border: '2px solid rgba(0,255,0,0.7)',
                      backgroundColor: 'rgba(0,255,0,0.12)'
                    }}
                  />
                  {atk && (
                    <div
                      className="absolute"
                      style={{
                        left: `${atk.left - player.x}px`,
                        bottom: `${atk.bottom - (80 + player.y)}px`,
                        width: `${atk.width}px`,
                        height: `${atk.height}px`,
                        border: '2px dashed rgba(255,0,0,0.7)',
                        backgroundColor: 'rgba(255,0,0,0.1)'
                      }}
                    />
                  )}
                </>
              );
            })()}
          </>
        )}
      </div>

      {/* Enemy */}
      {gameState !== 'BONUS_STAGE' && (
        <div
          className="absolute transition-all duration-75"
          style={{
            left: `${enemy.x}px`,
            bottom: `${80 + enemy.y}px`,
            transform: 'translateX(-50%)',
            filter: enemy.spectacleMode ? 'hue-rotate(120deg) saturate(2)' : undefined,
            outline: showBoxes ? '2px solid rgba(255,255,0,0.4)' : undefined
            // Enemy stays visible - pamphlets in Fatality overlay (z-9999) will cover it
          }}
        >
          <NinjaRenderer
            charId={enemy.id}
            action={enemy.action}
            frameTick={enemy.actionFrame}
            facingLeft={enemy.facingLeft}
          />
          {enemy.spectacleMode && (
            <div className="absolute inset-0 border-2 border-green-400 pointer-events-none animate-pulse" />
          )}
          {showBoxes && (
            <>
              {(() => {
                const hb = computeHurtbox(enemy);
                const atk = computeAttackBox(enemy);
                return (
                  <>
                    <div
                      className="absolute"
                      style={{
                        left: `${hb.left - enemy.x}px`,
                        bottom: `${hb.bottom - (80 + enemy.y)}px`,
                        width: `${hb.width}px`,
                        height: `${hb.height}px`,
                        border: '2px solid rgba(255,255,0,0.7)',
                        backgroundColor: 'rgba(255,255,0,0.1)'
                      }}
                    />
                    {atk && (
                      <div
                        className="absolute"
                        style={{
                          left: `${atk.left - enemy.x}px`,
                          bottom: `${atk.bottom - (80 + enemy.y)}px`,
                          width: `${atk.width}px`,
                          height: `${atk.height}px`,
                          border: '2px dashed rgba(0,0,255,0.7)',
                          backgroundColor: 'rgba(0,0,255,0.08)'
                        }}
                      />
                    )}
                  </>
                );
              })()}
            </>
          )}
        </div>
      )}

      {/* Projectiles */}
      {projectiles.map(proj => (
        <div
          key={proj.id}
          className="absolute pointer-events-none z-10"
          style={{
            left: `${proj.x}px`,
            bottom: `${proj.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {proj.totalFrames && proj.frameWidth && proj.frameHeight && proj.sheetWidth && proj.sheetHeight ? (
            <div
              style={{
                width: `${proj.frameWidth * (proj.scale ?? 0.5)}px`,
                height: `${proj.frameHeight * (proj.scale ?? 0.5)}px`,
                backgroundImage: `url(${proj.sprite})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${proj.sheetWidth}px ${proj.sheetHeight}px`,
                backgroundPosition: `-${((proj.frame ?? 0) % Math.floor(proj.sheetWidth / proj.frameWidth)) * proj.frameWidth}px -${Math.floor((proj.frame ?? 0) / Math.floor(proj.sheetWidth / proj.frameWidth)) * proj.frameHeight}px`,
                imageRendering: 'pixelated'
              }}
            />
          ) : (
            <img
              src={proj.sprite}
              alt="projectile"
              className="object-contain"
              style={{
                imageRendering: 'pixelated',
                width: ['professor', 'bureaucrat', 'maoist', 'debord'].includes(proj.ownerId) ? '128px' : '64px',
                height: ['professor', 'bureaucrat', 'maoist', 'debord'].includes(proj.ownerId) ? '128px' : '64px'
              }}
            />
          )}
        </div>
      ))}

      {/* Blood Effects */}
      {bloodEffects.map(effect => (
        <div
          key={effect.id}
          className="absolute pointer-events-none z-20"
          style={{
            left: `${effect.x}px`,
            bottom: `${effect.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <img src={effect.src} alt="blood" className="w-24 h-24 object-contain" style={{ imageRendering: 'pixelated' }} />
        </div>
      ))}

      {/* Spark Effects */}
      {sparkEffects.map(effect => (
        <div
          key={effect.id}
          className="absolute pointer-events-none z-30"
          style={{
            left: `${effect.x}px`,
            bottom: `${effect.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <img src={effect.src} alt="spark" className="w-12 h-12 object-contain" style={{ imageRendering: 'pixelated' }} />
        </div>
      ))}

      {/* Smoke Effects */}
      {smokeEffects.map(effect => (
        <div
          key={effect.id}
          className="absolute pointer-events-none z-10"
          style={{
            left: `${effect.x}px`,
            bottom: `${effect.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <img src={effect.src} alt="smoke" className="w-24 h-24 object-contain opacity-80" style={{ imageRendering: 'pixelated' }} />
        </div>
      ))}

      {/* Damage Numbers */}
      {damageNumbers.map(dmg => (
        <DamageNumber
          key={dmg.id}
          id={dmg.id}
          damage={dmg.damage}
          x={dmg.x}
          y={dmg.y}
          isBlocked={dmg.isBlocked}
          onComplete={removeDamageNumber}
        />
      ))}

      {/* Combo Text Overlays */}
      {comboTexts.map(combo => (
        <div
          key={combo.id}
          className="absolute pointer-events-none animate-pulse"
          style={{
            left: `${combo.x}px`,
            bottom: `${combo.y}px`,
            transform: 'translate(-50%, -50%)',
            animation: 'comboFade 1.5s ease-out forwards',
          }}
        >
          <div
            className="text-6xl font-black tracking-wider"
            style={{
              fontFamily: 'Impact, sans-serif',
              color: '#FFD700',
              textShadow: '0 0 20px #FF0000, 0 0 40px #FF0000, 4px 4px 0px #000, -4px -4px 0px #000, 4px -4px 0px #000, -4px 4px 0px #000',
              WebkitTextStroke: '3px #000',
              letterSpacing: '0.1em',
            }}
          >
            {combo.text}
          </div>
        </div>
      ))}

      </div>
      {/* Close game world container */}

      {/* Control help: fixed to the viewport, not the camera-translated game world, so it is never cut off */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1 w-max max-w-[calc(100vw-1rem)]">
        {/* Spectacle Ready Indicator */}
        {player.meter >= 100 && !player.spectacleMode && (
          <div className="animate-bounce">
            <div className="text-green-400 text-lg font-black bg-black/80 px-3 py-1 border border-green-500 rounded" style={{ fontFamily: 'Teko, sans-serif' }}>
               ★ SPECTACLE MODE READY: DOWN + SPACE ★
            </div>
          </div>
        )}
        {/* Special Move Hint */}
        <div className="text-yellow-300 text-xs bg-black bg-opacity-80 px-4 py-2 rounded border border-yellow-600 text-center" style={{
          fontFamily: 'Teko, sans-serif',
          letterSpacing: '0.08em',
          textShadow: '1px 1px 2px #000'
        }}>
          {getSpecialInstructions(player.id)}
        </div>
        {/* Controls Hint */}
        <div className="text-white text-xs bg-black bg-opacity-80 px-4 py-2 rounded border border-yellow-600 flex flex-col items-center gap-1" style={{
          fontFamily: 'Teko, sans-serif',
          letterSpacing: '0.1em',
          textShadow: '1px 1px 2px #000'
        }}>
          <div className="flex flex-wrap justify-center gap-x-4">
            <span>MOVE: ARROW KEYS</span>
            <span>PUNCH: A / W</span>
            <span>KICK: S / E</span>
            <span>BLOCK: Q</span>
            <span>THROW: Q + A (CLOSE)</span>
            <span>RUN: SHIFT</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 text-yellow-300">
            <span>PARRY: SPACE (WHILE STUNNED, 50% METER)</span>
            <span>SPECTACLE MODE: DOWN + SPACE (100% METER)</span>
            <span>SWITCH STYLE: V</span>
          </div>
        </div>
      </div>

      {/* Fatality Overlay - positioned relative to viewport, NOT game world */}
      {fatalityVictim && fatalityAttackerRef.current && (() => {
        const attackerId = fatalityAttackerRef.current!; // Use ref for reliable attacker ID
        return (
          <Fatality
            key={`fatality-${fatalityVictim}`}
            victimId={fatalityVictim}
            attackerId={attackerId}
            onComplete={handleFatalityComplete}
          />
        );
      })()}
    </div>
  );
}

export default App;
