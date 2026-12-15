// main.js — Twinlight boot: canvas sizing, the animation loop and action wiring.
// Scenes, state, rendering, input and audio each live in their own module.

import { createGame, startLevel, markDifference, useHint, updateGame } from './game-state.js';
import { drawGame, STAGE_W, STAGE_H } from './render.js';
import { attachInput } from './input.js';
import { TwinlightAudio } from './audio.js';
import { applyShotState } from './shots.js';
import { LEVELS } from './levels.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createGame();
const audio = new TwinlightAudio();

function fitCanvas() {
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  canvas.style.width = `${Math.floor(STAGE_W * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE_H * scale)}px`;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = STAGE_W * dpr;
  canvas.height = STAGE_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function announce(message) {
  status.textContent = message;
}

const actions = {
  unlockAudio() {
    if (audio.ensure() && state.screen === 'playing') audio.startMusic();
  },
  mark(x, y, panel) {
    if (state.screen !== 'playing') return;
    const before = state.screen;
    const result = markDifference(state, x, y, panel);
    if (result === 'found') {
      audio.playFind(state.combo);
      announce(state.message);
      if (state.screen !== before) {
        audio.playLevelComplete();
        announce(`${LEVELS[state.levelIndex].name} solved. Score ${state.score}.`);
      }
    } else if (result === 'wrong') {
      audio.playWrong();
      announce(state.message);
      if (state.screen === 'timeUp') audio.playTimeUp();
    }
  },
  hint() {
    const pick = useHint(state);
    if (pick) {
      audio.playHint();
      announce('Hint shown: watch the pulsing ring.');
    }
  },
  togglePause() {
    if (state.screen === 'playing') {
      state.screen = 'paused';
      audio.stopMusic();
    } else if (state.screen === 'paused') {
      state.screen = 'playing';
      audio.startMusic();
    }
  },
  restart() {
    if (state.screen === 'title') return;
    startLevel(state, state.levelIndex, true);
    audio.playClick();
    audio.startMusic();
  },
  toggleMute() {
    const muted = audio.toggleMute();
    announce(muted ? 'Sound off.' : 'Sound on.');
  },
  selectLevel(index) {
    if (index >= state.unlocked) return;
    startLevel(state, index, state.screen !== 'title');
    audio.playClick();
    audio.startMusic();
    announce(`Level ${index + 1}: ${LEVELS[index].name}.`);
  },
  pressButton(id) {
    audio.playClick();
    if (id === 'play') {
      state.score = 0;
      state.totalFound = 0;
      startLevel(state, 0, false);
      audio.startMusic();
    } else if (id === 'next') {
      startLevel(state, state.levelIndex + 1, true);
      audio.startMusic();
    } else if (id === 'replay' || id === 'retry' || id === 'restart') {
      startLevel(state, state.levelIndex, true);
      audio.startMusic();
    } else if (id === 'resume') {
      state.screen = 'playing';
      audio.startMusic();
    } else if (id === 'again') {
      state.score = 0;
      startLevel(state, 0, false);
      audio.startMusic();
    } else if (id === 'title') {
      state.screen = 'title';
      audio.stopMusic();
    } else if (id === 'hint') {
      actions.hint();
    } else if (id === 'pause') {
      actions.togglePause();
    } else if (id.startsWith('level-')) {
      actions.selectLevel(Number(id.slice('level-'.length)));
    }
  },
};

attachInput(canvas, state, actions);
applyShotState(state, window.location.search);

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  const event = updateGame(state, dt);
  if (event === 'tick') audio.playTick();
  if (event === 'timeUp') {
    audio.playTimeUp();
    audio.stopMusic();
    announce('Time up.');
  }
  drawGame(ctx, state, audio.muted);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
