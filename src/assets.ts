export type ActionType =
  | 'IDLE'
  | 'WALK_FORWARD'
  | 'WALK_BACKWARD'
  | 'RUN' // Fast dash/run movement
  | 'CROUCH'
  | 'JUMP'
  | 'BLOCK'
  | 'ATTACK_LP'  // Light Punch
  | 'ATTACK_RP'  // Right Punch
  | 'ATTACK_LK'  // Light Kick
  | 'ATTACK_RK'  // Right Kick
  | 'UPPERCUT'   // Down + HP - Iconic MK uppercut
  | 'SWEEP'      // Down + LK - Leg sweep
  | 'JUMP_ATTACK_P'
  | 'JUMP_ATTACK_K'
  | 'CROUCH_ATTACK_P'
  | 'CROUCH_ATTACK_K'
  | 'THROW' // Grab/throw attack
  | 'SPECIAL_1'
  | 'SPECIAL_2'
  | 'SPECIAL_3'
  | 'SPECIAL_4'
  | 'HIT_STUN'
  | 'GRABBED'
  | 'KNOCKDOWN'
  | 'FALL' // Falling after knockdown
  | 'DIZZY'
  | 'VICTORY'
  | 'DEFEAT';

export interface MoveData {
  name: string;
  damage: number;
  meterGain: number;
  startup: number;
  active: number;
  recovery: number;
  hitStun: number;
  rangeX: number;
  rangeY: number;
  type: 'high' | 'mid' | 'low';
  knockback: number;
  isProjectile?: boolean;
  isGrab?: boolean;
  selfDamage?: number;
  hitbox?: { width: number; height: number; offsetX?: number; offsetY?: number };
  frameSpeed?: number;
  launchForce?: number;  // Upward launch velocity (for uppercuts)
  groundBounce?: boolean; // Forces knockdown on hit
}

export interface CharacterData {
  id: string;
  name: string;
  archetype: string;
  portrait?: string;
  styles?: string[];
  stats: {
    speed: number;
    power: number;
    defense: number;
  };
  meterName: string;
  comboTitles: string[];
  moves: {
    [key in ActionType]?: MoveData;
  };
  projectileOrigin?: { x: number; y: number };
  projectileSprite?: string;
  scale?: number;
}

export const CHARACTERS = {
  khayati: {
    IDLE: [
      "/assets/liukang/sprites/stance/01.png",
      "/assets/liukang/sprites/stance/02.png",
      "/assets/liukang/sprites/stance/03.png",
      "/assets/liukang/sprites/stance/04.png",
      "/assets/liukang/sprites/stance/05.png",
      "/assets/liukang/sprites/stance/06.png",
      "/assets/liukang/sprites/stance/07.png",
      "/assets/liukang/sprites/stance/08.png",
      "/assets/liukang/sprites/stance/09.png"
    ],
    WALK_FORWARD: [
      "/assets/liukang/sprites/walk/01.png",
      "/assets/liukang/sprites/walk/02.png",
      "/assets/liukang/sprites/walk/03.png",
      "/assets/liukang/sprites/walk/04.png",
      "/assets/liukang/sprites/walk/05.png",
      "/assets/liukang/sprites/walk/06.png",
      "/assets/liukang/sprites/walk/07.png",
      "/assets/liukang/sprites/walk/08.png"
    ],
    WALK_BACKWARD: [
      "/assets/liukang/sprites/walk/08.png",
      "/assets/liukang/sprites/walk/07.png",
      "/assets/liukang/sprites/walk/06.png",
      "/assets/liukang/sprites/walk/05.png",
      "/assets/liukang/sprites/walk/04.png",
      "/assets/liukang/sprites/walk/03.png",
      "/assets/liukang/sprites/walk/02.png",
      "/assets/liukang/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/liukang/sprites/run/01.png",
      "/assets/liukang/sprites/run/02.png",
      "/assets/liukang/sprites/run/03.png",
      "/assets/liukang/sprites/run/04.png",
      "/assets/liukang/sprites/run/05.png",
      "/assets/liukang/sprites/run/06.png",
      "/assets/liukang/sprites/run/07.png",
      "/assets/liukang/sprites/run/08.png",
      "/assets/liukang/sprites/run/09.png",
      "/assets/liukang/sprites/run/10.png"
    ],
    CROUCH: [
      "/assets/liukang/sprites/duckjump/d01.png",
      "/assets/liukang/sprites/duckjump/d02.png",
      "/assets/liukang/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/liukang/sprites/duckjump/f01.png",
      "/assets/liukang/sprites/duckjump/f02.png",
      "/assets/liukang/sprites/duckjump/f03.png",
      "/assets/liukang/sprites/duckjump/f04.png",
      "/assets/liukang/sprites/duckjump/f05.png",
      "/assets/liukang/sprites/duckjump/f06.png",
      "/assets/liukang/sprites/duckjump/f07.png",
      "/assets/liukang/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/liukang/sprites/punch/01.png",
      "/assets/liukang/sprites/punch/02.png",
      "/assets/liukang/sprites/punch/03.png",
      "/assets/liukang/sprites/punch/04.png"
    ],
    ATTACK_RP: [
      "/assets/liukang/sprites/punch/04.png",
      "/assets/liukang/sprites/punch/05.png",
      "/assets/liukang/sprites/punch/06.png",
      "/assets/liukang/sprites/punch/07.png",
      "/assets/liukang/sprites/punch/08.png",
      "/assets/liukang/sprites/punch/09.png"
    ],
    ATTACK_LK: [
      "/assets/liukang/sprites/kick/01.png",
      "/assets/liukang/sprites/kick/02.png",
      "/assets/liukang/sprites/kick/03.png",
      "/assets/liukang/sprites/kick/04.png",
      "/assets/liukang/sprites/kick/05.png",
      "/assets/liukang/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/liukang/sprites/kick/r01.png",
      "/assets/liukang/sprites/kick/r02.png",
      "/assets/liukang/sprites/kick/r03.png",
      "/assets/liukang/sprites/kick/r04.png",
      "/assets/liukang/sprites/kick/r05.png",
      "/assets/liukang/sprites/kick/r06.png",
      "/assets/liukang/sprites/kick/r07.png",
      "/assets/liukang/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/liukang/sprites/punch/u01.png",
      "/assets/liukang/sprites/punch/u02.png",
      "/assets/liukang/sprites/punch/u03.png",
      "/assets/liukang/sprites/punch/u04.png",
      "/assets/liukang/sprites/punch/u05.png"
    ],
    SWEEP: [
      "/assets/liukang/sprites/kick/s01.png",
      "/assets/liukang/sprites/kick/s02.png",
      "/assets/liukang/sprites/kick/s03.png",
      "/assets/liukang/sprites/kick/s04.png",
      "/assets/liukang/sprites/kick/s05.png",
      "/assets/liukang/sprites/kick/s06.png",
      "/assets/liukang/sprites/kick/s07.png",
      "/assets/liukang/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/liukang/sprites/punch/d01.png",
      "/assets/liukang/sprites/punch/d02.png",
      "/assets/liukang/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/liukang/sprites/kick/d01.png",
      "/assets/liukang/sprites/kick/d02.png",
      "/assets/liukang/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/liukang/sprites/throw/01.png",
      "/assets/liukang/sprites/throw/02.png",
      "/assets/liukang/sprites/throw/03.png",
      "/assets/liukang/sprites/throw/04.png",
      "/assets/liukang/sprites/throw/05.png",
      "/assets/liukang/sprites/throw/06.png",
      "/assets/liukang/sprites/throw/07.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/liukang/sprites/punch/a01.png",
      "/assets/liukang/sprites/punch/a02.png",
      "/assets/liukang/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/liukang/sprites/kick/a04.png",
      "/assets/liukang/sprites/kick/a05.png",
      "/assets/liukang/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/liukang/sprites/special/101.png",
      "/assets/liukang/sprites/special/102.png",
      "/assets/liukang/sprites/special/103.png"
    ],
    SPECIAL_2: [
      "/assets/liukang/sprites/special/201.png",
      "/assets/liukang/sprites/special/202.png",
      "/assets/liukang/sprites/special/203.png"
    ],
    SPECIAL_3: [
      "/assets/liukang/sprites/special/301.png",
      "/assets/liukang/sprites/special/302.png",
      "/assets/liukang/sprites/special/303.png",
      "/assets/liukang/sprites/special/304.png"
    ],
    SPECIAL_4: [
      "/assets/liukang/sprites/special/501.png",
      "/assets/liukang/sprites/special/502.png",
      "/assets/liukang/sprites/special/503.png",
      "/assets/liukang/sprites/special/504.png",
      "/assets/liukang/sprites/special/505.png"
    ],
    HIT_STUN: [
      "/assets/liukang/sprites/block/01.png",
      "/assets/liukang/sprites/block/02.png",
      "/assets/liukang/sprites/block/03.png"
    ],
    GRABBED: [
      "/assets/liukang/sprites/block/01.png",
      "/assets/liukang/sprites/block/02.png",
      "/assets/liukang/sprites/block/03.png"
    ],
    KNOCKDOWN: [
      "/assets/liukang/sprites/beinghit/s01.png",
      "/assets/liukang/sprites/beinghit/s02.png",
      "/assets/liukang/sprites/beinghit/s03.png",
      "/assets/liukang/sprites/beinghit/s04.png",
      "/assets/liukang/sprites/beinghit/s05.png",
      "/assets/liukang/sprites/beinghit/s06.png",
      "/assets/liukang/sprites/beinghit/s07.png"
    ],
    FALL: [
      "/assets/liukang/sprites/fall/f01.png",
      "/assets/liukang/sprites/fall/f02.png",
      "/assets/liukang/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/liukang/sprites/block/01.png",
      "/assets/liukang/sprites/block/02.png",
      "/assets/liukang/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/liukang/sprites/dizzy/01.png",
      "/assets/liukang/sprites/dizzy/02.png",
      "/assets/liukang/sprites/dizzy/03.png"
    ],
    VICTORY: Array.from({ length: 15 }, (_, i) => `/assets/liukang/sprites/victory/${String(i + 1).padStart(2, '0')}.png`),
    DEFEAT: Array.from({ length: 8 }, (_, i) => `/assets/liukang/sprites/fall/f${String(i + 1).padStart(2, '0')}.png`)
  },
  bureaucrat: {
    IDLE: [
      "/assets/stryker/sprites/stance/01.png",
      "/assets/stryker/sprites/stance/02.png",
      "/assets/stryker/sprites/stance/03.png",
      "/assets/stryker/sprites/stance/04.png",
      "/assets/stryker/sprites/stance/05.png",
      "/assets/stryker/sprites/stance/06.png",
      "/assets/stryker/sprites/stance/07.png"
    ],
    WALK_FORWARD: [
      "/assets/stryker/sprites/walk/01.png",
      "/assets/stryker/sprites/walk/02.png",
      "/assets/stryker/sprites/walk/03.png",
      "/assets/stryker/sprites/walk/04.png",
      "/assets/stryker/sprites/walk/05.png",
      "/assets/stryker/sprites/walk/06.png",
      "/assets/stryker/sprites/walk/07.png",
      "/assets/stryker/sprites/walk/08.png",
      "/assets/stryker/sprites/walk/09.png"
    ],
    WALK_BACKWARD: [
      "/assets/stryker/sprites/walk/09.png",
      "/assets/stryker/sprites/walk/08.png",
      "/assets/stryker/sprites/walk/07.png",
      "/assets/stryker/sprites/walk/06.png",
      "/assets/stryker/sprites/walk/05.png",
      "/assets/stryker/sprites/walk/04.png",
      "/assets/stryker/sprites/walk/03.png",
      "/assets/stryker/sprites/walk/02.png",
      "/assets/stryker/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/stryker/sprites/run/01.png",
      "/assets/stryker/sprites/run/02.png",
      "/assets/stryker/sprites/run/03.png",
      "/assets/stryker/sprites/run/04.png",
      "/assets/stryker/sprites/run/05.png",
      "/assets/stryker/sprites/run/06.png",
      "/assets/stryker/sprites/run/07.png",
      "/assets/stryker/sprites/run/08.png",
      "/assets/stryker/sprites/run/09.png",
      "/assets/stryker/sprites/run/10.png"
    ],
    CROUCH: [
      "/assets/stryker/sprites/block/d01.png",
      "/assets/stryker/sprites/block/d02.png",
      "/assets/stryker/sprites/block/d03.png"
    ],
    JUMP: [
      "/assets/stryker/sprites/duckjump/f01.png",
      "/assets/stryker/sprites/duckjump/f02.png",
      "/assets/stryker/sprites/duckjump/f03.png",
      "/assets/stryker/sprites/duckjump/f04.png",
      "/assets/stryker/sprites/duckjump/f05.png",
      "/assets/stryker/sprites/duckjump/f06.png",
      "/assets/stryker/sprites/duckjump/f07.png",
      "/assets/stryker/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/stryker/sprites/punch/01.png",
      "/assets/stryker/sprites/punch/02.png",
      "/assets/stryker/sprites/punch/03.png",
      "/assets/stryker/sprites/punch/04.png"
    ],
    ATTACK_RP: [
      "/assets/stryker/sprites/punch/04.png",
      "/assets/stryker/sprites/punch/05.png",
      "/assets/stryker/sprites/punch/06.png",
      "/assets/stryker/sprites/punch/07.png",
      "/assets/stryker/sprites/punch/08.png",
      "/assets/stryker/sprites/punch/09.png"
    ],
    ATTACK_LK: [
      "/assets/stryker/sprites/kick/01.png",
      "/assets/stryker/sprites/kick/02.png",
      "/assets/stryker/sprites/kick/03.png",
      "/assets/stryker/sprites/kick/04.png",
      "/assets/stryker/sprites/kick/05.png",
      "/assets/stryker/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/stryker/sprites/kick/r01.png",
      "/assets/stryker/sprites/kick/r02.png",
      "/assets/stryker/sprites/kick/r03.png",
      "/assets/stryker/sprites/kick/r05.png",
      "/assets/stryker/sprites/kick/r06.png",
      "/assets/stryker/sprites/kick/r07.png",
      "/assets/stryker/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/stryker/sprites/punch/u01.png",
      "/assets/stryker/sprites/punch/u02.png",
      "/assets/stryker/sprites/punch/u03.png",
      "/assets/stryker/sprites/punch/u04.png",
      "/assets/stryker/sprites/punch/u05.png"
    ],
    SWEEP: [
      "/assets/stryker/sprites/kick/s01.png",
      "/assets/stryker/sprites/kick/s02.png",
      "/assets/stryker/sprites/kick/s03.png",
      "/assets/stryker/sprites/kick/s04.png",
      "/assets/stryker/sprites/kick/s05.png",
      "/assets/stryker/sprites/kick/s06.png",
      "/assets/stryker/sprites/kick/s07.png",
      "/assets/stryker/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/stryker/sprites/punch/d01.png",
      "/assets/stryker/sprites/punch/d02.png",
      "/assets/stryker/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/stryker/sprites/kick/d01.png",
      "/assets/stryker/sprites/kick/d02.png",
      "/assets/stryker/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/stryker/sprites/throw/01.png",
      "/assets/stryker/sprites/throw/02.png",
      "/assets/stryker/sprites/throw/03.png",
      "/assets/stryker/sprites/throw/04.png",
      "/assets/stryker/sprites/throw/05.png",
      "/assets/stryker/sprites/throw/06.png",
      "/assets/stryker/sprites/throw/07.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/stryker/sprites/punch/a01.png",
      "/assets/stryker/sprites/punch/a02.png",
      "/assets/stryker/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/stryker/sprites/kick/a01.png",
      "/assets/stryker/sprites/kick/a02.png",
      "/assets/stryker/sprites/kick/a03.png",
      "/assets/stryker/sprites/kick/a04.png",
      "/assets/stryker/sprites/kick/a05.png",
      "/assets/stryker/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/stryker/sprites/special/101.png",
      "/assets/stryker/sprites/special/102.png",
      "/assets/stryker/sprites/special/103.png",
      "/assets/stryker/sprites/special/104.png",
      "/assets/stryker/sprites/special/105.png",
      "/assets/stryker/sprites/special/106.png"
    ],
    SPECIAL_2: [
      "/assets/stryker/sprites/special/201.png",
      "/assets/stryker/sprites/special/202.png",
      "/assets/stryker/sprites/special/203.png"
    ],
    SPECIAL_3: [
      "/assets/stryker/sprites/special/301.png",
      "/assets/stryker/sprites/special/302.png",
      "/assets/stryker/sprites/special/303.png",
      "/assets/stryker/sprites/special/304.png"
    ],
    SPECIAL_4: [
      "/assets/stryker/sprites/special/401.png",
      "/assets/stryker/sprites/special/402.png",
      "/assets/stryker/sprites/special/403.png",
      "/assets/stryker/sprites/special/404.png",
      "/assets/stryker/sprites/special/405.png"
    ],
    HIT_STUN: [
      "/assets/stryker/sprites/beinghit/h01.png",
      "/assets/stryker/sprites/beinghit/h02.png",
      "/assets/stryker/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/stryker/sprites/beinghit/h01.png",
      "/assets/stryker/sprites/beinghit/h02.png",
      "/assets/stryker/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/stryker/sprites/beinghit/s01.png",
      "/assets/stryker/sprites/beinghit/s02.png",
      "/assets/stryker/sprites/beinghit/s03.png",
      "/assets/stryker/sprites/beinghit/s04.png",
      "/assets/stryker/sprites/beinghit/s05.png",
      "/assets/stryker/sprites/beinghit/s06.png",
      "/assets/stryker/sprites/beinghit/s07.png"
    ],
    FALL: [
      "/assets/stryker/sprites/fall/f01.png",
      "/assets/stryker/sprites/fall/f02.png",
      "/assets/stryker/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/stryker/sprites/block/01.png",
      "/assets/stryker/sprites/block/02.png",
      "/assets/stryker/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/stryker/sprites/dizzy/01.png",
      "/assets/stryker/sprites/dizzy/02.png",
      "/assets/stryker/sprites/dizzy/03.png"
    ],
    VICTORY: Array.from({ length: 22 }, (_, i) => `/assets/stryker/sprites/victory/${String(i + 1).padStart(2, '0')}.png`),
    DEFEAT: Array.from({ length: 8 }, (_, i) => `/assets/stryker/sprites/fall/f${String(i + 1).padStart(2, '0')}.png`)
  },
  professor: {
    IDLE: [
      "/assets/shangtsung/sprites/stance/01.png",
      "/assets/shangtsung/sprites/stance/02.png",
      "/assets/shangtsung/sprites/stance/03.png",
      "/assets/shangtsung/sprites/stance/04.png",
      "/assets/shangtsung/sprites/stance/05.png",
      "/assets/shangtsung/sprites/stance/06.png",
      "/assets/shangtsung/sprites/stance/07.png",
      "/assets/shangtsung/sprites/stance/08.png",
      "/assets/shangtsung/sprites/stance/09.png"
    ],
    WALK_FORWARD: [
      "/assets/shangtsung/sprites/walk/01.png",
      "/assets/shangtsung/sprites/walk/02.png",
      "/assets/shangtsung/sprites/walk/03.png",
      "/assets/shangtsung/sprites/walk/04.png",
      "/assets/shangtsung/sprites/walk/05.png",
      "/assets/shangtsung/sprites/walk/06.png",
      "/assets/shangtsung/sprites/walk/07.png",
      "/assets/shangtsung/sprites/walk/08.png"
    ],
    WALK_BACKWARD: [
      "/assets/shangtsung/sprites/walk/08.png",
      "/assets/shangtsung/sprites/walk/07.png",
      "/assets/shangtsung/sprites/walk/06.png",
      "/assets/shangtsung/sprites/walk/05.png",
      "/assets/shangtsung/sprites/walk/04.png",
      "/assets/shangtsung/sprites/walk/03.png",
      "/assets/shangtsung/sprites/walk/02.png",
      "/assets/shangtsung/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/shangtsung/sprites/run/01.png",
      "/assets/shangtsung/sprites/run/02.png",
      "/assets/shangtsung/sprites/run/03.png",
      "/assets/shangtsung/sprites/run/04.png",
      "/assets/shangtsung/sprites/run/05.png",
      "/assets/shangtsung/sprites/run/06.png",
      "/assets/shangtsung/sprites/run/07.png",
      "/assets/shangtsung/sprites/run/08.png",
      "/assets/shangtsung/sprites/run/09.png",
      "/assets/shangtsung/sprites/run/10.png"
    ],
    CROUCH: [
      "/assets/shangtsung/sprites/block/d01.png",
      "/assets/shangtsung/sprites/block/d02.png",
      "/assets/shangtsung/sprites/block/d03.png"
    ],
    JUMP: [
      "/assets/shangtsung/sprites/duckjump/f01.png",
      "/assets/shangtsung/sprites/duckjump/f02.png",
      "/assets/shangtsung/sprites/duckjump/f03.png",
      "/assets/shangtsung/sprites/duckjump/f04.png",
      "/assets/shangtsung/sprites/duckjump/f05.png",
      "/assets/shangtsung/sprites/duckjump/f06.png",
      "/assets/shangtsung/sprites/duckjump/f07.png",
      "/assets/shangtsung/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/shangtsung/sprites/punch/01.png",
      "/assets/shangtsung/sprites/punch/02.png",
      "/assets/shangtsung/sprites/punch/03.png",
      "/assets/shangtsung/sprites/punch/04.png"
    ],
    ATTACK_RP: [
      "/assets/shangtsung/sprites/punch/04.png",
      "/assets/shangtsung/sprites/punch/05.png",
      "/assets/shangtsung/sprites/punch/06.png",
      "/assets/shangtsung/sprites/punch/07.png",
      "/assets/shangtsung/sprites/punch/08.png",
      "/assets/shangtsung/sprites/punch/09.png"
    ],
    ATTACK_LK: [
      "/assets/shangtsung/sprites/kick/01.png",
      "/assets/shangtsung/sprites/kick/02.png",
      "/assets/shangtsung/sprites/kick/03.png",
      "/assets/shangtsung/sprites/kick/04.png",
      "/assets/shangtsung/sprites/kick/05.png",
      "/assets/shangtsung/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/shangtsung/sprites/kick/r01.png",
      "/assets/shangtsung/sprites/kick/r02.png",
      "/assets/shangtsung/sprites/kick/r03.png",
      "/assets/shangtsung/sprites/kick/r04.png",
      "/assets/shangtsung/sprites/kick/r05.png",
      "/assets/shangtsung/sprites/kick/r06.png",
      "/assets/shangtsung/sprites/kick/r07.png",
      "/assets/shangtsung/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/shangtsung/sprites/punch/u01.png",
      "/assets/shangtsung/sprites/punch/u02.png",
      "/assets/shangtsung/sprites/punch/u03.png",
      "/assets/shangtsung/sprites/punch/u05.png",
      "/assets/shangtsung/sprites/punch/u06.png"
    ],
    SWEEP: [
      "/assets/shangtsung/sprites/kick/s01.png",
      "/assets/shangtsung/sprites/kick/s02.png",
      "/assets/shangtsung/sprites/kick/s03.png",
      "/assets/shangtsung/sprites/kick/s04.png",
      "/assets/shangtsung/sprites/kick/s05.png",
      "/assets/shangtsung/sprites/kick/s06.png",
      "/assets/shangtsung/sprites/kick/s07.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/shangtsung/sprites/punch/d01.png",
      "/assets/shangtsung/sprites/punch/d02.png",
      "/assets/shangtsung/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/shangtsung/sprites/kick/d01.png",
      "/assets/shangtsung/sprites/kick/d02.png",
      "/assets/shangtsung/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/shangtsung/sprites/throw/01.png",
      "/assets/shangtsung/sprites/throw/02.png",
      "/assets/shangtsung/sprites/throw/03.png",
      "/assets/shangtsung/sprites/throw/04.png",
      "/assets/shangtsung/sprites/throw/05.png",
      "/assets/shangtsung/sprites/throw/06.png",
      "/assets/shangtsung/sprites/throw/07.png",
      "/assets/shangtsung/sprites/throw/08.png",
      "/assets/shangtsung/sprites/throw/09.png",
      "/assets/shangtsung/sprites/throw/10.png",
      "/assets/shangtsung/sprites/throw/11.png",
      "/assets/shangtsung/sprites/throw/12.png",
      "/assets/shangtsung/sprites/throw/13.png",
      "/assets/shangtsung/sprites/throw/14.png",
      "/assets/shangtsung/sprites/throw/15.png",
      "/assets/shangtsung/sprites/throw/16.png",
      "/assets/shangtsung/sprites/throw/17.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/shangtsung/sprites/punch/a01.png",
      "/assets/shangtsung/sprites/punch/a02.png",
      "/assets/shangtsung/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/shangtsung/sprites/kick/a01.png",
      "/assets/shangtsung/sprites/kick/a02.png",
      "/assets/shangtsung/sprites/kick/a03.png",
      "/assets/shangtsung/sprites/kick/a04.png",
      "/assets/shangtsung/sprites/kick/a05.png",
      "/assets/shangtsung/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/shangtsung/sprites/special/101.png",
      "/assets/shangtsung/sprites/special/102.png",
      "/assets/shangtsung/sprites/special/103.png",
      "/assets/shangtsung/sprites/special/104.png",
      "/assets/shangtsung/sprites/special/105.png",
      "/assets/shangtsung/sprites/special/106.png"
    ],
    SPECIAL_2: [
      "/assets/shangtsung/sprites/special/201.png",
      "/assets/shangtsung/sprites/special/202.png",
      "/assets/shangtsung/sprites/special/203.png"
    ],
    SPECIAL_3: [
      "/assets/shangtsung/sprites/special/201.png",
      "/assets/shangtsung/sprites/special/202.png",
      "/assets/shangtsung/sprites/special/203.png",
      "/assets/shangtsung/sprites/special/204.png",
      "/assets/shangtsung/sprites/special/205.png",
      "/assets/shangtsung/sprites/special/206.png",
      "/assets/shangtsung/sprites/special/207.png"
    ],
    SPECIAL_4: [
      "/assets/shangtsung/sprites/special/101.png",
      "/assets/shangtsung/sprites/special/102.png",
      "/assets/shangtsung/sprites/special/103.png",
      "/assets/shangtsung/sprites/special/104.png"
    ],
    HIT_STUN: [
      "/assets/shangtsung/sprites/beinghit/h01.png",
      "/assets/shangtsung/sprites/beinghit/h02.png",
      "/assets/shangtsung/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/shangtsung/sprites/beinghit/h01.png",
      "/assets/shangtsung/sprites/beinghit/h02.png",
      "/assets/shangtsung/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/shangtsung/sprites/beinghit/s01.png",
      "/assets/shangtsung/sprites/beinghit/s02.png",
      "/assets/shangtsung/sprites/beinghit/s03.png",
      "/assets/shangtsung/sprites/beinghit/s04.png",
      "/assets/shangtsung/sprites/beinghit/s05.png",
      "/assets/shangtsung/sprites/beinghit/s06.png",
      "/assets/shangtsung/sprites/beinghit/s07.png",
      "/assets/shangtsung/sprites/beinghit/s08.png",
      "/assets/shangtsung/sprites/beinghit/s09.png"
    ],
    FALL: [
      "/assets/shangtsung/sprites/fall/f01.png",
      "/assets/shangtsung/sprites/fall/f02.png",
      "/assets/shangtsung/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/shangtsung/sprites/block/01.png",
      "/assets/shangtsung/sprites/block/02.png",
      "/assets/shangtsung/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/shangtsung/sprites/dizzy/01.png",
      "/assets/shangtsung/sprites/dizzy/02.png",
      "/assets/shangtsung/sprites/dizzy/03.png"
    ],
    VICTORY: Array.from({ length: 16 }, (_, i) => `/assets/shangtsung/sprites/victory/${String(i + 1).padStart(2, '0')}.png`),
    DEFEAT: Array.from({ length: 9 }, (_, i) => `/assets/shangtsung/sprites/fall/f${String(i + 1).padStart(2, '0')}.png`)
  },
  maoist: {
    IDLE: [
      "/assets/kunglao/sprites/stance/01.gif",
      "/assets/kunglao/sprites/stance/02.gif",
      "/assets/kunglao/sprites/stance/03.gif",
      "/assets/kunglao/sprites/stance/04.gif",
      "/assets/kunglao/sprites/stance/05.gif",
      "/assets/kunglao/sprites/stance/06.gif",
      "/assets/kunglao/sprites/stance/07.gif",
      "/assets/kunglao/sprites/stance/08.gif",
      "/assets/kunglao/sprites/stance/09.gif"
    ],
    WALK_FORWARD: [
      "/assets/kunglao/sprites/walk/01.gif",
      "/assets/kunglao/sprites/walk/02.gif",
      "/assets/kunglao/sprites/walk/03.gif",
      "/assets/kunglao/sprites/walk/04.gif",
      "/assets/kunglao/sprites/walk/05.gif",
      "/assets/kunglao/sprites/walk/06.gif",
      "/assets/kunglao/sprites/walk/07.gif",
      "/assets/kunglao/sprites/walk/08.gif",
      "/assets/kunglao/sprites/walk/09.gif"
    ],
    WALK_BACKWARD: [
      "/assets/kunglao/sprites/walk/09.gif",
      "/assets/kunglao/sprites/walk/08.gif",
      "/assets/kunglao/sprites/walk/07.gif",
      "/assets/kunglao/sprites/walk/06.gif",
      "/assets/kunglao/sprites/walk/05.gif",
      "/assets/kunglao/sprites/walk/04.gif",
      "/assets/kunglao/sprites/walk/03.gif",
      "/assets/kunglao/sprites/walk/02.gif",
      "/assets/kunglao/sprites/walk/01.gif"
    ],
    RUN: [
      "/assets/kunglao/sprites/run/01.gif",
      "/assets/kunglao/sprites/run/02.gif",
      "/assets/kunglao/sprites/run/03.gif",
      "/assets/kunglao/sprites/run/04.gif",
      "/assets/kunglao/sprites/run/05.gif",
      "/assets/kunglao/sprites/run/06.gif",
      "/assets/kunglao/sprites/run/07.gif",
      "/assets/kunglao/sprites/run/08.gif",
      "/assets/kunglao/sprites/run/09.gif",
      "/assets/kunglao/sprites/run/10.gif"
    ],
    CROUCH: [
      "/assets/kunglao/sprites/block/d01.gif",
      "/assets/kunglao/sprites/block/d02.gif",
      "/assets/kunglao/sprites/block/d03.gif"
    ],
    JUMP: [
      "/assets/kunglao/sprites/duckjump/f01.gif",
      "/assets/kunglao/sprites/duckjump/f02.gif",
      "/assets/kunglao/sprites/duckjump/f03.gif",
      "/assets/kunglao/sprites/duckjump/f04.png",
      "/assets/kunglao/sprites/duckjump/f05.png",
      "/assets/kunglao/sprites/duckjump/f06.png",
      "/assets/kunglao/sprites/duckjump/f07.png",
      "/assets/kunglao/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/kunglao/sprites/punch/01.gif",
      "/assets/kunglao/sprites/punch/02.gif",
      "/assets/kunglao/sprites/punch/03.gif",
      "/assets/kunglao/sprites/punch/04.gif"
    ],
    ATTACK_RP: [
      "/assets/kunglao/sprites/punch/04.gif",
      "/assets/kunglao/sprites/punch/05.gif",
      "/assets/kunglao/sprites/punch/06.gif",
      "/assets/kunglao/sprites/punch/07.gif",
      "/assets/kunglao/sprites/punch/08.gif",
      "/assets/kunglao/sprites/punch/09.gif"
    ],
    ATTACK_LK: [
      "/assets/kunglao/sprites/kick/01.gif",
      "/assets/kunglao/sprites/kick/02.gif",
      "/assets/kunglao/sprites/kick/03.gif",
      "/assets/kunglao/sprites/kick/04.gif",
      "/assets/kunglao/sprites/kick/05.gif",
      "/assets/kunglao/sprites/kick/06.gif",
      "/assets/kunglao/sprites/kick/07.gif",
      "/assets/kunglao/sprites/kick/08.gif"
    ],
    ATTACK_RK: [
      "/assets/kunglao/sprites/kick/r01.gif",
      "/assets/kunglao/sprites/kick/r02.gif",
      "/assets/kunglao/sprites/kick/r03.gif",
      "/assets/kunglao/sprites/kick/r04.gif",
      "/assets/kunglao/sprites/kick/r05.gif",
      "/assets/kunglao/sprites/kick/r06.gif",
      "/assets/kunglao/sprites/kick/r07.gif",
      "/assets/kunglao/sprites/kick/r08.gif"
    ],
    UPPERCUT: [
      "/assets/kunglao/sprites/punch/u01.gif",
      "/assets/kunglao/sprites/punch/u02.gif",
      "/assets/kunglao/sprites/punch/u03.gif",
      "/assets/kunglao/sprites/punch/u04.gif",
      "/assets/kunglao/sprites/punch/u05.gif"
    ],
    SWEEP: [
      "/assets/kunglao/sprites/kick/s01.gif",
      "/assets/kunglao/sprites/kick/s02.gif",
      "/assets/kunglao/sprites/kick/s03.gif",
      "/assets/kunglao/sprites/kick/s04.gif",
      "/assets/kunglao/sprites/kick/s05.gif",
      "/assets/kunglao/sprites/kick/s06.png",
      "/assets/kunglao/sprites/kick/s07.png",
      "/assets/kunglao/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/kunglao/sprites/punch/d01.gif",
      "/assets/kunglao/sprites/punch/d02.gif",
      "/assets/kunglao/sprites/punch/d03.gif",
      "/assets/kunglao/sprites/punch/d04.gif"
    ],
    THROW: [
      "/assets/kunglao/sprites/throw/01.png",
      "/assets/kunglao/sprites/throw/02.png",
      "/assets/kunglao/sprites/throw/03.png",
      "/assets/kunglao/sprites/throw/04.png",
      "/assets/kunglao/sprites/throw/05.png",
      "/assets/kunglao/sprites/throw/06.png",
      "/assets/kunglao/sprites/throw/07.png",
      "/assets/kunglao/sprites/throw/08.png",
      "/assets/kunglao/sprites/throw/09.png",
      "/assets/kunglao/sprites/throw/10.png",
      "/assets/kunglao/sprites/throw/11.png",
      "/assets/kunglao/sprites/throw/12.png",
      "/assets/kunglao/sprites/throw/13.png",
      "/assets/kunglao/sprites/throw/14.png",
      "/assets/kunglao/sprites/throw/15.png",
      "/assets/kunglao/sprites/throw/16.png",
      "/assets/kunglao/sprites/throw/17.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/kunglao/sprites/kick/d01.gif",
      "/assets/kunglao/sprites/kick/d02.gif",
      "/assets/kunglao/sprites/kick/d03.gif",
      "/assets/kunglao/sprites/kick/d06.gif"
    ],
    JUMP_ATTACK_P: [
      "/assets/kunglao/sprites/punch/a01.gif",
      "/assets/kunglao/sprites/punch/a02.gif",
      "/assets/kunglao/sprites/punch/a03.gif"
    ],
    JUMP_ATTACK_K: [
      "/assets/kunglao/sprites/kick/a01.gif",
      "/assets/kunglao/sprites/kick/a02.gif",
      "/assets/kunglao/sprites/kick/a03.gif",
      "/assets/kunglao/sprites/kick/a04.png",
      "/assets/kunglao/sprites/kick/a05.png",
      "/assets/kunglao/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/kunglao/sprites/special/101.gif",
      "/assets/kunglao/sprites/special/102.gif",
      "/assets/kunglao/sprites/special/103.gif"
    ],
    SPECIAL_2: [
      "/assets/kunglao/sprites/special/201.png",
      "/assets/kunglao/sprites/special/202.png",
      "/assets/kunglao/sprites/special/203.png"
    ],
    SPECIAL_3: [
      "/assets/kunglao/sprites/special/301.png",
      "/assets/kunglao/sprites/special/302.png",
      "/assets/kunglao/sprites/special/303.png",
      "/assets/kunglao/sprites/special/304.png"
    ],
    SPECIAL_4: [
      "/assets/kunglao/sprites/special/201.png",
      "/assets/kunglao/sprites/special/202.png",
      "/assets/kunglao/sprites/special/203.png",
      "/assets/kunglao/sprites/special/204.png"
    ],
    HIT_STUN: [
      "/assets/kunglao/sprites/beinghit/h01.png",
      "/assets/kunglao/sprites/beinghit/h02.png",
      "/assets/kunglao/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/kunglao/sprites/beinghit/h01.png",
      "/assets/kunglao/sprites/beinghit/h02.png",
      "/assets/kunglao/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/kunglao/sprites/beinghit/s01.gif",
      "/assets/kunglao/sprites/beinghit/s02.gif",
      "/assets/kunglao/sprites/beinghit/s03.gif",
      "/assets/kunglao/sprites/beinghit/s04.gif",
      "/assets/kunglao/sprites/beinghit/s05.gif",
      "/assets/kunglao/sprites/beinghit/s06.gif",
      "/assets/kunglao/sprites/beinghit/s07.gif",
      "/assets/kunglao/sprites/beinghit/s08.gif"
    ],
    BLOCK: [
      "/assets/kunglao/sprites/block/01.gif",
      "/assets/kunglao/sprites/block/02.gif",
      "/assets/kunglao/sprites/block/03.gif"
    ],
    DIZZY: [
      "/assets/kunglao/sprites/dizzy/01.gif",
      "/assets/kunglao/sprites/dizzy/02.gif",
      "/assets/kunglao/sprites/dizzy/03.gif"
    ],
    VICTORY: "/assets/kunglao/sprites/victory/a1.gif",
    DEFEAT: [
      "/assets/kunglao/sprites/fall/f01.gif",
      "/assets/kunglao/sprites/fall/f02.gif",
      "/assets/kunglao/sprites/fall/f03.gif",
      "/assets/kunglao/sprites/fall/f04.gif",
      "/assets/kunglao/sprites/fall/f05.gif",
      "/assets/kunglao/sprites/fall/f06.gif",
      "/assets/kunglao/sprites/fall/f07.gif",
      "/assets/kunglao/sprites/fall/f08.gif"
    ]
  },
  debord: {
    IDLE: "/assets/noobsaibot/sprites/stance/a1.gif",
    WALK_FORWARD: "/assets/noobsaibot/sprites/walk/a1.gif",
    WALK_BACKWARD: "/assets/noobsaibot/sprites/walk/a1.gif",
    CROUCH: [
      "/assets/noobsaibot/sprites/duckjump/d01.png",
      "/assets/noobsaibot/sprites/duckjump/d02.png",
      "/assets/noobsaibot/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/noobsaibot/sprites/duckjump/f01.png",
      "/assets/noobsaibot/sprites/duckjump/f02.png",
      "/assets/noobsaibot/sprites/duckjump/f03.png",
      "/assets/noobsaibot/sprites/duckjump/f04.png",
      "/assets/noobsaibot/sprites/duckjump/f05.png",
      "/assets/noobsaibot/sprites/duckjump/f06.png",
      "/assets/noobsaibot/sprites/duckjump/f07.png"
    ],
    ATTACK_LP: [
      "/assets/noobsaibot/sprites/punch/06.png",
      "/assets/noobsaibot/sprites/punch/13.png"
    ],
    ATTACK_RP: [
      "/assets/noobsaibot/sprites/punch/06.png",
      "/assets/noobsaibot/sprites/punch/u05.png",
      "/assets/noobsaibot/sprites/punch/13.png"
    ],
    ATTACK_LK: [
      "/assets/noobsaibot/sprites/kick/06.png",
      "/assets/noobsaibot/sprites/kick/12.png"
    ],
    ATTACK_RK: [
      "/assets/noobsaibot/sprites/kick/06.png",
      "/assets/noobsaibot/sprites/kick/12.png",
      "/assets/noobsaibot/sprites/kick/12.png"
    ],
    UPPERCUT: [
      "/assets/noobsaibot/sprites/punch/u01.png",
      "/assets/noobsaibot/sprites/punch/u02.png",
      "/assets/noobsaibot/sprites/punch/u03.png",
      "/assets/noobsaibot/sprites/punch/u04.png",
      "/assets/noobsaibot/sprites/punch/u05.png",
      "/assets/noobsaibot/sprites/punch/u06.png"
    ],
    SWEEP: [
      "/assets/noobsaibot/sprites/kick/s01.png",
      "/assets/noobsaibot/sprites/kick/s02.png",
      "/assets/noobsaibot/sprites/kick/s03.png",
      "/assets/noobsaibot/sprites/kick/s04.png",
      "/assets/noobsaibot/sprites/kick/s05.png",
      "/assets/noobsaibot/sprites/kick/s06.png",
      "/assets/noobsaibot/sprites/kick/s07.png"
    ],
    CROUCH_ATTACK_P: "/assets/noobsaibot/sprites/punch/06.png",
    CROUCH_ATTACK_K: [
      "/assets/noobsaibot/sprites/kick/d01.png",
      "/assets/noobsaibot/sprites/kick/d02.png",
      "/assets/noobsaibot/sprites/kick/d03.png",
      "/assets/noobsaibot/sprites/kick/d04.png",
      "/assets/noobsaibot/sprites/kick/d05.png",
      "/assets/noobsaibot/sprites/kick/d06.png",
      "/assets/noobsaibot/sprites/kick/d07.png",
      "/assets/noobsaibot/sprites/kick/d08.png"
    ],
    JUMP_ATTACK_P: "/assets/noobsaibot/sprites/punch/u05.png",
    JUMP_ATTACK_K: "/assets/noobsaibot/sprites/kick/06.png",
    SPECIAL_1: "/assets/noobsaibot/sprites/special/103.png",
    SPECIAL_2: "/assets/noobsaibot/sprites/punch/u05.png",
    SPECIAL_3: [
      "/assets/noobsaibot/sprites/special/301.png",
      "/assets/noobsaibot/sprites/special/302.png",
      "/assets/noobsaibot/sprites/special/303.png"
    ],
    SPECIAL_4: [
      "/assets/noobsaibot/sprites/special/401.png",
      "/assets/noobsaibot/sprites/special/402.png",
      "/assets/noobsaibot/sprites/special/403.png"
    ],
    HIT_STUN: "/assets/noobsaibot/sprites/block/03.png",
    GRABBED: "/assets/noobsaibot/sprites/block/03.png",
    KNOCKDOWN: "/assets/noobsaibot/sprites/dizzy/01.png",
    BLOCK: "/assets/noobsaibot/sprites/block/03.png",
    DIZZY: "/assets/noobsaibot/sprites/dizzy/01.png",
    VICTORY: Array.from({ length: 10 }, (_, i) => `/assets/noobsaibot/sprites/victory/${String(i + 1).padStart(2, '0')}.png`),
    DEFEAT: Array.from({ length: 7 }, (_, i) => `/assets/noobsaibot/sprites/fall/f${String(i + 1).padStart(2, '0')}.png`)
  },
  crs: {
    IDLE: [
      "/assets/sektor/sprites/stance/01.gif",
      "/assets/sektor/sprites/stance/02.gif",
      "/assets/sektor/sprites/stance/03.gif",
      "/assets/sektor/sprites/stance/04.gif",
      "/assets/sektor/sprites/stance/05.gif",
      "/assets/sektor/sprites/stance/06.gif",
      "/assets/sektor/sprites/stance/07.gif",
      "/assets/sektor/sprites/stance/08.gif",
      "/assets/sektor/sprites/stance/09.gif"
    ],
    WALK_FORWARD: [
      "/assets/sektor/sprites/walk/01.gif",
      "/assets/sektor/sprites/walk/02.gif",
      "/assets/sektor/sprites/walk/03.gif",
      "/assets/sektor/sprites/walk/04.gif",
      "/assets/sektor/sprites/walk/05.gif",
      "/assets/sektor/sprites/walk/06.gif",
      "/assets/sektor/sprites/walk/07.gif",
      "/assets/sektor/sprites/walk/08.gif",
      "/assets/sektor/sprites/walk/09.gif"
    ],
    WALK_BACKWARD: [
      "/assets/sektor/sprites/walk/09.gif",
      "/assets/sektor/sprites/walk/08.gif",
      "/assets/sektor/sprites/walk/07.gif",
      "/assets/sektor/sprites/walk/06.gif",
      "/assets/sektor/sprites/walk/05.gif",
      "/assets/sektor/sprites/walk/04.gif",
      "/assets/sektor/sprites/walk/03.gif",
      "/assets/sektor/sprites/walk/02.gif",
      "/assets/sektor/sprites/walk/01.gif"
    ],
    RUN: [
      "/assets/sektor/sprites/run/01.gif",
      "/assets/sektor/sprites/run/02.gif",
      "/assets/sektor/sprites/run/03.gif",
      "/assets/sektor/sprites/run/04.gif",
      "/assets/sektor/sprites/run/05.gif",
      "/assets/sektor/sprites/run/06.gif",
      "/assets/sektor/sprites/run/07.gif",
      "/assets/sektor/sprites/run/08.gif",
      "/assets/sektor/sprites/run/09.gif",
      "/assets/sektor/sprites/run/10.gif",
      "/assets/sektor/sprites/run/11.gif",
      "/assets/sektor/sprites/run/12.gif"
    ],
    CROUCH: [
      "/assets/sektor/sprites/duckjump/d01.gif",
      "/assets/sektor/sprites/duckjump/d02.gif",
      "/assets/sektor/sprites/duckjump/d03.gif"
    ],
    JUMP: [
      "/assets/sektor/sprites/duckjump/f01.gif",
      "/assets/sektor/sprites/duckjump/f02.gif",
      "/assets/sektor/sprites/duckjump/f03.gif",
      "/assets/sektor/sprites/duckjump/f04.gif",
      "/assets/sektor/sprites/duckjump/f05.gif",
      "/assets/sektor/sprites/duckjump/f06.gif",
      "/assets/sektor/sprites/duckjump/f07.gif",
      "/assets/sektor/sprites/duckjump/f08.gif"
    ],
    ATTACK_LP: [
      "/assets/sektor/sprites/punch/01.gif",
      "/assets/sektor/sprites/punch/02.gif",
      "/assets/sektor/sprites/punch/03.gif",
      "/assets/sektor/sprites/punch/04.gif"
    ],
    ATTACK_RP: [
      "/assets/sektor/sprites/punch/04.gif",
      "/assets/sektor/sprites/punch/05.gif",
      "/assets/sektor/sprites/punch/06.gif",
      "/assets/sektor/sprites/punch/07.gif",
      "/assets/sektor/sprites/punch/08.gif",
      "/assets/sektor/sprites/punch/09.gif"
    ],
    ATTACK_LK: [
      "/assets/sektor/sprites/kick/01.gif",
      "/assets/sektor/sprites/kick/02.gif",
      "/assets/sektor/sprites/kick/03.gif",
      "/assets/sektor/sprites/kick/04.gif",
      "/assets/sektor/sprites/kick/05.gif",
      "/assets/sektor/sprites/kick/06.gif"
    ],
    ATTACK_RK: [
      "/assets/sektor/sprites/kick/r01.gif",
      "/assets/sektor/sprites/kick/r02.gif",
      "/assets/sektor/sprites/kick/r03.gif",
      "/assets/sektor/sprites/kick/r04.gif",
      "/assets/sektor/sprites/kick/r05.gif",
      "/assets/sektor/sprites/kick/r06.gif",
      "/assets/sektor/sprites/kick/r07.gif",
      "/assets/sektor/sprites/kick/r08.gif"
    ],
    UPPERCUT: [
      "/assets/sektor/sprites/punch/u01.gif",
      "/assets/sektor/sprites/punch/u02.gif",
      "/assets/sektor/sprites/punch/u03.gif",
      "/assets/sektor/sprites/punch/u04.gif",
      "/assets/sektor/sprites/punch/u05.gif"
    ],
    SWEEP: [
      "/assets/sektor/sprites/kick/s01.gif",
      "/assets/sektor/sprites/kick/s02.gif",
      "/assets/sektor/sprites/kick/s03.gif",
      "/assets/sektor/sprites/kick/s04.gif",
      "/assets/sektor/sprites/kick/s05.gif",
      "/assets/sektor/sprites/kick/s06.gif",
      "/assets/sektor/sprites/kick/s07.gif",
      "/assets/sektor/sprites/kick/s08.gif"
    ],
    CROUCH_ATTACK_P: [
      "/assets/sektor/sprites/punch/d01.gif",
      "/assets/sektor/sprites/punch/d02.gif",
      "/assets/sektor/sprites/punch/d03.gif"
    ],
    CROUCH_ATTACK_K: [
      "/assets/sektor/sprites/kick/d01.gif",
      "/assets/sektor/sprites/kick/d02.gif",
      "/assets/sektor/sprites/kick/d03.gif"
    ],
    THROW: [
      "/assets/sektor/sprites/throw/03.gif",
      "/assets/sektor/sprites/throw/04.gif",
      "/assets/sektor/sprites/throw/05.gif",
      "/assets/sektor/sprites/throw/06.gif",
      "/assets/sektor/sprites/throw/07.gif",
      "/assets/sektor/sprites/throw/08.gif",
      "/assets/sektor/sprites/throw/09.gif",
      "/assets/sektor/sprites/throw/10.gif",
      "/assets/sektor/sprites/throw/11.gif",
      "/assets/sektor/sprites/throw/12.gif",
      "/assets/sektor/sprites/throw/13.gif",
      "/assets/sektor/sprites/throw/14.gif",
      "/assets/sektor/sprites/throw/15.gif",
      "/assets/sektor/sprites/throw/16.gif",
      "/assets/sektor/sprites/throw/17.gif",
      "/assets/sektor/sprites/throw/18.gif"
    ],
    JUMP_ATTACK_P: [
      "/assets/sektor/sprites/punch/a01.gif",
      "/assets/sektor/sprites/punch/a02.gif",
      "/assets/sektor/sprites/punch/a03.gif"
    ],
    JUMP_ATTACK_K: [
      "/assets/sektor/sprites/kick/a04.gif",
      "/assets/sektor/sprites/kick/a05.gif",
      "/assets/sektor/sprites/kick/a06.gif"
    ],
    SPECIAL_1: [
      "/assets/sektor/sprites/special/101.gif",
      "/assets/sektor/sprites/special/102.gif"
    ],
    SPECIAL_2: [
      "/assets/sektor/sprites/special/a101.png",
      "/assets/sektor/sprites/special/a102.png",
      "/assets/sektor/sprites/special/a103.png"
    ],
    SPECIAL_3: [
      "/assets/sektor/sprites/punch/10.gif",
      "/assets/sektor/sprites/punch/11.gif",
      "/assets/sektor/sprites/punch/12.gif",
      "/assets/sektor/sprites/punch/13.gif"
    ],
    SPECIAL_4: [
      "/assets/sektor/sprites/special/201.png",
      "/assets/sektor/sprites/special/202.gif",
      "/assets/sektor/sprites/special/203.gif",
      "/assets/sektor/sprites/special/204.gif"
    ],
    HIT_STUN: [
      "/assets/sektor/sprites/beinghit/h01.gif",
      "/assets/sektor/sprites/beinghit/h02.gif",
      "/assets/sektor/sprites/beinghit/h03.gif"
    ],
    GRABBED: [
      "/assets/sektor/sprites/beinghit/h01.gif",
      "/assets/sektor/sprites/beinghit/h02.gif",
      "/assets/sektor/sprites/beinghit/h03.gif"
    ],
    KNOCKDOWN: [
      "/assets/sektor/sprites/fall/h06.gif"
    ],
    FALL: [
      "/assets/sektor/sprites/fall/f01.gif",
      "/assets/sektor/sprites/fall/f02.gif",
      "/assets/sektor/sprites/fall/f03.gif"
    ],
    BLOCK: [
      "/assets/sektor/sprites/block/01.gif",
      "/assets/sektor/sprites/block/02.gif",
      "/assets/sektor/sprites/block/03.gif"
    ],
    DIZZY: [
      "/assets/sektor/sprites/dizzy/01.gif",
      "/assets/sektor/sprites/dizzy/02.gif",
      "/assets/sektor/sprites/dizzy/03.gif"
    ],
    VICTORY: [
      "/assets/sektor/sprites/victory/01.gif",
      "/assets/sektor/sprites/victory/02.gif",
      "/assets/sektor/sprites/victory/03.gif",
      "/assets/sektor/sprites/victory/04.gif",
      "/assets/sektor/sprites/victory/05.gif",
      "/assets/sektor/sprites/victory/06.gif",
      "/assets/sektor/sprites/victory/a01.png",
      "/assets/sektor/sprites/victory/a02.png",
      "/assets/sektor/sprites/victory/a03.png",
      "/assets/sektor/sprites/victory/a04.png",
      "/assets/sektor/sprites/victory/a05.png",
      "/assets/sektor/sprites/victory/a06.png"
    ],
    DEFEAT: [
      "/assets/sektor/sprites/fall/f01.gif",
      "/assets/sektor/sprites/fall/f02.gif",
      "/assets/sektor/sprites/fall/f03.gif",
      "/assets/sektor/sprites/fall/f04.gif",
      "/assets/sektor/sprites/fall/f05.gif",
      "/assets/sektor/sprites/fall/f06.gif",
      "/assets/sektor/sprites/fall/f07.gif"
    ]
  },
  breton: {
    IDLE: [
      "/assets/jax/sprites/stance/01.gif",
      "/assets/jax/sprites/stance/02.gif",
      "/assets/jax/sprites/stance/03.gif",
      "/assets/jax/sprites/stance/04.gif",
      "/assets/jax/sprites/stance/05.gif",
      "/assets/jax/sprites/stance/06.gif",
      "/assets/jax/sprites/stance/07.gif",
      "/assets/jax/sprites/stance/08.gif"
    ],
    WALK_FORWARD: [
      "/assets/jax/sprites/walk/01.gif",
      "/assets/jax/sprites/walk/02.gif",
      "/assets/jax/sprites/walk/03.gif",
      "/assets/jax/sprites/walk/04.gif",
      "/assets/jax/sprites/walk/05.gif",
      "/assets/jax/sprites/walk/06.gif",
      "/assets/jax/sprites/walk/07.gif",
      "/assets/jax/sprites/walk/08.gif",
      "/assets/jax/sprites/walk/09.gif"
    ],
    WALK_BACKWARD: [
      "/assets/jax/sprites/walk/09.gif",
      "/assets/jax/sprites/walk/08.gif",
      "/assets/jax/sprites/walk/07.gif",
      "/assets/jax/sprites/walk/06.gif",
      "/assets/jax/sprites/walk/05.gif",
      "/assets/jax/sprites/walk/04.gif",
      "/assets/jax/sprites/walk/03.gif",
      "/assets/jax/sprites/walk/02.gif",
      "/assets/jax/sprites/walk/01.gif"
    ],
    RUN: [
      "/assets/jax/sprites/run/01.gif",
      "/assets/jax/sprites/run/02.gif",
      "/assets/jax/sprites/run/03.gif",
      "/assets/jax/sprites/run/04.gif",
      "/assets/jax/sprites/run/05.gif",
      "/assets/jax/sprites/run/06.gif",
      "/assets/jax/sprites/run/07.gif",
      "/assets/jax/sprites/run/08.gif",
      "/assets/jax/sprites/run/09.gif",
      "/assets/jax/sprites/run/10.gif",
      "/assets/jax/sprites/run/11.gif",
      "/assets/jax/sprites/run/12.gif"
    ],
    CROUCH: [
      "/assets/jax/sprites/duckjump/d01.gif",
      "/assets/jax/sprites/duckjump/d02.gif",
      "/assets/jax/sprites/duckjump/d03.gif"
    ],
    JUMP: [
      "/assets/jax/sprites/duckjump/f01.gif",
      "/assets/jax/sprites/duckjump/f02.gif",
      "/assets/jax/sprites/duckjump/f03.gif",
      "/assets/jax/sprites/duckjump/f04.gif",
      "/assets/jax/sprites/duckjump/f05.gif",
      "/assets/jax/sprites/duckjump/f06.gif",
      "/assets/jax/sprites/duckjump/f07.gif",
      "/assets/jax/sprites/duckjump/f08.gif"
    ],
    ATTACK_LP: [
      "/assets/jax/sprites/punch/01.gif",
      "/assets/jax/sprites/punch/02.gif",
      "/assets/jax/sprites/punch/03.gif"
    ],
    ATTACK_RP: [
      "/assets/jax/sprites/punch/04.gif",
      "/assets/jax/sprites/punch/05.gif",
      "/assets/jax/sprites/punch/06.gif",
      "/assets/jax/sprites/punch/07.gif"
    ],
    ATTACK_LK: [
      "/assets/jax/sprites/kick/01.gif",
      "/assets/jax/sprites/kick/02.gif",
      "/assets/jax/sprites/kick/03.gif",
      "/assets/jax/sprites/kick/04.gif",
      "/assets/jax/sprites/kick/05.gif",
      "/assets/jax/sprites/kick/06.gif",
      "/assets/jax/sprites/kick/07.gif"
    ],
    ATTACK_RK: [
      "/assets/jax/sprites/kick/r01.gif",
      "/assets/jax/sprites/kick/r02.gif",
      "/assets/jax/sprites/kick/r03.gif",
      "/assets/jax/sprites/kick/r04.gif",
      "/assets/jax/sprites/kick/r05.gif",
      "/assets/jax/sprites/kick/r06.gif",
      "/assets/jax/sprites/kick/r07.gif"
    ],
    UPPERCUT: [
      "/assets/jax/sprites/punch/u01.gif",
      "/assets/jax/sprites/punch/u02.gif",
      "/assets/jax/sprites/punch/u03.gif",
      "/assets/jax/sprites/punch/u04.gif",
      "/assets/jax/sprites/punch/u05.gif"
    ],
    SWEEP: [
      "/assets/jax/sprites/kick/s01.gif",
      "/assets/jax/sprites/kick/s02.gif",
      "/assets/jax/sprites/kick/s03.gif",
      "/assets/jax/sprites/kick/s04.gif",
      "/assets/jax/sprites/kick/s05.gif",
      "/assets/jax/sprites/kick/s06.gif",
      "/assets/jax/sprites/kick/s07.gif"
    ],
    CROUCH_ATTACK_P: [
      "/assets/jax/sprites/block/d01.gif",
      "/assets/jax/sprites/punch/d03.gif",
      "/assets/jax/sprites/punch/d02.gif",
      "/assets/jax/sprites/punch/d01.gif"
    ],
    CROUCH_ATTACK_K: [
      "/assets/jax/sprites/kick/d01.gif",
      "/assets/jax/sprites/kick/d02.gif",
      "/assets/jax/sprites/kick/d03.gif",
      "/assets/jax/sprites/kick/d04.gif"
    ],
    THROW: [
      "/assets/jax/sprites/throw/01.gif",
      "/assets/jax/sprites/throw/02.gif",
      "/assets/jax/sprites/throw/03.gif",
      "/assets/jax/sprites/throw/04.gif",
      "/assets/jax/sprites/throw/05.gif",
      "/assets/jax/sprites/throw/06.gif",
      "/assets/jax/sprites/throw/07.gif"
    ],
    JUMP_ATTACK_P: [
      "/assets/jax/sprites/punch/a01.png",
      "/assets/jax/sprites/punch/a02.gif",
      "/assets/jax/sprites/punch/a03.gif"
    ],
    JUMP_ATTACK_K: [
      "/assets/jax/sprites/kick/a04.gif",
      "/assets/jax/sprites/kick/a05.gif",
      "/assets/jax/sprites/kick/a06.gif"
    ],
    SPECIAL_1: [
      "/assets/jax/sprites/special/401.png",
      "/assets/jax/sprites/special/402.png",
      "/assets/jax/sprites/special/403.png",
      "/assets/jax/sprites/special/407.png"
    ],
    SPECIAL_2: [
      "/assets/jax/sprites/special/201.png",
      "/assets/jax/sprites/special/202.png",
      "/assets/jax/sprites/special/203.png",
      "/assets/jax/sprites/special/204.png",
      "/assets/jax/sprites/special/205.png",
      "/assets/jax/sprites/special/206.png",
      "/assets/jax/sprites/special/207.png"
    ],
    SPECIAL_3: [
      "/assets/jax/sprites/special/501.png",
      "/assets/jax/sprites/special/502.png",
      "/assets/jax/sprites/special/503.png",
      "/assets/jax/sprites/special/504.png",
      "/assets/jax/sprites/special/505.png",
      "/assets/jax/sprites/special/506.png"
    ],
    SPECIAL_4: [
      "/assets/jax/sprites/special/101.gif",
      "/assets/jax/sprites/special/102.gif"
    ],
    HIT_STUN: [
      "/assets/jax/sprites/beinghit/h01.png",
      "/assets/jax/sprites/beinghit/h02.gif"
    ],
    GRABBED: [
      "/assets/jax/sprites/beinghit/h01.png",
      "/assets/jax/sprites/beinghit/h02.gif"
    ],
    KNOCKDOWN: [
      "/assets/jax/sprites/fall/h07.png"
    ],
    FALL: [
      "/assets/jax/sprites/fall/f01.png",
      "/assets/jax/sprites/fall/f02.png",
      "/assets/jax/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/jax/sprites/block/01.gif",
      "/assets/jax/sprites/block/02.gif",
      "/assets/jax/sprites/block/03.gif"
    ],
    DIZZY: [
      "/assets/jax/sprites/dizzy/01.png",
      "/assets/jax/sprites/dizzy/02.png",
      "/assets/jax/sprites/dizzy/03.png"
    ],
    VICTORY: [
      "/assets/jax/sprites/victory/01.gif",
      "/assets/jax/sprites/victory/02.gif",
      "/assets/jax/sprites/victory/03.gif",
      "/assets/jax/sprites/victory/04.gif",
      "/assets/jax/sprites/victory/05.gif",
      "/assets/jax/sprites/victory/06.gif",
      "/assets/jax/sprites/victory/07.gif",
      "/assets/jax/sprites/victory/08.gif",
      "/assets/jax/sprites/victory/09.gif",
      "/assets/jax/sprites/victory/10.gif"
    ],
    DEFEAT: [
      "/assets/jax/sprites/fall/f01.png",
      "/assets/jax/sprites/fall/f02.png",
      "/assets/jax/sprites/fall/f03.png",
      "/assets/jax/sprites/fall/f04.png",
      "/assets/jax/sprites/fall/f05.png",
      "/assets/jax/sprites/fall/f06.png",
      "/assets/jax/sprites/fall/f07.png",
      "/assets/jax/sprites/fall/f08.png"
    ]
  },
  isou: {
    IDLE: [
      "/assets/subzero/sprites/stance/01.png",
      "/assets/subzero/sprites/stance/02.png",
      "/assets/subzero/sprites/stance/03.png",
      "/assets/subzero/sprites/stance/04.png",
      "/assets/subzero/sprites/stance/05.png",
      "/assets/subzero/sprites/stance/06.png",
      "/assets/subzero/sprites/stance/07.png",
      "/assets/subzero/sprites/stance/08.png",
      "/assets/subzero/sprites/stance/09.png",
      "/assets/subzero/sprites/stance/10.png"
    ],
    WALK_FORWARD: [
      "/assets/subzero/sprites/walk/01.png",
      "/assets/subzero/sprites/walk/02.png",
      "/assets/subzero/sprites/walk/03.png",
      "/assets/subzero/sprites/walk/04.png",
      "/assets/subzero/sprites/walk/05.png",
      "/assets/subzero/sprites/walk/06.png",
      "/assets/subzero/sprites/walk/07.png",
      "/assets/subzero/sprites/walk/08.png",
      "/assets/subzero/sprites/walk/09.png"
    ],
    WALK_BACKWARD: [
      "/assets/subzero/sprites/walk/09.png",
      "/assets/subzero/sprites/walk/08.png",
      "/assets/subzero/sprites/walk/07.png",
      "/assets/subzero/sprites/walk/06.png",
      "/assets/subzero/sprites/walk/05.png",
      "/assets/subzero/sprites/walk/04.png",
      "/assets/subzero/sprites/walk/03.png",
      "/assets/subzero/sprites/walk/02.png",
      "/assets/subzero/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/subzero/sprites/run/01.png",
      "/assets/subzero/sprites/run/02.png",
      "/assets/subzero/sprites/run/03.png",
      "/assets/subzero/sprites/run/04.png",
      "/assets/subzero/sprites/run/05.png",
      "/assets/subzero/sprites/run/06.png",
      "/assets/subzero/sprites/run/07.png",
      "/assets/subzero/sprites/run/08.png",
      "/assets/subzero/sprites/run/09.png",
      "/assets/subzero/sprites/run/10.png"
    ],
    CROUCH: [
      "/assets/subzero/sprites/duckjump/d01.png",
      "/assets/subzero/sprites/duckjump/d02.png",
      "/assets/subzero/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/subzero/sprites/duckjump/f01.png",
      "/assets/subzero/sprites/duckjump/f02.png",
      "/assets/subzero/sprites/duckjump/f03.png",
      "/assets/subzero/sprites/duckjump/f04.png",
      "/assets/subzero/sprites/duckjump/f05.png",
      "/assets/subzero/sprites/duckjump/f06.png",
      "/assets/subzero/sprites/duckjump/f07.png",
      "/assets/subzero/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/subzero/sprites/punch/01.png",
      "/assets/subzero/sprites/punch/02.png",
      "/assets/subzero/sprites/punch/03.png"
    ],
    ATTACK_RP: [
      "/assets/subzero/sprites/punch/04.png",
      "/assets/subzero/sprites/punch/05.png",
      "/assets/subzero/sprites/punch/06.png",
      "/assets/subzero/sprites/punch/07.png"
    ],
    ATTACK_LK: [
      "/assets/subzero/sprites/kick/01.png",
      "/assets/subzero/sprites/kick/02.png",
      "/assets/subzero/sprites/kick/03.png",
      "/assets/subzero/sprites/kick/04.png",
      "/assets/subzero/sprites/kick/05.png",
      "/assets/subzero/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/subzero/sprites/kick/r01.png",
      "/assets/subzero/sprites/kick/r02.png",
      "/assets/subzero/sprites/kick/r03.png",
      "/assets/subzero/sprites/kick/r04.png",
      "/assets/subzero/sprites/kick/r05.png",
      "/assets/subzero/sprites/kick/r06.png",
      "/assets/subzero/sprites/kick/r07.png",
      "/assets/subzero/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/subzero/sprites/punch/u01.png",
      "/assets/subzero/sprites/punch/u02.png",
      "/assets/subzero/sprites/punch/u03.png",
      "/assets/subzero/sprites/punch/u04.png",
      "/assets/subzero/sprites/punch/u05.png"
    ],
    SWEEP: [
      "/assets/subzero/sprites/kick/s01.png",
      "/assets/subzero/sprites/kick/s02.png",
      "/assets/subzero/sprites/kick/s03.png",
      "/assets/subzero/sprites/kick/s04.png",
      "/assets/subzero/sprites/kick/s05.png",
      "/assets/subzero/sprites/kick/s06.png",
      "/assets/subzero/sprites/kick/s07.png",
      "/assets/subzero/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/subzero/sprites/punch/d01.png",
      "/assets/subzero/sprites/punch/d02.png",
      "/assets/subzero/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/subzero/sprites/kick/d01.png",
      "/assets/subzero/sprites/kick/d02.png",
      "/assets/subzero/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/subzero/sprites/throw/01.png",
      "/assets/subzero/sprites/throw/02.png",
      "/assets/subzero/sprites/throw/03.png",
      "/assets/subzero/sprites/throw/04.png",
      "/assets/subzero/sprites/throw/05.png",
      "/assets/subzero/sprites/throw/06.png",
      "/assets/subzero/sprites/throw/07.png",
      "/assets/subzero/sprites/throw/08.png",
      "/assets/subzero/sprites/throw/09.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/subzero/sprites/punch/a01.png",
      "/assets/subzero/sprites/punch/a02.png",
      "/assets/subzero/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/subzero/sprites/kick/a04.png",
      "/assets/subzero/sprites/kick/a05.png",
      "/assets/subzero/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/subzero/sprites/special/101.png",
      "/assets/subzero/sprites/special/102.png",
      "/assets/subzero/sprites/special/103.png"
    ],
    SPECIAL_2: [
      "/assets/subzero/sprites/special/201.png",
      "/assets/subzero/sprites/special/202.png",
      "/assets/subzero/sprites/special/203.png"
    ],
    SPECIAL_3: [
      "/assets/subzero/sprites/special/401.png",
      "/assets/subzero/sprites/special/402.png"
    ],
    SPECIAL_4: [
      "/assets/subzero/sprites/combos/11.png",
      "/assets/subzero/sprites/combos/12.png",
      "/assets/subzero/sprites/combos/13.png",
      "/assets/subzero/sprites/combos/14.png",
      "/assets/subzero/sprites/combos/15.png"
    ],
    HIT_STUN: [
      "/assets/subzero/sprites/beinghit/h01.png",
      "/assets/subzero/sprites/beinghit/h02.png",
      "/assets/subzero/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/subzero/sprites/beinghit/h01.png",
      "/assets/subzero/sprites/beinghit/h02.png",
      "/assets/subzero/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/subzero/sprites/fall/h06.png"
    ],
    FALL: [
      "/assets/subzero/sprites/fall/f01.png",
      "/assets/subzero/sprites/fall/f02.png",
      "/assets/subzero/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/subzero/sprites/block/01.png",
      "/assets/subzero/sprites/block/02.png",
      "/assets/subzero/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/subzero/sprites/dizzy/01.png",
      "/assets/subzero/sprites/dizzy/02.png",
      "/assets/subzero/sprites/dizzy/03.png"
    ],
    VICTORY: [
      "/assets/subzero/sprites/victory/01.png",
      "/assets/subzero/sprites/victory/02.png",
      "/assets/subzero/sprites/victory/03.png",
      "/assets/subzero/sprites/victory/04.png"
    ],
    DEFEAT: [
      "/assets/subzero/sprites/fall/f01.png",
      "/assets/subzero/sprites/fall/f02.png",
      "/assets/subzero/sprites/fall/f03.png",
      "/assets/subzero/sprites/fall/f04.png",
      "/assets/subzero/sprites/fall/f05.png",
      "/assets/subzero/sprites/fall/f06.png",
      "/assets/subzero/sprites/fall/f07.png",
      "/assets/subzero/sprites/fall/f08.png"
    ]
  },
  recuperator: {
    IDLE: [
      "/assets/kano/sprites/stance/01.png",
      "/assets/kano/sprites/stance/02.png",
      "/assets/kano/sprites/stance/03.png",
      "/assets/kano/sprites/stance/04.png",
      "/assets/kano/sprites/stance/05.png",
      "/assets/kano/sprites/stance/06.png"
    ],
    WALK_FORWARD: [
      "/assets/kano/sprites/walk/01.png",
      "/assets/kano/sprites/walk/02.png",
      "/assets/kano/sprites/walk/03.png",
      "/assets/kano/sprites/walk/04.png",
      "/assets/kano/sprites/walk/05.png",
      "/assets/kano/sprites/walk/06.png",
      "/assets/kano/sprites/walk/07.png",
      "/assets/kano/sprites/walk/08.png",
      "/assets/kano/sprites/walk/09.png"
    ],
    WALK_BACKWARD: [
      "/assets/kano/sprites/walk/09.png",
      "/assets/kano/sprites/walk/08.png",
      "/assets/kano/sprites/walk/07.png",
      "/assets/kano/sprites/walk/06.png",
      "/assets/kano/sprites/walk/05.png",
      "/assets/kano/sprites/walk/04.png",
      "/assets/kano/sprites/walk/03.png",
      "/assets/kano/sprites/walk/02.png",
      "/assets/kano/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/kano/sprites/run/01.png",
      "/assets/kano/sprites/run/02.png",
      "/assets/kano/sprites/run/03.png",
      "/assets/kano/sprites/run/04.png",
      "/assets/kano/sprites/run/05.png",
      "/assets/kano/sprites/run/06.png",
      "/assets/kano/sprites/run/07.png",
      "/assets/kano/sprites/run/08.png",
      "/assets/kano/sprites/run/09.png",
      "/assets/kano/sprites/run/10.png",
      "/assets/kano/sprites/run/11.png"
    ],
    CROUCH: [
      "/assets/kano/sprites/duckjump/d01.png",
      "/assets/kano/sprites/duckjump/d02.png",
      "/assets/kano/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/kano/sprites/duckjump/f01.png",
      "/assets/kano/sprites/duckjump/f02.png",
      "/assets/kano/sprites/duckjump/f03.png",
      "/assets/kano/sprites/duckjump/f04.png",
      "/assets/kano/sprites/duckjump/f05.png",
      "/assets/kano/sprites/duckjump/f06.png",
      "/assets/kano/sprites/duckjump/f07.png",
      "/assets/kano/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/kano/sprites/punch/01.png",
      "/assets/kano/sprites/punch/02.png",
      "/assets/kano/sprites/punch/03.png"
    ],
    ATTACK_RP: [
      "/assets/kano/sprites/punch/04.png",
      "/assets/kano/sprites/punch/05.png",
      "/assets/kano/sprites/punch/06.png",
      "/assets/kano/sprites/punch/07.png"
    ],
    ATTACK_LK: [
      "/assets/kano/sprites/kick/01.png",
      "/assets/kano/sprites/kick/02.png",
      "/assets/kano/sprites/kick/03.png",
      "/assets/kano/sprites/kick/04.png",
      "/assets/kano/sprites/kick/05.png",
      "/assets/kano/sprites/kick/06.png",
      "/assets/kano/sprites/kick/07.png",
      "/assets/kano/sprites/kick/08.png"
    ],
    ATTACK_RK: [
      "/assets/kano/sprites/kick/r01.png",
      "/assets/kano/sprites/kick/r02.png",
      "/assets/kano/sprites/kick/r03.png",
      "/assets/kano/sprites/kick/r04.png",
      "/assets/kano/sprites/kick/r05.png",
      "/assets/kano/sprites/kick/r06.png",
      "/assets/kano/sprites/kick/r07.png",
      "/assets/kano/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/kano/sprites/punch/u01.png",
      "/assets/kano/sprites/punch/u02.png",
      "/assets/kano/sprites/punch/u03.png",
      "/assets/kano/sprites/punch/u04.png",
      "/assets/kano/sprites/punch/u05.png",
      "/assets/kano/sprites/punch/u06.png"
    ],
    SWEEP: [
      "/assets/kano/sprites/kick/s01.png",
      "/assets/kano/sprites/kick/s02.png",
      "/assets/kano/sprites/kick/s03.png",
      "/assets/kano/sprites/kick/s04.png",
      "/assets/kano/sprites/kick/s05.png",
      "/assets/kano/sprites/kick/s06.png",
      "/assets/kano/sprites/kick/s07.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/kano/sprites/punch/d01.png",
      "/assets/kano/sprites/punch/d02.png",
      "/assets/kano/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/kano/sprites/kick/d01.png",
      "/assets/kano/sprites/kick/d02.png",
      "/assets/kano/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/kano/sprites/throw/01.png",
      "/assets/kano/sprites/throw/02.png",
      "/assets/kano/sprites/throw/03.png",
      "/assets/kano/sprites/throw/04.png",
      "/assets/kano/sprites/throw/05.png",
      "/assets/kano/sprites/throw/06.png",
      "/assets/kano/sprites/throw/07.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/kano/sprites/punch/a01.png",
      "/assets/kano/sprites/punch/a02.png",
      "/assets/kano/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/kano/sprites/kick/a04.png",
      "/assets/kano/sprites/kick/a05.png",
      "/assets/kano/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/kano/sprites/special/101.png",
      "/assets/kano/sprites/special/102.png",
      "/assets/kano/sprites/special/103.png",
      "/assets/kano/sprites/special/104.png",
      "/assets/kano/sprites/special/105.png",
      "/assets/kano/sprites/special/106.png",
      "/assets/kano/sprites/special/107.png",
      "/assets/kano/sprites/special/108.png"
    ],
    SPECIAL_2: [
      "/assets/kano/sprites/special/212.png",
      "/assets/kano/sprites/special/213.png",
      "/assets/kano/sprites/special/214.png",
      "/assets/kano/sprites/special/215.png",
      "/assets/kano/sprites/special/216.png",
      "/assets/kano/sprites/special/217.png"
    ],
    SPECIAL_3: [
      "/assets/kano/sprites/special/401.png",
      "/assets/kano/sprites/special/402.png",
      "/assets/kano/sprites/special/403.png"
    ],
    SPECIAL_4: [
      "/assets/kano/sprites/special/218.png",
      "/assets/kano/sprites/special/219.png",
      "/assets/kano/sprites/special/220.png",
      "/assets/kano/sprites/special/221.png"
    ],
    HIT_STUN: [
      "/assets/kano/sprites/beinghit/h01.png",
      "/assets/kano/sprites/beinghit/h02.png",
      "/assets/kano/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/kano/sprites/beinghit/h01.png",
      "/assets/kano/sprites/beinghit/h02.png",
      "/assets/kano/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/kano/sprites/fall/h06.png"
    ],
    FALL: [
      "/assets/kano/sprites/fall/f01.png",
      "/assets/kano/sprites/fall/f02.png",
      "/assets/kano/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/kano/sprites/block/01.png",
      "/assets/kano/sprites/block/02.png",
      "/assets/kano/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/kano/sprites/dizzy/01.png",
      "/assets/kano/sprites/dizzy/02.png",
      "/assets/kano/sprites/dizzy/03.png"
    ],
    VICTORY: [
      "/assets/kano/sprites/victory/01.png",
      "/assets/kano/sprites/victory/02.png",
      "/assets/kano/sprites/victory/03.png",
      "/assets/kano/sprites/victory/04.png",
      "/assets/kano/sprites/victory/05.png",
      "/assets/kano/sprites/victory/06.png",
      "/assets/kano/sprites/victory/07.png",
      "/assets/kano/sprites/victory/08.png",
      "/assets/kano/sprites/victory/09.png",
      "/assets/kano/sprites/victory/10.png"
    ],
    DEFEAT: [
      "/assets/kano/sprites/fall/f01.png",
      "/assets/kano/sprites/fall/f02.png",
      "/assets/kano/sprites/fall/f03.png",
      "/assets/kano/sprites/fall/f04.png",
      "/assets/kano/sprites/fall/f05.png",
      "/assets/kano/sprites/fall/f06.png",
      "/assets/kano/sprites/fall/f07.png"
    ]
  },
  // Michèle Bernstein (UMK3 Kitana, baked into /assets/bernstein: see sprites.ts)
  // and Jacqueline de Jong (Sindel)
  bernstein: {
    IDLE: [
      "/assets/bernstein/sprites/stance/01.png",
      "/assets/bernstein/sprites/stance/02.png",
      "/assets/bernstein/sprites/stance/03.png",
      "/assets/bernstein/sprites/stance/04.png",
      "/assets/bernstein/sprites/stance/05.png",
      "/assets/bernstein/sprites/stance/06.png",
      "/assets/bernstein/sprites/stance/07.png",
      "/assets/bernstein/sprites/stance/08.png"
    ],
    WALK_FORWARD: [
      "/assets/bernstein/sprites/walk/01.png",
      "/assets/bernstein/sprites/walk/02.png",
      "/assets/bernstein/sprites/walk/03.png",
      "/assets/bernstein/sprites/walk/04.png",
      "/assets/bernstein/sprites/walk/05.png",
      "/assets/bernstein/sprites/walk/06.png",
      "/assets/bernstein/sprites/walk/07.png",
      "/assets/bernstein/sprites/walk/08.png",
      "/assets/bernstein/sprites/walk/09.png"
    ],
    WALK_BACKWARD: [
      "/assets/bernstein/sprites/walk/09.png",
      "/assets/bernstein/sprites/walk/08.png",
      "/assets/bernstein/sprites/walk/07.png",
      "/assets/bernstein/sprites/walk/06.png",
      "/assets/bernstein/sprites/walk/05.png",
      "/assets/bernstein/sprites/walk/04.png",
      "/assets/bernstein/sprites/walk/03.png",
      "/assets/bernstein/sprites/walk/02.png",
      "/assets/bernstein/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/bernstein/sprites/run/01.png",
      "/assets/bernstein/sprites/run/02.png",
      "/assets/bernstein/sprites/run/03.png",
      "/assets/bernstein/sprites/run/04.png",
      "/assets/bernstein/sprites/run/05.png",
      "/assets/bernstein/sprites/run/06.png",
      "/assets/bernstein/sprites/run/07.png",
      "/assets/bernstein/sprites/run/08.png",
      "/assets/bernstein/sprites/run/09.png",
      "/assets/bernstein/sprites/run/10.png",
      "/assets/bernstein/sprites/run/11.png",
      "/assets/bernstein/sprites/run/12.png"
    ],
    CROUCH: [
      "/assets/bernstein/sprites/duckjump/d01.png",
      "/assets/bernstein/sprites/duckjump/d02.png",
      "/assets/bernstein/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/bernstein/sprites/duckjump/f01.png",
      "/assets/bernstein/sprites/duckjump/f02.png",
      "/assets/bernstein/sprites/duckjump/f03.png",
      "/assets/bernstein/sprites/duckjump/f04.png",
      "/assets/bernstein/sprites/duckjump/f05.png",
      "/assets/bernstein/sprites/duckjump/f06.png",
      "/assets/bernstein/sprites/duckjump/f07.png",
      "/assets/bernstein/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/bernstein/sprites/punch/01.png",
      "/assets/bernstein/sprites/punch/02.png",
      "/assets/bernstein/sprites/punch/03.png"
    ],
    ATTACK_RP: [
      "/assets/bernstein/sprites/punch/04.png",
      "/assets/bernstein/sprites/punch/05.png",
      "/assets/bernstein/sprites/punch/06.png",
      "/assets/bernstein/sprites/punch/07.png"
    ],
    ATTACK_LK: [
      "/assets/bernstein/sprites/kick/01.png",
      "/assets/bernstein/sprites/kick/02.png",
      "/assets/bernstein/sprites/kick/03.png",
      "/assets/bernstein/sprites/kick/04.png",
      "/assets/bernstein/sprites/kick/05.png",
      "/assets/bernstein/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/bernstein/sprites/kick/r01.png",
      "/assets/bernstein/sprites/kick/r02.png",
      "/assets/bernstein/sprites/kick/r03.png",
      "/assets/bernstein/sprites/kick/r04.png",
      "/assets/bernstein/sprites/kick/r05.png",
      "/assets/bernstein/sprites/kick/r06.png",
      "/assets/bernstein/sprites/kick/r07.png",
      "/assets/bernstein/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/bernstein/sprites/punch/u01.png",
      "/assets/bernstein/sprites/punch/u02.png",
      "/assets/bernstein/sprites/punch/u03.png",
      "/assets/bernstein/sprites/punch/u04.png",
      "/assets/bernstein/sprites/punch/u05.png"
    ],
    SWEEP: [
      "/assets/bernstein/sprites/kick/s01.png",
      "/assets/bernstein/sprites/kick/s02.png",
      "/assets/bernstein/sprites/kick/s03.png",
      "/assets/bernstein/sprites/kick/s04.png",
      "/assets/bernstein/sprites/kick/s05.png",
      "/assets/bernstein/sprites/kick/s06.png",
      "/assets/bernstein/sprites/kick/s07.png",
      "/assets/bernstein/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/bernstein/sprites/punch/d01.png",
      "/assets/bernstein/sprites/punch/d02.png",
      "/assets/bernstein/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/bernstein/sprites/kick/d01.png",
      "/assets/bernstein/sprites/kick/d02.png",
      "/assets/bernstein/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/bernstein/sprites/throw/01.png",
      "/assets/bernstein/sprites/throw/02.png",
      "/assets/bernstein/sprites/throw/03.png",
      "/assets/bernstein/sprites/throw/04.png",
      "/assets/bernstein/sprites/throw/05.png",
      "/assets/bernstein/sprites/throw/06.png",
      "/assets/bernstein/sprites/throw/07.png",
      "/assets/bernstein/sprites/throw/08.png",
      "/assets/bernstein/sprites/throw/09.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/bernstein/sprites/punch/a01.png",
      "/assets/bernstein/sprites/punch/a02.png",
      "/assets/bernstein/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/bernstein/sprites/kick/a04.png",
      "/assets/bernstein/sprites/kick/a05.png",
      "/assets/bernstein/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/bernstein/sprites/special/b101.png",
      "/assets/bernstein/sprites/special/b102.png",
      "/assets/bernstein/sprites/special/b103.png"
    ],
    SPECIAL_2: [
      "/assets/bernstein/sprites/punch/a01.png",
      "/assets/bernstein/sprites/special/401.png"
    ],
    SPECIAL_3: [
      "/assets/bernstein/sprites/duckjump/d02.png",
      "/assets/bernstein/sprites/throw/04.png",
      "/assets/bernstein/sprites/throw/05.png",
      "/assets/bernstein/sprites/throw/06.png",
      "/assets/bernstein/sprites/throw/08.png"
    ],
    SPECIAL_4: [
      "/assets/bernstein/sprites/duckjump/d02.png",
      "/assets/bernstein/sprites/throw/04.png",
      "/assets/bernstein/sprites/throw/05.png",
      "/assets/bernstein/sprites/throw/06.png",
      "/assets/bernstein/sprites/throw/08.png"
    ],
    HIT_STUN: [
      "/assets/bernstein/sprites/beinghit/h01.png",
      "/assets/bernstein/sprites/beinghit/h02.png",
      "/assets/bernstein/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/bernstein/sprites/beinghit/h01.png",
      "/assets/bernstein/sprites/beinghit/h02.png",
      "/assets/bernstein/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/bernstein/sprites/fall/h06.png"
    ],
    FALL: [
      "/assets/bernstein/sprites/fall/f01.png",
      "/assets/bernstein/sprites/fall/f02.png",
      "/assets/bernstein/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/bernstein/sprites/block/01.png",
      "/assets/bernstein/sprites/block/02.png",
      "/assets/bernstein/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/bernstein/sprites/dizzy/01.png",
      "/assets/bernstein/sprites/dizzy/02.png",
      "/assets/bernstein/sprites/dizzy/03.png",
      "/assets/bernstein/sprites/dizzy/04.png",
      "/assets/bernstein/sprites/dizzy/05.png",
      "/assets/bernstein/sprites/dizzy/06.png",
      "/assets/bernstein/sprites/dizzy/07.png",
      "/assets/bernstein/sprites/dizzy/08.png",
      "/assets/bernstein/sprites/dizzy/09.png"
    ],
    VICTORY: [
      "/assets/bernstein/sprites/stance/t01.png",
      "/assets/bernstein/sprites/stance/t02.png"
    ],
    DEFEAT: [
      "/assets/bernstein/sprites/fall/f01.png",
      "/assets/bernstein/sprites/fall/f02.png",
      "/assets/bernstein/sprites/fall/f03.png",
      "/assets/bernstein/sprites/fall/f04.png",
      "/assets/bernstein/sprites/fall/f05.png",
      "/assets/bernstein/sprites/fall/f06.png"
    ]
  },
  dejong: {
    IDLE: [
      "/assets/sindel/sprites/stance/01.png",
      "/assets/sindel/sprites/stance/02.png",
      "/assets/sindel/sprites/stance/03.png",
      "/assets/sindel/sprites/stance/04.png",
      "/assets/sindel/sprites/stance/05.png",
      "/assets/sindel/sprites/stance/06.png",
      "/assets/sindel/sprites/stance/07.png",
      "/assets/sindel/sprites/stance/08.png",
      "/assets/sindel/sprites/stance/09.png"
    ],
    WALK_FORWARD: [
      "/assets/sindel/sprites/walk/01.png",
      "/assets/sindel/sprites/walk/02.png",
      "/assets/sindel/sprites/walk/03.png",
      "/assets/sindel/sprites/walk/04.png",
      "/assets/sindel/sprites/walk/05.png",
      "/assets/sindel/sprites/walk/06.png",
      "/assets/sindel/sprites/walk/07.png",
      "/assets/sindel/sprites/walk/08.png",
      "/assets/sindel/sprites/walk/09.png"
    ],
    WALK_BACKWARD: [
      "/assets/sindel/sprites/walk/09.png",
      "/assets/sindel/sprites/walk/08.png",
      "/assets/sindel/sprites/walk/07.png",
      "/assets/sindel/sprites/walk/06.png",
      "/assets/sindel/sprites/walk/05.png",
      "/assets/sindel/sprites/walk/04.png",
      "/assets/sindel/sprites/walk/03.png",
      "/assets/sindel/sprites/walk/02.png",
      "/assets/sindel/sprites/walk/01.png"
    ],
    RUN: [
      "/assets/sindel/sprites/run/01.png",
      "/assets/sindel/sprites/run/02.png",
      "/assets/sindel/sprites/run/03.png",
      "/assets/sindel/sprites/run/04.png",
      "/assets/sindel/sprites/run/05.png",
      "/assets/sindel/sprites/run/06.png",
      "/assets/sindel/sprites/run/07.png",
      "/assets/sindel/sprites/run/08.png",
      "/assets/sindel/sprites/run/09.png",
      "/assets/sindel/sprites/run/10.png",
      "/assets/sindel/sprites/run/11.png",
      "/assets/sindel/sprites/run/12.png"
    ],
    CROUCH: [
      "/assets/sindel/sprites/duckjump/d01.png",
      "/assets/sindel/sprites/duckjump/d02.png",
      "/assets/sindel/sprites/duckjump/d03.png"
    ],
    JUMP: [
      "/assets/sindel/sprites/duckjump/f01.png",
      "/assets/sindel/sprites/duckjump/f02.png",
      "/assets/sindel/sprites/duckjump/f03.png",
      "/assets/sindel/sprites/duckjump/f04.png",
      "/assets/sindel/sprites/duckjump/f05.png",
      "/assets/sindel/sprites/duckjump/f06.png",
      "/assets/sindel/sprites/duckjump/f07.png",
      "/assets/sindel/sprites/duckjump/f08.png"
    ],
    ATTACK_LP: [
      "/assets/sindel/sprites/punch/01.png",
      "/assets/sindel/sprites/punch/02.png",
      "/assets/sindel/sprites/punch/03.png"
    ],
    ATTACK_RP: [
      "/assets/sindel/sprites/punch/04.png",
      "/assets/sindel/sprites/punch/05.png",
      "/assets/sindel/sprites/punch/06.png",
      "/assets/sindel/sprites/punch/07.png"
    ],
    ATTACK_LK: [
      "/assets/sindel/sprites/kick/01.png",
      "/assets/sindel/sprites/kick/02.png",
      "/assets/sindel/sprites/kick/03.png",
      "/assets/sindel/sprites/kick/04.png",
      "/assets/sindel/sprites/kick/05.png",
      "/assets/sindel/sprites/kick/06.png"
    ],
    ATTACK_RK: [
      "/assets/sindel/sprites/kick/r01.png",
      "/assets/sindel/sprites/kick/r02.png",
      "/assets/sindel/sprites/kick/r03.png",
      "/assets/sindel/sprites/kick/r04.png",
      "/assets/sindel/sprites/kick/r05.png",
      "/assets/sindel/sprites/kick/r06.png",
      "/assets/sindel/sprites/kick/r07.png",
      "/assets/sindel/sprites/kick/r08.png"
    ],
    UPPERCUT: [
      "/assets/sindel/sprites/punch/u01.png",
      "/assets/sindel/sprites/punch/u02.png",
      "/assets/sindel/sprites/punch/u03.png",
      "/assets/sindel/sprites/punch/u04.png",
      "/assets/sindel/sprites/punch/u05.png"
    ],
    SWEEP: [
      "/assets/sindel/sprites/kick/s01.png",
      "/assets/sindel/sprites/kick/s02.png",
      "/assets/sindel/sprites/kick/s03.png",
      "/assets/sindel/sprites/kick/s04.png",
      "/assets/sindel/sprites/kick/s05.png",
      "/assets/sindel/sprites/kick/s06.png",
      "/assets/sindel/sprites/kick/s07.png",
      "/assets/sindel/sprites/kick/s08.png"
    ],
    CROUCH_ATTACK_P: [
      "/assets/sindel/sprites/punch/d01.png",
      "/assets/sindel/sprites/punch/d02.png",
      "/assets/sindel/sprites/punch/d03.png"
    ],
    CROUCH_ATTACK_K: [
      "/assets/sindel/sprites/kick/d01.png",
      "/assets/sindel/sprites/kick/d02.png",
      "/assets/sindel/sprites/kick/d03.png"
    ],
    THROW: [
      "/assets/sindel/sprites/throw/01.png",
      "/assets/sindel/sprites/throw/02.png",
      "/assets/sindel/sprites/throw/03.png",
      "/assets/sindel/sprites/throw/04.png",
      "/assets/sindel/sprites/throw/05.png",
      "/assets/sindel/sprites/throw/06.png",
      "/assets/sindel/sprites/throw/07.png",
      "/assets/sindel/sprites/throw/08.png",
      "/assets/sindel/sprites/throw/09.png",
      "/assets/sindel/sprites/throw/10.png",
      "/assets/sindel/sprites/throw/11.png",
      "/assets/sindel/sprites/throw/12.png",
      "/assets/sindel/sprites/throw/13.png",
      "/assets/sindel/sprites/throw/14.png",
      "/assets/sindel/sprites/throw/15.png",
      "/assets/sindel/sprites/throw/16.png",
      "/assets/sindel/sprites/throw/17.png"
    ],
    JUMP_ATTACK_P: [
      "/assets/sindel/sprites/punch/a01.png",
      "/assets/sindel/sprites/punch/a02.png",
      "/assets/sindel/sprites/punch/a03.png"
    ],
    JUMP_ATTACK_K: [
      "/assets/sindel/sprites/kick/a04.png",
      "/assets/sindel/sprites/kick/a05.png",
      "/assets/sindel/sprites/kick/a06.png"
    ],
    SPECIAL_1: [
      "/assets/sindel/sprites/special/101.png",
      "/assets/sindel/sprites/special/102.png"
    ],
    SPECIAL_2: [
      "/assets/sindel/sprites/special/309.png",
      "/assets/sindel/sprites/special/310.png",
      "/assets/sindel/sprites/special/311.png",
      "/assets/sindel/sprites/special/312.png"
    ],
    SPECIAL_3: [
      "/assets/sindel/sprites/special/303.png",
      "/assets/sindel/sprites/special/301.png",
      "/assets/sindel/sprites/special/302.png",
      "/assets/sindel/sprites/special/308.png",
      "/assets/sindel/sprites/special/309.png"
    ],
    SPECIAL_4: [
      "/assets/sindel/sprites/special/303.png",
      "/assets/sindel/sprites/special/301.png",
      "/assets/sindel/sprites/special/302.png",
      "/assets/sindel/sprites/special/308.png",
      "/assets/sindel/sprites/special/309.png"
    ],
    HIT_STUN: [
      "/assets/sindel/sprites/beinghit/h01.png",
      "/assets/sindel/sprites/beinghit/h02.png",
      "/assets/sindel/sprites/beinghit/h03.png"
    ],
    GRABBED: [
      "/assets/sindel/sprites/beinghit/h01.png",
      "/assets/sindel/sprites/beinghit/h02.png",
      "/assets/sindel/sprites/beinghit/h03.png"
    ],
    KNOCKDOWN: [
      "/assets/sindel/sprites/fall/h05.png"
    ],
    FALL: [
      "/assets/sindel/sprites/fall/f01.png",
      "/assets/sindel/sprites/fall/f02.png",
      "/assets/sindel/sprites/fall/f03.png"
    ],
    BLOCK: [
      "/assets/sindel/sprites/block/01.png",
      "/assets/sindel/sprites/block/02.png",
      "/assets/sindel/sprites/block/03.png"
    ],
    DIZZY: [
      "/assets/sindel/sprites/dizzy/01.png",
      "/assets/sindel/sprites/dizzy/02.png",
      "/assets/sindel/sprites/dizzy/03.png",
      "/assets/sindel/sprites/dizzy/04.png",
      "/assets/sindel/sprites/dizzy/05.png",
      "/assets/sindel/sprites/dizzy/06.png",
      "/assets/sindel/sprites/dizzy/07.png",
      "/assets/sindel/sprites/dizzy/08.png",
      "/assets/sindel/sprites/dizzy/09.png"
    ],
    VICTORY: [
      "/assets/sindel/sprites/victory/01.png",
      "/assets/sindel/sprites/victory/02.png",
      "/assets/sindel/sprites/victory/03.png",
      "/assets/sindel/sprites/victory/04.png",
      "/assets/sindel/sprites/victory/05.png",
      "/assets/sindel/sprites/victory/06.png",
      "/assets/sindel/sprites/victory/07.png"
    ],
    DEFEAT: [
      "/assets/sindel/sprites/fall/f01.png",
      "/assets/sindel/sprites/fall/f02.png",
      "/assets/sindel/sprites/fall/f03.png",
      "/assets/sindel/sprites/fall/f04.png",
      "/assets/sindel/sprites/fall/f05.png",
      "/assets/sindel/sprites/fall/f06.png",
      "/assets/sindel/sprites/fall/f07.png",
      "/assets/sindel/sprites/fall/f08.png"
    ]
  }
} as const;

export const CHARACTER_DATA: Record<string, CharacterData> = {
  khayati: {
    id: 'khayati',
    name: 'Mustapha Khayati',
    archetype: 'Ungrateful Student',
    portrait: '/assets/mugshots/liukang.png',
    styles: ['POETRY', 'RIOTS'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 220 },
    projectileSprite: "/assets/liukang/sprites/special/book-sprites.png",
    stats: {
      speed: 1.2,
      power: 1.0,
      defense: 1.0
    },
    meterName: 'Class Consciousness',
    comboTitles: ['AGITATED', 'ORGANIZED', 'OCCUPIED', 'REVOLTED', 'TOTAL REV.'],
    moves: {
      THROW: {
        name: 'Throw',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'Critique',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'Antithesis',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 5
      },
      ATTACK_LK: {
        name: 'Low Theory',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'Radical Subjectivity',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'The Pamphlet',
        damage: 5,
        meterGain: 10,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 10,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 5,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'The Scandal',
        damage: 25,
        meterGain: 20,
        startup: 8,
        active: 5,
        recovery: 30,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 0,
        isGrab: true
      },
      SPECIAL_3: {
        name: 'Bicycle Barrage',
        damage: 22,
        meterGain: 18,
        startup: 12,
        active: 15,
        recovery: 25,
        hitStun: 35,
        rangeX: 120,
        rangeY: 60,
        type: 'high',
        knockback: 15
      },
      SPECIAL_4: {
        name: 'Flying Dragon',
        damage: 28,
        meterGain: 25,
        startup: 18,
        active: 20,
        recovery: 40,
        hitStun: 50,
        rangeX: 180,
        rangeY: 100,
        type: 'mid',
        knockback: 25
      },
      UPPERCUT: {
        name: 'Revolutionary Uppercut',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'Dialectical Sweep',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'Crouching Punch',
        damage: 14,
        meterGain: 12,
        startup: 8,
        active: 6,
        recovery: 18,
        hitStun: 22,
        rangeX: 70,
        rangeY: 120,
        type: 'high',
        knockback: 20
      },
      CROUCH_ATTACK_K: {
        name: 'Crouching Kick',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'Aerial Dialectic',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'Flying Kick',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  bureaucrat: {
    id: 'bureaucrat',
    name: 'Party Bureaucrat',
    archetype: 'Deadly Bore',
    portrait: '/assets/mugshots/stryker.png',
    styles: ['NEGOTIATION', 'RECUPERATION'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 210 },
    projectileSprite: "/assets/props/finalities/bureaucrat-finality-paperwork.png",
    stats: {
      speed: 0.8,
      power: 1.4,
      defense: 1.2
    },
    meterName: 'Recuperation',
    comboTitles: ['FILED', 'AUDITED', 'APPROVED', 'STAMPED', 'LIQUIDATED'],
    moves: {
      THROW: {
        name: 'Throw',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'Procedure',
        damage: 5,
        meterGain: 5,
        startup: 5,
        active: 4,
        recovery: 8,
        hitStun: 10,
        rangeX: 65,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
    ATTACK_RP: {
      name: 'Red Tape',
      damage: 12,
      meterGain: 12,
      startup: 10,
      active: 8,
      recovery: 15,
      hitStun: 18,
      rangeX: 75,
      rangeY: 40,
      type: 'high',
      knockback: 8
    },
      ATTACK_LK: {
        name: 'Policy Kick',
        damage: 7,
        meterGain: 8,
        startup: 7,
        active: 5,
        recovery: 12,
        hitStun: 12,
      rangeX: 70,
      rangeY: 30,
      type: 'low',
      knockback: 3
    },
    ATTACK_RK: {
      name: 'Crackdown Kick',
      damage: 16,
      meterGain: 14,
      startup: 11,
      active: 8,
      recovery: 18,
      hitStun: 22,
      rangeX: 110,
      rangeY: 50,
      type: 'mid',
      knockback: 14
    },
    SPECIAL_1: {
      name: 'Red Tape Shot',
      damage: 10,
      meterGain: 12,
      startup: 10,
      active: 14,
      recovery: 24,
      hitStun: 18,
      rangeX: 100,
      rangeY: 40,
      type: 'mid',
      knockback: 10,
      isProjectile: true
    },
    SPECIAL_2: {
      name: 'The Compromise',
      damage: 15,
      meterGain: 18,
      startup: 10,
      active: 10,
      recovery: 40,
      hitStun: 50,
      rangeX: 80,
      rangeY: 50,
      type: 'mid',
      knockback: 0,
      isGrab: true
    },
    SPECIAL_3: {
      name: 'Baton Rush',
      damage: 20,
      meterGain: 16,
      startup: 10,
        active: 12,
        recovery: 22,
        hitStun: 32,
        rangeX: 110,
        rangeY: 55,
        type: 'mid',
        knockback: 12
      },
      SPECIAL_4: {
        name: 'Arrest Tackle',
        damage: 26,
        meterGain: 22,
        startup: 16,
        active: 18,
        recovery: 35,
        hitStun: 45,
        rangeX: 160,
        rangeY: 70,
        type: 'mid',
        knockback: 20,
        isGrab: true
      },
      UPPERCUT: {
        name: 'Authoritarian Uppercut',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'Bureaucratic Sweep',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'Low Jab',
        damage: 5,
        meterGain: 5,
        startup: 5,
        active: 4,
        recovery: 8,
        hitStun: 8,
        rangeX: 55,
        rangeY: 30,
        type: 'low',
        knockback: 1
      },
      CROUCH_ATTACK_K: {
        name: 'Crouching Kick',
        damage: 12,
        meterGain: 12,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 90,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'Aerial Strike',
        damage: 9,
        meterGain: 10,
        startup: 5,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 65,
        rangeY: 80,
        type: 'mid',
        knockback: 10
      },
      JUMP_ATTACK_K: {
        name: 'Flying Stomp',
        damage: 14,
        meterGain: 12,
        startup: 7,
        active: 12,
        recovery: 15,
        hitStun: 22,
        rangeX: 85,
        rangeY: 80,
        type: 'mid',
        knockback: 18
      }
    }
  },
  professor: {
    id: 'professor',
    name: 'Sociology Professor',
    archetype: 'Thought Police',
    portrait: '/assets/mugshots/shangtsung.png',
    styles: ['LECTURE', 'GRADING'],
    scale: 1.05,
    projectileOrigin: { x: 130, y: 215 },
    projectileSprite: "/assets/props/finalities/professor-finality-paper.png",
    stats: {
      speed: 1.0,
      power: 0.9,
      defense: 0.8
    },
    meterName: 'Tenure',
    comboTitles: ['CITED', 'REVIEWED', 'PEER REVIEWED', 'PUBLISHED', 'TENURED!'],
    moves: {
      THROW: {
        name: 'Throw',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'Questionnaire',
        damage: 5,
        meterGain: 10,
        startup: 15,
        active: 5,
        recovery: 25,
        hitStun: 15,
        rangeX: 80,
        rangeY: 20,
        type: 'high',
        knockback: 5,
        isProjectile: true
      },
      ATTACK_RP: {
        name: 'Peer Review',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'mid',
        knockback: 6
      },
      ATTACK_LK: {
        name: 'Syllabus Sweep',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'Faculty Meeting',
        damage: 14,
        meterGain: 15,
        startup: 12,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 90,
        rangeY: 60,
        type: 'mid',
        knockback: 12
      },
      SPECIAL_1: {
        name: 'Bell Curve',
        damage: 15,
        meterGain: 15,
        startup: 20,
        active: 10,
        recovery: 30,
        hitStun: 25,
        rangeX: 100,
        rangeY: 100,
        type: 'high',
        knockback: 20,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'Sabbatical',
        damage: 0,
        meterGain: 5,
        startup: 5,
        active: 20,
        recovery: 5,
        hitStun: 0,
        rangeX: 0,
        rangeY: 0,
        type: 'mid',
        knockback: 0
      },
      SPECIAL_3: {
        name: 'Citation Storm',
        damage: 18,
        meterGain: 15,
        startup: 14,
        active: 16,
        recovery: 28,
        hitStun: 38,
        rangeX: 140,
        rangeY: 75,
        type: 'mid',
        knockback: 14,
        isProjectile: true
      },
      SPECIAL_4: {
        name: 'Tenure Track',
        damage: 24,
        meterGain: 20,
        startup: 20,
        active: 22,
        recovery: 42,
        hitStun: 48,
        rangeX: 100,
        rangeY: 60,
        type: 'high',
        knockback: 18
      },
      UPPERCUT: {
        name: 'Academic Uppercut',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'Professorial Sweep',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'Footnote',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 60,
        rangeY: 30,
        type: 'low',
        knockback: 1
      },
      CROUCH_ATTACK_K: {
        name: 'Fieldwork Trip',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'Conference Paper',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'Academic Kick',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  maoist: {
    id: 'maoist',
    name: 'Maoist Student',
    archetype: 'Little Red Parrot',
    portrait: '/assets/mugshots/kunglao.png',
    styles: ['THEORY', 'PRAXIS'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 210 },
    projectileSprite: "/assets/props/finalities/little-red-book.png",
    stats: {
      speed: 1.3,
      power: 0.5,
      defense: 0.8
    },
    meterName: 'Dogma',
    comboTitles: ['STRUGGLED', 'CRITICIZED', 'SELF-CRITICIZED', 'PURGED', 'REV. GUARDED'],
    moves: {
      THROW: {
        name: 'Throw',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'Little Red Jab',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 8,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'Blind Dogma',
        damage: 20,
        meterGain: 10,
        startup: 20,
        active: 10,
        recovery: 40,
        hitStun: 10,
        rangeX: 60,
        rangeY: 20,
        type: 'mid',
        knockback: 5,
        selfDamage: 10
      },
      ATTACK_LK: {
        name: 'Struggle Session',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'Rectification Kick',
        damage: 14,
        meterGain: 12,
        startup: 10,
        active: 30,
        recovery: 20,
        hitStun: 20,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 20
      },
      SPECIAL_1: {
        name: 'Red Book Throw',
        damage: 8,
        meterGain: 12,
        startup: 15,
        active: 20,
        recovery: 25,
        hitStun: 12,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 8,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'Revolutionary Hat Toss',
        damage: 12,
        meterGain: 15,
        startup: 12,
        active: 30,
        recovery: 22,
        hitStun: 18,
        rangeX: 100,
        rangeY: 50,
        type: 'high',
        knockback: 10,
        isProjectile: true
      },
      SPECIAL_3: {
        name: 'Great Leap',
        damage: 25,
        meterGain: 20,
        startup: 15,
        active: 20,
        recovery: 60,
        hitStun: 40,
        rangeX: 150,
        rangeY: 80,
        type: 'high',
        knockback: 20,
        selfDamage: 5
      },
      SPECIAL_4: {
        name: 'Self Crit',
        damage: 15,
        meterGain: 15,
        startup: 10,
        active: 20,
        recovery: 30,
        hitStun: 30,
        rangeX: 80,
        rangeY: 20,
        type: 'low',
        knockback: 10,
        selfDamage: 5
      },
      UPPERCUT: {
        name: 'Maoist Uppercut',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'Revolutionary Sweep',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'Pocket Dialectics',
        damage: 4,
        meterGain: 4,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 8,
        rangeX: 60,
        rangeY: 30,
        type: 'low',
        knockback: 1
      },
      CROUCH_ATTACK_K: {
        name: 'Crouching Kick',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'Wall Poster',
        damage: 8,
        meterGain: 8,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'Flying Hat Kick',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  debord: {
    id: 'debord',
    name: 'Guy Debord',
    archetype: 'The Master',
    portrait: '/assets/mugshots/noobsaibot.png',
    styles: ['SPECTACLE', 'TRUTH'],
    scale: 1.15,
    projectileOrigin: { x: 130, y: 225 },
    projectileSprite: "/assets/props/finalities/film-strip-finality.png",
    stats: {
      speed: 1.5,
      power: 1.5,
      defense: 1.5
    },
    meterName: 'Negation',
    comboTitles: ['MEDIATED', 'ILLUSIONED', 'SPECTACLED', 'BORED', 'SILENCED'],
    moves: {
      THROW: {
        name: 'Throw',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'Negation Jab',
        damage: 6,
        meterGain: 6,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 12,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 3
      },
      ATTACK_RP: {
        name: 'Detournement',
        damage: 25,
        meterGain: 20,
        startup: 12,
        active: 10,
        recovery: 20,
        hitStun: 25,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 20
      },
      ATTACK_LK: {
        name: 'Image Trip',
        damage: 8,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'Spectacle Kick',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 30,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'Projected Image',
        damage: 15,
        meterGain: 15,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 18,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 8,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'Invisible Hand',
        damage: 20,
        meterGain: 15,
        startup: 10,
        active: 5,
        recovery: 30,
        hitStun: 30,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 10,
        isGrab: true
      },
      SPECIAL_3: {
        name: 'Society of Shadows',
        damage: 16,
        meterGain: 14,
        startup: 12,
        active: 14,
        recovery: 26,
        hitStun: 34,
        rangeX: 130,
        rangeY: 65,
        type: 'low',
        knockback: 12
      },
      SPECIAL_4: {
        name: 'Total Negation',
        damage: 30,
        meterGain: 28,
        startup: 22,
        active: 25,
        recovery: 50,
        hitStun: 55,
        rangeX: 90,
        rangeY: 50,
        type: 'mid',
        knockback: 22,
        isGrab: true
      },
      UPPERCUT: {
        name: 'Spectacular Uppercut',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'Situationist Sweep',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'Underground Hit',
        damage: 6,
        meterGain: 6,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 60,
        rangeY: 30,
        type: 'low',
        knockback: 2
      },
      CROUCH_ATTACK_K: {
        name: 'Sweep the Spectacle',
        damage: 12,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'Aerial Negation',
        damage: 10,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 10
      },
      JUMP_ATTACK_K: {
        name: 'Shadow Kick',
        damage: 14,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 18
      }
    }
  },
  crs: {
    id: 'crs',
    name: 'TBD',
    archetype: 'TBD',
    portrait: '/assets/mugshots/sektor.png',
    styles: ['TBD', 'TBD'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 220 },
    projectileSprite: "/assets/sektor/sprites/special/106.png",
    stats: {
      speed: 1.0,
      power: 1.0,
      defense: 1.0
    },
    meterName: 'TBD',
    comboTitles: ['TBD', 'TBD', 'TBD', 'TBD', 'TBD'],
    moves: {
      THROW: {
        name: 'TBD',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'TBD',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'TBD',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 5
      },
      ATTACK_LK: {
        name: 'TBD',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'TBD',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'TBD',
        damage: 5,
        meterGain: 10,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 10,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 5,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'TBD',
        damage: 25,
        meterGain: 20,
        startup: 8,
        active: 5,
        recovery: 30,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 0
      },
      SPECIAL_3: {
        name: 'TBD',
        damage: 22,
        meterGain: 18,
        startup: 12,
        active: 15,
        recovery: 25,
        hitStun: 35,
        rangeX: 120,
        rangeY: 60,
        type: 'high',
        knockback: 15
      },
      SPECIAL_4: {
        name: 'TBD',
        damage: 28,
        meterGain: 25,
        startup: 18,
        active: 20,
        recovery: 40,
        hitStun: 50,
        rangeX: 180,
        rangeY: 100,
        type: 'mid',
        knockback: 25
      },
      UPPERCUT: {
        name: 'TBD',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'TBD',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'TBD',
        damage: 14,
        meterGain: 12,
        startup: 8,
        active: 6,
        recovery: 18,
        hitStun: 22,
        rangeX: 70,
        rangeY: 120,
        type: 'high',
        knockback: 20
      },
      CROUCH_ATTACK_K: {
        name: 'TBD',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'TBD',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'TBD',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  breton: {
    id: 'breton',
    name: 'TBD',
    archetype: 'TBD',
    portrait: '/assets/mugshots/jax.png',
    styles: ['TBD', 'TBD'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 220 },
    projectileSprite: "/assets/jax/sprites/special/415.png",
    stats: {
      speed: 1.0,
      power: 1.0,
      defense: 1.0
    },
    meterName: 'TBD',
    comboTitles: ['TBD', 'TBD', 'TBD', 'TBD', 'TBD'],
    moves: {
      THROW: {
        name: 'TBD',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'TBD',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'TBD',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 5
      },
      ATTACK_LK: {
        name: 'TBD',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'TBD',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'TBD',
        damage: 5,
        meterGain: 10,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 10,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 5,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'TBD',
        damage: 25,
        meterGain: 20,
        startup: 8,
        active: 5,
        recovery: 30,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 0
      },
      SPECIAL_3: {
        name: 'TBD',
        damage: 22,
        meterGain: 18,
        startup: 12,
        active: 15,
        recovery: 25,
        hitStun: 35,
        rangeX: 120,
        rangeY: 60,
        type: 'high',
        knockback: 15
      },
      SPECIAL_4: {
        name: 'TBD',
        damage: 28,
        meterGain: 25,
        startup: 18,
        active: 20,
        recovery: 40,
        hitStun: 50,
        rangeX: 180,
        rangeY: 100,
        type: 'mid',
        knockback: 25
      },
      UPPERCUT: {
        name: 'TBD',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'TBD',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'TBD',
        damage: 14,
        meterGain: 12,
        startup: 8,
        active: 6,
        recovery: 18,
        hitStun: 22,
        rangeX: 70,
        rangeY: 120,
        type: 'high',
        knockback: 20
      },
      CROUCH_ATTACK_K: {
        name: 'TBD',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'TBD',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'TBD',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  isou: {
    id: 'isou',
    name: 'TBD',
    archetype: 'TBD',
    portrait: '/assets/mugshots/subzero.png',
    styles: ['TBD', 'TBD'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 220 },
    projectileSprite: "/assets/subzero/sprites/special/106.png",
    stats: {
      speed: 1.0,
      power: 1.0,
      defense: 1.0
    },
    meterName: 'TBD',
    comboTitles: ['TBD', 'TBD', 'TBD', 'TBD', 'TBD'],
    moves: {
      THROW: {
        name: 'TBD',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'TBD',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'TBD',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 5
      },
      ATTACK_LK: {
        name: 'TBD',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'TBD',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'TBD',
        damage: 5,
        meterGain: 10,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 10,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 5,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'TBD',
        damage: 25,
        meterGain: 20,
        startup: 8,
        active: 5,
        recovery: 30,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 0
      },
      SPECIAL_3: {
        name: 'TBD',
        damage: 22,
        meterGain: 18,
        startup: 12,
        active: 15,
        recovery: 25,
        hitStun: 35,
        rangeX: 120,
        rangeY: 60,
        type: 'high',
        knockback: 15
      },
      SPECIAL_4: {
        name: 'TBD',
        damage: 28,
        meterGain: 25,
        startup: 18,
        active: 20,
        recovery: 40,
        hitStun: 50,
        rangeX: 180,
        rangeY: 100,
        type: 'mid',
        knockback: 25
      },
      UPPERCUT: {
        name: 'TBD',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'TBD',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'TBD',
        damage: 14,
        meterGain: 12,
        startup: 8,
        active: 6,
        recovery: 18,
        hitStun: 22,
        rangeX: 70,
        rangeY: 120,
        type: 'high',
        knockback: 20
      },
      CROUCH_ATTACK_K: {
        name: 'TBD',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'TBD',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'TBD',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  },
  recuperator: {
    id: 'recuperator',
    name: 'TBD',
    archetype: 'TBD',
    portrait: '/assets/mugshots/kano.png',
    styles: ['TBD', 'TBD'],
    scale: 1.0,
    projectileOrigin: { x: 130, y: 220 },
    projectileSprite: "/assets/kano/sprites/special/109.png",
    stats: {
      speed: 1.0,
      power: 1.0,
      defense: 1.0
    },
    meterName: 'TBD',
    comboTitles: ['TBD', 'TBD', 'TBD', 'TBD', 'TBD'],
    moves: {
      THROW: {
        name: 'TBD',
        damage: 20,
        meterGain: 10,
        startup: 5,
        active: 5,
        recovery: 20,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 100,
        isGrab: true
      },
      ATTACK_LP: {
        name: 'TBD',
        damage: 4,
        meterGain: 5,
        startup: 4,
        active: 4,
        recovery: 6,
        hitStun: 10,
        rangeX: 70,
        rangeY: 40,
        type: 'high',
        knockback: 2
      },
      ATTACK_RP: {
        name: 'TBD',
        damage: 10,
        meterGain: 10,
        startup: 8,
        active: 6,
        recovery: 12,
        hitStun: 15,
        rangeX: 80,
        rangeY: 40,
        type: 'high',
        knockback: 5
      },
      ATTACK_LK: {
        name: 'TBD',
        damage: 6,
        meterGain: 8,
        startup: 6,
        active: 5,
        recovery: 10,
        hitStun: 12,
        rangeX: 75,
        rangeY: 30,
        type: 'low',
        knockback: 3
      },
      ATTACK_RK: {
        name: 'TBD',
        damage: 18,
        meterGain: 15,
        startup: 10,
        active: 8,
        recovery: 20,
        hitStun: 25,
        rangeX: 140,
        rangeY: 60,
        type: 'mid',
        knockback: 25
      },
      SPECIAL_1: {
        name: 'TBD',
        damage: 5,
        meterGain: 10,
        startup: 12,
        active: 20,
        recovery: 20,
        hitStun: 10,
        rangeX: 100,
        rangeY: 40,
        type: 'mid',
        knockback: 5,
        isProjectile: true
      },
      SPECIAL_2: {
        name: 'TBD',
        damage: 25,
        meterGain: 20,
        startup: 8,
        active: 5,
        recovery: 30,
        hitStun: 40,
        rangeX: 60,
        rangeY: 50,
        type: 'mid',
        knockback: 0
      },
      SPECIAL_3: {
        name: 'TBD',
        damage: 22,
        meterGain: 18,
        startup: 12,
        active: 15,
        recovery: 25,
        hitStun: 35,
        rangeX: 120,
        rangeY: 60,
        type: 'high',
        knockback: 15
      },
      SPECIAL_4: {
        name: 'TBD',
        damage: 28,
        meterGain: 25,
        startup: 18,
        active: 20,
        recovery: 40,
        hitStun: 50,
        rangeX: 180,
        rangeY: 100,
        type: 'mid',
        knockback: 25
      },
      UPPERCUT: {
        name: 'TBD',
        damage: 40,
        meterGain: 20,
        startup: 8,
        active: 8,
        recovery: 12,
        hitStun: 60,
        rangeX: 80,
        rangeY: 140,
        type: 'high',
        knockback: 10,
        launchForce: 25
      },
      SWEEP: {
        name: 'TBD',
        damage: 15,
        meterGain: 15,
        startup: 9,
        active: 12,
        recovery: 22,
        hitStun: 60,
        rangeX: 95,
        rangeY: 35,
        type: 'low',
        knockback: 15,
        groundBounce: true
      },
      CROUCH_ATTACK_P: {
        name: 'TBD',
        damage: 14,
        meterGain: 12,
        startup: 8,
        active: 6,
        recovery: 18,
        hitStun: 22,
        rangeX: 70,
        rangeY: 120,
        type: 'high',
        knockback: 20
      },
      CROUCH_ATTACK_K: {
        name: 'TBD',
        damage: 10,
        meterGain: 12,
        startup: 8,
        active: 8,
        recovery: 18,
        hitStun: 20,
        rangeX: 85,
        rangeY: 20,
        type: 'low',
        knockback: 0
      },
      JUMP_ATTACK_P: {
        name: 'TBD',
        damage: 8,
        meterGain: 10,
        startup: 4,
        active: 10,
        recovery: 10,
        hitStun: 15,
        rangeX: 70,
        rangeY: 80,
        type: 'mid',
        knockback: 8
      },
      JUMP_ATTACK_K: {
        name: 'TBD',
        damage: 12,
        meterGain: 12,
        startup: 6,
        active: 12,
        recovery: 12,
        hitStun: 20,
        rangeX: 90,
        rangeY: 80,
        type: 'mid',
        knockback: 15
      }
    }
  }
};

export const STAGES = {
  scorpionsLair: "/assets/arenas/scorpionslair/p_bg.png",
  jadesDesert: "/assets/arenas/jadesdesert/p_bg.png",
  scislacBusorez: "/assets/arenas/scislacbusorez/p_bg.png",
  waterfront: "/assets/arenas/waterfront/p_5.png",
  rooftop: "/assets/arenas/rooftop/parallax.png",
  subway: "/assets/arenas/subway/parallax.png",
  balcony: "/assets/arenas/thebalcony/03.png"
} as const;

export const MAX_HP = 100;
export const MAX_METER = 100;
export const GRAVITY = 0.8;
export const JUMP_FORCE = 32;
export const MOVE_SPEED = 6;
export const STAGE_WIDTH = 2400; // Much wider arena
export const STAGE_LEFT_BOUND = 100;
export const STAGE_RIGHT_BOUND = 2300;
