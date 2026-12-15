// paint-kit.js — small canvas primitives every Twinlight scene is built from.
// All artwork is procedural: gradients, shapes and patterns drawn in code, no image files.

export const TAU = Math.PI * 2;

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curve(ctx, points, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i + 1 < points.length; i += 2) {
    ctx.quadraticCurveTo(points[i][0], points[i][1], points[i + 1][0], points[i + 1][1]);
  }
  ctx.stroke();
}

export function text(ctx, value, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

export function glow(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

// A soft three-lobed cloud; `shade` is the underside colour.
export function cloud(ctx, x, y, s, color = '#ffffff', shade = 'rgba(120,150,190,0.35)') {
  ellipse(ctx, x, y + 8 * s, 44 * s, 15 * s, shade);
  ellipse(ctx, x - 30 * s, y + 4 * s, 30 * s, 17 * s, color);
  ellipse(ctx, x + 4 * s, y - 8 * s, 36 * s, 23 * s, color);
  ellipse(ctx, x + 36 * s, y + 5 * s, 28 * s, 16 * s, color);
  rect(ctx, x - 52 * s, y + 2 * s, 104 * s, 14 * s, color);
}

// A little bird drawn as two arcs; flip mirrors it.
export function bird(ctx, x, y, s, color = '#33506e', flip = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * s * flip, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 9 * s * flip, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function star(ctx, x, y, r, color, points = 5, rotation = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rotation + (i / (points * 2)) * TAU;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, color) {
  star(ctx, x, y, r, color, 4);
}

// Deterministic pseudo-random from a seed, so both panels scatter identically.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function scatterDots(ctx, seed, count, x0, y0, x1, y1, rMin, rMax, colors) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    const r = rMin + rnd() * (rMax - rMin);
    circle(ctx, x, y, r, colors[Math.floor(rnd() * colors.length)]);
  }
}

// A pine / fir tree with layered branches and a trunk.
export function pineTree(ctx, x, y, h, color = '#2e6b4f', trunk = '#6b4632', snow = null) {
  rect(ctx, x - h * 0.035, y - h * 0.16, h * 0.07, h * 0.16, trunk);
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const t = i / layers;
    const wHalf = h * 0.30 * (1 - t * 0.62);
    const baseY = y - h * 0.10 - t * h * 0.62;
    const topY = baseY - h * 0.34;
    poly(ctx, [[x - wHalf, baseY], [x + wHalf, baseY], [x, topY]], color);
    if (snow) poly(ctx, [[x - wHalf * 0.55, baseY - h * 0.13], [x + wHalf * 0.55, baseY - h * 0.13], [x, topY]], snow);
  }
}

// A round leafy tree with a few fruit dots.
export function roundTree(ctx, x, y, h, leaf = '#4d9a5f', fruit = '#e4572e', fruitCount = 6, seed = 7) {
  rect(ctx, x - 5, y - h * 0.42, 10, h * 0.42, '#7a5238');
  line(ctx, x, y - h * 0.34, x - h * 0.22, y - h * 0.55, '#7a5238', 7);
  line(ctx, x, y - h * 0.38, x + h * 0.24, y - h * 0.58, '#7a5238', 7);
  circle(ctx, x - h * 0.24, y - h * 0.62, h * 0.27, leaf);
  circle(ctx, x + h * 0.24, y - h * 0.64, h * 0.28, leaf);
  circle(ctx, x, y - h * 0.82, h * 0.32, leaf);
  circle(ctx, x - h * 0.10, y - h * 0.88, h * 0.16, 'rgba(255,255,255,0.18)');
  const rnd = seeded(seed);
  for (let i = 0; i < fruitCount; i++) {
    const a = rnd() * TAU;
    const d = h * (0.10 + rnd() * 0.26);
    circle(ctx, x + Math.cos(a) * d, y - h * 0.72 + Math.sin(a) * d * 0.8, 5, fruit);
  }
}

// A simple house: walls, pitched roof, door, two lit windows.
export function house(ctx, x, y, w, h, wall, roof, doorColor = '#7a4632', windowColor = '#ffd98a') {
  rect(ctx, x, y - h, w, h, wall);
  poly(ctx, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - h * 0.52]], roof);
  roundRect(ctx, x + w / 2 - 11, y - h * 0.52, 22, h * 0.52, 9, doorColor);
  circle(ctx, x + w / 2 + 6, y - h * 0.26, 2.6, '#ffe9a8');
  for (const wx of [x + w * 0.16, x + w * 0.70]) {
    roundRect(ctx, wx, y - h * 0.78, w * 0.16, h * 0.30, 3, windowColor);
    line(ctx, wx + w * 0.08, y - h * 0.78, wx + w * 0.08, y - h * 0.48, 'rgba(90,60,30,0.55)', 2);
    line(ctx, wx, y - h * 0.63, wx + w * 0.16, y - h * 0.63, 'rgba(90,60,30,0.55)', 2);
  }
}

// A hanging paper lantern with ribs and a tassel.
export function lantern(ctx, x, y, r, color, rib = 'rgba(120,40,20,0.35)') {
  glow(ctx, x, y, r * 2.6, 'rgba(255,190,90,0.35)');
  ellipse(ctx, x, y, r, r * 0.86, color);
  for (const f of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.strokeStyle = rib;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) < 0.01 ? r * 0.18 : r * Math.abs(f) * 1.35, r * 0.86, 0, 0, TAU);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r * 0.98, r * 0.68, 6, '#8a5a2b');
  rect(ctx, x - r * 0.34, y + r * 0.86, r * 0.68, 6, '#8a5a2b');
  line(ctx, x, y + r * 0.92, x, y + r * 1.45, '#d94f30', 3);
  circle(ctx, x, y + r * 1.5, 4, '#d94f30');
}

// A fish facing left or right (dir = 1 right, -1 left).
export function fish(ctx, x, y, s, body, fin, dir = 1, stripes = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  poly(ctx, [[-s * 0.9, 0], [-s * 1.45, -s * 0.55], [-s * 1.45, s * 0.55]], fin);
  ellipse(ctx, 0, 0, s, s * 0.55, body);
  poly(ctx, [[-s * 0.1, -s * 0.5], [s * 0.35, -s * 0.95], [s * 0.45, -s * 0.45]], fin);
  ellipse(ctx, s * 0.05, s * 0.28, s * 0.34, s * 0.18, fin, 0.5);
  if (stripes > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, s, s * 0.55, 0, 0, TAU);
    ctx.clip();
    for (let i = 0; i < stripes; i++) rect(ctx, -s * 0.55 + i * s * 0.42, -s * 0.6, s * 0.2, s * 1.2, fin);
    ctx.restore();
  }
  circle(ctx, s * 0.62, -s * 0.12, s * 0.11, '#ffffff');
  circle(ctx, s * 0.66, -s * 0.12, s * 0.06, '#17324a');
  ctx.restore();
}

// A flower with petals around a centre.
export function flower(ctx, x, y, r, petal, centre = '#ffd23f', petals = 6) {
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    ellipse(ctx, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.4, petal, a);
  }
  circle(ctx, x, y, r * 0.42, centre);
}

// A striped awning / canopy over a stall.
export function awning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    poly(ctx, [
      [x + i * sw, y + h], [x + (i + 1) * sw, y + h],
      [x + (i + 1) * sw - w * 0.06, y], [x + i * sw - w * 0.06, y],
    ], i % 2 === 0 ? colorA : colorB);
  }
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.arc(x + (i + 0.5) * sw, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

// Rolling hill silhouette through a list of [x, y] control points.
export function hills(ctx, w, h, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, points[0][1]);
  for (let i = 0; i + 1 < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2);
  }
  ctx.lineTo(w, points[points.length - 1][1]);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
}
