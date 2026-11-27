// Generated from the sprites by audit.ts derive(), with two rules: reach at
// least 40 px, and standing high attacks extend down to 96 px so they hit any
// standing body and pass over any crouch. Reach is capped per move type
// (CAP in audit.ts) so nothing outranges every answer to it.
// Uppercuts keep their authored box: the art shows the arm straight up, but
// the swing that gets it there passes in front of the body.
// Regenerate after changing any attack animation.
export const BOXES: Record<string, { stand: number; crouch: number; moves: Record<string, { x: number; y: number; w: number; h: number }> }> = {
  "khayati": {
   "stand": 117,
   "crouch": 70,
   "moves": {
    "lp": {
     "x": 19,
     "y": 96,
     "w": 21,
     "h": 31
    },
    "hp": {
     "x": 19,
     "y": 96,
     "w": 21,
     "h": 31
    },
    "lk": {
     "x": 19,
     "y": 69,
     "w": 48,
     "h": 15
    },
    "hk": {
     "x": 19,
     "y": 96,
     "w": 43,
     "h": 35
    },
    "roundhouse": {
     "x": 19,
     "y": 96,
     "w": 43,
     "h": 35
    },
    "cp": {
     "x": 19,
     "y": 53,
     "w": 21,
     "h": 14
    },
    "ck": {
     "x": 19,
     "y": 2,
     "w": 41,
     "h": 24
    },
    "sweep": {
     "x": 19,
     "y": 0,
     "w": 63,
     "h": 29
    },
    "jp": {
     "x": 19,
     "y": 32,
     "w": 33,
     "h": 24
    },
    "jk": {
     "x": 19,
     "y": 0,
     "w": 33,
     "h": 24
    },
    "s2": {
     "x": 19,
     "y": 1,
     "w": 65,
     "h": 61
    },
    "s3": {
     "x": 19,
     "y": 103,
     "w": 46,
     "h": 16
    }
   }
  },
  "bureaucrat": {
   "stand": 126,
   "crouch": 77,
   "moves": {
    "lp": {
     "x": 19,
     "y": 96,
     "w": 28,
     "h": 28
    },
    "hp": {
     "x": 19,
     "y": 96,
     "w": 28,
     "h": 30
    },
    "lk": {
     "x": 19,
     "y": 81,
     "w": 44,
     "h": 15
    },
    "hk": {
     "x": 19,
     "y": 96,
     "w": 34,
     "h": 45
    },
    "roundhouse": {
     "x": 19,
     "y": 96,
     "w": 34,
     "h": 45
    },
    "cp": {
     "x": 19,
     "y": 63,
     "w": 23,
     "h": 14
    },
    "ck": {
     "x": 19,
     "y": 7,
     "w": 37,
     "h": 21
    },
    "sweep": {
     "x": 19,
     "y": 4,
     "w": 57,
     "h": 24
    },
    "jp": {
     "x": 19,
     "y": 31,
     "w": 33,
     "h": 25
    },
    "jk": {
     "x": 19,
     "y": 2,
     "w": 33,
     "h": 22
    },
    "s2": {
     "x": 19,
     "y": 0,
     "w": 32,
     "h": 47
    },
    "s3": {
     "x": 19,
     "y": 26,
     "w": 72,
     "h": 14
    }
   }
  },
  "professor": {
   "stand": 117,
   "crouch": 86,
   "moves": {
    "lp": {
     "x": 19,
     "y": 96,
     "w": 31,
     "h": 38
    },
    "hp": {
     "x": 19,
     "y": 95,
     "w": 25,
     "h": 14
    },
    "lk": {
     "x": 19,
     "y": 112,
     "w": 31,
     "h": 25
    },
    "hk": {
     "x": 19,
     "y": 96,
     "w": 35,
     "h": 44
    },
    "roundhouse": {
     "x": 19,
     "y": 96,
     "w": 35,
     "h": 44
    },
    "cp": {
     "x": 19,
     "y": 65,
     "w": 21,
     "h": 14
    },
    "ck": {
     "x": 19,
     "y": 8,
     "w": 41,
     "h": 26
    },
    "sweep": {
     "x": 19,
     "y": 4,
     "w": 63,
     "h": 29
    },
    "jp": {
     "x": 19,
     "y": 28,
     "w": 33,
     "h": 23
    },
    "jk": {
     "x": 19,
     "y": 93,
     "w": 33,
     "h": 25
    },
    "s2": {
     "x": 19,
     "y": 62,
     "w": 23,
     "h": 18
    },
    "s3": {
     "x": 19,
     "y": 56,
     "w": 22,
     "h": 57
    }
   }
  },
  "maoist": {
   "stand": 122,
   "crouch": 87,
   "moves": {
    "lp": {
     "x": 19,
     "y": 96,
     "w": 21,
     "h": 36
    },
    "hp": {
     "x": 19,
     "y": 96,
     "w": 21,
     "h": 33
    },
    "lk": {
     "x": 19,
     "y": 77,
     "w": 37,
     "h": 17
    },
    "hk": {
     "x": 19,
     "y": 96,
     "w": 35,
     "h": 32
    },
    "roundhouse": {
     "x": 19,
     "y": 96,
     "w": 35,
     "h": 32
    },
    "cp": {
     "x": 19,
     "y": 65,
     "w": 21,
     "h": 14
    },
    "ck": {
     "x": 19,
     "y": 5,
     "w": 38,
     "h": 25
    },
    "sweep": {
     "x": 19,
     "y": 0,
     "w": 63,
     "h": 29
    },
    "jp": {
     "x": 19,
     "y": 0,
     "w": 28,
     "h": 18
    },
    "jk": {
     "x": 19,
     "y": 0,
     "w": 30,
     "h": 25
    },
    "s3": {
     "x": 19,
     "y": 92,
     "w": 21,
     "h": 14
    }
   }
  },
  "debord": {
   "stand": 122,
   "crouch": 72,
   "moves": {
    "lp": {
     "x": 19,
     "y": 96,
     "w": 24,
     "h": 32
    },
    "hp": {
     "x": 19,
     "y": 94,
     "w": 30,
     "h": 18
    },
    "lk": {
     "x": 19,
     "y": 79,
     "w": 51,
     "h": 19
    },
    "hk": {
     "x": 19,
     "y": 96,
     "w": 40,
     "h": 41
    },
    "roundhouse": {
     "x": 19,
     "y": 96,
     "w": 40,
     "h": 41
    },
    "cp": {
     "x": 19,
     "y": 59,
     "w": 27,
     "h": 15
    },
    "ck": {
     "x": 19,
     "y": 1,
     "w": 39,
     "h": 28
    },
    "sweep": {
     "x": 19,
     "y": 0,
     "w": 63,
     "h": 33
    },
    "jp": {
     "x": 19,
     "y": 39,
     "w": 26,
     "h": 25
    },
    "jk": {
     "x": 19,
     "y": 0,
     "w": 33,
     "h": 30
    },
    "s2": {
     "x": 19,
     "y": 96,
     "w": 23,
     "h": 15
    },
    "s3": {
     "x": 19,
     "y": 0,
     "w": 54,
     "h": 47
    }
   }
  }
};
