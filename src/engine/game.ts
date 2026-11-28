// The whole game as one state machine: title -> select -> (story -> versus ->
// fight) x ladder, bonus stage, finishers, lose/continue, ending. Every screen
// draws into the same 400x240 canvas through the bitmap font.

import { W, H, FPS, FLOOR, makeMatch, step, NO_INPUT, FINISHER_FRAMES, type InputFrame, type Match } from './sim';
import { loadBank, loadImage, type Bank } from './sprites';
import { drawMatch, PAL, type Scene } from './render';
import { makeAI, aiInput, type AIState } from './ai';
import { DIFFICULTY, stageLevel } from './difficulty';
import { MOVESETS } from './moves';
import { drawText, wrapText, measureText } from './font';
import { ROSTER, SELECT_IDS, SELECT_ROWS, UNLOCKABLE_IDS, ladderFor, scenarioFor, loseScenario, endingFor, STAGE_BGS, STORY_BG, UI, BONUS_STATES, matchTexts, FINISHERS } from './content';
import type { Scenario } from '../narrative';
import audioManager from '../audioManager';

// move notation with arrows for directions: 'D,F + LP' -> '↓,→ + LP'
const ARROW: Record<string, string> = { F: '→', B: '←', D: '↓', U: '↑' };
const arrows = (n: string) => n.split(/([,+ ])/).map(t => ARROW[t] ?? t).join('');

// saved settings and unlocks: storage may be missing, full, or hold junk,
// and none of that should stop the game from starting
const store = {
  get(k: string): string | null { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* not saved */ } },
};
function readList(k: string): string[] {
  try { const v = JSON.parse(store.get(k) ?? '[]'); return Array.isArray(v) ? v.filter(x => typeof x === 'string') : []; } catch { return []; }
}

export type ScreenId = 'title' | 'select' | 'story' | 'versus' | 'fight' | 'bonusIntro' | 'bonus' | 'lose' | 'continue' | 'gameover' | 'ending';

export interface Keys { held: Set<string>; pressed: Set<string> } // pressed = went down this frame

const SOUND: Record<string, string> = {
  roundStart: 'roundStart', fight: 'menuConfirm', hitLight: 'hitLight', hitHeavy: 'hitHeavy', block: 'block',
  fireball: 'projectile', ko: 'hitHeavy', finishHim: 'finishHim', fatality: 'spectacle', grab: 'block', toasty: 'toasty',
};

const MUSIC = ['arenaMusic1', 'arenaMusic2', 'arenaMusic3', 'arenaMusic4', 'arenaMusic5'];

// The TOASTY! Debord is a black silhouette; a 1 px light outline keeps it
// visible on dark stages. Built once from the image.
let toastyCanvas: HTMLCanvasElement | null = null;
function toastyHead(): HTMLCanvasElement | null {
  if (toastyCanvas) return toastyCanvas;
  const src = img('/assets/noobsaibot/debord-toasty.png');
  if (!src) return null;
  const w = src.naturalWidth + 2, h = src.naturalHeight + 2;
  const halo = document.createElement('canvas'); halo.width = w; halo.height = h;
  const hg = halo.getContext('2d')!;
  for (const [dx, dy] of [[0, 1], [2, 1], [1, 0], [1, 2]]) hg.drawImage(src, dx, dy);
  hg.globalCompositeOperation = 'source-in'; hg.fillStyle = '#c8c0b0'; hg.fillRect(0, 0, w, h);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.drawImage(halo, 0, 0); g.drawImage(src, 1, 1);
  return (toastyCanvas = c);
}

const imgs = new Map<string, HTMLImageElement | null>();
function img(src: string | undefined): HTMLImageElement | null {
  if (!src) return null;
  if (!imgs.has(src)) { imgs.set(src, null); loadImage(src).then(i => imgs.set(src, i)); }
  return imgs.get(src) ?? null;
}

// draw an image scaled to the given size with nearest-neighbour sampling
function blit(ctx: CanvasRenderingContext2D, i: HTMLImageElement | null, x: number, y: number, w?: number, h?: number, flip = false) {
  if (!i) return;
  const dw = Math.round(w ?? i.naturalWidth), dh = Math.round(h ?? i.naturalHeight);
  ctx.save();
  if (flip) { ctx.translate(Math.round(x) + dw, Math.round(y)); ctx.scale(-1, 1); ctx.drawImage(i, 0, 0, dw, dh); }
  else ctx.drawImage(i, Math.round(x), Math.round(y), dw, dh);
  ctx.restore();
}

function frame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill = '#0c0a08', edge = PAL.gold) {
  ctx.fillStyle = PAL.ink; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  ctx.fillStyle = edge; ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}

// The in-game wordmark, set in the pixel font at its display size: a small
// "SOCIETY OF THE" over "SMACKTACLE" in gold with a dark red drop.
function drawWordmark(ctx: CanvasRenderingContext2D, cx: number, y: number, scale: number) {
  drawText(ctx, 'SOCIETY OF THE', cx, y, { color: PAL.gold, shadow: '#5a0a0a', align: 'center' });
  drawText(ctx, 'SMACKTACLE', cx + 1, y + 9, { color: '#5a0a0a', shadow: null, scale, align: 'center' });
  drawText(ctx, 'SMACKTACLE', cx, y + 8, { color: PAL.gold, shadow: '#2a0806', scale, align: 'center' });
}

function dim(ctx: CanvasRenderingContext2D, a: number) { ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }

const blink = (t: number, rate = 30) => Math.floor(t / rate) % 2 === 0;

export class Game {
  screen: ScreenId = 'title';
  t = 0;                       // frames on this screen
  player = 'khayati';
  cursor = 0;
  ladder: string[] = [];
  stage = 0;                   // index into ladder of the next/current opponent
  bonusDone = false;
  scenario: Scenario | null = null;
  line = 0;                    // dialogue line
  typed = 0;                   // characters revealed
  match: Match | null = null;
  scene: Scene | null = null;
  ai: AIState | null = null;
  paused = false;
  pauseCursor = 0;
  continues = 0;
  debug = false;                 // F2 in dev: show hitboxes
  difficulty = Math.max(0, Math.min(DIFFICULTY.length - 1, Math.floor(Number(store.get('sos.difficulty') ?? 0) || 0)));
  unlockedDebord = store.get('sos.debord') === '1';
  loading = false;

  go(s: ScreenId) {
    this.screen = s; this.t = 0;
    if (s === 'title' || s === 'select' || s === 'gameover') audioManager.stopMusic();
  }

  // every slot is on the grid; Debord's is a locked "?" until the ladder is
  // beaten, and each of the bottom row's four unlocks once the player beats them.
  unlocked = new Set<string>(readList('sos.unlocked'));
  roster(): string[] { return [...SELECT_IDS]; }
  locked(id: string): boolean {
    if (id === 'debord') return !this.unlockedDebord;
    return UNLOCKABLE_IDS.includes(id) && !this.unlocked.has(id);
  }
  unlock(id: string) {
    if (!UNLOCKABLE_IDS.includes(id) || this.unlocked.has(id)) return;
    this.unlocked.add(id); store.set('sos.unlocked', JSON.stringify([...this.unlocked]));
  }
  opponent(): string { return this.ladder[this.stage]; }

  // ---------- update ----------
  update(k: Keys) {
    this.t++;
    const enter = k.pressed.has('Enter') || k.pressed.has('Space');
    switch (this.screen) {
      case 'title':
        // left/right changes the difficulty; Enter starts
        if (k.pressed.has('ArrowLeft') || k.pressed.has('ArrowRight')) {
          this.difficulty = (this.difficulty + (k.pressed.has('ArrowRight') ? 1 : DIFFICULTY.length - 1)) % DIFFICULTY.length;
          store.set('sos.difficulty', String(this.difficulty));
          audioManager.play('menuMove', { volume: 0.6 });
        }
        if (enter) { audioManager.play('menuConfirm'); this.cursor = 0; this.go('select'); }
        break;
      case 'select': {
        const r = this.roster();
        const mv = (d: number) => {
          // step along the grid, skipping locked slots
          let c = this.cursor;
          for (let i = 0; i < r.length; i++) { c = (c + d + r.length * 3) % r.length; if (!this.locked(r[c])) break; }
          this.cursor = c; audioManager.play('menuMove', { volume: 0.6 });
        };
        const vert = (d: number) => {
          // the nearest open card in the next row up or down that has one
          const cells = selectCells(), cur = cells[this.cursor], rows = SELECT_ROWS.length;
          for (let k = 1; k <= rows; k++) {
            const row = (cur.row + d * k + rows * 2) % rows;
            const open = cells.map((c, i) => ({ c, i })).filter(o => o.c.row === row && !this.locked(r[o.i]));
            if (!open.length) continue;
            open.sort((a, b) => Math.abs(a.c.x - cur.x) - Math.abs(b.c.x - cur.x));
            this.cursor = open[0].i; break;
          }
          audioManager.play('menuMove', { volume: 0.6 });
        };
        if (k.pressed.has('ArrowRight')) mv(1);
        if (k.pressed.has('ArrowLeft')) mv(-1);
        if (k.pressed.has('ArrowDown')) vert(1);
        if (k.pressed.has('ArrowUp')) vert(-1);
        if (k.pressed.has('Escape')) this.go('title');
        if (enter && !this.locked(r[this.cursor])) {
          this.player = r[this.cursor];
          this.ladder = ladderFor(this.player, this.unlocked);
          this.stage = 0; this.bonusDone = false; this.continues = 0;
          audioManager.play('characterSelect');
          this.startStory();
        }
        break;
      }
      case 'story': case 'lose': case 'ending': {
        const sc = this.scenario;
        if (!sc) { this.afterScene(); break; }
        const text = sc.dialogue[this.line]?.text ?? '';
        if (this.t % 2 === 0) this.typed = Math.min(text.length, this.typed + 1);
        if (enter) {
          if (this.typed < text.length) this.typed = text.length;
          else if (this.line < sc.dialogue.length - 1) { this.line++; this.typed = 0; audioManager.play('menuMove', { volume: 0.4 }); }
          else this.afterScene();
        }
        if (k.pressed.has('Escape')) this.afterScene();
        break;
      }
      case 'versus':
        if (this.t > 130 || (enter && this.t > 20)) this.startFight();
        break;
      case 'bonusIntro':
        if (this.t > 120 || (enter && this.t > 20)) this.startBonus();
        break;
      case 'fight': case 'bonus':
        this.updateFight(k);
        break;
      case 'continue':
        if (enter) { this.continues++; audioManager.play('menuConfirm'); this.startStory(); }
        else if (this.t > 10 * FPS) this.go('gameover');
        break;
      case 'gameover':
        if (this.t > 4 * FPS || (enter && this.t > 40)) this.go('title');
        break;
    }
    k.pressed.clear();
  }

  startStory() {
    this.scenario = scenarioFor(this.player, this.opponent());
    this.line = 0; this.typed = 0;
    this.go('story');
  }

  afterScene() {
    if (this.screen === 'story') { this.go('versus'); return; }
    if (this.screen === 'lose') { this.go('continue'); return; }
    if (this.screen === 'ending') { this.go('title'); return; }
  }

  async prepareMatch(p2: string, bonus: boolean) {
    this.loading = true;
    this.match = null; this.scene = null;
    const last = this.stage >= this.ladder.length - 1;
    const bg = bonus ? STORY_BG : STAGE_BGS[last ? STAGE_BGS.length - 1 : this.stage % (STAGE_BGS.length - 1)];
    const [b1, b2, bgImg] = await Promise.all([loadBank(this.player), bonus ? Promise.resolve({} as Bank) : loadBank(p2), loadImage(bg)]);
    const projSrcs = [...(MOVESETS[this.player]?.specials ?? []), ...(MOVESETS[p2]?.specials ?? [])].map(s => s.move.projectile?.sprite).filter(Boolean) as string[];
    const projImgs: Record<string, HTMLImageElement | null> = {};
    await Promise.all(projSrcs.map(async s => { projImgs[s] = await loadImage(s); }));
    // either side can perform its finisher, so load both props
    for (const id of [this.player, p2]) { const fp = FINISHERS[id]?.prop; if (fp) projImgs[fp] = await loadImage(fp); }
    this.match = makeMatch(this.player, p2, matchTexts(this.player, p2), (Date.now() % 100000) + 1, bonus ? { seconds: 20, bonus: true } : {});
    this.scene = { banks: [b1, b2], bg: bgImg, projImgs, names: [MOVESETS[this.player].shortName, bonus ? '' : MOVESETS[p2].shortName], hpShown: [1, 1] };
    this.ai = makeAI(stageLevel(DIFFICULTY[this.difficulty].levels, this.stage, this.ladder.length) - 0.1 * this.continues);
    this.loading = false;
    audioManager.playMusic(MUSIC[(this.stage + (bonus ? 2 : 0)) % MUSIC.length], 0.35);
  }

  startFight() { this.go('fight'); this.paused = false; this.prepareMatch(this.opponent(), false); }
  startBonus() { this.go('bonus'); this.paused = false; this.prepareMatch('commodity', true); }

  updateFight(k: Keys) {
    const m = this.match;
    if (!m || !this.scene) return;
    if (k.pressed.has('Escape') || k.pressed.has('KeyP')) { this.paused = !this.paused; audioManager.play('menuMove'); }
    if (this.paused) {
      if (k.pressed.has('Enter')) this.paused = false;
      if (k.pressed.has('Backspace')) { this.paused = false; this.match = null; this.go('title'); }
      return;
    }
    const inp = toInput(k);
    const bonus = this.screen === 'bonus';
    step(m, inp, bonus ? NO_INPUT : aiInput(this.ai!, m, 1));
    for (const s of m.sounds) { const key = SOUND[s.id]; if (key) audioManager.play(key, { volume: s.vol ?? 0.8 }); }
    m.sounds.length = 0;
    if (m.phase === 'matchOver' && m.phaseT > (bonus ? 150 : 90)) this.afterMatch(m.matchWinner, bonus);
  }

  afterMatch(winner: 0 | 1 | null, bonus: boolean) {
    this.match = null;
    if (bonus) { this.bonusDone = true; this.startStory(); return; }
    if (winner === 0) {
      this.unlock(this.opponent());
      this.stage++;
      if (this.stage >= this.ladder.length) {
        this.unlockedDebord = true; store.set('sos.debord', '1');
        this.scenario = endingFor(this.player); this.line = 0; this.typed = 0; this.go('ending');
        audioManager.stopMusic();
        return;
      }
      // bonus stage halfway up the ladder
      if (this.stage === Math.floor(this.ladder.length / 2) && !this.bonusDone) { this.go('bonusIntro'); return; }
      this.startStory();
    } else {
      audioManager.stopMusic();
      const lose = loseScenario(this.player);
      if (lose) { this.scenario = lose; this.line = 0; this.typed = 0; this.go('lose'); }
      else this.go('continue');
    }
  }

  // ---------- draw ----------
  draw(ctx: CanvasRenderingContext2D) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    switch (this.screen) {
      case 'title': return this.drawTitle(ctx);
      case 'select': return this.drawSelect(ctx);
      case 'story': case 'lose': case 'ending': return this.drawScene(ctx);
      case 'versus': return this.drawVersus(ctx);
      case 'bonusIntro': return this.drawBonusIntro(ctx);
      case 'fight': case 'bonus': return this.drawFight(ctx);
      case 'continue': return this.drawContinue(ctx);
      case 'gameover': return this.drawGameOver(ctx);
    }
  }

  drawTitle(ctx: CanvasRenderingContext2D) {
    const logo = img('/assets/logo.png');
    if (logo) {
      const h = 190, w = Math.round(logo.naturalWidth * (h / logo.naturalHeight));
      blit(ctx, logo, (W - w) / 2, 8, w, h);
    }
    if (blink(this.t, 28)) drawText(ctx, UI.pressStart, W / 2, 202, { color: PAL.gold, scale: 2, align: 'center' });
    const lvl = `${this.difficulty + 1}/${DIFFICULTY.length} ${DIFFICULTY[this.difficulty].name}`;
    drawText(ctx, `DIFFICULTY  < ${lvl} >`, W / 2, 224, { color: PAL.grey, align: 'center' });
  }

  drawSelect(ctx: CanvasRenderingContext2D) {
    drawWordmark(ctx, W / 2, 2, 2);
    drawText(ctx, UI.selectTitle, W / 2, 25, { color: PAL.white, align: 'center' });
    // left: rows of 4, 3 and 4 full mugshot cards (48x59 in a 2 px frame), the
    // middle row set half a card in, as on the MK3 grid
    const r = this.roster();
    selectCells().forEach(({ x: cx, y: cy }, i) => {
      const id = r[i];
      const sel = i === this.cursor;
      frame(ctx, cx, cy, CARD_W, CARD_H, '#1a1410', sel ? (blink(this.t, 8) ? PAL.gold : PAL.red) : '#4a3a2a');
      blit(ctx, img(this.locked(id) ? '/assets/mugshots/questionmark.png' : ROSTER[id].mug), cx + 2, cy + 2, 48, 59);
    });
    // right: the highlighted fighter, framed, with name plate underneath
    const id = r[this.cursor];
    const px = 232, pw = 160, py = 38, ph = 146;
    frame(ctx, px, py, pw, ph, '#0c0a08', '#4a3a2a');
    const v = img(ROSTER[id].versus);
    if (v) {
      const h = ph, w = Math.round(v.naturalWidth * h / v.naturalHeight);
      ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
      blit(ctx, v, px + Math.round((pw - w) / 2), py, w, h);
      ctx.restore();
    }
    frame(ctx, px, 192, pw, 36, '#0c0a08', '#4a3a2a');
    drawText(ctx, ROSTER[id].name, px + 5, 196, { color: PAL.gold });
    drawText(ctx, ROSTER[id].archetype, px + 5, 207, { color: PAL.white });
  }

  drawScene(ctx: CanvasRenderingContext2D) {
    const sc = this.scenario!;
    const bg = img(this.screen === 'ending' ? '/assets/backgrounds/blueportal.png' : STORY_BG);
    if (bg) { blit(ctx, bg, 0, 0, W, H); dim(ctx, 0.55); }
    drawWordmark(ctx, W / 2, 3, 2);
    drawText(ctx, sc.title, W / 2, 36, { color: PAL.gold, scale: 2, align: 'center' });
    const ln = sc.dialogue[Math.min(this.line, sc.dialogue.length - 1)];
    // portraits: player left, opponent right; the speaker is lit, the other dimmed
    const left = this.player, right = this.screen === 'story' ? this.opponent() : this.screen === 'ending' ? this.ladder[this.ladder.length - 1] : null;
    const speakerIsRight = !!right && matchSpeaker(ln?.speaker, right);
    const narr = /narrator/i.test(ln?.speaker ?? '');
    const pv = (id: string, x: number, flip: boolean, lit: boolean) => {
      const v = img(ROSTER[id]?.versus);
      if (!v) return;
      const w = 96, h = Math.round(w * v.naturalHeight / v.naturalWidth);
      blit(ctx, v, x, 66, w, h, flip);
      if (!lit) { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(x, 66, w, h); }
    };
    pv(left, 16, false, !speakerIsRight && !narr);
    if (right) pv(right, W - 16 - 96, true, speakerIsRight);
    if (this.screen === 'story') this.drawHowTo(ctx, 116, 64, W - 232);
    // dialogue box
    const bx = 12, by = 168, bw = W - 24, bh = 60;
    frame(ctx, bx, by, bw, bh);
    if (ln) {
      drawText(ctx, ln.speaker, bx + 6, by + 5, { color: narr ? PAL.grey : PAL.gold });
      const lines = wrapText(ln.text.slice(0, this.typed), bw - 12);
      lines.slice(0, 4).forEach((l, i) => drawText(ctx, l, bx + 6, by + 17 + i * 10, { color: PAL.white }));
      if (this.typed >= ln.text.length && blink(this.t, 16)) drawText(ctx, '>', bx + bw - 10, by + bh - 10, { color: PAL.gold });
    }
    drawText(ctx, `${this.line + 1}/${sc.dialogue.length}`, bx + bw - 6, by + 5, { color: PAL.grey, align: 'right' });
    if (this.screen === 'story') drawText(ctx, UI.stage(this.stage + 1, this.ladder.length), W / 2, 54, { color: PAL.grey, align: 'center' });
  }

  drawVersus(ctx: CanvasRenderingContext2D) {
    const bg = img(STORY_BG);
    if (bg) { blit(ctx, bg, 0, 0, W, H); dim(ctx, 0.4); }
    const slide = Math.max(0, 30 - this.t) * 8;
    const a = img(ROSTER[this.player].versus), b = img(ROSTER[this.opponent()].versus);
    const w = 150;
    if (a) blit(ctx, a, 10 - slide, 30, w, Math.round(w * a.naturalHeight / a.naturalWidth));
    if (b) blit(ctx, b, W - 10 - w + slide, 30, w, Math.round(w * b.naturalHeight / b.naturalWidth), true);
    if (this.t > 30) drawText(ctx, UI.vs, W / 2, 96, { color: PAL.gold, shadow: PAL.redDark, scale: this.t < 36 ? 6 : 5, align: 'center' });
    drawText(ctx, ROSTER[this.player].name, 14, 200, { color: PAL.white, scale: 1 });
    drawText(ctx, ROSTER[this.player].archetype, 14, 210, { color: PAL.grey });
    drawText(ctx, ROSTER[this.opponent()].name, W - 14, 200, { color: PAL.white, align: 'right' });
    drawText(ctx, ROSTER[this.opponent()].archetype, W - 14, 210, { color: PAL.grey, align: 'right' });
  }

  drawBonusIntro(ctx: CanvasRenderingContext2D) {
    drawText(ctx, UI.bonusTitle, W / 2, 80, { color: PAL.gold, shadow: PAL.redDark, scale: 4, align: 'center' });
    if (blink(this.t, 20)) drawText(ctx, UI.bonusHint, W / 2, 130, { color: PAL.white, scale: 2, align: 'center' });
  }

  drawFight(ctx: CanvasRenderingContext2D) {
    const m = this.match, s = this.scene;
    if (!m || !s) { drawText(ctx, 'LOADING', W / 2, H / 2 - 4, { color: PAL.gold, align: 'center' }); return; }
    if (this.screen === 'bonus') s.names[1] = BONUS_STATES[Math.min(BONUS_STATES.length - 1, Math.floor((1 - m.f[1].hp / m.f[1].set.maxHp) * BONUS_STATES.length))];
    s.debug = this.debug;
    drawMatch(ctx, m, s);
    if (this.screen === 'bonus') drawCommodity(ctx, m);
    // TOASTY!: Debord's head pops up from the bottom-right corner and drops back
    if (m.toasty !== undefined && m.frame - m.toasty < 60) {
      const t = m.frame - m.toasty, head = toastyHead();
      const rise = Math.min(1, t / 8) * (t > 48 ? Math.max(0, (60 - t) / 12) : 1);
      // full size, head and shoulders above the bottom edge
      if (head) ctx.drawImage(head, W - head.width + 6, H - Math.round(92 * rise));
      if (t > 6 && t < 50) drawText(ctx, 'TOASTY!', W - 112, H - 70, { color: '#ff9a2a', scale: 2, align: 'right' });
    }
    if (m.phase === 'finisher') this.drawFinisher(ctx, m);
    if (this.paused) this.drawPause(ctx);
  }

  drawFinisher(ctx: CanvasRenderingContext2D, m: Match) {
    const t = m.phaseT;
    // the finisher belongs to whoever won the round, player or CPU
    const winner = m.f[m.roundWinner ?? 0].charId;
    const fin = FINISHERS[winner];
    // 1. darken, 2. the critique typed out, 3. red flash, 4. the verdict stamped
    dim(ctx, Math.min(0.75, t / 40));
    if (t > 20 && t < 200 && fin) {
      const chars = Math.floor((t - 20) * 1.2);
      const lines = wrapText(fin.critique.slice(0, chars), W - 60, 1);
      frame(ctx, 24, 70, W - 48, 18 + lines.length * 10, '#0c0a08', PAL.red);
      lines.forEach((l, i) => drawText(ctx, l, 30, 78 + i * 10, { color: PAL.white }));
      const prop = fin.prop ? this.scene?.projImgs[fin.prop] : null;
      if (prop) { const p = Math.min(1, (t - 20) / 60); const pw = prop.naturalWidth * 2, ph = prop.naturalHeight * 2; blit(ctx, prop, Math.round(40 + p * (W - 120)), Math.round(150 - Math.sin(p * Math.PI) * 40), pw, ph); }
    }
    if (t >= 200 && t < 212) { ctx.fillStyle = (t % 4 < 2) ? PAL.red : PAL.white; ctx.fillRect(0, 0, W, H); }
    if (t >= 212 && fin) {
      const sc = measureText(fin.final, 3) > W - 20 ? 2 : 3;
      drawText(ctx, fin.final, W / 2 + 2, 102, { color: PAL.ink, shadow: null, scale: sc, align: 'center' });
      drawText(ctx, fin.final, W / 2, 100, { color: PAL.red, shadow: PAL.ink, scale: sc, align: 'center' });
      if (t > 250) drawText(ctx, MOVESETS[winner].finisher.name, W / 2, 140, { color: PAL.gold, align: 'center' });
    }
    if (t >= FINISHER_FRAMES - 10) dim(ctx, (t - (FINISHER_FRAMES - 10)) / 10);
  }

  // Between the portraits: the basics in bright text, the character's
  // specials and button strings dimmer underneath.
  drawHowTo(ctx: CanvasRenderingContext2D, x: number, y: number, w: number) {
    const set = MOVESETS[this.player];
    if (!set) return;
    // 8 px rows (7 px glyphs) so the panel ends above the dialogue box
    const rowsBelow = set.specials.length + (set.chains ?? []).length;
    frame(ctx, x, y, w, 4 + 6 * 8 + 3 + rowsBelow * 8 + 2, 'rgba(12,10,8,0.85)', PAL.grey);
    const DIM = '#8a8070', DIMKEY = '#9a7a40';
    const L = (t: string, ly: number, color: string) => drawText(ctx, t, x + 4, ly, { color });
    const R = (t: string, ly: number, color: string) => drawText(ctx, t, x + w - 4, ly, { color, align: 'right' });
    let ly = y + 4;
    // keyboard keys in yellow, what they do in white
    const keyRow = (cells: [string, string][], ry: number) => cells.forEach(([k, what], i) => {
      const cx = x + 4 + [0, 48, 108][i];
      drawText(ctx, k, cx, ry, { color: PAL.gold });
      drawText(ctx, what, cx + measureText(k) + 6, ry, { color: PAL.white });
    });
    keyRow([['Q', 'HP'], ['W', 'BLOCK'], ['E', 'HK']], ly); ly += 8;
    keyRow([['A', 'LP'], ['→+S', 'RUN'], ['D', 'LK']], ly); ly += 8;
    ([['←→', 'MOVE', 4, 22], ['↑', 'JUMP', 52, 64], ['↓', 'CROUCH', 94, 106]] as [string, string, number, number][]).forEach(([k, what, kx, wx]) => {
      drawText(ctx, k, x + kx, ly, { color: PAL.gold }); drawText(ctx, what, x + wx, ly, { color: PAL.white });
    }); ly += 8;
    L('UPPERCUT', ly, PAL.white); drawText(ctx, '↓+HP', x + 58, ly, { color: PAL.gold });
    drawText(ctx, 'SWEEP', x + 96, ly, { color: PAL.white }); R('↓+HK', ly, PAL.gold); ly += 8;
    L('THROW, CLOSE', ly, PAL.white); R('→+LP', ly, PAL.gold); ly += 8;
    L('FINISH, CLOSE', ly, PAL.white); R('→,→+HP', ly, PAL.gold); ly += 11;
    const short = (t: string, max: number) => (t.length > max ? t.slice(0, max - 1).trimEnd() + '.' : t);
    for (const sp of set.specials) { const n = arrows(sp.notation).replace(/ /g, ''); L(short(sp.move.name.toUpperCase(), Math.floor((w - 12 - measureText(n)) / 6)), ly, DIM); R(n, ly, DIMKEY); ly += 8; }
    const label = (id: string) => (id === 'uppercut' ? '↓+HP' : id === 'sweep' ? '↓+HK' : id.toUpperCase());
    for (const c of set.chains ?? []) { L('COMBO', ly, DIM); R(c.map(label).join(' > '), ly, DIMKEY); ly += 8; }
  }

  drawPause(ctx: CanvasRenderingContext2D) {
    dim(ctx, 0.7);
    drawText(ctx, UI.paused, W / 2, 30, { color: PAL.gold, scale: 3, align: 'center' });
    const set = MOVESETS[this.player];
    frame(ctx, 40, 66, W - 80, 128);
    drawText(ctx, UI.moveList, 48, 72, { color: PAL.gold });
    // basics first and bright, specials after and dimmer, as on the pre-fight panel
    const rows: [string, string, boolean][] = [
      [set.normals.uppercut.name, '↓ + HP', true],
      [set.normals.sweep.name, '↓ + HK', true],
      [set.normals.roundhouse.name, '← + HK', true],
      [set.normals.throw.name, '→ + LP, CLOSE', true],
      [set.finisher.name || 'Finisher', '→,→ + HP, CLOSE', true],
      ...set.specials.map(s => [s.move.name, arrows(s.notation), false] as [string, string, boolean]),
    ];
    drawText(ctx, 'Q HP  W BLOCK  E HK  A LP  →+S RUN  D LK', W / 2, 184, { color: PAL.gold, align: 'center' });
    rows.forEach(([n, how, basic], i) => {
      drawText(ctx, n, 48, 86 + i * 12, { color: basic ? PAL.white : '#8a8070' });
      drawText(ctx, how, W - 48, 86 + i * 12, { color: basic ? PAL.gold : '#9a7a40', align: 'right' });
    });
    drawText(ctx, UI.pauseHelp, W / 2, 206, { color: PAL.grey, align: 'center' });
    drawText(ctx, UI.controls, W / 2, 222, { color: PAL.grey, align: 'center' });
  }

  drawContinue(ctx: CanvasRenderingContext2D) {
    const left = Math.max(0, 9 - Math.floor(this.t / FPS));
    drawText(ctx, UI.continueQ, W / 2, 70, { color: PAL.gold, scale: 3, align: 'center' });
    drawText(ctx, String(left), W / 2, 110, { color: PAL.red, shadow: PAL.ink, scale: 6, align: 'center' });
    if (blink(this.t, 20)) drawText(ctx, UI.pressStart, W / 2, 180, { color: PAL.white, align: 'center' });
  }

  drawGameOver(ctx: CanvasRenderingContext2D) {
    drawText(ctx, UI.gameOver, W / 2, 100, { color: PAL.red, shadow: PAL.ink, scale: 4, align: 'center' });
  }
}

// Select grid cards, in SELECT_IDS order: rows of SELECT_ROWS, each row centred
// on the widest one.
const CARD_W = 52, CARD_H = 63, CARD_GAP = 3;
function selectCells(): { x: number; y: number; row: number }[] {
  const widest = Math.max(...SELECT_ROWS);
  const gw = widest * CARD_W + (widest - 1) * CARD_GAP;
  const out: { x: number; y: number; row: number }[] = [];
  SELECT_ROWS.forEach((n, row) => {
    const x0 = 8 + Math.round((gw - (n * CARD_W + (n - 1) * CARD_GAP)) / 2);
    for (let c = 0; c < n; c++) out.push({ x: x0 + c * (CARD_W + CARD_GAP), y: 38 + row * (CARD_H + CARD_GAP), row });
  });
  return out;
}

function matchSpeaker(speaker: string | undefined, id: string): boolean {
  if (!speaker) return false;
  const name = ROSTER[id]?.name ?? '';
  const s = speaker.toLowerCase();
  return s === id || s === name.toLowerCase() || name.toLowerCase().split(' ').some(w => w.length > 3 && s.includes(w)) || s.includes(id);
}

// The bonus target: an MK3 arcade cabinet (the commodity you are playing on).
// Its screen fills with static and the body cracks as it loses value; at zero
// the top half falls off.
function drawCommodity(ctx: CanvasRenderingContext2D, m: Match) {
  const f = m.f[1];
  const cab = img('/assets/bonus/cabinet.png');
  const camX = Math.round(Math.max(0, Math.min(640 - W, (m.f[0].x + f.x) / 2 - W / 2)));
  const x = Math.round(f.x - camX), y = FLOOR;
  const dmg = 1 - f.hp / f.set.maxHp;
  const shake = m.hitstop > 0 ? (m.frame % 2 ? 1 : -1) : 0;
  const cw = 78, ch = 124;
  const L = x - 39 + shake, T = y - ch;
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(L + 4, y - 1, cw - 8, 3);
  if (!cab) return;
  if (f.hp <= 0) {
    // wreck: the base stays, the top half lies on the floor beside it
    ctx.drawImage(cab, 0, 70, cw, ch - 70, L, y - (ch - 70), cw, ch - 70);
    ctx.save(); ctx.translate(L + cw + 30, y - 2); ctx.rotate(Math.PI / 2 - 0.12);
    ctx.drawImage(cab, 0, 0, cw, 70, -70, -cw, cw, 70);
    ctx.restore();
    ctx.fillStyle = PAL.ink;
    for (let i = 0; i < 14; i++) ctx.fillRect(L + ((i * 23) % (cw + 40)) - 10, y - 2 - (i % 3), 2 + (i % 2), 2);
    return;
  }
  ctx.drawImage(cab, L, T);
  // static creeping over the screen, clipped to the screen's slanted outline
  // (corners measured from the sprite)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(L + 21, T + 36); ctx.lineTo(L + 48, T + 37); ctx.lineTo(L + 48, T + 58); ctx.lineTo(L + 26, T + 59); ctx.closePath();
  ctx.clip();
  for (let yy = 34; yy < 60; yy += 2) for (let xx = 20; xx < 50; xx += 2) {
    const noise = ((xx * 7 + yy * 13 + m.frame * 5) % 17) / 17;
    if (noise >= dmg) continue;
    const c = (((xx * 3 + yy * 5 + m.frame * 11) % 9) * 28) | 0;
    ctx.fillStyle = `rgb(${c},${c},${c})`; ctx.fillRect(L + xx, T + yy, 2, 2);
  }
  ctx.restore();
  // cracks spread over the body
  ctx.fillStyle = PAL.ink;
  const cracks = Math.floor(dmg * 10);
  for (let i = 0; i < cracks; i++) {
    let cx = L + 8 + ((i * 29) % (cw - 16)), cy = T + 10 + ((i * 37) % (ch - 30));
    for (let k = 0; k < 14; k++) { ctx.fillRect(cx, cy, 1, 1); cx += ((k + i) % 3) - 1; cy += 1; }
  }
  // the price tag, tied to the front of the control panel and marked down with every hit
  ctx.fillStyle = PAL.ink; ctx.fillRect(L + 62, T + 68, 1, 6);
  ctx.fillStyle = PAL.ink; ctx.fillRect(L + 47, T + 73, 32, 13);
  ctx.fillStyle = PAL.paper; ctx.fillRect(L + 48, T + 74, 30, 11);
  drawText(ctx, dmg < 0.25 ? '$999' : dmg < 0.5 ? '$499' : dmg < 0.75 ? '$99' : '$0', L + 63, T + 76, { color: PAL.red, shadow: null, align: 'center' });
}

// MK arcade panel on the left hand, top row HP BLOCK HK, bottom row LP RUN LK:
//   Q W E      HP  BLOCK  HK
//   A S D      LP  RUN    LK
// Arrows move. A key tapped between two frames still counts (pressed).
export function toInput(k: Keys): InputFrame {
  const on = (...codes: string[]) => codes.some(c => k.held.has(c) || k.pressed.has(c));
  return {
    ...NO_INPUT,
    up: on('ArrowUp'), down: on('ArrowDown'), left: on('ArrowLeft'), right: on('ArrowRight'),
    lp: on('KeyA'), hp: on('KeyQ'), lk: on('KeyD'), hk: on('KeyE'),
    block: on('KeyW', 'Space'), run: on('KeyS', 'ShiftLeft', 'ShiftRight'),
  };
}
