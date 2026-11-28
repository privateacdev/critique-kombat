import { BOXES } from './boxes.gen';
// Frame data. Every number is in 1/60 s frames or internal pixels.
// startup = frames before the hit can connect; active = frames it can connect;
// recovery = frames after, when the attacker is open.

export type Guard = 'high' | 'mid' | 'low' | 'overhead' | 'unblockable';

export interface HitBox { x: number; y: number; w: number; h: number } // x = forward from centre, y = up from feet

export interface ProjDef {
  name: string;
  damage: number; chip?: number; hitstun: number; blockstun: number; push?: number;
  guard: Guard;
  speed: number; spawnX: number; spawnY: number; w: number; h: number;
  sprite?: string;           // image path for the projectile
  color: string;             // fallback pixel colour
  knock?: 'launch' | 'trip' | 'blowback';
  launchVy?: number; launchVx?: number;
  meter?: number;
  sound?: string;
}

export interface MoveDef {
  id: string;
  name: string;
  anim: string;              // key into the character's sprite table
  startup: number; active: number; recovery: number;
  damage: number; chip?: number;
  hitstun: number; blockstun: number;
  push?: number;
  guard: Guard;
  hitbox?: HitBox;
  knock?: 'launch' | 'trip' | 'blowback';
  launchVy?: number; launchVx?: number;
  crouch?: boolean;          // performed from a crouch
  airOnly?: boolean;         // lasts until landing
  selfVx?: number;           // lunge on startup
  selfVxActive?: number;     // travel while active (rushes)
  selfVy?: number;           // hop (rising attacks)
  projectile?: ProjDef;
  meter?: number;
  meterCost?: number;
  whiff?: string;
}

export interface Special { motion: number[]; button: 'lp' | 'hp' | 'lk' | 'hk'; move: MoveDef; notation: string }

export interface MoveSet {
  maxHp: number;
  inert?: boolean;           // a bonus-stage target: takes hits, never acts or moves
  height?: number;
  crouchHeight?: number;
  shortName: string;
  normals: {
    lp: MoveDef; hp: MoveDef; lk: MoveDef; hk: MoveDef; roundhouse: MoveDef;
    cp: MoveDef; ck: MoveDef; uppercut: MoveDef; sweep: MoveDef;
    jp: MoveDef; jk: MoveDef; throw: MoveDef;
  };
  specials: Special[];
  // button strings ("dial-a-combos"): each next move can cancel the one
  // before it once that one has connected, hit or block
  chains?: string[][];
  finisher: { name: string };
}

// Shared normals; characters rename and retune them below.
function baseNormals(names: Partial<Record<keyof MoveSet['normals'], string>>, power = 1): MoveSet['normals'] {
  const d = (n: number) => Math.round(n * power);
  return {
    lp: { id: 'lp', name: names.lp ?? 'Jab', anim: 'ATTACK_LP', startup: 4, active: 3, recovery: 7, damage: d(4), hitstun: 12, blockstun: 8, push: 2.2, guard: 'high', hitbox: { x: 10, y: 78, w: 40, h: 18 } },
    hp: { id: 'hp', name: names.hp ?? 'Straight', anim: 'ATTACK_RP', startup: 6, active: 3, recovery: 11, damage: d(7), hitstun: 16, blockstun: 11, push: 2.8, guard: 'high', hitbox: { x: 10, y: 80, w: 42, h: 18 } },
    lk: { id: 'lk', name: names.lk ?? 'Front Kick', anim: 'ATTACK_LK', startup: 6, active: 3, recovery: 17, damage: d(7), hitstun: 15, blockstun: 9, push: 3, guard: 'mid', hitbox: { x: 10, y: 40, w: 52, h: 24 } },
    hk: { id: 'hk', name: names.hk ?? 'High Kick', anim: 'ATTACK_RK', startup: 8, active: 4, recovery: 15, damage: d(10), hitstun: 17, blockstun: 12, push: 3.6, guard: 'high', hitbox: { x: 10, y: 74, w: 52, h: 26 } },
    roundhouse: { id: 'roundhouse', name: names.roundhouse ?? 'Roundhouse', anim: 'ATTACK_RK', startup: 11, active: 4, recovery: 20, damage: d(13), hitstun: 20, blockstun: 13, push: 4, guard: 'high', knock: 'blowback', hitbox: { x: 8, y: 72, w: 56, h: 28 } },
    cp: { id: 'cp', name: names.cp ?? 'Low Jab', anim: 'CROUCH_ATTACK_P', startup: 4, active: 2, recovery: 13, damage: d(3), hitstun: 11, blockstun: 6, push: 1.4, guard: 'mid', crouch: true, hitbox: { x: 8, y: 34, w: 34, h: 16 } },
    ck: { id: 'ck', name: names.ck ?? 'Low Kick', anim: 'CROUCH_ATTACK_K', startup: 5, active: 3, recovery: 17, damage: d(4), hitstun: 13, blockstun: 8, push: 1.2, guard: 'low', crouch: true, hitbox: { x: 10, y: 0, w: 46, h: 16 } },
    uppercut: { id: 'uppercut', name: names.uppercut ?? 'Uppercut', anim: 'UPPERCUT', startup: 8, active: 3, recovery: 28, damage: d(15), hitstun: 30, blockstun: 16, push: 3, guard: 'mid', knock: 'launch', launchVy: 9.6, launchVx: 1.4, crouch: true, hitbox: { x: 6, y: 56, w: 38, h: 66 } },
    sweep: { id: 'sweep', name: names.sweep ?? 'Sweep', anim: 'SWEEP', startup: 9, active: 3, recovery: 30, damage: d(8), hitstun: 20, blockstun: 10, push: 3, guard: 'low', knock: 'trip', crouch: true, hitbox: { x: 10, y: 0, w: 68, h: 14 } },
    jp: { id: 'jp', name: names.jp ?? 'Jump Punch', anim: 'JUMP_ATTACK_P', startup: 4, active: 14, recovery: 0, damage: d(8), hitstun: 16, blockstun: 8, push: 2.4, guard: 'overhead', airOnly: true, hitbox: { x: 6, y: 40, w: 44, h: 30 } },
    jk: { id: 'jk', name: names.jk ?? 'Jump Kick', anim: 'JUMP_ATTACK_K', startup: 5, active: 14, recovery: 0, damage: d(10), hitstun: 18, blockstun: 9, push: 2.8, guard: 'overhead', airOnly: true, knock: undefined, hitbox: { x: 6, y: 14, w: 44, h: 30 } },
    throw: { id: 'throw', name: names.throw ?? 'Throw', anim: 'THROW', startup: 0, active: 0, recovery: 30, damage: d(13), hitstun: 0, blockstun: 0, guard: 'unblockable' },
  };
}

// Motion notation shown on the move list (relative to facing).
const QCF = [2, 6], QCB = [2, 4], BF = [4, 6], FF = [6, 6], DU = [2, 8];

function proj(over: Partial<ProjDef> & Pick<ProjDef, 'name' | 'color'>): ProjDef {
  return { damage: 9, chip: 1, hitstun: 18, blockstun: 10, push: 2.4, guard: 'mid', speed: 4.6, spawnX: 48, spawnY: 76, w: 22, h: 14, meter: 6, ...over };
}

function special(id: string, name: string, anim: string, over: Partial<MoveDef>): MoveDef {
  return { id, name, anim, startup: 10, active: 4, recovery: 22, damage: 11, chip: 3, hitstun: 22, blockstun: 15, push: 3, guard: 'mid', meter: 8, ...over };
}

export const MOVESETS: Record<string, MoveSet> = {
  commodity: {
    maxHp: 160, inert: true, height: 120, shortName: 'COMMODITY',
    normals: baseNormals({}), specials: [], finisher: { name: '' },
  },
  khayati: {
    maxHp: 120, shortName: 'KHAYATI',
    normals: baseNormals({ throw: 'Dissolve the Union', lp: 'Captive Word', hp: 'Algiers Address', lk: 'Rector Bayen', hk: 'Without Dead Time', uppercut: 'Close the BAPU', sweep: 'Swept the Ballot', cp: 'Policeman and Priest', ck: 'Judge Llabador', jp: 'Tomatoes for Moles', jk: 'Opening Ceremony' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Union Print Run', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Union Print Run', color: '#f4e9c8', sprite: '/assets/proj/pamphlets.png', w: 24, h: 19, damage: 9 }) }) },
      { motion: BF, button: 'hk', notation: 'B,F + HK', move: special('s2', 'Seize the Bureau', 'SPECIAL_4', { startup: 8, active: 14, recovery: 18, damage: 13, selfVxActive: 6, knock: 'blowback', hitbox: { x: 4, y: 56, w: 46, h: 40 } }) },
      { motion: FF, button: 'lk', notation: 'F,F + LK', move: special('s3', 'Durruti Column', 'SPECIAL_3', { startup: 6, active: 14, recovery: 14, damage: 10, blockstun: 16, selfVxActive: 3.8, knock: 'blowback', hitbox: { x: 4, y: 40, w: 50, h: 40 } }) },
    ],
    chains: [['hp', 'hp', 'lk', 'hk'], ['lp', 'lp', 'hp']],
    finisher: { name: '10,000 COPIES' },
  },
  bureaucrat: {
    maxHp: 112, shortName: 'BUREAUCRAT',
    normals: baseNormals({ throw: 'Struck From Rolls', lp: 'Groupuscules', hp: 'Party of the 75,000', lk: 'German Anarchist', hk: 'Grenelle Accords', uppercut: "Séguy's Report", sweep: 'Autumn Purge', cp: 'Stockholm Appeal', ck: 'Billancourt Gates', jp: 'Elections, June 23', jk: 'Fraternal Aid' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Memo to All Cells', 'SPECIAL_1', { startup: 14, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Memo to All Cells', color: '#d03020', sprite: '/assets/proj/memo.png', w: 24, h: 21, speed: 3.8, damage: 10 }) }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s2', "Service d'Ordre", 'SPECIAL_3', { startup: 9, active: 10, recovery: 22, damage: 11, blockstun: 15, selfVxActive: 5, knock: 'blowback', hitbox: { x: 4, y: 60, w: 50, h: 36 } }) },
      { motion: QCB, button: 'lk', notation: 'D,B + LK', move: special('s3', 'End the Strike', 'SPECIAL_4', { startup: 10, active: 10, recovery: 26, damage: 14, selfVxActive: 4.6, knock: 'trip', guard: 'low', hitbox: { x: 4, y: 0, w: 50, h: 40 } }) },
    ],
    chains: [['hp', 'hp', 'lp'], ['lk', 'lk', 'hk']],
    finisher: { name: 'RETURN TO WORK' },
  },
  professor: {
    maxHp: 131, shortName: 'PROFESSOR',
    normals: baseNormals({ throw: 'Fouchet Reform', lp: 'Questionnaire', hp: 'The Inheritors', lk: 'Leisure Society', hk: 'Post-Industrial', uppercut: 'Information Theory', sweep: 'Plagiarized Theses', cp: 'Footnote', ck: 'Psychosociology', jp: 'Letter to the SI', jk: 'New Wave Survey' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Standard Deviation', 'SPECIAL_1', { startup: 11, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Standard Deviation', color: '#6ad0ff', sprite: '/assets/proj/survey.png', w: 24, h: 22, speed: 5.2, damage: 10 }) }) },
      { motion: QCB, button: 'hp', notation: 'D,B + HP', move: special('s2', 'Theory of Moments', 'SPECIAL_3', { startup: 8, active: 6, recovery: 22, damage: 12, knock: 'launch', launchVy: 6.5, hitbox: { x: 0, y: 40, w: 50, h: 80 } }) },
      { motion: DU, button: 'hk', notation: 'D,U + HK', move: special('s3', 'Stalled Society', 'SPECIAL_4', { startup: 8, active: 8, recovery: 30, damage: 10, selfVy: 6.6, knock: 'launch', hitbox: { x: 0, y: 50, w: 44, h: 70 } }) },
    ],
    chains: [['lp', 'lp', 'hp'], ['hp', 'hp', 'uppercut']],
    finisher: { name: 'DESK REJECT' },
  },
  maoist: {
    maxHp: 126, shortName: 'MAOIST',
    normals: baseNormals({ throw: 'Établi at Citroën', lp: 'Cahiers M-L', hp: 'Reading Capital', lk: 'Serve the People', hk: 'Wind From the East', uppercut: 'Epistemological Break', sweep: 'Fauchon Raid', cp: 'Pékin Information', ck: 'Theoretical Practice', jp: 'La Cause du Peuple', jk: 'Expelled From the UEC' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Little Red Book', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Little Red Book', color: '#e02a2a', sprite: '/assets/proj/redbook.png', w: 24, h: 22, speed: 5, damage: 9 }) }) },
      { motion: BF, button: 'lp', notation: 'B,F + LP', move: special('s2', "Rightist's Cap", 'SPECIAL_2', { startup: 10, active: 1, recovery: 26, damage: 0, projectile: proj({ name: "Rightist's Cap", color: '#3b3b3b', sprite: '/assets/proj/cap.png', speed: 3.6, damage: 8, w: 26, h: 14, spawnY: 96 }) }) },
      { motion: FF, button: 'hk', notation: 'F,F + HK', move: special('s3', 'Road to Flins', 'SPECIAL_3', { startup: 6, active: 20, recovery: 24, damage: 9, knock: 'blowback', selfVy: 6.8, selfVxActive: 3.4, guard: 'overhead', hitbox: { x: 0, y: 20, w: 50, h: 50 } }) },
    ],
    chains: [['hp', 'hp', 'lk'], ['lk', 'hk']],
    finisher: { name: 'SELF-CRITICISM' },
  },
  debord: {
    maxHp: 111, height: 116, shortName: 'DEBORD',
    normals: baseNormals({ throw: 'Exclusion', lp: 'Thesis 1', hp: 'Sandpaper Cover', lk: 'Chez Moineau', hk: 'Kriegspiel Cavalry', uppercut: 'Howl for Sade', sweep: 'Cut Supply Lines', cp: 'Second Bottle', ck: 'Rue de Seine Chalk', jp: 'In Girum Imus', jk: 'Build the Hacienda' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'White Screen', 'SPECIAL_1', { startup: 10, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'White Screen', color: '#bfbfbf', sprite: '/assets/proj/reel.png', w: 24, h: 17, speed: 5.6, damage: 10 }) }) },
      { motion: QCB, button: 'hk', notation: 'D,B + HK', move: special('s2', 'Naked City Arrow', 'SPECIAL_3', { startup: 8, active: 14, recovery: 20, damage: 13, selfVxActive: 6.4, knock: 'blowback', hitbox: { x: 0, y: 30, w: 52, h: 70 } }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s3', 'The Real Split', 'SPECIAL_4', { startup: 12, active: 6, recovery: 26, damage: 13, knock: 'launch', launchVy: 9, hitbox: { x: 0, y: 40, w: 48, h: 76 } }) },
    ],
    chains: [['hp', 'hp', 'lp', 'lk'], ['lp', 'lp', 'hk']],
    finisher: { name: 'EXCLUSION' },
  },
  // ---- the four ladder opponents, unlocked on the select grid once beaten ----
  crs: {
    maxHp: 105, shortName: 'CRS',
    normals: baseNormals({ throw: 'Off to Beaujon', lp: 'Sorbonne Courtyard', hp: "Fouchet's Orders", lk: 'Place Saint-Michel', hk: "Grimaud's Letter", uppercut: 'CRS = SS', sweep: 'Clear the Sorbonne', cp: 'Night of May 10', ck: 'Odéon Retaken', jp: 'Rue Saint-Jacques', jk: 'Over the Barricade' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Tear Gas Canister', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Tear Gas Canister', color: '#8a8a8a', sprite: '/assets/proj/canister.png', w: 26, h: 16, speed: 3.6, damage: 10 }) }) },
      { motion: BF, button: 'hk', notation: 'B,F + HK', move: special('s2', 'Clear Gay-Lussac', 'SPECIAL_3', { startup: 8, active: 14, recovery: 18, damage: 13, selfVxActive: 6.2, knock: 'blowback', hitbox: { x: 4, y: 50, w: 46, h: 44 } }) },
      { motion: DU, button: 'hp', notation: 'D,U + HP', move: special('s3', 'Off the Barricade', 'SPECIAL_4', { startup: 8, active: 8, recovery: 30, damage: 11, selfVy: 6.6, knock: 'launch', hitbox: { x: 0, y: 50, w: 44, h: 70 } }) },
    ],
    chains: [['hp', 'hp', 'lk'], ['lk', 'lk', 'hk']],
    finisher: { name: 'RESURFACING' },
  },
  breton: {
    maxHp: 142, shortName: 'BRETON',
    normals: baseNormals({ throw: 'Excommunication', lp: 'Automatic Writing', hp: 'Mad Love', lk: 'Nadja', hk: 'Communicating Vessels', uppercut: 'Convulsive Beauty', sweep: 'Black Humor', cp: 'Soluble Fish', ck: 'Dream Diary', jp: "Pope's Blessing", jk: 'Arcane 17' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Exquisite Corpse', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Exquisite Corpse', color: '#f2ead2', sprite: '/assets/proj/corpse.png', w: 24, h: 20, speed: 4.6, damage: 9 }) }) },
      { motion: FF, button: 'lk', notation: 'F,F + LK', move: special('s2', 'Into the Crowd', 'SPECIAL_3', { startup: 6, active: 14, recovery: 16, damage: 11, blockstun: 16, selfVxActive: 4, knock: 'blowback', hitbox: { x: 4, y: 40, w: 50, h: 40 } }) },
      { motion: QCB, button: 'hp', notation: 'D,B + HP', move: special('s3', 'Second Manifesto', 'SPECIAL_4', { startup: 9, active: 6, recovery: 24, damage: 12, knock: 'launch', launchVy: 7, hitbox: { x: 0, y: 40, w: 50, h: 80 } }) },
    ],
    chains: [['hp', 'hp', 'lp'], ['lp', 'lp', 'hk']],
    finisher: { name: 'FIXED-EXPLOSIVE' },
  },
  isou: {
    maxHp: 114, shortName: 'ISOU',
    normals: baseNormals({ throw: 'Priority Claim', lp: 'The Letter A', hp: 'Hypergraphic', lk: 'Chiseling', hk: 'Amplic Phase', uppercut: 'Messiah Complex', sweep: 'Nuclear Economy', cp: 'Lower Case', ck: 'Onomatopoeia', jp: 'Cannes 1951', jk: 'The Chaplin Affair' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Slime and Eternity', 'SPECIAL_1', { startup: 11, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Slime and Eternity', color: '#8acb3a', sprite: '/assets/proj/glyph.png', w: 22, h: 22, speed: 5.4, damage: 9 }) }) },
      { motion: BF, button: 'lk', notation: 'B,F + LK', move: special('s2', 'Uprising of Youth', 'SPECIAL_3', { startup: 8, active: 12, recovery: 22, damage: 11, selfVxActive: 5.5, knock: 'trip', guard: 'low', hitbox: { x: 4, y: 0, w: 50, h: 30 } }) },
      { motion: QCB, button: 'hp', notation: 'D,B + HP', move: special('s3', 'Discrepant Cut', 'SPECIAL_4', { startup: 8, active: 6, recovery: 22, damage: 12, knock: 'launch', launchVy: 6.5, hitbox: { x: 0, y: 40, w: 50, h: 80 } }) },
    ],
    chains: [['lp', 'lp', 'hp'], ['hp', 'hp', 'lk']],
    finisher: { name: 'CHISELING PHASE' },
  },
  recuperator: {
    maxHp: 117, shortName: 'RECUPERATOR',
    normals: baseNormals({ throw: 'Recuperation', lp: 'Pseudo-Need', hp: 'Sold by the Meter', lk: 'Hypermarket, 1963', hk: 'Salut les Copains', uppercut: 'Star System', sweep: 'Club Med', cp: 'Pro-Situ Knockoff', ck: 'Yé-Yé Hit Parade', jp: 'Free Key Chain', jk: 'Paris Match Cover' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Poster Reprint', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Poster Reprint', color: '#c42a20', sprite: '/assets/proj/poster.png', w: 20, h: 24, speed: 4.2, damage: 10 }) }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s2', 'Publicis Pitch', 'SPECIAL_3', { startup: 9, active: 12, recovery: 18, damage: 12, blockstun: 15, selfVxActive: 6.6, knock: 'blowback', hitbox: { x: 4, y: 50, w: 48, h: 44 } }) },
      { motion: DU, button: 'hk', notation: 'D,U + HK', move: special('s3', 'Tenth Anniversary', 'SPECIAL_4', { startup: 8, active: 8, recovery: 30, damage: 10, selfVy: 6.6, knock: 'launch', hitbox: { x: 0, y: 50, w: 44, h: 70 } }) },
    ],
    chains: [['hp', 'hp', 'lk', 'hk'], ['lp', 'lp', 'hp']],
    finisher: { name: 'COMMEMORATION' },
  },
  // ---- the SI's first two women, playable from the start ----
  // Michèle Bernstein (UMK3 Kitana's frames, baked: see BUILD in sprites.ts): quick and exact. A toy soldier thrown
  // straight, a low flying punch that covers half the screen, a handstand
  // kick that launches close up.
  bernstein: {
    maxHp: 118, shortName: 'BERNSTEIN',
    normals: baseNormals({ throw: 'No Useless Leniency', lp: 'Potlatch', hp: 'In Praise of Gallizio', lk: 'Sagan Pastiche', hk: 'Dangerous Liaisons', roundhouse: 'Sunset Boulevard', uppercut: 'Victory of the Commune', sweep: 'Cosio, 5 to 1', cp: 'Horse Horoscope', ck: 'Nouveau Roman', jp: 'TLS, Sept. 3, 1964', jk: 'Bonnot Gang Wins' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Toy Soldier', 'SPECIAL_1', { startup: 10, active: 1, recovery: 24, damage: 0, projectile: proj({ name: 'Toy Soldier', color: '#f2ead2', sprite: '/assets/proj/soldier.png', w: 20, h: 22, speed: 4.6, damage: 9 }) }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s2', "All the King's Horses", 'SPECIAL_2', { startup: 8, active: 12, recovery: 20, damage: 12, selfVy: 3.6, selfVxActive: 7, knock: 'blowback', hitbox: { x: 4, y: 40, w: 52, h: 40 } }) },
      { motion: QCB, button: 'hk', notation: 'D,B + HK', move: special('s3', 'La Nuit', 'SPECIAL_3', { startup: 7, active: 6, recovery: 24, damage: 11, knock: 'launch', launchVy: 7.5, hitbox: { x: 0, y: 40, w: 46, h: 90 } }) },
    ],
    chains: [['lp', 'lp', 'hp', 'lk'], ['hp', 'lk', 'lk']],
    finisher: { name: 'A SERIOUS JOB' },
  },
  // Jacqueline de Jong (Sindel's sprites): heavier and wilder. A fast pinball
  // with a slow wind-up, a flying dive that hits crouchers from above, a
  // rising burst with her arms flung wide.
  dejong: {
    maxHp: 122, shortName: 'DE JONG',
    normals: baseNormals({ throw: 'Do Not Lean Out', lp: 'Handwritten Page', hp: 'Issue One, May 1962', lk: 'Rooms 36 and 37', hk: 'Göteborg, 1961', roundhouse: 'Rings and Chains', uppercut: 'Accidental Painting', sweep: 'Emergency Brake', cp: 'Linocut, May 1968', ck: 'Drakabygget', jp: 'Cosmonauts, 1966', jk: 'Into the Labyrinth' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Steel Ball', 'SPECIAL_1', { startup: 12, active: 1, recovery: 26, damage: 0, projectile: proj({ name: 'Steel Ball', color: '#c4c4cc', sprite: '/assets/proj/ball.png', w: 18, h: 14, speed: 5.8, damage: 9 }) }) },
      { motion: FF, button: 'hk', notation: 'F,F + HK', move: special('s2', 'Defend SPUR', 'SPECIAL_2', { startup: 9, active: 18, recovery: 22, damage: 11, guard: 'overhead', knock: 'blowback', selfVy: 6.4, selfVxActive: 4, hitbox: { x: 0, y: 30, w: 52, h: 56 } }) },
      { motion: DU, button: 'hp', notation: 'D,U + HP', move: special('s3', 'Knot Issue', 'SPECIAL_3', { startup: 8, active: 8, recovery: 30, damage: 11, selfVy: 6.8, knock: 'launch', launchVy: 8, hitbox: { x: -6, y: 50, w: 56, h: 74 } }) },
    ],
    chains: [['hp', 'lp', 'lk'], ['lp', 'hp', 'lk', 'lk']],
    finisher: { name: 'THE PINBALL ISSUE' },
  },
};

// Hurtbox heights and hitboxes measured from each character's sprites
// (boxes.gen.ts), so what hits is what you see.
for (const [id, b] of Object.entries(BOXES)) {
  const set = MOVESETS[id];
  if (!set) continue;
  // a crouch is at least 70 px tall: projectiles fly at one height for
  // everyone, and a lower crouch (Isou's art is 65) would duck all of them
  set.height = b.stand; set.crouchHeight = Math.max(70, b.crouch);
  for (const mv of [...Object.values(set.normals), ...set.specials.map(s => s.move)]) {
    const hb = b.moves[mv.id];
    if (hb && mv.hitbox) mv.hitbox = { ...hb };
    // A grounded mid attack hits a crouching body (the lowest crouch is 70 px),
    // so its box reaches down to 56 px even where the art's limb is drawn higher.
    if (mv.hitbox && mv.guard === 'mid' && !mv.airOnly && !mv.selfVy && mv.hitbox.y > 56) {
      mv.hitbox = { ...mv.hitbox, h: mv.hitbox.h + mv.hitbox.y - 56, y: 56 };
    }
  }
}
