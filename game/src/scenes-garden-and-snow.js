// scenes-garden-and-snow.js — Level 3 "Glasshouse Garden" and Level 4 "Alpine Dusk".
// Same contract as the other scene files: `diff` holds the ids changed on the right panel.

import {
  TAU, skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, curve, text,
  glow, cloud, bird, star, scatterDots, pineTree, flower, seeded,
} from './paint-kit.js';

export function paintGlasshouseGarden(ctx, diff) {
  const W = 608, H = 456;
  skyGradient(ctx, W, H, [[0, '#a8e6cf'], [0.5, '#dcedc1'], [1, '#f4f9d8']]);

  // Glasshouse frame: arched roof panes and mullions behind everything.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(24, 456); ctx.lineTo(24, 170);
  ctx.quadraticCurveTo(24, 26, 304, 22);
  ctx.quadraticCurveTo(584, 26, 584, 170);
  ctx.lineTo(584, 456);
  ctx.closePath();
  ctx.clip();
  skyGradient(ctx, W, H, [[0, '#b8ecff'], [0.55, '#e6fbff'], [1, '#fff7d6']]);
  glow(ctx, 500, 84, 90, 'rgba(255,220,110,0.65)');
  circle(ctx, 500, 84, 30, '#ffd23f');
  cloud(ctx, 150, 78, 0.75);
  cloud(ctx, 340, 56, 0.55);
  bird(ctx, 250, 108, 0.8, '#4a7a8c');
  // Difference: a second bird appears outside the glass.
  if (diff.has('extra-bird')) bird(ctx, 412, 122, 0.85, '#4a7a8c', -1);
  hillsBand(ctx);
  ctx.restore();
  ctx.strokeStyle = 'rgba(46,110,90,0.85)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(24, 456); ctx.lineTo(24, 170);
  ctx.quadraticCurveTo(24, 26, 304, 22);
  ctx.quadraticCurveTo(584, 26, 584, 170);
  ctx.lineTo(584, 456);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(46,110,90,0.55)';
  for (const x of [124, 224, 304, 384, 484]) {
    ctx.beginPath();
    ctx.moveTo(x, 456);
    ctx.quadraticCurveTo(x, 90, 304 + (x - 304) * 0.35, 30);
    ctx.stroke();
  }
  for (const y of [150, 250, 350]) line(ctx, 26, y, 582, y, 'rgba(46,110,90,0.45)', 4);
  // Glass shine streaks.
  poly(ctx, [[90, 60], [150, 60], [70, 330], [34, 330]], 'rgba(255,255,255,0.20)');
  poly(ctx, [[430, 44], [466, 44], [400, 260], [376, 260]], 'rgba(255,255,255,0.16)');

  // Hanging planters from the roof. Difference: one planter is missing.
  hangingPlanter(ctx, 140, 128, '#e4572e');
  if (!diff.has('missing-planter')) hangingPlanter(ctx, 304, 104, '#4361ee');
  hangingPlanter(ctx, 468, 128, '#f15bb5');

  // Back shelf with small pots.
  rect(ctx, 52, 300, 504, 10, '#8a5a33');
  rect(ctx, 70, 310, 8, 60, '#6b4632');
  rect(ctx, 530, 310, 8, 60, '#6b4632');
  potPlant(ctx, 96, 300, 0.8, '#e4572e', '#4d9a5f');
  potPlant(ctx, 168, 300, 0.7, '#4361ee', '#57a773');
  // Difference: the middle shelf flowers change colour.
  potFlowers(ctx, 248, 300, diff.has('shelf-flower-colour') ? '#f15bb5' : '#ffb703');
  potPlant(ctx, 330, 300, 0.75, '#7b2cbf', '#2e6b4f');
  potFlowers(ctx, 412, 300, '#e63946');
  potPlant(ctx, 492, 300, 0.8, '#f4842c', '#4d9a5f');

  // Soil beds with rows of flowers and vegetables.
  rect(ctx, 0, 372, W, 84, '#7a5238');
  rect(ctx, 0, 372, W, 14, '#5d9c59');
  const bedRnd = seeded(31);
  for (let i = 0; i < 26; i++) {
    const x = 18 + bedRnd() * (W - 36);
    const y = 392 + bedRnd() * 52;
    const colors = ['#f15bb5', '#ffb703', '#e63946', '#ffffff', '#b388ff'];
    flower(ctx, x, y, 7 + bedRnd() * 4, colors[Math.floor(bedRnd() * colors.length)]);
    line(ctx, x, y + 6, x, y + 16, '#3e7d44', 2.4);
  }
  scatterDots(ctx, 17, 40, 0, 392, W, 450, 1.6, 3.2, ['#8a6242', '#6b4632']);

  // Tall sunflowers left and right. Difference: one sunflower head is gone.
  sunflower(ctx, 64, 386, 118);
  if (!diff.has('missing-sunflower')) sunflower(ctx, 128, 392, 92);
  sunflower(ctx, 548, 388, 108);

  // Watering can. Difference: its colour.
  wateringCan(ctx, 452, 428, diff.has('watering-can-colour') ? '#e63946' : '#2a9d8f');

  // Mushrooms by the path. Difference: an extra mushroom.
  mushroom(ctx, 196, 438, 1.0);
  mushroom(ctx, 228, 444, 0.7);
  if (diff.has('extra-mushroom')) mushroom(ctx, 262, 440, 0.85);

  // Butterfly. Difference: wing colour.
  butterfly(ctx, 352, 196, diff.has('butterfly-colour') ? '#4361ee' : '#f15bb5');
  butterfly(ctx, 180, 226, '#ffb703', 0.7);

  // Bees around the sunflowers. Difference: one bee more.
  bee(ctx, 104, 252);
  bee(ctx, 512, 262);
  if (diff.has('extra-bee')) bee(ctx, 470, 214);

  // Stepping-stone path.
  for (const [x, y, rx] of [[304, 448, 42], [298, 424, 34], [306, 404, 27], [300, 388, 20]]) {
    ellipse(ctx, x, y, rx, rx * 0.30, '#cbb9a0');
    ellipse(ctx, x - rx * 0.25, y - 2, rx * 0.5, rx * 0.16, '#e2d3ba');
  }
  // Snail on the path. Difference: it has wandered off.
  if (!diff.has('missing-snail')) snail(ctx, 322, 440);
}

function hillsBand(ctx) {
  ctx.fillStyle = '#8fd0a0';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(150, 272, 310, 318);
  ctx.quadraticCurveTo(470, 360, 608, 306);
  ctx.lineTo(608, 456); ctx.lineTo(0, 456);
  ctx.closePath(); ctx.fill();
}

function hangingPlanter(ctx, x, y, color) {
  line(ctx, x, 34, x - 24, y, 'rgba(70,50,30,0.7)', 2);
  line(ctx, x, 34, x + 24, y, 'rgba(70,50,30,0.7)', 2);
  line(ctx, x, 34, x, y, 'rgba(70,50,30,0.7)', 2);
  poly(ctx, [[x - 30, y], [x + 30, y], [x + 20, y + 30], [x - 20, y + 30]], color);
  rect(ctx, x - 32, y - 7, 64, 10, color);
  for (let i = -2; i <= 2; i++) {
    curve(ctx, [[x + i * 11, y - 4], [x + i * 16, y + 22], [x + i * 13, y + 44 + Math.abs(i) * -4]], '#3e7d44', 3);
    circle(ctx, x + i * 14, y + 30, 6, '#57a773');
    circle(ctx, x + i * 12, y + 12, 7, '#4d9a5f');
  }
  flower(ctx, x - 14, y - 14, 8, '#ffffff');
  flower(ctx, x + 16, y - 12, 7, '#ffd23f');
}

function potPlant(ctx, x, groundY, s, pot, leaf) {
  poly(ctx, [[x - 22 * s, groundY - 30 * s], [x + 22 * s, groundY - 30 * s], [x + 16 * s, groundY], [x - 16 * s, groundY]], pot);
  rect(ctx, x - 24 * s, groundY - 38 * s, 48 * s, 10 * s, pot);
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, x + i * 13 * s, groundY - (56 + (2 - Math.abs(i)) * 12) * s, 10 * s, 20 * s, leaf, i * 0.45);
  }
}

function potFlowers(ctx, x, groundY, color) {
  poly(ctx, [[x - 22, groundY - 28], [x + 22, groundY - 28], [x + 16, groundY], [x - 16, groundY]], '#b5651d');
  rect(ctx, x - 24, groundY - 36, 48, 10, '#b5651d');
  for (const [dx, dy] of [[-16, -58], [0, -70], [16, -58], [-8, -46], [10, -48]]) {
    line(ctx, x, groundY - 34, x + dx, groundY + dy + 8, '#3e7d44', 2.6);
    flower(ctx, x + dx, groundY + dy, 10, color);
  }
  circle(ctx, x - 20, groundY - 40, 8, '#57a773');
  circle(ctx, x + 20, groundY - 42, 8, '#4d9a5f');
}

function sunflower(ctx, x, groundY, h) {
  curve(ctx, [[x, groundY], [x + 8, groundY - h * 0.55], [x, groundY - h]], '#3e7d44', 6);
  ellipse(ctx, x - 20, groundY - h * 0.42, 22, 10, '#4d9a5f', -0.55);
  ellipse(ctx, x + 20, groundY - h * 0.62, 22, 10, '#57a773', 0.55);
  const cy = groundY - h - 8;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    ellipse(ctx, x + Math.cos(a) * 24, cy + Math.sin(a) * 24, 15, 7, '#ffb703', a);
  }
  circle(ctx, x, cy, 19, '#7a4a21');
  scatterDots(ctx, x, 16, x - 13, cy - 13, x + 13, cy + 13, 1.8, 2.8, ['#5a3413', '#96622f']);
  circle(ctx, x - 6, cy - 3, 2.4, '#2b1a08');
  circle(ctx, x + 6, cy - 3, 2.4, '#2b1a08');
  ctx.strokeStyle = '#2b1a08'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, cy + 3, 7, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
}

function wateringCan(ctx, x, y, color) {
  roundRect(ctx, x - 30, y - 38, 58, 40, 9, color);
  poly(ctx, [[x - 28, y - 30], [x - 62, y - 52], [x - 54, y - 38], [x - 26, y - 16]], color);
  ellipse(ctx, x - 60, y - 50, 11, 7, color, -0.7);
  ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + 34, y - 22, 17, -Math.PI * 0.45, Math.PI * 0.55); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 38, 20, Math.PI, TAU); ctx.stroke();
  circle(ctx, x, y - 18, 10, 'rgba(255,255,255,0.75)');
  flower(ctx, x, y - 18, 7, '#ffffff', '#ffd23f', 5);
  for (const [dx, dy] of [[-78, -34], [-88, -22], [-70, -18], [-96, -8]]) {
    ellipse(ctx, x + dx, y + dy, 3, 5, '#4cc9f0');
  }
}

function mushroom(ctx, x, y, s) {
  roundRect(ctx, x - 7 * s, y - 22 * s, 14 * s, 22 * s, 6 * s, '#fff3d6');
  ctx.fillStyle = '#e63946';
  ctx.beginPath();
  ctx.arc(x, y - 20 * s, 22 * s, Math.PI, TAU);
  ctx.closePath(); ctx.fill();
  circle(ctx, x - 10 * s, y - 30 * s, 4.5 * s, '#ffffff');
  circle(ctx, x + 7 * s, y - 36 * s, 5.5 * s, '#ffffff');
  circle(ctx, x + 13 * s, y - 25 * s, 3.5 * s, '#ffffff');
}

function butterfly(ctx, x, y, color, s = 1) {
  ellipse(ctx, x - 15 * s, y - 9 * s, 16 * s, 11 * s, color, -0.55);
  ellipse(ctx, x + 15 * s, y - 9 * s, 16 * s, 11 * s, color, 0.55);
  ellipse(ctx, x - 12 * s, y + 9 * s, 12 * s, 8 * s, color, 0.5);
  ellipse(ctx, x + 12 * s, y + 9 * s, 12 * s, 8 * s, color, -0.5);
  circle(ctx, x - 15 * s, y - 10 * s, 4 * s, 'rgba(255,255,255,0.8)');
  circle(ctx, x + 15 * s, y - 10 * s, 4 * s, 'rgba(255,255,255,0.8)');
  ellipse(ctx, x, y, 4.5 * s, 15 * s, '#33304d');
  circle(ctx, x, y - 16 * s, 5.5 * s, '#33304d');
  curve(ctx, [[x - 2 * s, y - 20 * s], [x - 12 * s, y - 30 * s], [x - 17 * s, y - 27 * s]], '#33304d', 2);
  curve(ctx, [[x + 2 * s, y - 20 * s], [x + 12 * s, y - 30 * s], [x + 17 * s, y - 27 * s]], '#33304d', 2);
}

function bee(ctx, x, y) {
  ellipse(ctx, x - 4, y - 11, 10, 6, 'rgba(255,255,255,0.75)', -0.5);
  ellipse(ctx, x + 7, y - 11, 10, 6, 'rgba(255,255,255,0.6)', 0.5);
  ellipse(ctx, x, y, 14, 10, '#ffd23f');
  rect(ctx, x - 7, y - 9, 6, 18, '#33304d');
  rect(ctx, x + 3, y - 9, 6, 18, '#33304d');
  circle(ctx, x + 12, y - 2, 2.2, '#33304d');
  curve(ctx, [[x - 16, y + 14], [x - 6, y + 20], [x + 4, y + 14]], 'rgba(90,90,90,0.45)', 2);
}

function snail(ctx, x, y) {
  ellipse(ctx, x, y - 6, 30, 9, '#a7c957');
  ellipse(ctx, x + 28, y - 14, 10, 9, '#a7c957');
  line(ctx, x + 32, y - 20, x + 38, y - 34, '#a7c957', 3.4);
  line(ctx, x + 24, y - 21, x + 26, y - 36, '#a7c957', 3.4);
  circle(ctx, x + 39, y - 36, 4, '#386641');
  circle(ctx, x + 26, y - 38, 4, '#386641');
  circle(ctx, x - 6, y - 24, 21, '#f4842c');
  ring(ctx, x - 6, y - 24, 14, '#c65d21', 4);
  ring(ctx, x - 6, y - 24, 7, '#c65d21', 3.4);
  circle(ctx, x - 6, y - 24, 3, '#8a3b12');
}

export function paintAlpineDusk(ctx, diff) {
  const W = 608, H = 456;
  skyGradient(ctx, W, H, [[0, '#2b3a67'], [0.45, '#7a5c9e'], [0.72, '#e88ca0'], [1, '#f7c8a0']]);
  scatterDots(ctx, 99, 70, 0, 0, W, 150, 0.8, 2, ['#ffffff', '#ffe9a8']);
  // Aurora ribbons. Difference: one ribbon changes colour.
  aurora(ctx, 'rgba(80,255,190,0.35)', 54);
  aurora(ctx, diff.has('aurora-colour') ? 'rgba(255,120,200,0.4)' : 'rgba(120,200,255,0.32)', 92);
  glow(ctx, 88, 66, 62, 'rgba(255,240,200,0.45)');
  circle(ctx, 88, 66, 26, '#fff6d8');
  circle(ctx, 99, 58, 22, '#46508a');

  // Mountain range with snow caps.
  mountain(ctx, -30, 300, 300, 210, '#5a6390');
  mountain(ctx, 190, 310, 360, 250, '#4a5484');
  mountain(ctx, 420, 300, 300, 190, '#5a6390');

  // Snowfield.
  ctx.fillStyle = '#eef4ff';
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.quadraticCurveTo(180, 292, 340, 318);
  ctx.quadraticCurveTo(480, 340, 608, 318);
  ctx.lineTo(608, 456); ctx.lineTo(0, 456);
  ctx.closePath(); ctx.fill();
  ellipse(ctx, 150, 404, 120, 16, 'rgba(170,195,235,0.45)');
  ellipse(ctx, 470, 430, 130, 15, 'rgba(170,195,235,0.4)');

  // Pine forest edges. Difference: a star appears on the big pine.
  pineTree(ctx, 40, 368, 150, '#24513f', '#5a3a22', 'rgba(255,255,255,0.85)');
  pineTree(ctx, 96, 352, 104, '#2e6b4f', '#5a3a22', 'rgba(255,255,255,0.8)');
  pineTree(ctx, 566, 372, 158, '#24513f', '#5a3a22', 'rgba(255,255,255,0.85)');
  pineTree(ctx, 530, 350, 100, '#2e6b4f', '#5a3a22', 'rgba(255,255,255,0.8)');
  if (diff.has('pine-star')) {
    glow(ctx, 566, 208, 34, 'rgba(255,210,63,0.7)');
    star(ctx, 566, 208, 17, '#ffd23f');
  }
  scatterDots(ctx, 63, 26, 14, 250, 120, 360, 2.4, 4, ['#e63946', '#ffd23f', '#4cc9f0']);
  scatterDots(ctx, 64, 26, 492, 250, 600, 364, 2.4, 4, ['#e63946', '#ffd23f', '#f15bb5']);

  // Cabin with smoking chimney. Differences: smoke, wreath, icicles.
  cabin(ctx, diff);

  // Skis leaning on the cabin wall. Difference: ski colour.
  skis(ctx, 384, 404, diff.has('ski-colour') ? '#f15bb5' : '#ffb703');

  // Snowman. Difference: scarf colour.
  snowman(ctx, 462, 420, diff.has('scarf-colour') ? '#4361ee' : '#e63946');

  // Wood pile and sled. Difference: sled colour.
  woodPile(ctx, 128, 424);
  sled(ctx, 196, 430, diff.has('sled-colour') ? '#2a9d8f' : '#e63946');

  // Fox in the snow. Difference: it has trotted away.
  if (!diff.has('missing-fox')) fox(ctx, 332, 436);

  // Falling snow.
  scatterDots(ctx, 123, 110, 0, 0, W, H, 1.2, 3.2, ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.6)']);
}

function aurora(ctx, color, baseY) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-20, baseY + 40);
  ctx.bezierCurveTo(150, baseY - 46, 330, baseY + 52, 628, baseY - 30);
  ctx.lineTo(628, baseY + 26);
  ctx.bezierCurveTo(340, baseY + 96, 150, baseY + 6, -20, baseY + 84);
  ctx.closePath();
  ctx.fill();
}

function mountain(ctx, x, baseY, w, h, color) {
  poly(ctx, [[x, baseY], [x + w / 2, baseY - h], [x + w, baseY]], color);
  poly(ctx, [
    [x + w / 2 - w * 0.16, baseY - h * 0.68],
    [x + w / 2, baseY - h],
    [x + w / 2 + w * 0.16, baseY - h * 0.68],
    [x + w / 2 + w * 0.07, baseY - h * 0.76],
    [x + w / 2, baseY - h * 0.66],
    [x + w / 2 - w * 0.07, baseY - h * 0.78],
  ], '#ffffff');
  poly(ctx, [[x + w / 2, baseY - h], [x + w, baseY], [x + w * 0.62, baseY]], 'rgba(30,36,70,0.28)');
}

function cabin(ctx, diff) {
  const x = 196, y = 404, w = 188, h = 108;
  // Chimney and smoke puffs.
  rect(ctx, x + 138, y - h - 74, 26, 58, '#8d6e63');
  rect(ctx, x + 133, y - h - 82, 36, 12, '#6d4c41');
  if (!diff.has('missing-smoke')) {
    circle(ctx, x + 152, y - h - 98, 13, 'rgba(255,255,255,0.9)');
    circle(ctx, x + 168, y - h - 120, 17, 'rgba(255,255,255,0.8)');
    circle(ctx, x + 190, y - h - 144, 22, 'rgba(255,255,255,0.65)');
  }
  // Log walls.
  rect(ctx, x, y - h, w, h, '#9c6644');
  for (let i = 1; i < 6; i++) line(ctx, x, y - h + i * 18, x + w, y - h + i * 18, 'rgba(70,40,18,0.55)', 3);
  for (const cx of [x + 4, x + w - 4]) {
    for (let i = 0; i < 6; i++) circle(ctx, cx, y - h + 9 + i * 18, 6, '#c89b6a');
  }
  // Snowy roof.
  poly(ctx, [[x - 22, y - h + 6], [x + w + 22, y - h + 6], [x + w / 2, y - h - 66]], '#6d3b2a');
  poly(ctx, [[x - 22, y - h + 6], [x + w + 22, y - h + 6], [x + w / 2, y - h - 66]], 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 20, y - h + 2);
  ctx.lineTo(x + w / 2, y - h - 66);
  ctx.lineTo(x + w + 20, y - h + 2);
  ctx.stroke();
  // Icicles along the eaves. Difference: they melt away.
  if (!diff.has('missing-icicles')) {
    for (let i = 0; i < 9; i++) {
      const ix = x - 8 + i * ((w + 16) / 8);
      const len = 14 + ((i * 37) % 16);
      poly(ctx, [[ix - 5, y - h + 8], [ix + 5, y - h + 8], [ix, y - h + 8 + len]], 'rgba(190,230,255,0.95)');
    }
  }
  // Door with wreath. Difference: the wreath is gone.
  roundRect(ctx, x + 76, y - 74, 40, 74, 16, '#5a3a22');
  circle(ctx, x + 106, y - 38, 3.4, '#ffd23f');
  if (!diff.has('missing-wreath')) {
    ring(ctx, x + 96, y - 56, 14, '#2e6b4f', 8);
    scatterDots(ctx, 5, 7, x + 84, y - 68, x + 108, y - 44, 2.6, 3.6, ['#e63946']);
    poly(ctx, [[x + 96, y - 40], [x + 86, y - 30], [x + 96, y - 32]], '#e63946');
    poly(ctx, [[x + 96, y - 40], [x + 106, y - 30], [x + 96, y - 32]], '#e63946');
  }
  // Windows with warm light and curtains.
  for (const wx of [x + 22, x + 134]) {
    roundRect(ctx, wx, y - 82, 34, 40, 4, '#ffd98a');
    glow(ctx, wx + 17, y - 62, 40, 'rgba(255,200,90,0.4)');
    poly(ctx, [[wx, y - 82], [wx + 12, y - 82], [wx, y - 52]], '#e63946');
    poly(ctx, [[wx + 34, y - 82], [wx + 22, y - 82], [wx + 34, y - 52]], '#e63946');
    line(ctx, wx + 17, y - 82, wx + 17, y - 42, '#6d4c41', 3);
    line(ctx, wx, y - 62, wx + 34, y - 62, '#6d4c41', 3);
    ctx.strokeStyle = '#6d4c41'; ctx.lineWidth = 4;
    ctx.strokeRect(wx, y - 82, 34, 40);
  }
  // Lantern by the door.
  line(ctx, x + 126, y - 92, x + 126, y - 80, '#33304d', 3);
  roundRect(ctx, x + 117, y - 80, 18, 24, 4, '#ffd23f');
  glow(ctx, x + 126, y - 68, 30, 'rgba(255,210,63,0.55)');
  text(ctx, '★', x + w / 2, y - h - 34, 20, '#ffd23f');
}

function snowman(ctx, x, y, scarf) {
  ellipse(ctx, x, y + 4, 44, 9, 'rgba(160,190,230,0.6)');
  circle(ctx, x, y - 26, 34, '#ffffff');
  circle(ctx, x, y - 76, 25, '#ffffff');
  circle(ctx, x, y - 114, 18, '#ffffff');
  circle(ctx, x - 6, y - 118, 2.8, '#264653');
  circle(ctx, x + 6, y - 118, 2.8, '#264653');
  poly(ctx, [[x + 2, y - 112], [x + 26, y - 108], [x + 2, y - 104]], '#f4842c');
  for (const dy of [-84, -70, -34, -20]) circle(ctx, x, y + dy, 3.4, '#264653');
  // Hat and scarf.
  rect(ctx, x - 20, y - 134, 40, 7, '#264653');
  roundRect(ctx, x - 13, y - 158, 26, 26, 4, '#264653');
  rect(ctx, x - 13, y - 140, 26, 8, '#e63946');
  roundRect(ctx, x - 19, y - 100, 38, 13, 6, scarf);
  roundRect(ctx, x + 8, y - 92, 13, 34, 5, scarf);
  line(ctx, x + 11, y - 62, x + 11, y - 54, scarf, 3);
  line(ctx, x + 17, y - 62, x + 17, y - 54, scarf, 3);
  // Twig arms.
  line(ctx, x - 22, y - 80, x - 52, y - 104, '#6b4632', 5);
  line(ctx, x - 44, y - 97, x - 52, y - 112, '#6b4632', 3.4);
  line(ctx, x + 22, y - 80, x + 50, y - 66, '#6b4632', 5);
  line(ctx, x + 42, y - 70, x + 54, y - 80, '#6b4632', 3.4);
}

function woodPile(ctx, x, y) {
  const rows = [[0, 0], [30, 0], [60, 0], [15, -24], [45, -24], [30, -48]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy - 14, 15, '#c89b6a');
    ring(ctx, x + dx, y + dy - 14, 9, '#a9713f', 3);
    ring(ctx, x + dx, y + dy - 14, 4, '#a9713f', 2.4);
  }
  ellipse(ctx, x + 30, y - 76, 40, 8, '#ffffff');
}

function sled(ctx, x, y, color) {
  curve(ctx, [[x - 44, y], [x + 30, y + 4], [x + 58, y - 16]], '#8a5a33', 5);
  curve(ctx, [[x - 44, y - 8], [x + 28, y - 4], [x + 54, y - 24]], '#a9713f', 4);
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, x - 40 + i * 24, y - 26, 20, 9, 4, color);
  }
  line(ctx, x - 34, y - 17, x - 34, y - 4, '#6b4632', 4);
  line(ctx, x + 34, y - 17, x + 34, y - 6, '#6b4632', 4);
  curve(ctx, [[x + 52, y - 22], [x + 78, y - 30], [x + 92, y - 16]], '#e63946', 3);
}

function skis(ctx, x, y, color) {
  for (const dx of [0, 16]) {
    ctx.save();
    ctx.translate(x + dx, y);
    ctx.rotate(0.22);
    roundRect(ctx, -5, -108, 10, 108, 5, color);
    poly(ctx, [[-5, -108], [5, -108], [2, -122], [-8, -118]], color);
    rect(ctx, -5, -58, 10, 16, '#264653');
    ctx.restore();
  }
  line(ctx, x + 38, y, x + 52, y - 96, '#8d99ae', 3.4);
  circle(ctx, x + 53, y - 100, 5, '#264653');
  line(ctx, x + 44, y - 12, x + 56, y - 12, '#264653', 3);
}

function fox(ctx, x, y) {
  ellipse(ctx, x, y + 2, 42, 7, 'rgba(160,190,230,0.6)');
  // Big tail with a white tip.
  ellipse(ctx, x - 38, y - 18, 26, 13, '#e76f51', -0.5);
  ellipse(ctx, x - 56, y - 26, 12, 8, '#ffffff', -0.5);
  ellipse(ctx, x, y - 20, 34, 18, '#f4842c');
  ellipse(ctx, x + 4, y - 12, 24, 10, '#fff3e0');
  for (const dx of [-20, -6, 16, 28]) {
    rect(ctx, x + dx, y - 16, 8, 16, '#e76f51');
    ellipse(ctx, x + dx + 4, y - 1, 7, 3.6, '#5a3a22');
  }
  circle(ctx, x + 38, y - 40, 17, '#f4842c');
  poly(ctx, [[x + 26, y - 50], [x + 24, y - 70], [x + 38, y - 56]], '#f4842c');
  poly(ctx, [[x + 44, y - 56], [x + 54, y - 70], [x + 55, y - 48]], '#f4842c');
  poly(ctx, [[x + 28, y - 54], [x + 27, y - 65], [x + 35, y - 56]], '#5a3a22');
  ellipse(ctx, x + 50, y - 34, 12, 8, '#fff3e0', 0.25);
  circle(ctx, x + 60, y - 37, 4, '#264653');
  circle(ctx, x + 40, y - 44, 3, '#264653');
}
