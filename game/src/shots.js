// shots.js — deterministic screenshot states (?shot=cover|market|garden|reef).
// Each one puts the real game mid-hunt: some differences found and ringed,
// several still hiding, the remaining counter showing — then freezes the clock
// so the maker's screenshots are crisp. Normal play never passes ?shot.

import { startLevel, markDifference, setMessage } from './game-state.js';
import { LEVELS } from './levels.js';

const SHOTS = {
  // Cover: Sunny Harbor, three found, six still hiding.
  cover: { level: 0, foundIds: ['lighthouse-stripes', 'sail-stripe', 'missing-cat'], timeLeft: 102, score: 486 },
  // Lantern Market at night, four found.
  market: { level: 1, foundIds: ['crescent-moon', 'sign-word', 'balloon-colour', 'awning-colour'], timeLeft: 96, score: 1240 },
  // Glasshouse Garden, three found, hint ring showing.
  garden: { level: 2, foundIds: ['missing-sunflower', 'butterfly-colour', 'watering-can-colour'], timeLeft: 88, score: 1715, hint: true },
  // Coral Reef, four found.
  reef: { level: 4, foundIds: ['missing-turtle', 'gem-colour', 'octopus-hat', 'seahorse-colour'], timeLeft: 104, score: 2980 },
  // Alpine Dusk and The Observatory, for checking those scenes render true.
  alpine: { level: 3, foundIds: ['pine-star', 'scarf-colour', 'missing-fox'], timeLeft: 92, score: 2210 },
  observatory: { level: 5, foundIds: ['missing-ring', 'telescope-colour', 'missing-owl'], timeLeft: 98, score: 3540 },
};

export function applyShotState(state, search) {
  const name = new URLSearchParams(search).get('shot');
  const shot = SHOTS[name];
  if (!shot) return false;
  state.unlocked = 6;
  state.stars = [3, 2, 2, 0, 0, 0];
  startLevel(state, shot.level, false);
  state.now = 10;
  for (const id of shot.foundIds) {
    const diff = findDiff(state, id);
    if (diff) markDifference(state, diff.x, diff.y, 1);
  }
  state.particles = [];
  state.floaters = [];
  for (const id of shot.foundIds) state.foundAt.set(id, state.now - 1);
  state.score = shot.score;
  state.timeLeft = shot.timeLeft;
  state.combo = 2;
  state.bestCombo = 3;
  if (shot.hint) {
    state.hintsLeft = 2;
    state.hintId = 'extra-bee';
    state.hintUntil = state.now + 999;
  }
  state.cursor = { panel: 1, x: 180, y: 356, visible: name === 'garden' };
  const left = shot.foundIds.length;
  setMessage(state, `Nice spotting! ${left} found — keep hunting the twin pictures.`, 999);
  state.frozen = true;
  return true;
}

function findDiff(state, id) {
  return LEVELS[state.levelIndex].differences.find((d) => d.id === id);
}
