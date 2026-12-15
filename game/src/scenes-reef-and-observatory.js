// scenes-reef-and-observatory.js — Level 5 "Coral Reef" and Level 6 "The Observatory".
// Same contract as the other scene files: `diff` holds the ids changed on the right panel.

import {
  TAU, skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, curve, text,
  glow, star, scatterDots, fish, seeded,
} from './paint-kit.js';

export function paintCoralReef(ctx, diff) {
  const W = 608, H = 456;
  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, '#3ec6e0');
  water.addColorStop(0.5, '#1d8fb8');
  water.addColorStop(1, '#0b5e83');
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);
  // Sun rays slanting through the water.
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[40 + i * 104, 0], [86 + i * 104, 0], [30 + i * 104, 330], [-6 + i * 104, 330]], 'rgba(255,255,220,0.13)');
  }
  scatterDots(ctx, 201, 60, 0, 0, W, 380, 1, 2.6, ['rgba(255,255,255,0.5)']);

  // Distant reef silhouettes and a school of tiny fish.
  ctx.fillStyle = 'rgba(10,80,110,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(120, 300, 260, 348);
  ctx.quadraticCurveTo(420, 392, 608, 330);
  ctx.lineTo(608, 456); ctx.lineTo(0, 456);
  ctx.closePath(); ctx.fill();
  const school = seeded(88);
  for (let i = 0; i < 16; i++) {
    fish(ctx, 330 + school() * 230, 60 + school() * 90, 9 + school() * 5, 'rgba(20,90,130,0.75)', 'rgba(20,90,130,0.75)', -1);
  }

  // Sandy floor with shells and pebbles.
  ctx.fillStyle = '#f2dcab';
  ctx.beginPath();
  ctx.moveTo(0, 398);
  ctx.quadraticCurveTo(200, 378, 400, 396);
  ctx.quadraticCurveTo(520, 406, 608, 392);
  ctx.lineTo(608, 456); ctx.lineTo(0, 456);
  ctx.closePath(); ctx.fill();
  scatterDots(ctx, 71, 36, 0, 404, W, 450, 2, 5, ['#e5c88f', '#ffffff', '#f4a9b8']);

  // Coral gardens left and right. Difference: one coral changes colour.
  coralBranch(ctx, 66, 414, 1.15, diff.has('coral-colour') ? '#4361ee' : '#ff6b9d');
  coralBranch(ctx, 128, 424, 0.85, '#ff9e5e');
  coralFan(ctx, 540, 416, '#b388ff');
  coralBranch(ctx, 486, 428, 0.8, '#ff6b9d');
  seaweed(ctx, 170, 430, 92);
  seaweed(ctx, 430, 434, 78);
  seaweed(ctx, 30, 436, 66);
  anemone(ctx, 210, 428, '#f15bb5');
  anemone(ctx, 392, 434, '#ffb703');

  // Treasure chest. Difference: the gem on top changes colour.
  treasureChest(ctx, 296, 434, diff.has('gem-colour') ? '#2ee6a8' : '#ff4d6d');

  // Starfish. Difference: its colour.
  star(ctx, 150, 438, 22, diff.has('starfish-colour') ? '#4361ee' : '#ff9e5e');
  scatterDots(ctx, 4, 9, 138, 428, 162, 448, 1.8, 2.8, ['rgba(255,255,255,0.8)']);
  star(ctx, 452, 444, 15, '#f15bb5');

  // Turtle gliding across the top. Difference: it swims away.
  if (!diff.has('missing-turtle')) turtle(ctx, 168, 104);

  // Clownfish by the anemone. Difference: one stripe fewer.
  fish(ctx, 238, 392, 26, '#ff8c42', '#ffffff', 1, diff.has('clownfish-stripes') ? 1 : 2);
  fish(ctx, 368, 120, 30, '#ffd23f', '#4361ee', -1, 2);
  fish(ctx, 96, 210, 24, '#4cc9f0', '#4361ee', 1, 0);
  fish(ctx, 520, 196, 27, '#f15bb5', '#7b2cbf', -1, 1);
  fish(ctx, 452, 300, 20, '#2ee6a8', '#0b7a5c', -1, 0);

  // Seahorse. Difference: its colour.
  seahorse(ctx, 330, 262, diff.has('seahorse-colour') ? '#f15bb5' : '#ffb703');

  // Octopus on a rock wearing a tiny hat. Difference: the hat is gone.
  octopus(ctx, 516, 356, !diff.has('octopus-hat'));

  // Jellyfish drifting. Difference: an extra jellyfish.
  jellyfish(ctx, 84, 300, '#f9a8d4');
  jellyfish(ctx, 566, 96, '#a5b4fc', 0.8);
  if (diff.has('extra-jellyfish')) jellyfish(ctx, 268, 168, '#fda4af', 0.9);

  // Bubble columns. Difference: an extra column rises by the chest.
  bubbles(ctx, 196, 380);
  bubbles(ctx, 470, 250);
  if (diff.has('extra-bubbles')) bubbles(ctx, 356, 400);

  // Crab on the sand. Difference: one claw is raised with a pearl.
  crab(ctx, 96, 442, diff.has('crab-pearl'));
}

function coralBranch(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, len, angle, w, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
    circle(ctx, ex, ey, w * 0.62, color);
    if (depth === 0) return;
    branch(ex, ey, len * 0.72, angle - 0.5, w * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, angle + 0.45, w * 0.72, depth - 1);
  };
  branch(x, y, 44 * s, -Math.PI / 2, 13 * s, 3);
  branch(x - 22 * s, y, 34 * s, -Math.PI / 2 - 0.35, 10 * s, 2);
  branch(x + 24 * s, y, 36 * s, -Math.PI / 2 + 0.3, 10 * s, 2);
}

function coralFan(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.22;
    line(ctx, x, y, x + Math.cos(a) * 74, y + Math.sin(a) * 74, color, 2.4);
  }
  for (const r of [26, 46, 66]) {
    ctx.beginPath();
    ctx.arc(x, y, r, -Math.PI * 0.86, -Math.PI * 0.14);
    ctx.stroke();
  }
  rect(ctx, x - 5, y - 6, 10, 12, '#7b5ea7');
}

function seaweed(ctx, x, y, h) {
  for (const [dx, color, phase] of [[-12, '#2e9e6b', 0], [0, '#37b878', 14], [12, '#2e9e6b', 26]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.bezierCurveTo(x + dx + phase, y - h * 0.35, x + dx - phase, y - h * 0.7, x + dx + phase * 0.6, y - h);
    ctx.stroke();
  }
}

function anemone(ctx, x, y, color) {
  ellipse(ctx, x, y, 30, 12, '#8a5a8c');
  for (let i = 0; i < 13; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    const tx = x + Math.cos(a) * 30;
    const ty = y - 6 + Math.sin(a) * 30;
    curve(ctx, [[x, y - 4], [(x + tx) / 2, (y + ty) / 2 - 8], [tx, ty]], color, 5);
    circle(ctx, tx, ty, 4.4, color);
  }
}

function treasureChest(ctx, x, y, gem) {
  glow(ctx, x, y - 44, 52, 'rgba(255,215,90,0.5)');
  roundRect(ctx, x - 46, y - 34, 92, 36, 6, '#8a5a33');
  ctx.fillStyle = '#a9713f';
  ctx.beginPath();
  ctx.arc(x, y - 34, 46, Math.PI, TAU);
  ctx.closePath(); ctx.fill();
  for (const dx of [-30, 0, 30]) rect(ctx, x + dx - 5, y - 76, 10, 78, '#5a4632');
  rect(ctx, x - 46, y - 38, 92, 8, '#ffd23f');
  roundRect(ctx, x - 11, y - 44, 22, 24, 5, '#ffd23f');
  circle(ctx, x, y - 34, 5, '#8a5a00');
  // Coins and the gem spilling over the lid line.
  scatterDots(ctx, 8, 14, x - 40, y - 46, x + 40, y - 34, 4, 6.5, ['#ffd23f', '#ffb703']);
  poly(ctx, [[x, y - 84], [x + 13, y - 66], [x, y - 48], [x - 13, y - 66]], gem);
  poly(ctx, [[x, y - 84], [x + 13, y - 66], [x, y - 66]], 'rgba(255,255,255,0.45)');
  star(ctx, x + 34, y - 72, 7, '#ffffff', 4);
}

function turtle(ctx, x, y) {
  ellipse(ctx, x + 52, y + 16, 22, 10, '#57a773', 0.6);
  ellipse(ctx, x - 48, y + 20, 20, 9, '#57a773', -0.5);
  ellipse(ctx, x + 40, y - 22, 20, 9, '#4d9a5f', -0.7);
  ellipse(ctx, x, y, 58, 36, '#2e7d5b');
  ellipse(ctx, x, y - 4, 48, 29, '#3f9e6e');
  for (const [dx, dy, r] of [[-26, -12, 13], [4, -18, 15], [30, -8, 12], [-12, 10, 13], [20, 12, 11]]) {
    poly(ctx, hexagon(x + dx, y + dy, r), '#2e7d5b');
  }
  circle(ctx, x + 68, y - 8, 16, '#57a773');
  circle(ctx, x + 74, y - 12, 3, '#17324a');
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + 72, y - 2, 6, Math.PI * 0.1, Math.PI * 0.7); ctx.stroke();
  circle(ctx, x + 60, y + 2, 5, 'rgba(244,162,150,0.8)');
}

function hexagon(x, y, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + Math.PI / 6;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82]);
  }
  return pts;
}

function seahorse(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x + 6, y - 44);
  ctx.bezierCurveTo(x - 20, y - 22, x + 22, y + 2, x + 4, y + 30);
  ctx.bezierCurveTo(x - 8, y + 50, x - 30, y + 44, x - 26, y + 28);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(120,70,0,0.45)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(x - 2 + (i % 2) * 8, y - 26 + i * 15, 10, -0.6, 1.9);
    ctx.stroke();
  }
  circle(ctx, x + 10, y - 50, 14, color);
  roundRect(ctx, x + 18, y - 56, 24, 10, 5, color);
  poly(ctx, [[x - 2, y - 62], [x + 4, y - 78], [x + 10, y - 62]], color);
  poly(ctx, [[x - 16, y - 30], [x - 38, y - 44], [x - 34, y - 16]], 'rgba(255,255,255,0.55)');
  circle(ctx, x + 14, y - 54, 3, '#17324a');
  circle(ctx, x + 4, y - 42, 4.4, 'rgba(244,162,150,0.85)');
}

function octopus(ctx, x, y, wearingHat) {
  ellipse(ctx, x, y + 26, 52, 14, '#7a8aa0');
  ellipse(ctx, x - 20, y + 20, 34, 12, '#93a5ba');
  for (let i = 0; i < 6; i++) {
    const tx = x - 38 + i * 15;
    curve(ctx, [[tx, y + 6], [tx + (i % 2 ? 12 : -12), y + 24], [tx + (i % 2 ? 20 : -20), y + 30]], '#c77dbb', 11);
  }
  ctx.fillStyle = '#d98ac6';
  ctx.beginPath();
  ctx.arc(x, y + 8, 40, Math.PI, TAU);
  ctx.closePath(); ctx.fill();
  ellipse(ctx, x, y + 8, 40, 14, '#d98ac6');
  circle(ctx, x - 14, y - 12, 5, '#ffffff');
  circle(ctx, x + 14, y - 12, 5, '#ffffff');
  circle(ctx, x - 13, y - 11, 2.8, '#33204a');
  circle(ctx, x + 15, y - 11, 2.8, '#33204a');
  ctx.strokeStyle = '#8a4a7d'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y + 2, 9, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  circle(ctx, x - 26, y + 2, 6, 'rgba(244,162,190,0.85)');
  circle(ctx, x + 26, y + 2, 6, 'rgba(244,162,190,0.85)');
  scatterDots(ctx, 12, 8, x - 30, y - 34, x + 30, y - 14, 2.4, 4, ['rgba(255,255,255,0.55)']);
  if (wearingHat) {
    ctx.save();
    ctx.translate(x + 16, y - 38);
    ctx.rotate(0.28);
    rect(ctx, -19, -4, 38, 7, '#264653');
    roundRect(ctx, -12, -26, 24, 24, 4, '#264653');
    rect(ctx, -12, -10, 24, 7, '#e63946');
    ctx.restore();
  }
}

function jellyfish(ctx, x, y, color, s = 1) {
  glow(ctx, x, y, 44 * s, 'rgba(255,180,220,0.35)');
  for (let i = -2; i <= 2; i++) {
    curve(ctx, [
      [x + i * 11 * s, y + 12 * s],
      [x + i * 15 * s, y + 38 * s],
      [x + i * 9 * s, y + 62 * s],
    ], color, 4.4 * s);
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y + 12 * s, 30 * s, Math.PI, TAU);
  ctx.closePath(); ctx.fill();
  ellipse(ctx, x - 10 * s, y - 8 * s, 12 * s, 8 * s, 'rgba(255,255,255,0.55)', -0.5);
  circle(ctx, x - 8 * s, y + 2 * s, 2.6 * s, '#5a2a4a');
  circle(ctx, x + 8 * s, y + 2 * s, 2.6 * s, '#5a2a4a');
}

function bubbles(ctx, x, y) {
  const rnd = seeded(x);
  for (let i = 0; i < 9; i++) {
    const bx = x + (rnd() - 0.5) * 34;
    const by = y - i * 26 - rnd() * 10;
    const r = 4 + rnd() * 7;
    ring(ctx, bx, by, r, 'rgba(255,255,255,0.75)', 2);
    circle(ctx, bx - r * 0.35, by - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
  }
}

function crab(ctx, x, y, holdingPearl) {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      curve(ctx, [
        [x + side * 20, y - 4],
        [x + side * (36 + i * 4), y - 12 + i * 6],
        [x + side * (46 + i * 5), y + 2 + i * 3],
      ], '#d94f30', 5);
    }
  }
  ellipse(ctx, x, y - 10, 27, 17, '#e4572e');
  ellipse(ctx, x, y - 16, 19, 10, '#f4842c');
  line(ctx, x - 10, y - 24, x - 12, y - 38, '#d94f30', 4);
  line(ctx, x + 10, y - 24, x + 12, y - 38, '#d94f30', 4);
  circle(ctx, x - 12, y - 41, 6, '#ffffff');
  circle(ctx, x + 12, y - 41, 6, '#ffffff');
  circle(ctx, x - 12, y - 41, 3, '#264653');
  circle(ctx, x + 12, y - 41, 3, '#264653');
  // Left claw rests; right claw rises with a pearl in the changed panel.
  claw(ctx, x - 36, y - 22, -1);
  if (holdingPearl) {
    line(ctx, x + 22, y - 16, x + 40, y - 44, '#d94f30', 6);
    claw(ctx, x + 44, y - 52, 1);
    glow(ctx, x + 44, y - 62, 22, 'rgba(255,255,255,0.7)');
    circle(ctx, x + 44, y - 62, 9, '#ffffff');
    circle(ctx, x + 41, y - 65, 3, '#dbeafe');
  } else {
    claw(ctx, x + 36, y - 22, 1);
  }
}

function claw(ctx, x, y, side) {
  circle(ctx, x, y, 13, '#e4572e');
  poly(ctx, [[x, y - 4], [x + side * 20, y - 16], [x + side * 8, y + 2]], '#e4572e');
  poly(ctx, [[x, y + 4], [x + side * 18, y + 8], [x + side * 6, y - 2]], '#d94f30');
}

export function paintObservatory(ctx, diff) {
  const W = 608, H = 456;
  skyGradient(ctx, W, H, [[0, '#241f4e'], [0.6, '#3a2f63'], [1, '#57407a']]);

  // Big arched window onto the night sky.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(150, 330); ctx.lineTo(150, 150);
  ctx.quadraticCurveTo(150, 26, 304, 22);
  ctx.quadraticCurveTo(458, 26, 458, 150);
  ctx.lineTo(458, 330);
  ctx.closePath();
  ctx.clip();
  skyGradient(ctx, W, 340, [[0, '#0d1440'], [0.7, '#23306e'], [1, '#3d4a8c']]);
  scatterDots(ctx, 301, 110, 150, 20, 458, 330, 0.8, 2.2, ['#ffffff', '#ffe9a8', '#b8c6ff']);
  // Constellation. Difference: one star joins it.
  const constellation = [[196, 96], [232, 74], [272, 92], [300, 64], [338, 86]];
  for (let i = 0; i + 1 < constellation.length; i++) {
    line(ctx, constellation[i][0], constellation[i][1], constellation[i + 1][0], constellation[i + 1][1], 'rgba(184,198,255,0.65)', 2);
  }
  for (const [sx, sy] of constellation) star(ctx, sx, sy, 7, '#ffe9a8', 4);
  if (diff.has('extra-star')) {
    line(ctx, 338, 86, 372, 62, 'rgba(184,198,255,0.65)', 2);
    star(ctx, 372, 62, 8, '#ffe9a8', 4);
  }
  // Ringed planet. Difference: its ring vanishes.
  glow(ctx, 392, 168, 62, 'rgba(255,190,140,0.4)');
  circle(ctx, 392, 168, 34, '#f4a9b8');
  ellipse(ctx, 392, 158, 34, 9, 'rgba(255,255,255,0.35)');
  ellipse(ctx, 392, 180, 34, 8, 'rgba(180,80,110,0.35)');
  circle(ctx, 380, 162, 7, 'rgba(255,255,255,0.5)');
  if (!diff.has('missing-ring')) {
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(392, 172, 62, 16, -0.28, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,217,138,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(392, 172, 74, 20, -0.28, 0, TAU);
    ctx.stroke();
  }
  // Moon. Difference: its phase flips.
  glow(ctx, 212, 196, 52, 'rgba(255,240,190,0.4)');
  circle(ctx, 212, 196, 27, '#fff3c4');
  circle(ctx, 202, 188, 5.5, '#ecd9a0');
  circle(ctx, 222, 206, 4, '#ecd9a0');
  if (diff.has('moon-phase')) circle(ctx, 196, 188, 23, '#1c2760');
  // Shooting star and distant hills.
  line(ctx, 300, 150, 352, 118, 'rgba(255,255,255,0.9)', 3);
  star(ctx, 356, 116, 7, '#ffffff', 4);
  ctx.fillStyle = '#1a2150';
  ctx.beginPath();
  ctx.moveTo(150, 330);
  ctx.quadraticCurveTo(250, 282, 350, 318);
  ctx.quadraticCurveTo(420, 340, 458, 316);
  ctx.lineTo(458, 330);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#8a5a33';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(150, 330); ctx.lineTo(150, 150);
  ctx.quadraticCurveTo(150, 26, 304, 22);
  ctx.quadraticCurveTo(458, 26, 458, 150);
  ctx.lineTo(458, 330);
  ctx.stroke();
  line(ctx, 304, 24, 304, 330, 'rgba(138,90,51,0.8)', 6);
  line(ctx, 152, 190, 456, 190, 'rgba(138,90,51,0.7)', 5);
  rect(ctx, 138, 330, 332, 14, '#6b4632');

  // Floor boards and a round rug.
  rect(ctx, 0, 344, W, 112, '#5a3f63');
  for (let x = 0; x < W; x += 64) line(ctx, x, 344, x - 26, 456, 'rgba(30,18,44,0.5)', 3);
  ellipse(ctx, 304, 424, 168, 34, '#7b2cbf');
  ellipse(ctx, 304, 424, 132, 26, '#9d4edd');
  ellipse(ctx, 304, 424, 92, 18, '#c77dff');
  star(ctx, 304, 424, 17, '#ffd23f', 4);

  // Bookshelves both sides. Difference: one book spine changes colour.
  bookshelf(ctx, 18, 128, 112, 248, diff.has('book-colour'));
  bookshelf(ctx, 478, 128, 112, 248, false);

  // Owl on the right shelf. Difference: it flies off.
  if (!diff.has('missing-owl')) owl(ctx, 534, 112);

  // Telescope on a tripod. Difference: its tube colour.
  telescope(ctx, 304, 356, diff.has('telescope-colour') ? '#2a9d8f' : '#c98a2d');

  // Desk with globe, candle and star charts. Differences: globe, candle flame.
  rect(ctx, 66, 388, 150, 12, '#8a5a33');
  rect(ctx, 78, 400, 10, 44, '#6b4632');
  rect(ctx, 194, 400, 10, 44, '#6b4632');
  globe(ctx, 112, 356, diff.has('globe-colour'));
  candle(ctx, 178, 388, !diff.has('candle-flame'));
  chartPaper(ctx, 140, 382);

  // Wall clock. Difference: the time it shows.
  wallClock(ctx, 84, 74, diff.has('clock-time'));

  // Cat asleep on a stack of books. Difference: the cat is gone.
  bookStack(ctx, 478, 444);
  if (!diff.has('missing-observatory-cat')) sleepingCat(ctx, 512, 398);

  // Hanging star lamp.
  line(ctx, 304, 0, 304, 44, 'rgba(20,16,44,0.8)', 3);
  glow(ctx, 304, 66, 46, 'rgba(255,215,90,0.55)');
  star(ctx, 304, 66, 24, '#ffd23f');
  circle(ctx, 297, 62, 2.6, '#8a5a00');
  circle(ctx, 311, 62, 2.6, '#8a5a00');
  ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(304, 68, 7, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
}

function bookshelf(ctx, x, y, w, h, swapBook) {
  rect(ctx, x, y, w, h, '#4a3226');
  const palette = ['#e63946', '#ffb703', '#2a9d8f', '#4361ee', '#f15bb5', '#f4842c', '#7b2cbf', '#57a773'];
  const rnd = seeded(x);
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    const shelfY = y + 14 + r * ((h - 20) / rows);
    const shelfH = (h - 20) / rows;
    let bx = x + 8;
    let index = 0;
    while (bx < x + w - 16) {
      const bw = 11 + rnd() * 7;
      const bh = shelfH - 14 - rnd() * 10;
      let color = palette[Math.floor(rnd() * palette.length)];
      if (swapBook && r === 1 && index === 3) color = '#ffffff';
      if (!swapBook && r === 1 && index === 3 && x < 100) color = '#e63946';
      rect(ctx, bx, shelfY + shelfH - 8 - bh, bw, bh, color);
      rect(ctx, bx + 2, shelfY + shelfH - 8 - bh + 6, bw - 4, 3, 'rgba(255,255,255,0.65)');
      bx += bw + 2.5;
      index++;
    }
    rect(ctx, x + 4, shelfY + shelfH - 8, w - 8, 7, '#6b4632');
  }
  rect(ctx, x - 4, y - 8, w + 8, 12, '#6b4632');
}

function owl(ctx, x, y) {
  ellipse(ctx, x, y, 24, 30, '#8a6242');
  ellipse(ctx, x, y + 10, 16, 19, '#e9d8a6');
  poly(ctx, [[x - 20, y - 22], [x - 24, y - 40], [x - 6, y - 30]], '#8a6242');
  poly(ctx, [[x + 20, y - 22], [x + 24, y - 40], [x + 6, y - 30]], '#8a6242');
  circle(ctx, x - 10, y - 14, 10, '#ffffff');
  circle(ctx, x + 10, y - 14, 10, '#ffffff');
  circle(ctx, x - 10, y - 14, 5, '#264653');
  circle(ctx, x + 10, y - 14, 5, '#264653');
  circle(ctx, x - 8, y - 16, 1.8, '#ffffff');
  circle(ctx, x + 12, y - 16, 1.8, '#ffffff');
  poly(ctx, [[x - 5, y - 4], [x + 5, y - 4], [x, y + 4]], '#f4842c');
  ellipse(ctx, x - 24, y + 4, 9, 19, '#75522f', 0.25);
  ellipse(ctx, x + 24, y + 4, 9, 19, '#75522f', -0.25);
  line(ctx, x - 9, y + 30, x - 9, y + 36, '#f4842c', 3.4);
  line(ctx, x + 9, y + 30, x + 9, y + 36, '#f4842c', 3.4);
}

function telescope(ctx, x, groundY, color) {
  line(ctx, x, groundY - 74, x - 44, groundY, '#5a4632', 7);
  line(ctx, x, groundY - 74, x + 44, groundY, '#5a4632', 7);
  line(ctx, x, groundY - 74, x, groundY, '#6b5540', 7);
  circle(ctx, x, groundY - 78, 12, '#8a5a33');
  ctx.save();
  ctx.translate(x, groundY - 86);
  ctx.rotate(-0.62);
  roundRect(ctx, -78, -15, 156, 30, 13, color);
  roundRect(ctx, 58, -19, 30, 38, 8, '#264653');
  ellipse(ctx, 88, 0, 7, 15, '#a8e6ff');
  roundRect(ctx, -96, -9, 22, 18, 6, '#264653');
  rect(ctx, -30, -15, 12, 30, 'rgba(255,255,255,0.5)');
  rect(ctx, 24, -15, 12, 30, 'rgba(255,255,255,0.5)');
  ctx.restore();
  star(ctx, x + 84, groundY - 150, 9, '#ffffff', 4);
}

function globe(ctx, x, y, swapped) {
  line(ctx, x, y + 6, x, y + 30, '#8a5a33', 6);
  ellipse(ctx, x, y + 33, 26, 7, '#6b4632');
  ctx.strokeStyle = '#c98a2d';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y - 22, 36, Math.PI * 0.72, Math.PI * 1.95);
  ctx.stroke();
  circle(ctx, x, y - 22, 33, swapped ? '#f4842c' : '#4cc9f0');
  const land = swapped ? '#4cc9f0' : '#57a773';
  ellipse(ctx, x - 14, y - 36, 15, 10, land, -0.4);
  ellipse(ctx, x + 12, y - 26, 12, 15, land, 0.4);
  ellipse(ctx, x - 4, y - 6, 14, 8, land, 0.2);
  ellipse(ctx, x + 20, y - 44, 8, 6, land);
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y - 22, 33, 0, TAU); ctx.clip();
  ellipse(ctx, x - 12, y - 40, 20, 10, 'rgba(255,255,255,0.35)', -0.5);
  ctx.restore();
}

function candle(ctx, x, groundY, lit) {
  roundRect(ctx, x - 11, groundY - 44, 22, 44, 5, '#fff3d6');
  ellipse(ctx, x, groundY - 44, 11, 4, '#ffe9c4');
  rect(ctx, x - 11, groundY - 30, 22, 5, '#f15bb5');
  line(ctx, x, groundY - 44, x, groundY - 52, '#5a4632', 2.6);
  if (lit) {
    glow(ctx, x, groundY - 64, 34, 'rgba(255,190,80,0.65)');
    ellipse(ctx, x, groundY - 64, 8, 14, '#ffb703');
    ellipse(ctx, x, groundY - 60, 4, 8, '#fff3c4');
  } else {
    curve(ctx, [[x, groundY - 54], [x + 8, groundY - 66], [x + 2, groundY - 78]], 'rgba(200,200,220,0.7)', 2.6);
  }
  ellipse(ctx, x, groundY + 2, 20, 5, '#8a5a33');
}

function chartPaper(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.08);
  roundRect(ctx, -34, -8, 68, 16, 3, '#fff8e6');
  scatterDots(ctx, 3, 10, -28, -5, 28, 5, 1.4, 2.4, ['#4361ee']);
  line(ctx, -24, 2, -6, -3, 'rgba(67,97,238,0.6)', 1.6);
  line(ctx, -6, -3, 14, 3, 'rgba(67,97,238,0.6)', 1.6);
  ctx.restore();
}

function wallClock(ctx, x, y, lateTime) {
  circle(ctx, x, y, 38, '#6b4632');
  circle(ctx, x, y, 32, '#fff8e6');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(ctx, x + Math.cos(a) * 26, y + Math.sin(a) * 26, x + Math.cos(a) * 30, y + Math.sin(a) * 30, '#5a4632', i % 3 === 0 ? 3.4 : 2);
  }
  const hourAngle = lateTime ? (10.15 / 12) * TAU - Math.PI / 2 : (7.0 / 12) * TAU - Math.PI / 2;
  const minuteAngle = lateTime ? (9 / 60) * TAU - Math.PI / 2 : (0 / 60) * TAU - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(hourAngle) * 17, y + Math.sin(hourAngle) * 17, '#264653', 5);
  line(ctx, x, y, x + Math.cos(minuteAngle) * 25, y + Math.sin(minuteAngle) * 25, '#e63946', 3.6);
  circle(ctx, x, y, 4.4, '#264653');
  star(ctx, x, y - 52, 8, '#ffd23f', 4);
}

function bookStack(ctx, x, y) {
  const books = [['#e63946', 96], ['#4361ee', 84], ['#2a9d8f', 72]];
  books.forEach(([color, w], i) => {
    roundRect(ctx, x + (96 - w) / 2, y - 16 - i * 17, w, 16, 4, color);
    rect(ctx, x + (96 - w) / 2 + 8, y - 12 - i * 17, w - 16, 3, 'rgba(255,255,255,0.6)');
  });
}

function sleepingCat(ctx, x, y) {
  ellipse(ctx, x, y, 38, 17, '#4a4e69');
  circle(ctx, x + 32, y - 8, 15, '#4a4e69');
  poly(ctx, [[x + 22, y - 18], [x + 20, y - 32], [x + 32, y - 22]], '#4a4e69');
  poly(ctx, [[x + 38, y - 22], [x + 46, y - 32], [x + 47, y - 16]], '#4a4e69');
  ctx.strokeStyle = '#22223b'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + 34, y - 10, 5, Math.PI * 0.1, Math.PI * 0.8); ctx.stroke();
  curve(ctx, [[x - 36, y + 4], [x - 56, y - 2], [x - 50, y - 20]], '#4a4e69', 8);
  line(ctx, x - 16, y - 14, x - 16, y + 8, 'rgba(255,255,255,0.35)', 4);
  line(ctx, x + 2, y - 16, x + 2, y + 10, 'rgba(255,255,255,0.35)', 4);
  text(ctx, 'z', x + 58, y - 34, 20, '#b8c6ff');
  text(ctx, 'z', x + 70, y - 52, 26, '#b8c6ff');
}
