// render.js — draws the whole Twinlight frame: header HUD, the twin pictures,
// found markers, hint pulse, footer controls and overlay cards. 1280 x 800 stage.

import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { currentLevel, remainingCount, formatTime } from './game-state.js';
import { TAU, circle, ring, ellipse, rect, roundRect, line, text, star, scatterDots } from './paint-kit.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;
export const PANELS = [
  { x: 20, y: 104, w: PANEL_W, h: PANEL_H, label: 'PICTURE A' },
  { x: 652, y: 104, w: PANEL_W, h: PANEL_H, label: 'PICTURE B' },
];

const INK = '#fff8e6';
const MUTED = '#c9bfe8';
const CARD = 'rgba(255,248,230,0.10)';

export function layoutButtons(state) {
  const buttons = [];
  if (state.screen === 'title') {
    buttons.push({ id: 'play', x: 520, y: 470, w: 240, h: 58, label: '▶  Start hunting', primary: true });
  }
  if (state.screen === 'levelComplete') {
    buttons.push({ id: 'next', x: 520, y: 452, w: 240, h: 56, label: 'Next picture  →', primary: true });
    buttons.push({ id: 'replay', x: 520, y: 520, w: 240, h: 44, label: 'Replay this level' });
  }
  if (state.screen === 'timeUp') {
    buttons.push({ id: 'retry', x: 520, y: 452, w: 240, h: 56, label: 'Try again', primary: true });
    buttons.push({ id: 'title', x: 520, y: 520, w: 240, h: 44, label: 'Back to title' });
  }
  if (state.screen === 'gameComplete') {
    buttons.push({ id: 'again', x: 520, y: 470, w: 240, h: 56, label: 'Play again', primary: true });
  }
  if (state.screen === 'paused') {
    buttons.push({ id: 'resume', x: 520, y: 420, w: 240, h: 56, label: 'Resume', primary: true });
    buttons.push({ id: 'restart', x: 520, y: 488, w: 240, h: 44, label: 'Restart level' });
  }
  // Footer controls, always present.
  buttons.push({ id: 'hint', x: 852, y: 584, w: 128, h: 46, label: `💡 Hint ×${state.hintsLeft}`, disabled: state.screen !== 'playing' || state.hintsLeft <= 0 });
  buttons.push({ id: 'pause', x: 992, y: 584, w: 128, h: 46, label: state.screen === 'paused' ? '▶ Resume' : '⏸ Pause' });
  buttons.push({ id: 'restart', x: 1132, y: 584, w: 128, h: 46, label: '↺ Restart' });
  LEVELS.forEach((level, i) => {
    buttons.push({
      id: `level-${i}`,
      x: 20 + i * 208, y: 676, w: 196, h: 72,
      label: `${i + 1}. ${level.name}`,
      levelIndex: i,
      disabled: i >= state.unlocked,
    });
  });
  return buttons;
}

export function drawGame(ctx, state, audioMuted) {
  drawBackdrop(ctx, state);
  drawHeader(ctx, state);
  const shake = state.now < state.shakeUntil ? Math.sin(state.now * 90) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  drawPanel(ctx, state, 0);
  drawPanel(ctx, state, 1);
  ctx.restore();
  drawVersusBadge(ctx, state);
  drawFooter(ctx, state, audioMuted);
  if (state.screen !== 'playing') drawOverlay(ctx, state);
}

function drawBackdrop(ctx, state) {
  const g = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  g.addColorStop(0, '#241a4d');
  g.addColorStop(0.55, '#33235f');
  g.addColorStop(1, '#1d153d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  scatterDots(ctx, 42, 90, 0, 0, STAGE_W, STAGE_H, 0.8, 2, ['rgba(255,255,255,0.35)', 'rgba(255,233,168,0.4)']);
  const accent = currentLevel(state).accent;
  ellipse(ctx, 640, 40, 520, 70, hexA(accent, 0.07));
}

function drawHeader(ctx, state) {
  const level = currentLevel(state);
  // Twin-circles logo.
  ring(ctx, 52, 46, 24, '#ffb703', 6);
  ring(ctx, 84, 46, 24, '#4cc9f0', 6);
  star(ctx, 68, 46, 10, '#ffffff', 4);
  text(ctx, 'TWINLIGHT', 122, 36, 34, INK, 'left', 800, 'Georgia, serif');
  text(ctx, 'SPOT THE DIFFERENCE', 124, 66, 15, MUTED, 'left', 700, 'Verdana, sans-serif');

  // Level pill.
  pill(ctx, 392, 18, 236, 58, CARD);
  text(ctx, `LEVEL ${state.levelIndex + 1} / ${LEVELS.length}`, 510, 36, 14, MUTED, 'center', 700, 'Verdana, sans-serif');
  text(ctx, level.name, 510, 60, 23, INK, 'center', 700, 'Georgia, serif');

  // The remaining counter — the biggest number on the frame.
  const left = remainingCount(state);
  const urgent = state.screen === 'playing' && state.timeLeft <= 15;
  pill(ctx, 644, 12, 150, 70, urgent ? '#c92a3a' : level.accent);
  text(ctx, String(left), 694, 48, 46, '#241a4d', 'center', 900, 'Verdana, sans-serif');
  text(ctx, left === 1 ? 'LEFT' : 'TO FIND', 752, 48, 16, '#241a4d', 'center', 900, 'Verdana, sans-serif');

  // Timer with a draining bar.
  pill(ctx, 810, 18, 196, 58, CARD);
  text(ctx, '⏱ TIME', 838, 36, 13, MUTED, 'left', 700, 'Verdana, sans-serif');
  text(ctx, formatTime(state.timeLeft), 982, 40, 27, urgent ? '#ff8fa3' : INK, 'right', 800, 'Verdana, sans-serif');
  const frac = Math.max(0, Math.min(1, state.timeLeft / level.time));
  roundRect(ctx, 828, 58, 160, 8, 4, 'rgba(255,255,255,0.18)');
  roundRect(ctx, 828, 58, 160 * frac, 8, 4, urgent ? '#ff4d6d' : '#2ee6a8');

  // Score and combo.
  pill(ctx, 1022, 18, 238, 58, CARD);
  text(ctx, '★ SCORE', 1050, 36, 13, MUTED, 'left', 700, 'Verdana, sans-serif');
  text(ctx, state.score.toLocaleString('en-US'), 1242, 40, 27, '#ffd23f', 'right', 800, 'Verdana, sans-serif');
  text(ctx, state.combo >= 2 ? `COMBO ×${state.combo}  🔥` : `FOUND ${state.found.size} / ${level.differences.length}`,
    1141, 63, 13, state.combo >= 2 ? '#ffb703' : MUTED, 'center', 700, 'Verdana, sans-serif');
}

function drawPanel(ctx, state, panelIndex) {
  const panel = PANELS[panelIndex];
  const level = currentLevel(state);
  // Frame shadow and border.
  roundRect(ctx, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 20, 'rgba(0,0,0,0.45)');
  roundRect(ctx, panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6, 17, level.accent);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 14);
  ctx.clip();
  ctx.translate(panel.x, panel.y);
  const diff = panelIndex === 1
    ? new Set(level.differences.map((d) => d.id))
    : new Set();
  level.paint(ctx, diff);
  drawMarkers(ctx, state, panelIndex);
  ctx.restore();
  // Picture label tab.
  roundRect(ctx, panel.x + 14, panel.y + 12, 118, 30, 15, 'rgba(20,14,44,0.78)');
  text(ctx, panel.label, panel.x + 73, panel.y + 28, 15, INK, 'center', 800, 'Verdana, sans-serif');
  const foundHere = state.found.size;
  roundRect(ctx, panel.x + panel.w - 132, panel.y + 12, 118, 30, 15, 'rgba(20,14,44,0.78)');
  text(ctx, `✓ ${foundHere} found`, panel.x + panel.w - 73, panel.y + 28, 15, '#2ee6a8', 'center', 800, 'Verdana, sans-serif');
}

function drawMarkers(ctx, state, panelIndex) {
  const level = currentLevel(state);
  // Hint pulse: an expanding dashed ring around the hinted difference.
  if (state.hintId && state.screen === 'playing') {
    const diff = level.differences.find((d) => d.id === state.hintId);
    if (diff) {
      const phase = (state.now * 1.4) % 1;
      ctx.strokeStyle = `rgba(255,183,3,${0.95 - phase * 0.55})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r * (0.72 + phase * 0.55), 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);
      text(ctx, '💡', diff.x, diff.y - diff.r - 16, 26, '#ffb703');
    }
  }
  // Found markers: green ring, white halo, order number badge.
  state.foundOrder.forEach((id, order) => {
    const diff = level.differences.find((d) => d.id === id);
    if (!diff) return;
    const age = state.now - (state.foundAt.get(id) ?? state.now);
    const pop = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.22 : 1;
    const r = Math.max(24, diff.r * 0.86) * pop;
    ring(ctx, diff.x, diff.y, r + 4, 'rgba(255,255,255,0.92)', 7);
    ring(ctx, diff.x, diff.y, r, '#12b76a', 6);
    const bx = diff.x + r * 0.72;
    const by = diff.y - r * 0.72;
    circle(ctx, bx, by, 15, '#12b76a');
    ring(ctx, bx, by, 15, '#ffffff', 3.4);
    text(ctx, String(order + 1), bx, by + 1, 16, '#ffffff', 'center', 900, 'Verdana, sans-serif');
    star(ctx, diff.x, diff.y - r - 12, 9, '#ffd23f', 4);
  });
  // Wrong-click crosses fade out.
  for (const mark of state.wrongMarks) {
    if (mark.panel !== panelIndex) continue;
    const age = state.now - mark.born;
    const alpha = Math.max(0, 1 - age / 0.9);
    ctx.strokeStyle = `rgba(230,57,70,${alpha})`;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    const s = 17;
    ctx.beginPath();
    ctx.moveTo(mark.x - s, mark.y - s); ctx.lineTo(mark.x + s, mark.y + s);
    ctx.moveTo(mark.x + s, mark.y - s); ctx.lineTo(mark.x - s, mark.y + s);
    ctx.stroke();
    ring(ctx, mark.x, mark.y, 27, `rgba(230,57,70,${alpha * 0.8})`, 4);
  }
  // Celebration particles mirror onto both pictures.
  for (const p of state.particles) {
    const age = state.now - p.born;
    const alpha = Math.max(0, 1 - age / p.life);
    ctx.globalAlpha = alpha;
    star(ctx, p.x, p.y, p.r * 1.7, p.color, 4);
    ctx.globalAlpha = 1;
  }
  // Floating score text on the picture that was clicked.
  for (const f of state.floaters) {
    if (f.panel !== panelIndex) continue;
    const age = state.now - f.born;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.5);
    text(ctx, f.text, f.x, f.y - age * 42, 30, f.color, 'center', 900, 'Verdana, sans-serif');
    ctx.globalAlpha = 1;
  }
  // Keyboard magnifier cursor.
  if (state.cursor.visible && state.cursor.panel === panelIndex && state.screen === 'playing') {
    const { x, y } = state.cursor;
    ring(ctx, x, y, 30, 'rgba(255,255,255,0.95)', 4);
    ring(ctx, x, y, 34, 'rgba(36,26,77,0.65)', 2.4);
    line(ctx, x - 44, y, x - 36, y, '#ffffff', 4);
    line(ctx, x + 36, y, x + 44, y, '#ffffff', 4);
    line(ctx, x, y - 44, x, y - 36, '#ffffff', 4);
    line(ctx, x, y + 36, x, y + 44, '#ffffff', 4);
    circle(ctx, x, y, 3.4, '#ffb703');
  }
}

function drawVersusBadge(ctx, state) {
  circle(ctx, 640, 332, 30, '#241a4d');
  ring(ctx, 640, 332, 30, currentLevel(state).accent, 4);
  text(ctx, '≠', 640, 334, 34, INK, 'center', 900, 'Verdana, sans-serif');
}

function drawFooter(ctx, state, audioMuted) {
  const level = currentLevel(state);
  // Message ribbon.
  const showMessage = state.now < state.messageUntil && state.message;
  roundRect(ctx, 20, 584, 816, 46, 14, showMessage ? 'rgba(255,248,230,0.94)' : CARD);
  text(ctx, showMessage ? state.message : 'Click a difference on either picture — or move the magnifier with arrow keys and press Enter.',
    428, 608, 19, showMessage ? '#33235f' : MUTED, 'center', 700, 'Verdana, sans-serif');

  // Progress pips, one per difference.
  const total = level.differences.length;
  const pipGap = 44;
  const startX = 640 - ((total - 1) * pipGap) / 2;
  for (let i = 0; i < total; i++) {
    const x = startX + i * pipGap;
    if (i < state.found.size) {
      circle(ctx, x, 652, 15, '#12b76a');
      text(ctx, '✓', x, 653, 17, '#ffffff', 'center', 900, 'Verdana, sans-serif');
    } else {
      ring(ctx, x, 652, 14, 'rgba(255,248,230,0.55)', 3);
      text(ctx, '?', x, 653, 15, MUTED, 'center', 800, 'Verdana, sans-serif');
    }
    if (i + 1 < total) line(ctx, x + 17, 652, x + pipGap - 17, 652, 'rgba(255,248,230,0.3)', 3);
  }

  // Buttons and level cards.
  for (const button of layoutButtons(state)) {
    if (button.y < 580) continue;
    if (button.levelIndex !== undefined) drawLevelCard(ctx, state, button);
    else drawButton(ctx, state, button);
  }
  text(ctx, `Mouse: click either picture   ·   ←↑↓→ magnifier   ·   Enter mark   ·   H hint   ·   P pause   ·   R restart   ·   M sound ${audioMuted ? 'off' : 'on'}`,
    640, 772, 15, MUTED, 'center', 600, 'Verdana, sans-serif');
}

function drawButton(ctx, state, button) {
  const hovered = state.hover === button.id;
  const fill = button.primary ? '#ffb703' : hovered && !button.disabled ? 'rgba(255,248,230,0.26)' : CARD;
  roundRect(ctx, button.x, button.y, button.w, button.h, 14, fill);
  if (!button.primary) {
    ctx.strokeStyle = 'rgba(255,248,230,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(button.x, button.y, button.w, button.h, 14); ctx.stroke();
  }
  text(ctx, button.label, button.x + button.w / 2, button.y + button.h / 2 + 1,
    button.primary ? 24 : 19,
    button.disabled ? 'rgba(201,191,232,0.45)' : button.primary ? '#241a4d' : INK,
    'center', 800, 'Verdana, sans-serif');
}

function drawLevelCard(ctx, state, button) {
  const i = button.levelIndex;
  const level = LEVELS[i];
  const active = i === state.levelIndex;
  const locked = button.disabled;
  roundRect(ctx, button.x, button.y, button.w, button.h, 14,
    active ? hexA(level.accent, 0.30) : CARD);
  ctx.strokeStyle = active ? level.accent : 'rgba(255,248,230,0.25)';
  ctx.lineWidth = active ? 3.4 : 2;
  ctx.beginPath(); ctx.roundRect(button.x, button.y, button.w, button.h, 14); ctx.stroke();
  circle(ctx, button.x + 26, button.y + 26, 16, locked ? 'rgba(255,248,230,0.2)' : level.accent);
  text(ctx, locked ? '🔒' : String(i + 1), button.x + 26, button.y + 27, locked ? 14 : 17,
    '#241a4d', 'center', 900, 'Verdana, sans-serif');
  text(ctx, level.name, button.x + 50, button.y + 24, 17, locked ? MUTED : INK, 'left', 800, 'Verdana, sans-serif');
  text(ctx, `${level.differences.length} diffs · ${formatTime(level.time)}`,
    button.x + 50, button.y + 47, 12.5, MUTED, 'left', 600, 'Verdana, sans-serif');
  for (let s = 0; s < 3; s++) {
    star(ctx, button.x + button.w - 50 + s * 20, button.y + 50, 8.5,
      s < state.stars[i] ? '#ffd23f' : 'rgba(255,248,230,0.25)');
  }
}

function drawOverlay(ctx, state) {
  const level = currentLevel(state);
  rect(ctx, 0, 0, STAGE_W, STAGE_H, 'rgba(18,12,40,0.58)');
  const cardX = 390, cardY = 168, cardW = 500, cardH = 430;
  roundRect(ctx, cardX, cardY + 8, cardW, cardH, 26, 'rgba(0,0,0,0.4)');
  roundRect(ctx, cardX, cardY, cardW, cardH, 26, '#fff8e6');
  ring(ctx, 612, 228, 30, '#ffb703', 7);
  ring(ctx, 652, 228, 30, '#4cc9f0', 7);
  star(ctx, 632, 228, 12, '#33235f', 4);

  if (state.screen === 'title') {
    text(ctx, 'TWINLIGHT', 640, 292, 46, '#33235f', 'center', 800, 'Georgia, serif');
    text(ctx, 'Spot the Difference', 640, 330, 24, '#7b2cbf', 'center', 700, 'Georgia, serif');
    text(ctx, 'Two pictures, a handful of sneaky changes.', 640, 372, 18, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
    text(ctx, 'Click what changed — on either picture.', 640, 398, 18, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
    text(ctx, 'Wrong clicks cost 5 seconds. Hints cost points.', 640, 424, 18, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
    text(ctx, '6 scenes · 57 differences · keyboard + mouse', 640, 556, 15, '#8a7aa8', 'center', 700, 'Verdana, sans-serif');
  } else if (state.screen === 'levelComplete' || state.screen === 'gameComplete') {
    const done = state.screen === 'gameComplete';
    text(ctx, done ? '🏆 Every picture solved!' : `🎉 ${level.name} solved!`, 640, 300, 34, '#33235f', 'center', 800, 'Georgia, serif');
    for (let s = 0; s < 3; s++) {
      star(ctx, 584 + s * 56, 352, 26, s < state.stars[state.levelIndex] ? '#ffb703' : '#e2d9f3');
    }
    text(ctx, `Time bonus +${state.timeBonus ?? 0}   ·   Mistakes ${state.mistakes}   ·   Best combo ×${state.bestCombo}`,
      640, 398, 17, '#5a4a7a', 'center', 700, 'Verdana, sans-serif');
    text(ctx, `Score ${state.score.toLocaleString('en-US')}`, 640, 430, 24, '#33235f', 'center', 800, 'Verdana, sans-serif');
    if (done) text(ctx, 'You found all 57 differences. Sharp eyes!', 640, 556, 16, '#8a7aa8', 'center', 700, 'Verdana, sans-serif');
  } else if (state.screen === 'timeUp') {
    text(ctx, '⏰ Time up!', 640, 306, 40, '#33235f', 'center', 800, 'Georgia, serif');
    text(ctx, `${remainingCount(state)} difference${remainingCount(state) === 1 ? '' : 's'} still hiding in ${level.name}.`,
      640, 356, 19, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
    text(ctx, `You found ${state.found.size} of ${level.differences.length}.`, 640, 388, 19, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
    text(ctx, `Score ${state.score.toLocaleString('en-US')}`, 640, 430, 24, '#33235f', 'center', 800, 'Verdana, sans-serif');
  } else if (state.screen === 'paused') {
    text(ctx, '⏸ Paused', 640, 312, 42, '#33235f', 'center', 800, 'Georgia, serif');
    text(ctx, `${level.name} — ${remainingCount(state)} to find, ${formatTime(state.timeLeft)} left.`,
      640, 362, 19, '#5a4a7a', 'center', 600, 'Verdana, sans-serif');
  }
  for (const button of layoutButtons(state)) {
    if (button.y >= 580) continue;
    drawButton(ctx, state, button);
  }
}

function pill(ctx, x, y, w, h, fill) {
  roundRect(ctx, x, y, w, h, 16, fill);
}

function hexA(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}
