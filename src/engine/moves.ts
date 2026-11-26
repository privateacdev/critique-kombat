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
  shortName: string;
  normals: {
    lp: MoveDef; hp: MoveDef; lk: MoveDef; hk: MoveDef; roundhouse: MoveDef;
    cp: MoveDef; ck: MoveDef; uppercut: MoveDef; sweep: MoveDef;
    jp: MoveDef; jk: MoveDef; throw: MoveDef;
  };
  specials: Special[];
  finisher: { name: string };
}

// Shared normals; characters rename and retune them below.
function baseNormals(names: Partial<Record<keyof MoveSet['normals'], string>>, power = 1): MoveSet['normals'] {
  const d = (n: number) => Math.round(n * power);
  return {
    lp: { id: 'lp', name: names.lp ?? 'Jab', anim: 'ATTACK_LP', startup: 4, active: 3, recovery: 7, damage: d(4), hitstun: 13, blockstun: 9, push: 2.2, guard: 'high', hitbox: { x: 8, y: 78, w: 40, h: 18 } },
    hp: { id: 'hp', name: names.hp ?? 'Straight', anim: 'ATTACK_RP', startup: 6, active: 3, recovery: 11, damage: d(7), hitstun: 16, blockstun: 11, push: 2.8, guard: 'high', hitbox: { x: 8, y: 80, w: 46, h: 18 } },
    lk: { id: 'lk', name: names.lk ?? 'Front Kick', anim: 'ATTACK_LK', startup: 6, active: 4, recovery: 12, damage: d(7), hitstun: 15, blockstun: 10, push: 3, guard: 'mid', hitbox: { x: 8, y: 40, w: 50, h: 24 } },
    hk: { id: 'hk', name: names.hk ?? 'High Kick', anim: 'ATTACK_RK', startup: 8, active: 4, recovery: 15, damage: d(10), hitstun: 17, blockstun: 12, push: 3.6, guard: 'high', hitbox: { x: 8, y: 74, w: 54, h: 26 } },
    roundhouse: { id: 'roundhouse', name: names.roundhouse ?? 'Roundhouse', anim: 'ATTACK_RK', startup: 11, active: 4, recovery: 20, damage: d(13), hitstun: 20, blockstun: 13, push: 4, guard: 'high', knock: 'blowback', hitbox: { x: 6, y: 72, w: 58, h: 28 } },
    cp: { id: 'cp', name: names.cp ?? 'Low Jab', anim: 'CROUCH_ATTACK_P', startup: 4, active: 2, recovery: 7, damage: d(3), hitstun: 12, blockstun: 8, push: 2, guard: 'mid', crouch: true, hitbox: { x: 6, y: 34, w: 38, h: 16 } },
    ck: { id: 'ck', name: names.ck ?? 'Low Kick', anim: 'CROUCH_ATTACK_K', startup: 5, active: 3, recovery: 10, damage: d(4), hitstun: 13, blockstun: 9, push: 2.4, guard: 'low', crouch: true, hitbox: { x: 8, y: 0, w: 48, h: 16 } },
    uppercut: { id: 'uppercut', name: names.uppercut ?? 'Uppercut', anim: 'UPPERCUT', startup: 7, active: 4, recovery: 26, damage: d(15), hitstun: 30, blockstun: 16, push: 3, guard: 'mid', knock: 'launch', launchVy: 9.6, launchVx: 1.4, crouch: true, hitbox: { x: 4, y: 60, w: 38, h: 64 } },
    sweep: { id: 'sweep', name: names.sweep ?? 'Sweep', anim: 'SWEEP', startup: 8, active: 4, recovery: 22, damage: d(8), hitstun: 20, blockstun: 12, push: 3, guard: 'low', knock: 'trip', crouch: true, hitbox: { x: 6, y: 0, w: 62, h: 14 } },
    jp: { id: 'jp', name: names.jp ?? 'Jump Punch', anim: 'JUMP_ATTACK_P', startup: 4, active: 30, recovery: 0, damage: d(8), hitstun: 16, blockstun: 11, push: 2.4, guard: 'overhead', airOnly: true, hitbox: { x: 4, y: 40, w: 40, h: 30 } },
    jk: { id: 'jk', name: names.jk ?? 'Jump Kick', anim: 'JUMP_ATTACK_K', startup: 5, active: 30, recovery: 0, damage: d(10), hitstun: 18, blockstun: 12, push: 2.8, guard: 'overhead', airOnly: true, knock: undefined, hitbox: { x: 4, y: 14, w: 52, h: 30 } },
    throw: { id: 'throw', name: names.throw ?? 'Throw', anim: 'THROW', startup: 0, active: 0, recovery: 30, damage: d(13), hitstun: 0, blockstun: 0, guard: 'unblockable' },
  };
}

// Motion notation shown on the move list (relative to facing).
const QCF = [2, 6], QCB = [2, 4], BF = [4, 6], FF = [6, 6], DU = [2, 8];

function proj(over: Partial<ProjDef> & Pick<ProjDef, 'name' | 'color'>): ProjDef {
  return { damage: 9, chip: 2, hitstun: 18, blockstun: 14, push: 2.4, guard: 'mid', speed: 4.6, spawnX: 40, spawnY: 76, w: 22, h: 14, meter: 6, ...over };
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
    normals: baseNormals({ lp: 'Critique', hp: 'Antithesis', lk: 'Low Theory', hk: 'Radical Subjectivity', uppercut: 'Revolutionary Uppercut', sweep: 'Dialectical Sweep' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'The Pamphlet', 'SPECIAL_1', { startup: 12, active: 1, recovery: 20, damage: 0, projectile: proj({ name: 'The Pamphlet', color: '#f4e9c8', sprite: '/assets/liukang/sprites/special/book-sprites.png', damage: 9 }) }) },
      { motion: BF, button: 'hk', notation: 'B,F + HK', move: special('s2', 'The Scandal', 'SPECIAL_4', { startup: 8, active: 14, recovery: 18, damage: 12, selfVxActive: 6, knock: 'blowback', hitbox: { x: 4, y: 56, w: 46, h: 40 } }) },
      { motion: FF, button: 'lk', notation: 'F,F + LK', move: special('s3', 'Strasbourg Rush', 'SPECIAL_3', { startup: 6, active: 18, recovery: 20, damage: 10, selfVxActive: 3.6, hitbox: { x: 4, y: 40, w: 50, h: 40 } }) },
    ],
    finisher: { name: 'POVERTY OF STUDENT LIFE' },
  },
  bureaucrat: {
    maxHp: 130, shortName: 'BUREAUCRAT',
    normals: baseNormals({ lp: 'Procedure', hp: 'Red Tape', lk: 'Policy Kick', hk: 'Crackdown Kick', uppercut: 'Authoritarian Uppercut', sweep: 'Bureaucratic Sweep' }, 1.08),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Red Tape Shot', 'SPECIAL_1', { startup: 14, active: 1, recovery: 22, damage: 0, projectile: proj({ name: 'Red Tape', color: '#d03020', speed: 3.8, damage: 10 }) }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s2', 'Baton Rush', 'SPECIAL_3', { startup: 9, active: 12, recovery: 22, damage: 12, selfVxActive: 5, hitbox: { x: 4, y: 60, w: 50, h: 36 } }) },
      { motion: QCB, button: 'lk', notation: 'D,B + LK', move: special('s3', 'Arrest Tackle', 'SPECIAL_4', { startup: 10, active: 10, recovery: 26, damage: 14, selfVxActive: 4.6, knock: 'trip', guard: 'low', hitbox: { x: 4, y: 0, w: 50, h: 40 } }) },
    ],
    finisher: { name: 'FORM 27B/6' },
  },
  professor: {
    maxHp: 115, shortName: 'PROFESSOR',
    normals: baseNormals({ lp: 'Questionnaire', hp: 'Peer Review', lk: 'Syllabus Sweep', hk: 'Faculty Meeting', uppercut: 'Academic Uppercut', sweep: 'Professorial Sweep' }, 0.95),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Bell Curve', 'SPECIAL_1', { startup: 11, active: 1, recovery: 20, damage: 0, projectile: proj({ name: 'Bell Curve', color: '#6ad0ff', speed: 5.2, damage: 8 }) }) },
      { motion: QCB, button: 'hp', notation: 'D,B + HP', move: special('s2', 'Citation Storm', 'SPECIAL_3', { startup: 8, active: 16, recovery: 22, damage: 11, hitbox: { x: 0, y: 40, w: 60, h: 70 } }) },
      { motion: DU, button: 'hk', notation: 'D,U + HK', move: special('s3', 'Tenure Track', 'SPECIAL_4', { startup: 6, active: 10, recovery: 26, damage: 12, selfVy: 6.6, knock: 'launch', hitbox: { x: 0, y: 50, w: 44, h: 70 } }) },
    ],
    finisher: { name: 'DENIED TENURE' },
  },
  maoist: {
    maxHp: 120, shortName: 'MAOIST',
    normals: baseNormals({ lp: 'Little Red Jab', hp: 'Blind Dogma', lk: 'Struggle Session', hk: 'Rectification Kick', uppercut: 'Maoist Uppercut', sweep: 'Revolutionary Sweep' }, 1),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Red Book Throw', 'SPECIAL_1', { startup: 12, active: 1, recovery: 20, damage: 0, projectile: proj({ name: 'Little Red Book', color: '#e02a2a', speed: 5, damage: 9 }) }) },
      { motion: BF, button: 'lp', notation: 'B,F + LP', move: special('s2', 'Hat Toss', 'SPECIAL_2', { startup: 10, active: 1, recovery: 22, damage: 0, projectile: proj({ name: 'Hat', color: '#3b3b3b', speed: 3.6, damage: 10, w: 26, h: 10, spawnY: 96 }) }) },
      { motion: FF, button: 'hk', notation: 'F,F + HK', move: special('s3', 'Great Leap', 'SPECIAL_3', { startup: 6, active: 20, recovery: 18, damage: 12, selfVy: 6.8, selfVxActive: 3.4, guard: 'overhead', hitbox: { x: 0, y: 20, w: 50, h: 50 } }) },
    ],
    finisher: { name: 'SELF-CRITICISM' },
  },
  debord: {
    maxHp: 140, height: 116, shortName: 'DEBORD',
    normals: baseNormals({ lp: 'Negation Jab', hp: 'Detournement', lk: 'Image Trip', hk: 'Spectacle Kick', uppercut: 'Spectacular Uppercut', sweep: 'Situationist Sweep' }, 1.12),
    specials: [
      { motion: QCF, button: 'lp', notation: 'D,F + LP', move: special('s1', 'Projected Image', 'SPECIAL_1', { startup: 10, active: 1, recovery: 18, damage: 0, projectile: proj({ name: 'Projected Image', color: '#bfbfbf', speed: 5.6, damage: 10 }) }) },
      { motion: QCB, button: 'hk', notation: 'D,B + HK', move: special('s2', 'Society of Shadows', 'SPECIAL_3', { startup: 8, active: 14, recovery: 20, damage: 13, selfVxActive: 6.4, knock: 'blowback', hitbox: { x: 0, y: 30, w: 52, h: 70 } }) },
      { motion: BF, button: 'hp', notation: 'B,F + HP', move: special('s3', 'Total Negation', 'SPECIAL_4', { startup: 12, active: 6, recovery: 26, damage: 16, knock: 'launch', launchVy: 10, hitbox: { x: 0, y: 40, w: 60, h: 80 } }) },
    ],
    finisher: { name: 'IN GIRUM IMUS NOCTE' },
  },
};
