// game-state.js — Twinlight rules: timer, scoring, combos, hints and level flow.
// Pure state transitions; rendering and input live in their own files.

import { LEVELS } from './levels.js';

export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 40;
export const HINT_SCORE_COST = 60;

export function createGame() {
  return {
    screen: 'title', // title | playing | paused | levelComplete | timeUp | gameComplete
    levelIndex: 0,
    found: new Set(),
    foundOrder: [],
    mistakes: 0,
    score: 0,
    levelScore: 0,
    combo: 0,
    bestCombo: 0,
    timeLeft: LEVELS[0].time,
    elapsed: 0,
    hintsLeft: LEVELS[0].hints,
    hintId: null,
    hintUntil: 0,
    message: '',
    messageUntil: 0,
    particles: [],
    floaters: [],
    wrongMarks: [],
    foundAt: new Map(),
    cursor: { panel: 1, x: 304, y: 228, visible: false },
    hover: null,
    stars: LEVELS.map(() => 0),
    unlocked: 1,
    totalFound: 0,
    shakeUntil: 0,
    lastTickSecond: -1,
    frozen: false, // screenshot mode: the clock and animations hold still
    now: 0,
  };
}

export function currentLevel(state) {
  return LEVELS[state.levelIndex];
}

export function remainingCount(state) {
  return currentLevel(state).differences.length - state.found.size;
}

export function startLevel(state, index, keepScore = true) {
  state.levelIndex = Math.max(0, Math.min(index, LEVELS.length - 1));
  const level = currentLevel(state);
  state.screen = 'playing';
  state.found = new Set();
  state.foundOrder = [];
  state.foundAt = new Map();
  state.mistakes = 0;
  state.combo = 0;
  state.timeLeft = level.time;
  state.elapsed = 0;
  state.hintsLeft = level.hints;
  state.hintId = null;
  state.levelScore = 0;
  if (!keepScore) state.score = 0;
  state.particles = [];
  state.floaters = [];
  state.wrongMarks = [];
  state.lastTickSecond = -1;
  setMessage(state, `Level ${state.levelIndex + 1}: ${level.name} — find ${level.differences.length} differences!`, 3.2);
}

export function setMessage(state, message, seconds = 2.4) {
  state.message = message;
  state.messageUntil = state.now + seconds;
}

// Try to mark a point (panel coordinates). Returns 'found' | 'already' | 'wrong'.
export function markDifference(state, x, y, panel = 1) {
  const level = currentLevel(state);
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of level.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = diff;
    }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (state.found.has(nearest.id)) {
      setMessage(state, 'Already found that one.', 1.4);
      return 'already';
    }
    state.found.add(nearest.id);
    state.foundOrder.push(nearest.id);
    state.foundAt.set(nearest.id, state.now);
    state.totalFound++;
    state.combo++;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const points = 100 + (state.combo - 1) * 25 + Math.round(state.timeLeft / 6);
    state.score += points;
    state.levelScore += points;
    if (state.hintId === nearest.id) state.hintId = null;
    burst(state, nearest.x, nearest.y);
    state.floaters.push({ x: nearest.x, y: nearest.y - nearest.r - 8, panel, text: `+${points}`, born: state.now, color: '#1d7a4f' });
    if (remainingCount(state) === 0) {
      finishLevel(state);
    } else {
      setMessage(state, `${nearest.label}. ${remainingCount(state)} to go!`, 2.6);
    }
    return 'found';
  }
  state.mistakes++;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
  state.score = Math.max(0, state.score - WRONG_SCORE_PENALTY);
  state.levelScore = Math.max(0, state.levelScore - WRONG_SCORE_PENALTY);
  state.wrongMarks.push({ x, y, panel, born: state.now });
  state.floaters.push({ x, y: y - 18, panel, text: `−${WRONG_TIME_PENALTY}s`, born: state.now, color: '#c92a3a' });
  state.shakeUntil = state.now + 0.32;
  setMessage(state, `Not there — minus ${WRONG_TIME_PENALTY} seconds.`, 1.8);
  if (state.timeLeft <= 0) timeUp(state);
  return 'wrong';
}

export function useHint(state) {
  if (state.screen !== 'playing') return null;
  const level = currentLevel(state);
  const unfound = level.differences.filter((diff) => !state.found.has(diff.id));
  if (unfound.length === 0) return null;
  if (state.hintsLeft <= 0) {
    setMessage(state, 'No hints left — trust your eyes!', 2);
    return null;
  }
  state.hintsLeft--;
  state.score = Math.max(0, state.score - HINT_SCORE_COST);
  // Hint the difference the player has been closest to missing: the most central unfound one.
  const pick = unfound[Math.floor(unfound.length / 2)];
  state.hintId = pick.id;
  state.hintUntil = state.now + 3.2;
  setMessage(state, `Hint: watch the pulsing ring (−${HINT_SCORE_COST} pts).`, 2.4);
  return pick;
}

export function finishLevel(state) {
  const level = currentLevel(state);
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  state.levelScore += timeBonus;
  const fraction = state.timeLeft / level.time;
  const stars = state.mistakes === 0 && fraction > 0.35 ? 3 : fraction > 0.15 && state.mistakes <= 3 ? 2 : 1;
  state.stars[state.levelIndex] = Math.max(state.stars[state.levelIndex], stars);
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length, state.levelIndex + 2));
  state.screen = state.levelIndex === LEVELS.length - 1 ? 'gameComplete' : 'levelComplete';
  state.timeBonus = timeBonus;
  for (const diff of level.differences) burst(state, diff.x, diff.y, 14);
}

export function timeUp(state) {
  state.screen = 'timeUp';
  state.timeLeft = 0;
}

// Advance the clock and transient effects. Returns 'tick' on whole seconds under 11s.
export function updateGame(state, dt) {
  if (state.frozen) return null;
  state.now += dt;
  state.particles = state.particles.filter((p) => state.now - p.born < p.life);
  for (const p of state.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 130 * dt;
  }
  state.floaters = state.floaters.filter((f) => state.now - f.born < 1.5);
  state.wrongMarks = state.wrongMarks.filter((m) => state.now - m.born < 0.9);
  if (state.hintId && state.now > state.hintUntil) state.hintId = null;
  if (state.screen !== 'playing') return null;
  state.elapsed += dt;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    timeUp(state);
    return 'timeUp';
  }
  const whole = Math.ceil(state.timeLeft);
  if (whole <= 10 && whole !== state.lastTickSecond) {
    state.lastTickSecond = whole;
    return 'tick';
  }
  return null;
}

function burst(state, x, y, count = 22) {
  const colors = ['#ffb703', '#2a9d8f', '#f15bb5', '#4361ee', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 36 + Math.random() * 110;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 46,
      r: 2.4 + Math.random() * 3.6,
      color: colors[i % colors.length],
      born: state.now,
      life: 0.75 + Math.random() * 0.5,
    });
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
