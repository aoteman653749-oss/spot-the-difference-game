# Twinlight — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aoteman653749-oss/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/aoteman653749-oss/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures, a handful of sneaky changes. **Twinlight** is a complete
spot-the-difference game with six scenes drawn entirely in code on a canvas —
no image files, no audio files, no libraries, no network requests.

| Level | Scene | Differences |
| --- | --- | --- |
| 1 | Sunny Harbor | 9 |
| 2 | Lantern Market | 10 |
| 3 | Glasshouse Garden | 9 |
| 4 | Alpine Dusk | 9 |
| 5 | Coral Reef | 10 |
| 6 | The Observatory | 10 |

57 differences in all: colours that swap, cats that slip away, a planet that
loses its ring, a crab that lifts a pearl…

## How to play

- **Mouse:** click a difference on *either* picture. Found differences are
  ringed in green on both pictures, numbered in the order you found them.
- **Keyboard:** arrow keys move a magnifier (Shift = fine move, Tab hops to
  the twin picture), **Enter** marks, **H** hint, **P** pause, **R** restart,
  **1–6** jump to a level, **M** mute.
- The big counter in the header shows how many differences remain; the timer
  bar drains and pulses red under 15 seconds.
- Scoring rewards speed and streaks: each find pays 100 + combo bonus +
  time bonus. Wrong clicks cost 5 seconds and 40 points; a hint rings one
  hiding difference for 60 points. Finish fast with few mistakes for 3 stars.

Sound is synthesized with WebAudio — a music-box loop, chimes that climb a
pentatonic ladder as your combo grows, and a fanfare per scene.

## Run it

```sh
node serve.ts          # http://localhost:8080
```

Any static file server pointed at `game/` works too; the game is plain
HTML/CSS/ES modules with no build step and plays fully offline.

## Layout

- `game/index.html` — the page shell
- `game/src/main.js` — boot, animation loop, action wiring
- `game/src/game-state.js` — rules: timer, scoring, combos, hints, level flow
- `game/src/levels.js` — the six scenes and their difference hotspots
- `game/src/scenes-*.js` — the procedural painters (one file per pair of scenes)
- `game/src/paint-kit.js` — shared canvas primitives
- `game/src/render.js` — HUD, twin pictures, markers, overlays
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — WebAudio synthesis
- `game/src/shots.js` — deterministic screenshot states (`?shot=cover` etc.)
- `main.ts` — hands the entry in (copies `game/` + `screenshots/`, writes the dossier)
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged
- `screenshots/` — four real renders of the game mid-hunt (first is the cover)

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
