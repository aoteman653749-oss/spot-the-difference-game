// input.js — mouse and keyboard for Twinlight.
// Click either picture to mark; arrow keys drive a magnifier, Enter marks with it.

import { PANELS, layoutButtons, STAGE_W, STAGE_H } from './render.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function attachInput(canvas, state, actions) {
  const toStage = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
      y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
    };
  };

  const panelAt = (x, y) => {
    for (let i = 0; i < PANELS.length; i++) {
      const p = PANELS[i];
      if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
        return { panel: i, x: x - p.x, y: y - p.y };
      }
    }
    return null;
  };

  canvas.addEventListener('pointermove', (event) => {
    const { x, y } = toStage(event);
    const button = layoutButtons(state).find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    state.hover = button && !button.disabled ? button.id : null;
    canvas.style.cursor = button && !button.disabled ? 'pointer' : panelAt(x, y) && state.screen === 'playing' ? 'crosshair' : 'default';
  });

  canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = toStage(event);
    actions.unlockAudio();
    const button = layoutButtons(state).find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (button && !button.disabled) {
      actions.pressButton(button.id);
      return;
    }
    if (state.screen !== 'playing') return;
    const hit = panelAt(x, y);
    if (hit) {
      state.cursor = { panel: hit.panel, x: hit.x, y: hit.y, visible: false };
      actions.mark(hit.x, hit.y, hit.panel);
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    actions.unlockAudio();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();

    if (key === 'm') { actions.toggleMute(); return; }
    if (key === 'h') { actions.hint(); return; }
    if (key === 'p' || key === 'escape') { actions.togglePause(); return; }
    if (key === 'r') { actions.restart(); return; }
    if (key >= '1' && key <= '6') { actions.selectLevel(Number(key) - 1); return; }

    if (state.screen === 'title' && (key === 'enter' || key === ' ')) { actions.pressButton('play'); return; }
    if ((state.screen === 'levelComplete') && key === 'enter') { actions.pressButton('next'); return; }
    if ((state.screen === 'timeUp' || state.screen === 'gameComplete') && key === 'enter') {
      actions.pressButton(state.screen === 'timeUp' ? 'retry' : 'again');
      return;
    }
    if (state.screen !== 'playing') return;

    const step = event.shiftKey ? 6 : 22;
    const cursor = state.cursor;
    cursor.visible = true;
    if (key === 'arrowleft') cursor.x -= step;
    else if (key === 'arrowright') cursor.x += step;
    else if (key === 'arrowup') cursor.y -= step;
    else if (key === 'arrowdown') cursor.y += step;
    else if (key === 'tab') {
      event.preventDefault();
      cursor.panel = 1 - cursor.panel;
    } else if (key === 'enter' || key === ' ') {
      actions.mark(cursor.x, cursor.y, cursor.panel);
      return;
    } else {
      cursor.visible = false;
      return;
    }
    // Crossing a panel edge hops the magnifier to the twin picture.
    if (cursor.x < 0) { cursor.panel = 0; cursor.x = PANEL_W - 4; }
    if (cursor.x > PANEL_W) { cursor.panel = 1; cursor.x = 4; }
    cursor.x = Math.max(4, Math.min(PANEL_W - 4, cursor.x));
    cursor.y = Math.max(4, Math.min(PANEL_H - 4, cursor.y));
  });
}
