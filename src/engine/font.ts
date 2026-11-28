// 5x7 bitmap font, drawn pixel by pixel. Every glyph is 5 columns x 7 rows,
// '#' = ink. Text is always rendered through drawText so nothing on screen
// uses browser font smoothing.

const G: Record<string, string[]> = {
  A: [' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  B: ['#### ', '#   #', '#   #', '#### ', '#   #', '#   #', '#### '],
  C: [' ####', '#    ', '#    ', '#    ', '#    ', '#    ', ' ####'],
  D: ['#### ', '#   #', '#   #', '#   #', '#   #', '#   #', '#### '],
  E: ['#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  F: ['#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#    '],
  G: [' ####', '#    ', '#    ', '#  ##', '#   #', '#   #', ' ####'],
  H: ['#   #', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  I: ['#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '#####'],
  J: ['  ###', '    #', '    #', '    #', '    #', '#   #', ' ### '],
  K: ['#   #', '#  # ', '# #  ', '##   ', '# #  ', '#  # ', '#   #'],
  L: ['#    ', '#    ', '#    ', '#    ', '#    ', '#    ', '#####'],
  M: ['#   #', '## ##', '# # #', '# # #', '#   #', '#   #', '#   #'],
  N: ['#   #', '##  #', '# # #', '#  ##', '#   #', '#   #', '#   #'],
  O: [' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  P: ['#### ', '#   #', '#   #', '#### ', '#    ', '#    ', '#    '],
  Q: [' ### ', '#   #', '#   #', '#   #', '# # #', '#  # ', ' ## #'],
  R: ['#### ', '#   #', '#   #', '#### ', '# #  ', '#  # ', '#   #'],
  S: [' ####', '#    ', '#    ', ' ### ', '    #', '    #', '#### '],
  T: ['#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '  #  '],
  U: ['#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  V: ['#   #', '#   #', '#   #', '#   #', '#   #', ' # # ', '  #  '],
  W: ['#   #', '#   #', '#   #', '# # #', '# # #', '## ##', '#   #'],
  X: ['#   #', '#   #', ' # # ', '  #  ', ' # # ', '#   #', '#   #'],
  Y: ['#   #', '#   #', ' # # ', '  #  ', '  #  ', '  #  ', '  #  '],
  Z: ['#####', '    #', '   # ', '  #  ', ' #   ', '#    ', '#####'],
  '0': [' ### ', '#   #', '#  ##', '# # #', '##  #', '#   #', ' ### '],
  '1': ['  #  ', ' ##  ', '  #  ', '  #  ', '  #  ', '  #  ', ' ### '],
  '2': [' ### ', '#   #', '    #', '   # ', '  #  ', ' #   ', '#####'],
  '3': ['#### ', '    #', '    #', ' ### ', '    #', '    #', '#### '],
  '4': ['   # ', '  ## ', ' # # ', '#  # ', '#####', '   # ', '   # '],
  '5': ['#####', '#    ', '#### ', '    #', '    #', '#   #', ' ### '],
  '6': [' ### ', '#    ', '#    ', '#### ', '#   #', '#   #', ' ### '],
  '7': ['#####', '    #', '   # ', '  #  ', '  #  ', '  #  ', '  #  '],
  '8': [' ### ', '#   #', '#   #', ' ### ', '#   #', '#   #', ' ### '],
  '9': [' ### ', '#   #', '#   #', ' ####', '    #', '    #', ' ### '],
  ' ': ['     ', '     ', '     ', '     ', '     ', '     ', '     '],
  '.': ['     ', '     ', '     ', '     ', '     ', ' ##  ', ' ##  '],
  ',': ['     ', '     ', '     ', '     ', ' ##  ', '  #  ', ' #   '],
  ':': ['     ', ' ##  ', ' ##  ', '     ', ' ##  ', ' ##  ', '     '],
  ';': ['     ', ' ##  ', ' ##  ', '     ', ' ##  ', '  #  ', ' #   '],
  '!': ['  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '     ', '  #  '],
  '?': [' ### ', '#   #', '    #', '   # ', '  #  ', '     ', '  #  '],
  '-': ['     ', '     ', '     ', '#####', '     ', '     ', '     '],
  '+': ['     ', '  #  ', '  #  ', '#####', '  #  ', '  #  ', '     '],
  "'": ['  #  ', '  #  ', ' #   ', '     ', '     ', '     ', '     '],
  '"': [' # # ', ' # # ', '     ', '     ', '     ', '     ', '     '],
  '/': ['    #', '    #', '   # ', '  #  ', ' #   ', '#    ', '#    '],
  '(': ['   # ', '  #  ', ' #   ', ' #   ', ' #   ', '  #  ', '   # '],
  ')': [' #   ', '  #  ', '   # ', '   # ', '   # ', '  #  ', ' #   '],
  '&': [' ##  ', '#  # ', '# #  ', ' #   ', '# # #', '#  # ', ' ## #'],
  '%': ['##   ', '##  #', '   # ', '  #  ', ' #   ', '#  ##', '   ##'],
  '#': [' # # ', ' # # ', '#####', ' # # ', '#####', ' # # ', ' # # '],
  '=': ['     ', '     ', '#####', '     ', '#####', '     ', '     '],
  '>': [' #   ', '  #  ', '   # ', '    #', '   # ', '  #  ', ' #   '],
  '<': ['   # ', '  #  ', ' #   ', '#    ', ' #   ', '  #  ', '   # '],
  '$': ['  #  ', ' ####', '# #  ', ' ### ', '  # #', '#### ', '  #  '],
  '*': ['     ', '# # #', ' ### ', '#####', ' ### ', '# # #', '     '],
  // arrows for directions in move lists, so Down never reads as the D key
  '↓': ['  #  ', '  #  ', '  #  ', '  #  ', '# # #', ' ### ', '  #  '],
  '↑': ['  #  ', ' ### ', '# # #', '  #  ', '  #  ', '  #  ', '  #  '],
  '→': ['     ', '   # ', '    #', '#####', '    #', '   # ', '     '],
  '←': ['     ', ' #   ', '#    ', '#####', '#    ', ' #   ', '     '],
  // accented capitals: the full letter with its mark in two rows above the
  // cap height (drawText lifts these 9-row glyphs by 2 rows)
  'É': ['   # ', '  #  ', '#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  'È': [' #   ', '  #  ', '#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  'Ê': ['  #  ', ' # # ', '#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  'Ë': [' # # ', '     ', '#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  'À': [' #   ', '  #  ', ' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  'Â': ['  #  ', ' # # ', ' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  'Á': ['   # ', '  #  ', ' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  'Ä': [' # # ', '     ', ' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  'Ô': ['  #  ', ' # # ', ' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Ö': [' # # ', '     ', ' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Ó': ['   # ', '  #  ', ' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Û': ['  #  ', ' # # ', '#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Ù': [' #   ', '  #  ', '#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Ü': [' # # ', '     ', '#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Ú': ['   # ', '  #  ', '#   #', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  'Î': ['  #  ', ' # # ', '#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '#####'],
  'Ï': [' # # ', '     ', '#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '#####'],
  'Í': ['   # ', '  #  ', '#####', '  #  ', '  #  ', '  #  ', '  #  ', '  #  ', '#####'],
  'Ç': [' ####', '#    ', '#    ', '#    ', '#    ', ' ####', '  #  '],
};

// Accented letters without a glyph of their own fall back to the base letter
// (the font is caps-only).
const FOLD: Record<string, string> = { '’': "'", '‘': "'", '“': '"', '”': '"', '—': '-', '–': '-' };

export const GLYPH_W = 5;
export const GLYPH_H = 7;

// Pre-render each glyph once per colour into a small canvas for fast blits.
const cache = new Map<string, HTMLCanvasElement>();
function glyph(ch: string, color: string): HTMLCanvasElement | null {
  const rows = G[ch];
  if (!rows) return null;
  const key = ch + color;
  let c = cache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = GLYPH_W;
  c.height = rows.length;
  const g = c.getContext('2d')!;
  g.fillStyle = color;
  rows.forEach((row, y) => {
    for (let x = 0; x < GLYPH_W; x++) if (row[x] === '#') g.fillRect(x, y, 1, 1);
  });
  cache.set(key, c);
  return c;
}

export interface TextOpts {
  color?: string;
  shadow?: string | null; // hard 1px drop shadow, lower right
  scale?: number;         // integer pixel scale
  align?: 'left' | 'center' | 'right';
  spacing?: number;       // extra px between glyphs, before scale
}

export function measureText(text: string, scale = 1, spacing = 1): number {
  const n = [...text].length;
  return n === 0 ? 0 : (n * (GLYPH_W + spacing) - spacing) * scale;
}

export function drawText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, opts: TextOpts = {}) {
  const { color = '#ffffff', shadow = '#000000', scale = 1, align = 'left', spacing = 1 } = opts;
  const up = text.toUpperCase();
  const w = measureText(up, scale, spacing);
  let cx = Math.round(align === 'center' ? x - w / 2 : align === 'right' ? x - w : x);
  const cy = Math.round(y);
  for (const raw of up) {
    const ch = G[raw] ? raw : FOLD[raw] ?? '?';
    // a glyph taller than 7 rows (an accented capital) rises above the line
    const gh = G[ch]?.length ?? GLYPH_H, lift = (gh - GLYPH_H) * scale;
    if (shadow) {
      const s = glyph(ch, shadow);
      if (s) ctx.drawImage(s, cx + scale, cy + scale - lift, GLYPH_W * scale, gh * scale);
    }
    const g = glyph(ch, color);
    if (g) ctx.drawImage(g, cx, cy - lift, GLYPH_W * scale, gh * scale);
    cx += (GLYPH_W + spacing) * scale;
  }
  return w;
}

// Word-wrap to a pixel width; returns lines.
export function wrapText(text: string, maxW: number, scale = 1, spacing = 1): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (measureText(test, scale, spacing) > maxW && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
