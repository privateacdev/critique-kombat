// The whole game as one state machine: title -> select -> (story -> versus ->
// fight) x ladder, bonus stage, finishers, lose/continue, ending. Every screen
// draws into the same 400x240 canvas through the bitmap font.

import { W, H, FPS, FLOOR, makeMatch, step, NO_INPUT, FINISHER_FRAMES, type InputFrame, type Match } from './sim';
import { loadBank, loadImage, type Bank } from './sprites';
import { drawMatch, PAL, type Scene } from './render';
import { makeAI, aiInput, type AIState } from './ai';
import { MOVESETS } from './moves';
import { drawText, wrapText, measureText } from './font';
import { ROSTER, ROSTER_IDS, ladderFor, scenarioFor, loseScenario, endingScenario, STAGE_BGS, STORY_BG, UI, BONUS_AFTER, BONUS_STATES, matchTexts, FINISHERS } from './content';
import type { Scenario } from '../narrative';
import audioManager from '../audioManager';

export type ScreenId = 'title' | 'select' | 'story' | 'versus' | 'fight' | 'bonusIntro' | 'bonus' | 'lose' | 'continue' | 'gameover' | 'ending';

export interface Keys { held: Set<string>; pressed: Set<string> } // pressed = went down this frame

const SOUND: Record<string, string> = {
  roundStart: 'roundStart', fight: 'menuConfirm', hitLight: 'hitLight', hitHeavy: 'hitHeavy', block: 'block',
  fireball: 'projectile', ko: 'hitHeavy', finishHim: 'finishHim', fatality: 'spectacle', grab: 'block',
};

const MUSIC = ['arenaMusic1', 'arenaMusic2', 'arenaMusic3', 'arenaMusic4', 'arenaMusic5'];

const imgs = new Map<string, HTMLImageElement | null>();
function img(src: string | undefined): HTMLImageElement | null {
  if (!src) return null;
  if (!imgs.has(src)) { imgs.set(src, null); loadImage(src).then(i => imgs.set(src, i)); }
  return imgs.get(src) ?? null;
}

// draw an image scaled by a whole-or-half factor with nearest-neighbour sampling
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
  unlockedDebord = localStorage.getItem('sos.debord') === '1';
  loading = false;

  go(s: ScreenId) {
    this.screen = s; this.t = 0;
    if (s === 'title' || s === 'select' || s === 'gameover') audioManager.stopMusic();
  }

  roster(): string[] { return ROSTER_IDS.filter(id => id !== 'debord' || this.unlockedDebord); }
  opponent(): string { return this.ladder[this.stage]; }

  // ---------- update ----------
  update(k: Keys) {
    this.t++;
    const enter = k.pressed.has('Enter') || k.pressed.has('Space');
    switch (this.screen) {
      case 'title':
        if (enter) { audioManager.play('menuConfirm'); this.cursor = 0; this.go('select'); }
        break;
      case 'select': {
        const r = this.roster();
        const cols = r.length > 4 ? 3 : 2;
        const mv = (d: number) => { this.cursor = (this.cursor + d + r.length) % r.length; audioManager.play('menuMove', { volume: 0.6 }); };
        if (k.pressed.has('ArrowRight')) mv(1);
        if (k.pressed.has('ArrowLeft')) mv(-1);
        if (k.pressed.has('ArrowDown')) mv(cols);
        if (k.pressed.has('ArrowUp')) mv(-cols);
        if (k.pressed.has('Escape')) this.go('title');
        if (enter) {
          this.player = r[this.cursor];
          this.ladder = ladderFor(this.player);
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
    const bg = bonus ? STORY_BG : STAGE_BGS[this.stage % STAGE_BGS.length];
    const [b1, b2, bgImg] = await Promise.all([loadBank(this.player), bonus ? Promise.resolve({} as Bank) : loadBank(p2), loadImage(bg)]);
    const projSrcs = [...(MOVESETS[this.player]?.specials ?? []), ...(MOVESETS[p2]?.specials ?? [])].map(s => s.move.projectile?.sprite).filter(Boolean) as string[];
    const projImgs: Record<string, HTMLImageElement | null> = {};
    await Promise.all(projSrcs.map(async s => { projImgs[s] = await loadImage(s); }));
    const finisherProp = FINISHERS[this.player]?.prop;
    if (finisherProp) projImgs[finisherProp] = await loadImage(finisherProp);
    this.match = makeMatch(this.player, p2, matchTexts(this.player), (Date.now() % 100000) + 1, bonus ? { seconds: 20, bonus: true } : {});
    this.scene = { banks: [b1, b2], bg: bgImg, projImgs, names: [MOVESETS[this.player].shortName, bonus ? '' : MOVESETS[p2].shortName], hpShown: [1, 1] };
    this.ai = makeAI([0.3, 0.45, 0.6, 0.8][Math.min(3, this.stage)] + this.continues * -0.05);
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
    const inp = toInput(k.held);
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
      this.stage++;
      if (this.stage >= this.ladder.length) {
        this.unlockedDebord = true; localStorage.setItem('sos.debord', '1');
        this.scenario = endingScenario; this.line = 0; this.typed = 0; this.go('ending');
        audioManager.stopMusic();
        return;
      }
      if (this.stage === BONUS_AFTER && !this.bonusDone) { this.go('bonusIntro'); return; }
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
    if (blink(this.t, 28)) drawText(ctx, UI.pressStart, W / 2, 208, { color: PAL.gold, scale: 2, align: 'center' });
    drawText(ctx, UI.credits, W / 2, 230, { color: PAL.grey, align: 'center' });
  }

  drawSelect(ctx: CanvasRenderingContext2D) {
    const wm = img('/assets/wordmark.png');
    if (wm) { const h = 34, w = Math.round(wm.naturalWidth * h / wm.naturalHeight); blit(ctx, wm, (W - w) / 2, 4, w, h); }
    drawText(ctx, UI.selectTitle, W / 2, 44, { color: PAL.white, align: 'center' });
    const r = this.roster();
    const cols = r.length > 4 ? 3 : 2;
    const cw = 60, ch = 70, gap = 8;
    const gw = cols * cw + (cols - 1) * gap;
    const x0 = 24, y0 = 62;
    r.forEach((id, i) => {
      const cx = x0 + (i % cols) * (cw + gap), cy = y0 + Math.floor(i / cols) * (ch + gap);
      const sel = i === this.cursor;
      frame(ctx, cx, cy, cw, ch, '#1a1410', sel ? (blink(this.t, 8) ? PAL.gold : PAL.red) : '#4a3a2a');
      blit(ctx, img(ROSTER[id].mug), cx + 6, cy + 5, 48, 59);
    });
    // big preview of the highlighted fighter
    const id = r[this.cursor];
    const v = img(ROSTER[id].versus);
    const px = x0 + gw + 20;
    if (v) blit(ctx, v, px, 54, 120, Math.round(120 * v.naturalHeight / v.naturalWidth));
    frame(ctx, px - 4, 186, W - px - 10, 40, '#0c0a08', '#4a3a2a');
    drawText(ctx, ROSTER[id].name, px, 192, { color: PAL.gold });
    drawText(ctx, ROSTER[id].archetype, px, 204, { color: PAL.white });
    drawText(ctx, ROSTER[id].meter, px, 216, { color: '#90b8ff' });
    if (!this.unlockedDebord) drawText(ctx, 'BEAT THE LADDER TO UNLOCK THE FINAL BOSS', 24, 226, { color: PAL.grey });
  }

  drawScene(ctx: CanvasRenderingContext2D) {
    const sc = this.scenario!;
    const bg = img(this.screen === 'ending' ? '/assets/backgrounds/blueportal.png' : STORY_BG);
    if (bg) { blit(ctx, bg, 0, 0, W, H); dim(ctx, 0.55); }
    const wm = img('/assets/wordmark.png');
    if (wm) { const h = 26, w = Math.round(wm.naturalWidth * h / wm.naturalHeight); blit(ctx, wm, (W - w) / 2, 4, w, h); }
    drawText(ctx, sc.title, W / 2, 36, { color: PAL.gold, scale: 2, align: 'center' });
    const ln = sc.dialogue[Math.min(this.line, sc.dialogue.length - 1)];
    // portraits: player left, opponent right; the speaker is lit, the other dimmed
    const left = this.player, right = this.screen === 'story' ? this.opponent() : null;
    const speakerIsRight = !!right && matchSpeaker(ln?.speaker, right);
    const narr = /narrator/i.test(ln?.speaker ?? '');
    const pv = (id: string, x: number, flip: boolean, lit: boolean) => {
      const v = img(ROSTER[id]?.versus);
      if (!v) return;
      const w = 96, h = Math.round(w * v.naturalHeight / v.naturalWidth);
      blit(ctx, v, x, 66, w, h, flip);
      if (!lit) { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(x, 66, w, h); }
    };
    if (this.screen !== 'ending') pv(left, 16, false, !speakerIsRight && !narr);
    if (right) pv(right, W - 16 - 96, true, speakerIsRight);
    if (this.screen === 'ending') pv('debord', (W - 96) / 2, false, true);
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
    drawMatch(ctx, m, s);
    if (this.screen === 'bonus') drawCommodity(ctx, m);
    if (m.phase === 'finisher') this.drawFinisher(ctx, m);
    if (this.paused) this.drawPause(ctx);
  }

  drawFinisher(ctx: CanvasRenderingContext2D, m: Match) {
    const t = m.phaseT;
    const fin = FINISHERS[this.player];
    // 1. darken, 2. the critique typed out, 3. red flash, 4. the verdict stamped
    dim(ctx, Math.min(0.75, t / 40));
    if (t > 20 && t < 200 && fin) {
      const chars = Math.floor((t - 20) * 1.2);
      const lines = wrapText(fin.critique.slice(0, chars), W - 60, 1);
      frame(ctx, 24, 70, W - 48, 18 + lines.length * 10, '#0c0a08', PAL.red);
      lines.forEach((l, i) => drawText(ctx, l, 30, 78 + i * 10, { color: PAL.white }));
      const prop = fin.prop ? this.scene?.projImgs[fin.prop] : null;
      if (prop) { const p = Math.min(1, (t - 20) / 60); const sz = 40; blit(ctx, prop, 40 + p * (W - 120), 150 - Math.sin(p * Math.PI) * 40, sz, sz); }
    }
    if (t >= 200 && t < 212) { ctx.fillStyle = (t % 4 < 2) ? PAL.red : PAL.white; ctx.fillRect(0, 0, W, H); }
    if (t >= 212 && fin) {
      const sc = measureText(fin.final, 3) > W - 20 ? 2 : 3;
      drawText(ctx, fin.final, W / 2 + 2, 102, { color: PAL.ink, shadow: null, scale: sc, align: 'center' });
      drawText(ctx, fin.final, W / 2, 100, { color: PAL.red, shadow: PAL.ink, scale: sc, align: 'center' });
      if (t > 250) drawText(ctx, MOVESETS[this.player].finisher.name, W / 2, 140, { color: PAL.gold, align: 'center' });
    }
    if (t >= FINISHER_FRAMES - 10) dim(ctx, (t - (FINISHER_FRAMES - 10)) / 10);
  }

  drawPause(ctx: CanvasRenderingContext2D) {
    dim(ctx, 0.7);
    drawText(ctx, UI.paused, W / 2, 30, { color: PAL.gold, scale: 3, align: 'center' });
    const set = MOVESETS[this.player];
    frame(ctx, 40, 66, W - 80, 128);
    drawText(ctx, UI.moveList, 48, 72, { color: PAL.gold });
    const rows: [string, string][] = [
      ...set.specials.map(s => [s.move.name, s.notation] as [string, string]),
      [set.normals.uppercut.name, 'D + W'],
      [set.normals.sweep.name, 'D + E'],
      [set.normals.roundhouse.name, 'B + E'],
      [set.normals.throw.name, 'A, CLOSE'],
      [set.finisher.name || 'Finisher', 'F,F + W, CLOSE'],
    ];
    rows.forEach(([n, how], i) => {
      drawText(ctx, n, 48, 86 + i * 12, { color: PAL.white });
      drawText(ctx, how, W - 48, 86 + i * 12, { color: '#90b8ff', align: 'right' });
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

function matchSpeaker(speaker: string | undefined, id: string): boolean {
  if (!speaker) return false;
  const name = ROSTER[id]?.name ?? '';
  const s = speaker.toLowerCase();
  return s === id || s === name.toLowerCase() || name.toLowerCase().split(' ').some(w => w.length > 3 && s.includes(w)) || s.includes(id);
}

// The bonus target, drawn in pixels: a television set taking damage.
function drawCommodity(ctx: CanvasRenderingContext2D, m: Match) {
  const f = m.f[1];
  const camX = Math.round(Math.max(0, Math.min(640 - W, (m.f[0].x + f.x) / 2 - W / 2)));
  const x = Math.round(f.x - camX), y = FLOOR;
  const dmg = 1 - f.hp / f.set.maxHp;
  const shake = m.hitstop > 0 ? (m.frame % 2 ? 1 : -1) : 0;
  const L = x - 36 + shake, T = y - 112;
  if (f.hp <= 0) {
    // wreck: a dark heap of parts
    ctx.fillStyle = '#2a2018'; ctx.fillRect(L + 4, y - 16, 64, 16);
    ctx.fillStyle = '#5a4630'; ctx.fillRect(L + 12, y - 22, 20, 8); ctx.fillRect(L + 40, y - 20, 16, 6);
    return;
  }
  // legs
  ctx.fillStyle = PAL.ink; ctx.fillRect(L + 10, y - 20, 4, 20); ctx.fillRect(L + 58, y - 20, 4, 20);
  // cabinet
  ctx.fillStyle = PAL.ink; ctx.fillRect(L - 1, T - 1, 74, 94);
  ctx.fillStyle = '#7a4a22'; ctx.fillRect(L, T, 72, 92);
  ctx.fillStyle = '#9a6232'; ctx.fillRect(L + 2, T + 2, 68, 3);
  // screen with an advert that degrades into static as it breaks
  const sx = L + 6, sy = T + 8, sw = 46, sh = 40;
  ctx.fillStyle = PAL.ink; ctx.fillRect(sx - 1, sy - 1, sw + 2, sh + 2);
  for (let yy = 0; yy < sh; yy += 2) for (let xx = 0; xx < sw; xx += 2) {
    const noise = ((xx * 7 + yy * 13 + m.frame * 5) % 17) / 17;
    const c = noise < dmg ? (noise * 255) | 0 : 0;
    ctx.fillStyle = noise < dmg ? `rgb(${c},${c},${c})` : (yy < sh / 2 ? '#d84020' : '#f8c838');
    ctx.fillRect(sx + xx, sy + yy, 2, 2);
  }
  if (dmg < 0.5) drawText(ctx, 'BUY', sx + sw / 2, sy + sh / 2 - 3, { color: PAL.white, align: 'center' });
  // knobs
  ctx.fillStyle = PAL.ink; ctx.fillRect(L + 57, T + 12, 8, 8); ctx.fillRect(L + 57, T + 28, 8, 8);
  ctx.fillStyle = '#c0c0c0'; ctx.fillRect(L + 58, T + 13, 6, 6); ctx.fillRect(L + 58, T + 29, 6, 6);
  // cracks as damage climbs
  ctx.fillStyle = PAL.ink;
  const cracks = Math.floor(dmg * 8);
  for (let i = 0; i < cracks; i++) {
    let cx = sx + ((i * 17) % sw), cy = sy + ((i * 11) % sh);
    for (let k = 0; k < 10; k++) { ctx.fillRect(cx, cy, 1, 1); cx += (k + i) % 3 - 1; cy += 1; }
  }
  // price tag
  ctx.fillStyle = PAL.paper; ctx.fillRect(L + 8, T + 56, 40, 14);
  drawText(ctx, dmg < 0.25 ? '$999' : dmg < 0.5 ? '$499' : dmg < 0.75 ? '$99' : '$0', L + 28, T + 60, { color: PAL.ink, shadow: null, align: 'center' });
}

export function toInput(held: Set<string>): InputFrame {
  return {
    ...NO_INPUT,
    up: held.has('ArrowUp'), down: held.has('ArrowDown'), left: held.has('ArrowLeft'), right: held.has('ArrowRight'),
    lp: held.has('KeyA'), hp: held.has('KeyW'), lk: held.has('KeyS'), hk: held.has('KeyE'),
    block: held.has('KeyQ'), run: held.has('ShiftLeft') || held.has('ShiftRight'),
  };
}
