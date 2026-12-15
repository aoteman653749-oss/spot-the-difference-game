// scenes-coast-and-market.js — Level 1 "Sunny Harbor" and Level 2 "Lantern Market".
// Each painter draws the same scene twice; `diff` is the set of difference ids
// active on the right-hand panel, so a changed detail is one `diff.has(...)` branch.

import {
  TAU, skyGradient, circle, ring, ellipse, rect, roundRect, poly, line, curve, text,
  glow, cloud, bird, star, scatterDots, house, lantern, awning, hills, seeded,
} from './paint-kit.js';

export function paintSunnyHarbor(ctx, diff) {
  const W = 608, H = 456;
  skyGradient(ctx, W, H, [[0, '#7ec8f2'], [0.45, '#bfe8fb'], [0.62, '#e8f7ff']]);

  // Sun with rays, top-left. Difference: a small cloud drifts across it.
  glow(ctx, 82, 72, 86, 'rgba(255,214,90,0.55)');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    line(ctx, 82 + Math.cos(a) * 40, 72 + Math.sin(a) * 40, 82 + Math.cos(a) * 54, 72 + Math.sin(a) * 54, '#ffb703', 5);
  }
  circle(ctx, 82, 72, 34, '#ffd23f');
  circle(ctx, 70, 66, 4, '#8a5a00');
  circle(ctx, 94, 66, 4, '#8a5a00');
  ctx.strokeStyle = '#8a5a00'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(82, 76, 13, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  if (diff.has('sun-cloud')) cloud(ctx, 104, 88, 0.62);

  cloud(ctx, 238, 58, 0.9);
  cloud(ctx, 418, 42, 0.7);
  cloud(ctx, 520, 96, 0.55);

  // Gulls. Difference: one extra gull joins the flock.
  bird(ctx, 300, 96, 1.0);
  bird(ctx, 348, 122, 0.8);
  bird(ctx, 262, 132, 0.7);
  bird(ctx, 452, 138, 0.85);
  if (diff.has('extra-gull')) bird(ctx, 392, 84, 0.95, '#33506e', -1);

  // Far headland and sea.
  hills(ctx, W, 300, [[0, 238], [120, 206], [250, 232], [380, 214], [608, 244]], '#7fb069');
  const sea = ctx.createLinearGradient(0, 252, 0, 420);
  sea.addColorStop(0, '#2a9d8f');
  sea.addColorStop(1, '#17708c');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 252, W, 168);
  const rnd = seeded(41);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, y = 262 + rnd() * 140, w = 14 + rnd() * 30;
    curve(ctx, [[x, y], [x + w / 2, y - 5], [x + w, y]], 'rgba(255,255,255,0.5)', 2.4);
  }
  ellipse(ctx, 82, 286, 52, 7, 'rgba(255,210,63,0.45)');
  ellipse(ctx, 82, 308, 38, 6, 'rgba(255,210,63,0.35)');
  ellipse(ctx, 82, 330, 26, 5, 'rgba(255,210,63,0.28)');

  // Shore cottages on the left. Difference: one window goes dark.
  rect(ctx, 0, 236, 210, 30, '#e9d8a6');
  house(ctx, 18, 252, 74, 58, '#fff3d6', '#e4572e');
  house(ctx, 104, 252, 62, 48, '#ffe5ec', '#4361ee', '#5a3a8a', diff.has('dark-window') ? '#8d99ae' : '#ffd98a');
  roundTreeSmall(ctx, 196, 252);

  // Lighthouse on rocks, right. Difference: its stripes change colour.
  poly(ctx, [[470, 300], [608, 300], [608, 252], [540, 238], [492, 262]], '#8d99ae');
  poly(ctx, [[492, 262], [540, 238], [560, 262], [520, 282]], '#a8b6c4');
  const stripe = diff.has('lighthouse-stripes') ? '#2a9d8f' : '#e63946';
  poly(ctx, [[516, 258], [556, 258], [550, 128], [522, 128]], '#ffffff');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(516, 258); ctx.lineTo(556, 258); ctx.lineTo(550, 128); ctx.lineTo(522, 128);
  ctx.closePath(); ctx.clip();
  rect(ctx, 512, 228, 48, 22, stripe);
  rect(ctx, 512, 184, 48, 22, stripe);
  rect(ctx, 512, 140, 48, 20, stripe);
  ctx.restore();
  roundRect(ctx, 530, 196, 12, 18, 5, '#264653');
  rect(ctx, 514, 116, 44, 12, '#264653');
  roundRect(ctx, 522, 88, 28, 30, 4, '#ffd23f');
  line(ctx, 536, 88, 536, 118, '#264653', 3);
  poly(ctx, [[516, 90], [556, 90], [536, 66]], '#264653');
  glow(ctx, 536, 103, 44, 'rgba(255,210,63,0.4)');
  roundRect(ctx, 527, 232, 18, 26, 8, '#264653');

  // Sailboats. Differences: the big sail's stripe, and the pennant colour.
  sailboat(ctx, 258, 330, 1.15, '#ffffff', diff.has('sail-stripe') ? '#ffffff' : '#e63946',
    diff.has('pennant') ? '#4361ee' : '#ffb703');
  sailboat(ctx, 392, 306, 0.78, '#ffe5ec', '#4361ee', '#e4572e');
  sailboat(ctx, 150, 352, 0.66, '#e0fbfc', '#2a9d8f', '#e63946');

  // Buoy. Difference: it turns from red to purple.
  const buoy = diff.has('buoy-colour') ? '#7b2cbf' : '#e63946';
  ellipse(ctx, 452, 372, 30, 6, 'rgba(255,255,255,0.45)');
  poly(ctx, [[438, 372], [466, 372], [458, 342], [446, 342]], buoy);
  rect(ctx, 443, 356, 18, 7, '#ffffff');
  circle(ctx, 452, 336, 7, buoy);
  circle(ctx, 452, 336, 3, '#ffd23f');

  // Wooden dock across the foreground.
  rect(ctx, 0, 402, W, 54, '#9c6644');
  for (let x = 0; x < W; x += 54) line(ctx, x, 402, x, 456, 'rgba(70,40,20,0.5)', 3);
  rect(ctx, 0, 402, W, 8, '#b08968');
  for (const x of [70, 300, 540]) rect(ctx, x, 386, 14, 34, '#7a4a2b');

  // Crates, barrels and a coiled rope. Difference: one barrel vanishes.
  crate(ctx, 36, 402, 44);
  crate(ctx, 84, 402, 36);
  crate(ctx, 58, 366, 38);
  barrel(ctx, 140, 402);
  if (!diff.has('missing-barrel')) barrel(ctx, 176, 402);
  ring(ctx, 250, 424, 20, '#d9b380', 6);
  ring(ctx, 250, 424, 11, '#c49a63', 5);

  // Harbour cat sitting on a post. Difference: the cat is gone.
  if (!diff.has('missing-cat')) harbourCat(ctx, 547, 386);

  // Bunting between the dock posts.
  bunting(ctx, 77, 392, 307, 392);
  bunting(ctx, 307, 392, 547, 392);
}

function roundTreeSmall(ctx, x, y) {
  rect(ctx, x - 4, y - 34, 8, 34, '#7a5238');
  circle(ctx, x - 18, y - 48, 22, '#4d9a5f');
  circle(ctx, x + 18, y - 50, 23, '#57a773');
  circle(ctx, x, y - 68, 26, '#4d9a5f');
  scatterDots(ctx, 9, 7, x - 30, y - 84, x + 30, y - 38, 3, 4.5, ['#e4572e']);
}

function sailboat(ctx, x, y, s, sail, stripe, pennant) {
  ellipse(ctx, x, y + 26 * s, 62 * s, 7 * s, 'rgba(255,255,255,0.4)');
  line(ctx, x, y - 92 * s, x, y + 8 * s, '#6b4632', 5 * s);
  poly(ctx, [[x + 4 * s, y - 88 * s], [x + 4 * s, y - 6 * s], [x + 52 * s, y - 6 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 80 * s], [x - 4 * s, y - 6 * s], [x - 40 * s, y - 6 * s]], sail);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + 4 * s, y - 88 * s); ctx.lineTo(x + 4 * s, y - 6 * s); ctx.lineTo(x + 52 * s, y - 6 * s);
  ctx.closePath(); ctx.clip();
  rect(ctx, x, y - 44 * s, 56 * s, 13 * s, stripe);
  ctx.restore();
  poly(ctx, [[x, y - 96 * s], [x + 30 * s, y - 88 * s], [x, y - 80 * s]], pennant);
  poly(ctx, [[x - 56 * s, y + 4 * s], [x + 58 * s, y + 4 * s], [x + 40 * s, y + 26 * s], [x - 38 * s, y + 26 * s]], '#8a4b2a');
  rect(ctx, x - 56 * s, y + 2 * s, 114 * s, 6 * s, '#e63946');
  circle(ctx, x - 22 * s, y + 15 * s, 5 * s, '#ffd98a');
  circle(ctx, x + 2 * s, y + 15 * s, 5 * s, '#ffd98a');
  circle(ctx, x + 26 * s, y + 15 * s, 5 * s, '#ffd98a');
}

function crate(ctx, x, y, s) {
  rect(ctx, x, y - s, s, s, '#c89b6a');
  ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y - s + 2, s - 4, s - 4);
  line(ctx, x + 3, y - s + 3, x + s - 3, y - 3, '#8a5a33', 3);
  line(ctx, x + s - 3, y - s + 3, x + 3, y - 3, '#8a5a33', 3);
}

function barrel(ctx, x, y) {
  ellipse(ctx, x, y - 34, 17, 6, '#a9713f');
  rect(ctx, x - 17, y - 34, 34, 34, '#b57e46');
  ellipse(ctx, x, y - 2, 17, 5, '#96622f');
  rect(ctx, x - 17, y - 27, 34, 5, '#5a4632');
  rect(ctx, x - 17, y - 11, 34, 5, '#5a4632');
  line(ctx, x - 6, y - 34, x - 6, y - 2, 'rgba(90,55,25,0.5)', 2);
  line(ctx, x + 6, y - 34, x + 6, y - 2, 'rgba(90,55,25,0.5)', 2);
}

function harbourCat(ctx, x, y) {
  ellipse(ctx, x, y - 14, 17, 15, '#3d405b');
  circle(ctx, x + 2, y - 36, 13, '#3d405b');
  poly(ctx, [[x - 9, y - 44], [x - 12, y - 58], [x + 1, y - 48]], '#3d405b');
  poly(ctx, [[x + 8, y - 48], [x + 16, y - 58], [x + 15, y - 42]], '#3d405b');
  circle(ctx, x - 3, y - 37, 2.4, '#ffd23f');
  circle(ctx, x + 7, y - 37, 2.4, '#ffd23f');
  curve(ctx, [[x - 15, y - 6], [x - 30, y - 10], [x - 28, y - 30]], '#3d405b', 6);
  ellipse(ctx, x - 8, y - 1, 8, 4, '#3d405b');
  ellipse(ctx, x + 10, y - 1, 8, 4, '#3d405b');
}

function bunting(ctx, x1, y1, x2, y2) {
  const colors = ['#e63946', '#ffb703', '#2a9d8f', '#4361ee', '#f15bb5'];
  curve(ctx, [[x1, y1], [(x1 + x2) / 2, y1 + 26], [x2, y2]], 'rgba(60,40,20,0.7)', 2);
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + 52 * t * (1 - t);
    poly(ctx, [[x - 9, y], [x + 9, y], [x, y + 18]], colors[i % colors.length]);
  }
}

export function paintLanternMarket(ctx, diff) {
  const W = 608, H = 456;
  skyGradient(ctx, W, H, [[0, '#141b3d'], [0.55, '#2b2d5c'], [1, '#4a306d']]);
  scatterDots(ctx, 77, 90, 0, 0, W, 190, 0.8, 2.2, ['#ffffff', '#ffe9a8', '#b8c6ff']);

  // Moon. Difference: it becomes a crescent.
  glow(ctx, 532, 62, 70, 'rgba(255,240,190,0.4)');
  circle(ctx, 532, 62, 30, '#fff3c4');
  circle(ctx, 520, 52, 6, '#ecd9a0');
  circle(ctx, 544, 74, 4.5, '#ecd9a0');
  if (diff.has('crescent-moon')) circle(ctx, 548, 54, 26, '#1d2450');

  // Rooftop silhouettes with lit windows. Difference: one window dark.
  const roofs = [[0, 150, 130], [118, 128, 150], [256, 146, 140], [384, 122, 130], [500, 148, 108]];
  for (const [x, y, w] of roofs) {
    rect(ctx, x, y, w, 180, '#232046');
    poly(ctx, [[x - 8, y], [x + w + 8, y], [x + w / 2, y - 34]], '#191638');
  }
  const winRnd = seeded(23);
  for (let i = 0; i < 34; i++) {
    const x = 14 + winRnd() * (W - 40);
    const y = 150 + winRnd() * 110;
    const dark = diff.has('market-window') && i === 12;
    rect(ctx, x, y, 11, 15, dark ? '#3a3766' : (winRnd() > 0.35 ? '#ffd98a' : '#8ecae6'));
  }
  // The window the difference points at, drawn deterministically on top.
  rect(ctx, 452, 168, 13, 17, diff.has('market-window') ? '#3a3766' : '#ffd98a');
  line(ctx, 458.5, 168, 458.5, 185, 'rgba(60,40,20,0.6)', 2);

  // Strings of lanterns across the street. Difference: one lantern changes colour.
  lanternString(ctx, -10, 66, 300, 118, diff);
  lanternString(ctx, 300, 118, 618, 60, diff);
  lanternString(ctx, 60, 150, 548, 142, diff);

  // Cobblestone street with a puddle reflecting the lights.
  rect(ctx, 0, 372, W, 84, '#3b3563');
  const cob = seeded(55);
  for (let i = 0; i < 70; i++) {
    ellipse(ctx, cob() * W, 380 + cob() * 68, 14 + cob() * 16, 5 + cob() * 4, cob() > 0.5 ? '#463f73' : '#332d57');
  }
  ellipse(ctx, 304, 424, 86, 15, '#5a6fb8');
  ellipse(ctx, 278, 421, 34, 5, 'rgba(255,190,90,0.65)');
  ellipse(ctx, 336, 428, 26, 4, 'rgba(241,91,181,0.5)');

  // Three stalls. Differences: middle awning, fruit, sign, jars, fabrics.
  stall(ctx, 22, 384, 168, '#e63946', '#ffffff');
  fruitPile(ctx, 58, 318, '#e63946');
  fruitPile(ctx, 104, 318, diff.has('fruit-colour') ? '#ffb703' : '#f4842c');
  fruitPile(ctx, 150, 318, '#7fb069');
  signBoard(ctx, 106, 236, diff.has('sign-word') ? 'PIE' : 'TEA');

  stall(ctx, 220, 384, 176, diff.has('awning-colour') ? '#2a9d8f' : '#4361ee', '#ffffff');
  jarRow(ctx, 252, 322, diff.has('missing-jar') ? 3 : 4);
  lantern(ctx, 308, 268, 17, '#ffb703');
  signBoard(ctx, 308, 232, 'JAM');

  stall(ctx, 426, 384, 164, '#f15bb5', '#ffe5ec');
  fabricRolls(ctx, 462, 330, diff.has('fabric-colour'));
  signBoard(ctx, 508, 236, 'SILK');

  // Shoppers. Difference: the small child's balloon changes shape colour.
  shopper(ctx, 206, 420, 1.0, '#ffb703', '#8a5a3b');
  shopper(ctx, 408, 428, 0.92, '#2a9d8f', '#5a3a2a');
  shopper(ctx, 352, 436, 0.58, '#f15bb5', '#8a5a3b');
  line(ctx, 366, 398, 384, 356, 'rgba(255,255,255,0.8)', 1.8);
  ellipse(ctx, 388, 338, 17, 21, diff.has('balloon-colour') ? '#4361ee' : '#e63946');
  ellipse(ctx, 382, 330, 6, 9, 'rgba(255,255,255,0.5)', -0.4);
  poly(ctx, [[384, 358], [392, 358], [388, 366]], diff.has('balloon-colour') ? '#4361ee' : '#e63946');

  // Market cat on the left stall counter. Difference: it slips away.
  if (!diff.has('market-cat')) {
    ellipse(ctx, 52, 330, 20, 10, '#f4a259');
    circle(ctx, 70, 324, 10, '#f4a259');
    poly(ctx, [[63, 318], [61, 306], [70, 314]], '#f4a259');
    poly(ctx, [[73, 314], [80, 305], [81, 317]], '#f4a259');
    circle(ctx, 73, 324, 2, '#264653');
    curve(ctx, [[34, 328], [20, 320], [24, 304]], '#f4a259', 5);
    line(ctx, 46, 322, 46, 336, '#d97b36', 3);
    line(ctx, 56, 322, 56, 336, '#d97b36', 3);
  }
}

function lanternString(ctx, x1, y1, x2, y2, diff) {
  const colors = ['#e63946', '#ffb703', '#f15bb5', '#2a9d8f', '#ff8c42'];
  curve(ctx, [[x1, y1], [(x1 + x2) / 2, Math.max(y1, y2) + 44], [x2, y2]], 'rgba(10,10,30,0.8)', 2.4);
  const n = 7;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 44) + t * t * y2;
    let color = colors[(i + Math.round(x1 / 60)) % colors.length];
    if (diff.has('lantern-colour') && Math.abs(x - 205) < 26 && y > 95 && y < 145) color = '#4361ee';
    line(ctx, x, y, x, y + 10, 'rgba(10,10,30,0.8)', 2);
    lantern(ctx, x, y + 26, 15, color);
  }
}

function stall(ctx, x, groundY, w, colorA, colorB) {
  rect(ctx, x + 8, groundY - 58, w - 16, 58, '#6b4632');
  rect(ctx, x + 2, groundY - 66, w - 4, 12, '#8a5a33');
  for (let i = 0; i < 5; i++) line(ctx, x + 24 + i * ((w - 48) / 4), groundY - 54, x + 24 + i * ((w - 48) / 4), groundY - 4, 'rgba(40,22,10,0.45)', 3);
  rect(ctx, x + 10, groundY - 150, 8, 92, '#5a3a22');
  rect(ctx, x + w - 18, groundY - 150, 8, 92, '#5a3a22');
  awning(ctx, x - 4, groundY - 178, w + 8, 34, colorA, colorB, 8);
}

function fruitPile(ctx, x, y, color) {
  poly(ctx, [[x - 24, y + 12], [x + 24, y + 12], [x + 17, y + 26], [x - 17, y + 26]], '#8a5a33');
  const rows = [[-15, 4], [0, 4], [15, 4], [-8, -7], [8, -7], [0, -17]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy, 9.5, color);
    ellipse(ctx, x + dx - 3, y + dy - 3, 3, 2, 'rgba(255,255,255,0.55)', -0.6);
    line(ctx, x + dx, y + dy - 9, x + dx + 3, y + dy - 14, '#4d7c0f', 2);
  }
}

function signBoard(ctx, x, y, word) {
  line(ctx, x - 26, y - 26, x - 26, y - 8, 'rgba(20,16,40,0.8)', 2);
  line(ctx, x + 26, y - 26, x + 26, y - 8, 'rgba(20,16,40,0.8)', 2);
  roundRect(ctx, x - 34, y - 10, 68, 30, 6, '#fff3d6');
  ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 34, y - 10, 68, 30, 6); ctx.stroke();
  text(ctx, word, x, y + 6, 19, '#7a2e1d');
}

function jarRow(ctx, x, y, count) {
  const colors = ['#e63946', '#ffb703', '#7b2cbf', '#2a9d8f'];
  for (let i = 0; i < count; i++) {
    const jx = x + i * 34;
    roundRect(ctx, jx - 12, y - 30, 24, 32, 6, colors[i]);
    rect(ctx, jx - 13, y - 38, 26, 9, '#d9c7a7');
    ellipse(ctx, jx - 5, y - 18, 4, 9, 'rgba(255,255,255,0.45)');
    circle(ctx, jx + 4, y - 10, 4, 'rgba(255,255,255,0.65)');
  }
}

function fabricRolls(ctx, x, y, swapped) {
  const colors = swapped
    ? ['#4361ee', '#ffb703', '#e63946', '#2a9d8f']
    : ['#e63946', '#4361ee', '#ffb703', '#2a9d8f'];
  for (let i = 0; i < 4; i++) {
    const fx = x + i * 30;
    roundRect(ctx, fx - 11, y - 52, 22, 56, 9, colors[i]);
    ellipse(ctx, fx, y - 52, 11, 5, '#ffffff');
    ellipse(ctx, fx, y - 52, 5, 2.4, colors[i]);
    line(ctx, fx - 11, y - 30, fx + 11, y - 30, 'rgba(255,255,255,0.5)', 3);
    line(ctx, fx - 11, y - 14, fx + 11, y - 14, 'rgba(255,255,255,0.5)', 3);
  }
}

function shopper(ctx, x, groundY, s, coat, skin) {
  ellipse(ctx, x, groundY + 2, 20 * s, 5 * s, 'rgba(0,0,0,0.3)');
  poly(ctx, [[x - 16 * s, groundY], [x + 16 * s, groundY], [x + 11 * s, groundY - 52 * s], [x - 11 * s, groundY - 52 * s]], coat);
  circle(ctx, x, groundY - 66 * s, 13 * s, skin);
  ctx.fillStyle = '#2b2d42';
  ctx.beginPath(); ctx.arc(x, groundY - 70 * s, 13.5 * s, Math.PI, TAU); ctx.fill();
  rect(ctx, x - 17 * s, groundY - 72 * s, 34 * s, 5 * s, '#2b2d42');
  line(ctx, x - 11 * s, groundY - 46 * s, x - 22 * s, groundY - 22 * s, coat, 8 * s);
  line(ctx, x + 11 * s, groundY - 46 * s, x + 21 * s, groundY - 26 * s, coat, 8 * s);
  roundRect(ctx, x + 16 * s, groundY - 30 * s, 16 * s, 18 * s, 3, '#e9d8a6');
}
