'use strict';
// Prism Code: all characters, backgrounds and effects, drawn with canvas paths.
// World is 1600 x 900. Characters are drawn around (0,0) and placed with translate/scale.
const W = 1600, H = 900, TAU = Math.PI * 2;
const INK = '#1d1430';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t = clamp(t, 0, 1), t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const easeOut = t => 1 - (1 - clamp(t, 0, 1)) ** 3;
const easeBack = t => { t = clamp(t, 0, 1); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
function rng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const hash = (n) => { const r = rng(n * 977 + 13); r(); return r(); };

function poly(c, pts, close = true) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  if (close) c.closePath();
}
function smooth(c, pts) { // closed smooth path through midpoints
  const n = pts.length; c.beginPath();
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let p = m(pts[n - 1], pts[0]); c.moveTo(p[0], p[1]);
  for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); c.quadraticCurveTo(pts[i][0], pts[i][1], q[0], q[1]); }
  c.closePath();
}
function fillStroke(c, fill, lw = 4, stroke = INK) {
  c.fillStyle = fill; c.fill();
  if (lw) { c.lineWidth = lw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.stroke(); }
}
function rrect(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }

// ---------------------------------------------------------------- characters
const CH = {
  ren: { name: 'Ren', tag: '#ff7a1a', skin: '#ffdcc0', skinS: '#efb08c', hair: '#2a3d82', hairS: '#18224d', hairH: '#6d8fe6',
    eye: '#ff9a2e', eyeD: '#9c3300', coat: '#2f6fe0', coatS: '#1f4ea8', shirt: '#ffffff', scarf: '#ff7a1a', scarfS: '#cf5200',
    pants: '#283046', shoe: '#ff5a3c', style: 'spiky' },
  shadow: { name: '???', tag: '#fff', skin: '#14102a', skinS: '#0b0818', hair: '#0e0a20', hairS: '#07050f', hairH: '#2a2450',
    eye: '#fff7b0', eyeD: '#ffb020', coat: '#100c24', coatS: '#0a0718', shirt: '#1a1438', pants: '#0d0a1e', shoe: '#14102a', style: 'hood' },
  mika: { name: 'Mika', tag: '#ff5fa8', skin: '#ffe3cc', skinS: '#f0b996', hair: '#ff6fae', hairS: '#c93e80', hairH: '#ffc2dd',
    eye: '#19c2ae', eyeD: '#07564e', coat: '#13a89e', coatS: '#0b766f', shirt: '#ffd23f', pants: '#3d3163', shoe: '#ffd23f', style: 'buns' },
  tetra: { name: 'Tetra', tag: '#38d9ff' },
  baron: { name: 'Baron Zero', tag: '#b45cff' },
  all: { name: 'Ren & Mika', tag: '#ffd23f' },
  new: { name: '???', tag: '#ffffff' },
};

const HAIR = {
  hood: {
    back: [[-130, 110], [-150, -20], [-120, -120], [-40, -175], [40, -175], [120, -120], [150, -20], [130, 110]],
    front: [[-120, 100], [-132, -30], [-100, -120], [0, -150], [100, -120], [132, -30], [120, 100], [104, 90], [104, -30], [70, -96], [0, -112], [-70, -96], [-104, -30], [-104, 90]],
  },
  spiky: {
    back: [[-92, 40], [-112, -5], [-132, -40], [-108, -62], [-142, -102], [-94, -114], [-100, -162], [-50, -140], [-26, -192], [10, -146], [56, -180], [60, -130], [116, -152], [100, -96], [144, -72], [106, -40], [124, 2], [92, 40]],
    front: [[-98, 42], [-108, -60], [-82, -112], [-30, -132], [30, -130], [84, -112], [108, -60], [98, 42], [86, -22], [68, -10], [58, -52], [40, -12], [24, -58], [6, -14], [-12, -60], [-30, -12], [-46, -54], [-62, -12], [-74, -50], [-86, -22]],
  },
  buns: {
    back: [[-112, 96], [-122, 0], [-110, -84], [-62, -128], [0, -138], [62, -128], [110, -84], [122, 0], [112, 96], [78, 100], [62, 60], [-62, 60], [-78, 100]],
    front: [[-104, 74], [-110, -52], [-72, -118], [0, -134], [72, -118], [110, -52], [104, 74], [88, 66], [86, -14], [70, -22], [52, -8], [35, -24], [18, -10], [0, -26], [-18, -10], [-35, -24], [-52, -8], [-70, -22], [-86, -14], [-88, 66]],
  },
};

function headShape(c) {
  c.beginPath(); c.moveTo(-95, -5);
  c.bezierCurveTo(-100, -132, 100, -132, 95, -5);
  c.bezierCurveTo(93, 55, 48, 100, 0, 116);
  c.bezierCurveTo(-48, 100, -93, 55, -95, -5);
  c.closePath();
}

// o: {face, talk 0..1, blink, look -1..1}
function drawHead(c, ch, o) {
  const f = o.face || 'neutral', lx = (o.look || 0) * 14;
  const hs = HAIR[ch.style];
  // back hair
  if (ch.style === 'buns') {
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 84, -108, 44, 0, TAU); fillStroke(c, ch.hair); c.beginPath(); c.arc(sx * 84 - 10, -120, 16, Math.PI, 1.6 * Math.PI); c.strokeStyle = ch.hairH; c.lineWidth = 5; c.stroke(); }
    smooth(c, hs.back); fillStroke(c, ch.hairS);
  } else if (ch.style === 'hood') { smooth(c, hs.back); fillStroke(c, ch.hairS); }
  else { poly(c, hs.back); fillStroke(c, ch.hairS); }
  // ears
  for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 94, 18, 14, 22, sx * 0.2, 0, TAU); fillStroke(c, ch.skin, 3.5); }
  // face
  headShape(c); fillStroke(c, ch.skin);
  // shadow of fringe on face
  c.save(); headShape(c); c.clip();
  c.translate(lx * 0.3, 14); poly(c, hs.front); c.fillStyle = ch.skinS; c.fill();
  c.restore();
  // blush
  c.fillStyle = f === 'happy' || f === 'laugh' || f === 'shy' ? 'rgba(255,110,130,.45)' : 'rgba(255,120,130,.18)';
  for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 56 + lx, 58, 18, 9, 0, 0, TAU); c.fill(); }
  // eyes
  eye(c, ch, -40 + lx, 22, -1, o); eye(c, ch, 40 + lx, 22, 1, o);
  // nose + mouth
  c.strokeStyle = ch.skinS; c.lineWidth = 3.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(lx * 1.25 + 2, 50); c.lineTo(lx * 1.25 - 3, 58); c.stroke();
  mouth(c, lx * 1.2, 80, f, o.talk || 0);
  // front hair
  if (ch.style === 'buns' || ch.style === 'hood') { poly(c, hs.front); c.lineJoin = 'round'; fillStroke(c, ch.hair); }
  else { poly(c, hs.front); fillStroke(c, ch.hair); }
  // shine ring
  c.save(); poly(c, hs.front); c.clip();
  c.strokeStyle = ch.hairH; c.lineWidth = 7; c.lineCap = 'round';
  for (let k = 0; k < 5; k++) { const a0 = Math.PI * (1.2 + k * 0.13); c.beginPath(); c.arc(0, -10, 92, a0, a0 + 0.08); c.stroke(); }
  c.restore();
  // brows (drawn over hair, anime style)
  brows(c, ch, lx, f);
  if (ch.style === 'buns') goggles(c);
}
function goggles(c) {
  c.strokeStyle = '#3a3346'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-106, -64); c.quadraticCurveTo(0, -150, 106, -64); c.stroke();
  for (const sx of [-1, 1]) {
    c.beginPath(); c.arc(sx * 34, -104, 25, 0, TAU); fillStroke(c, '#5b5468', 4);
    const g = c.createRadialGradient(sx * 34 - 7, -111, 2, sx * 34, -104, 20);
    g.addColorStop(0, '#fffbe0'); g.addColorStop(0.35, '#ffd23f'); g.addColorStop(1, '#ff8a00');
    c.beginPath(); c.arc(sx * 34, -104, 18, 0, TAU); c.fillStyle = g; c.fill();
  }
}
function brows(c, ch, lx, f) {
  c.strokeStyle = ch.hairS; c.lineWidth = 6; c.lineCap = 'round';
  for (const sx of [-1, 1]) {
    let inY = -22, outY = -26, mid = -32;
    if (f === 'angry' || f === 'determined') { inY = -12; outY = -30; mid = -24; }
    if (f === 'surprised' || f === 'shock') { inY = -38; outY = -36; mid = -46; }
    if (f === 'worried' || f === 'sad') { inY = -36; outY = -20; mid = -30; }
    if (f === 'happy' || f === 'laugh') { inY = -28; outY = -28; mid = -38; }
    c.beginPath(); c.moveTo(sx * 18 + lx, inY); c.quadraticCurveTo(sx * 40 + lx, mid, sx * 62 + lx, outY); c.stroke();
  }
}
function eye(c, ch, x, y, side, o) {
  const f = o.face || 'neutral';
  c.save(); c.translate(x, y);
  c.strokeStyle = INK; c.lineCap = 'round'; c.lineJoin = 'round';
  if (f === 'happy' || f === 'laugh') {
    c.lineWidth = 7; c.beginPath(); c.arc(0, 12, 22, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.restore(); return;
  }
  if (o.blink) {
    c.lineWidth = 6.5; c.beginPath(); c.moveTo(-24, 6); c.quadraticCurveTo(0, 16, 24, 6); c.stroke(); c.restore(); return;
  }
  let w = 25, h = 32, slant = 0, ir = 1;
  if (f === 'angry' || f === 'determined') { slant = 15; h = 28; }
  if (f === 'surprised' || f === 'shock') { h = 35; ir = f === 'shock' ? 0.55 : 0.75; }
  if (f === 'worried' || f === 'sad') { slant = -10; }
  if (f === 'sleepy') { slant = 0; }
  // top line through inner/outer corner: inner side is -side
  const topY = xx => -h + 4 + slant * ((-side * xx) / w + 1) / 2 + (f === 'sleepy' ? 20 : 0);
  c.save();
  c.beginPath(); c.moveTo(-60, topY(-60)); c.lineTo(60, topY(60)); c.lineTo(60, 60); c.lineTo(-60, 60); c.closePath(); c.clip();
  c.beginPath(); c.ellipse(0, 0, w, h, 0, 0, TAU); c.fillStyle = '#fff'; c.fill();
  // iris
  const ix = (o.look || 0) * 6, iy = 4;
  const g = c.createLinearGradient(0, iy - 24, 0, iy + 24);
  g.addColorStop(0, ch.eyeD); g.addColorStop(0.55, ch.eye); g.addColorStop(1, '#fff3c4');
  c.beginPath(); c.ellipse(ix, iy, 18 * ir, 24 * ir, 0, 0, TAU); c.fillStyle = g; c.fill();
  c.lineWidth = 2.5; c.strokeStyle = ch.eyeD; c.stroke();
  c.beginPath(); c.ellipse(ix, iy + 1, 8 * ir, 12 * ir, 0, 0, TAU); c.fillStyle = '#160b1e'; c.fill();
  c.fillStyle = '#fff';
  c.beginPath(); c.ellipse(ix - 7 * ir, iy - 10 * ir, 7 * ir, 9 * ir, -0.3, 0, TAU); c.fill();
  c.beginPath(); c.arc(ix + 7 * ir, iy + 11 * ir, 3.5 * ir, 0, TAU); c.fill();
  c.restore();
  // lash along the visible top edge
  c.beginPath();
  for (let k = 0; k <= 20; k++) {
    const a = Math.PI + (k / 20) * Math.PI, px = Math.cos(a) * w, py = Math.max(Math.sin(a) * h, topY(px));
    k ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.lineWidth = 7; c.strokeStyle = INK; c.stroke();
  // outer flick
  const ox = side * w;
  c.beginPath(); c.moveTo(ox * 0.8, topY(ox * 0.8) + 2); c.lineTo(ox + side * 9, topY(ox) - 6); c.lineTo(ox, topY(ox) + 10); c.closePath(); c.fillStyle = INK; c.fill();
  // lower lid hint
  c.lineWidth = 2.5; c.beginPath(); c.moveTo(-w * 0.5, h - 1); c.quadraticCurveTo(0, h + 3, w * 0.5, h - 1); c.stroke();
  c.restore();
}
function mouth(c, x, y, f, talk) {
  c.save(); c.translate(x, y);
  c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round';
  const open = talk > 0.05;
  if (f === 'happy' || f === 'laugh' || (f === 'grin' && !open)) {
    const hh = f === 'laugh' ? 26 : 16 + talk * 8;
    c.beginPath(); c.moveTo(-20, -2); c.quadraticCurveTo(0, hh * 1.5, 20, -2); c.closePath(); fillStroke(c, '#8a2438', 3.5);
    c.save(); c.clip(); c.beginPath(); c.ellipse(0, hh, 14, 9, 0, 0, TAU); c.fillStyle = '#ff7d8f'; c.fill(); c.restore();
  } else if (open) {
    const hgt = 5 + talk * 20, wid = f === 'shock' || f === 'surprised' ? 11 : 15;
    c.beginPath(); c.ellipse(0, hgt * 0.35, wid, hgt * 0.6, 0, 0, TAU); fillStroke(c, '#8a2438', 3.5);
    c.save(); c.clip(); c.beginPath(); c.ellipse(0, hgt * 0.8, wid * 0.8, hgt * 0.3, 0, 0, TAU); c.fillStyle = '#ff7d8f'; c.fill(); c.restore();
    if (f === 'angry' || f === 'determined') { c.fillStyle = '#fff'; c.fillRect(-wid * 0.7, -hgt * 0.22, wid * 1.4, 4); }
  } else if (f === 'surprised' || f === 'shock') {
    c.beginPath(); c.ellipse(0, 4, 7, 9, 0, 0, TAU); fillStroke(c, '#8a2438', 3);
  } else if (f === 'determined' || f === 'grin') {
    c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(0, 12, 18, -2); c.closePath(); fillStroke(c, '#fff', 3.5);
  } else if (f === 'worried' || f === 'sad') {
    c.beginPath(); c.moveTo(-14, 6); c.quadraticCurveTo(-5, -2, 0, 3); c.quadraticCurveTo(6, 8, 14, 2); c.stroke();
  } else if (f === 'angry') {
    c.beginPath(); c.moveTo(-14, 6); c.quadraticCurveTo(0, -3, 14, 6); c.stroke();
  } else {
    c.beginPath(); c.moveTo(-11, 0); c.quadraticCurveTo(0, 6, 11, 0); c.stroke();
  }
  c.restore();
}

// bust: head + shoulders. (x,y) = head centre
function drawBust(c, ch, x, y, s, o = {}) {
  const t = o.t || 0;
  c.save(); c.translate(x, y + Math.sin(t * 2.1) * 2 * s); c.scale(s * (o.flip ? -1 : 1), s);
  // body
  c.fillStyle = ch.skin;
  c.beginPath(); c.moveTo(-26, 80); c.lineTo(26, 80); c.lineTo(30, 160); c.lineTo(-30, 160); c.closePath(); fillStroke(c, ch.skin);
  c.fillStyle = ch.skinS; c.fillRect(-26, 96, 52, 22);
  c.beginPath(); c.moveTo(-40, 150); c.bezierCurveTo(-120, 160, -190, 190, -215, 260); c.lineTo(-240, 520); c.lineTo(240, 520); c.lineTo(215, 260); c.bezierCurveTo(190, 190, 120, 160, 40, 150); c.closePath();
  fillStroke(c, ch.coat);
  c.beginPath(); c.moveTo(-36, 150); c.lineTo(0, 250); c.lineTo(36, 150); c.closePath(); fillStroke(c, ch.shirt, 3.5);
  c.strokeStyle = ch.coatS; c.lineWidth = 5; c.beginPath(); c.moveTo(-140, 300); c.quadraticCurveTo(-150, 380, -170, 520); c.moveTo(140, 300); c.quadraticCurveTo(150, 380, 170, 520); c.stroke();
  if (ch === CH.ren) { // scarf
    c.beginPath(); c.ellipse(0, 150, 78, 30, 0, 0, TAU); fillStroke(c, ch.scarf);
    c.beginPath(); c.ellipse(0, 150, 78, 30, 0, 0.2, Math.PI - 0.2); c.strokeStyle = ch.scarfS; c.lineWidth = 6; c.stroke();
    const wv = Math.sin(t * 6) * 14;
    c.beginPath(); c.moveTo(40, 160); c.quadraticCurveTo(90 + wv, 230, 70 + wv * 1.5, 320); c.lineTo(115 + wv * 1.5, 310); c.quadraticCurveTo(120 + wv, 220, 70, 160); c.closePath(); fillStroke(c, ch.scarf);
  } else if (ch === CH.mika) {
    c.strokeStyle = ch.shirt; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 250); c.lineTo(0, 520); c.stroke();
    c.beginPath(); c.moveTo(-60, 152); c.lineTo(-38, 200); c.lineTo(-10, 160); c.moveTo(60, 152); c.lineTo(38, 200); c.lineTo(10, 160); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
    // wrench badge
    c.save(); c.translate(-120, 300); c.rotate(-0.6); rrect(c, -8, -30, 16, 60, 6); fillStroke(c, '#d9dde8', 3); c.beginPath(); c.arc(0, -34, 14, 0, TAU); fillStroke(c, '#d9dde8', 3); c.fillStyle = ch.coat; c.fillRect(-5, -52, 10, 18); c.restore();
  }
  c.save(); c.rotate(o.tilt || 0); drawHead(c, ch, o); c.restore();
  c.restore();
}

// full figure: feet at (x,y). height ~ 560*s
function limb(c, x, y, a1, l1, a2, l2, w, col) {
  const kx = x + Math.sin(a1) * l1, ky = y + Math.cos(a1) * l1;
  const ex = kx + Math.sin(a1 + a2) * l2, ey = ky + Math.cos(a1 + a2) * l2;
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(ex, ey);
  c.strokeStyle = INK; c.lineWidth = w + 8; c.stroke();
  c.strokeStyle = col; c.lineWidth = w; c.stroke();
  return [ex, ey];
}
function pose(name, t) {
  // angles from straight down; + = forward (toward facing direction)
  const P = { lt: [0.08, 0], rt: [-0.08, 0], la: [0.18, -0.3], ra: [-0.18, -0.3], lean: 0, bob: Math.sin(t * 2.2) * 3 };
  if (name === 'run') {
    const p = t * 11, sp = Math.sin(p), sq = Math.sin(p + Math.PI);
    P.lt = [sp * 0.75, -0.25 - Math.max(0, -sp) * 1.5];
    P.rt = [sq * 0.75, -0.25 - Math.max(0, -sq) * 1.5];
    P.la = [sq * 0.9, 1.5]; P.ra = [sp * 0.9, 1.5];
    P.lean = 0.16; P.bob = -Math.abs(Math.cos(p)) * 16;
  } else if (name === 'walk') {
    const p = t * 6;
    P.lt = [Math.sin(p) * 0.4, -Math.max(0, -Math.cos(p)) * 0.5]; P.rt = [-Math.sin(p) * 0.4, -Math.max(0, Math.cos(p)) * 0.5];
    P.la = [-Math.sin(p) * 0.4, 0.3]; P.ra = [Math.sin(p) * 0.4, 0.3]; P.bob = -Math.abs(Math.sin(p)) * 6;
  } else if (name === 'point') { P.la = [1.65, 0]; P.ra = [-0.2, -0.3]; }
  else if (name === 'cheer') { P.la = [2.7, 0.3]; P.ra = [-2.7, -0.3]; P.bob = -Math.abs(Math.sin(t * 6)) * 14; }
  else if (name === 'fight') { P.lt = [0.4, -0.2]; P.rt = [-0.4, 0.15]; P.ra = [-1.3, 1.2]; P.la = [1.2, 1.3]; P.bob = 6; }
  else if (name === 'hold') { P.la = [2.6, 0.2]; P.ra = [-0.3, -0.4]; P.lt = [0.3, 0]; P.rt = [-0.3, 0]; }
  else if (name === 'blast') { P.la = [1.6, 0]; P.ra = [1.4, 0.15]; P.lt = [0.55, -0.1]; P.rt = [-0.45, 0.2]; P.lean = 0.12; }
  else if (name === 'sit') { P.lt = [2.2, -1.95]; P.rt = [2.05, -1.8]; P.la = [1.75, -0.7]; P.ra = [1.55, -0.6]; P.bob = 0; }
  else if (name === 'think') { P.la = [0.6, 2.4]; }
  else if (name === 'wave') { P.la = [2.6, 0.4 + Math.sin(t * 10) * 0.5]; }
  else if (name === 'catch') { P.la = [2.3, 0.6]; P.ra = [-2.3, -0.6]; P.bob = -20; }
  else if (name === 'fall') { P.lt = [0.9, -0.4]; P.rt = [-0.6, -0.8]; P.la = [2.4, 0]; P.ra = [-2.2, 0]; P.lean = -0.3; }
  return P;
}
function drawFig(c, ch, x, y, s, o = {}) {
  const t = o.t || 0, P = pose(o.pose || 'stand', t);
  const sitting = o.pose === 'sit';
  c.save(); c.translate(x, y); c.scale(s * (o.facing === -1 ? -1 : 1), s);
  // shadow
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0, 4, 110, 18, 0, 0, TAU); c.fill();
  c.translate(0, P.bob + (sitting ? 190 : 0));
  c.rotate(P.lean);
  const hip = -205, sh = -360;
  // scarf tail behind (Ren)
  if (ch === CH.ren) {
    const fl = o.pose === 'run' ? 0.6 : 0.3, w1 = Math.sin(t * 9) * 16, w2 = Math.sin(t * 9 + 1.5) * 20;
    c.beginPath(); c.moveTo(-10, sh + 8); c.bezierCurveTo(-90 * fl - 30, sh + 10 + w1, -160 * fl - 30, sh + 40 * (1.3 - fl) + w2, -220 * fl - 20, sh + 70 * (1.3 - fl) + w2);
    c.lineTo(-215 * fl - 20, sh + 110 * (1.3 - fl) + w2); c.bezierCurveTo(-150 * fl - 30, sh + 60 + w1, -90 * fl - 20, sh + 40, -10, sh + 34); c.closePath(); fillStroke(c, ch.scarf);
  }
  // back limbs
  const shoe = (p, a) => { c.save(); c.translate(p[0], p[1]); c.rotate(a); c.beginPath(); c.ellipse(16, 4, 34, 18, 0, 0, TAU); fillStroke(c, ch.shoe, 4); c.restore(); };
  let f2 = limb(c, -14, hip, P.rt[0], 105, P.rt[1], 100, 42, shade(ch.pants)); shoe(f2, P.rt[0] * 0.3);
  let h2 = limb(c, -44, sh + 10, P.ra[0], 82, P.ra[1], 78, 32, ch.coatS); hand(c, h2, ch);
  // torso
  c.beginPath(); c.moveTo(-58, sh - 4); c.quadraticCurveTo(-70, hip + 20, -62, hip + 22); c.lineTo(62, hip + 22); c.quadraticCurveTo(70, hip + 20, 58, sh - 4); c.closePath(); fillStroke(c, ch.coat);
  c.beginPath(); c.moveTo(-22, sh - 2); c.lineTo(0, sh + 50); c.lineTo(22, sh - 2); c.closePath(); fillStroke(c, ch.shirt, 3);
  if (ch === CH.mika) { c.strokeStyle = ch.shirt; c.lineWidth = 5; c.beginPath(); c.moveTo(0, sh + 50); c.lineTo(0, hip + 20); c.stroke(); }
  if (ch.badge) ch.badge(c, sh, hip);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-62, hip + 2, 124, 14);
  // front limbs
  let f1 = limb(c, 14, hip, P.lt[0], 105, P.lt[1], 100, 42, ch.pants); shoe(f1, P.lt[0] * 0.3);
  if (ch === CH.ren) { c.beginPath(); c.ellipse(0, sh - 2, 54, 20, 0, 0, TAU); fillStroke(c, ch.scarf); }
  else { c.beginPath(); c.moveTo(-40, sh - 6); c.lineTo(-24, sh + 22); c.lineTo(0, sh); c.lineTo(24, sh + 22); c.lineTo(40, sh - 6); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); }
  // head
  c.save(); c.translate(0, sh - 92); c.rotate((o.tilt || 0) - P.lean * 0.5); c.scale(0.62, 0.62); drawHead(c, ch, o); if (o.headExtra) o.headExtra(c); c.restore();
  let h1 = limb(c, 44, sh + 10, P.la[0], 82, P.la[1], 78, 32, ch.coat); hand(c, h1, ch);
  if (o.hold) o.hold(c, h1[0], h1[1]);
  c.restore();
}
function hand(c, p, ch) { c.beginPath(); c.arc(p[0], p[1], 19, 0, TAU); fillStroke(c, ch.skin, 4); }
function shade(hex) { // darker version of a colour
  const n = parseInt(hex.slice(1), 16), r = (n >> 16) * 0.78, g = ((n >> 8) & 255) * 0.78, b = (n & 255) * 0.78;
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

// Tetra the robot: o {t, mood:'ok'|'happy'|'alarm'|'low'|'off', blink}
function drawTetra(c, x, y, s, o = {}) {
  const t = o.t || 0, mood = o.mood || 'ok';
  const low = mood === 'low' || mood === 'off';
  c.save(); c.translate(x, y + (low ? 0 : Math.sin(t * 3) * 10 * s)); c.scale(s, s); c.rotate(low ? 0.25 : Math.sin(t * 2) * 0.06);
  // glow + thruster
  if (!low) {
    const g = c.createRadialGradient(10, 110, 4, 10, 110, 90); g.addColorStop(0, 'rgba(120,240,255,.9)'); g.addColorStop(1, 'rgba(120,240,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(10, 110, 90, 0, TAU); c.fill();
    const fl = 24 + Math.sin(t * 40) * 6;
    c.beginPath(); c.moveTo(-6, 98); c.lineTo(26, 98); c.lineTo(10, 98 + fl + 20); c.closePath(); c.fillStyle = '#bff8ff'; c.fill();
  }
  // antenna
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -112); c.quadraticCurveTo(-10, -150, 8, -170); c.stroke();
  c.beginPath(); c.arc(8, -174, 11, 0, TAU);
  fillStroke(c, mood === 'alarm' ? (Math.sin(t * 20) > 0 ? '#ff3b5c' : '#ffd0d8') : low ? '#777' : (Math.sin(t * 4) > 0 ? '#38d9ff' : '#d8fbff'), 4);
  // faces
  const T = [0, -115], L = [-108, 66], R = [108, 66], F = [14, 98];
  poly(c, [T, L, F]); fillStroke(c, low ? '#a4adbd' : '#c6d3ea', 5);
  poly(c, [T, F, R]); fillStroke(c, low ? '#c3c9d4' : '#f2f7ff', 5);
  c.strokeStyle = low ? '#6b7383' : '#38d9ff'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(T[0], T[1] + 16); c.lineTo(F[0], F[1] - 14); c.stroke();
  // eye
  c.beginPath(); c.arc(6, 12, 40, 0, TAU); fillStroke(c, '#20253a', 5);
  if (mood === 'happy') {
    c.strokeStyle = '#7ff0ff'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(6, 26, 20, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  } else if (mood === 'off') {
    c.strokeStyle = '#5b6275'; c.lineWidth = 7; c.beginPath(); c.moveTo(-14, 12); c.lineTo(26, 12); c.stroke();
  } else if (o.blink) {
    c.strokeStyle = '#7ff0ff'; c.lineWidth = 7; c.beginPath(); c.moveTo(-16, 14); c.lineTo(28, 14); c.stroke();
  } else {
    const col = mood === 'alarm' ? '#ff3b5c' : low ? '#4f7f88' : '#38d9ff';
    const g = c.createRadialGradient(0, 4, 2, 6, 12, 26); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, col); g.addColorStop(1, shade(col.length === 7 ? col : '#38d9ff'));
    c.beginPath(); c.arc(6 + (o.look || 0) * 8, 12, low ? 14 : 24, 0, TAU); c.fillStyle = g; c.fill();
    c.beginPath(); c.arc(6 + (o.look || 0) * 8, 12, 9, 0, TAU); c.fillStyle = '#0b1020'; c.fill();
    c.beginPath(); c.arc(-4 + (o.look || 0) * 8, 2, 6, 0, TAU); c.fillStyle = '#fff'; c.fill();
    if (low) { c.fillStyle = '#20253a'; c.fillRect(-36, -30, 84, 36); }
  }
  c.restore();
}

// Baron Zero: feet at (x,y), ~640 tall. o {t, arm:'up'|'point'|null, glitch 0..1, glow}
function drawBaron(c, x, y, s, o = {}) {
  const t = o.t || 0;
  c.save();
  let jx = 0;
  if (o.glitch && hash(Math.floor(t * 20)) < o.glitch * 0.6) jx = (hash(Math.floor(t * 20) + 7) - 0.5) * 40;
  c.translate(x + jx, y); c.scale(s, s);
  // aura
  const ag = c.createRadialGradient(0, -400, 20, 0, -380, 420); ag.addColorStop(0, 'rgba(180,92,255,.35)'); ag.addColorStop(1, 'rgba(180,92,255,0)');
  c.fillStyle = ag; c.beginPath(); c.arc(0, -380, 420, 0, TAU); c.fill();
  // cape
  const w = k => Math.sin(t * 2.6 + k) * 22;
  c.beginPath(); c.moveTo(0, -640);
  c.bezierCurveTo(70, -640, 100, -560, 104, -470);
  c.bezierCurveTo(160, -420, 200 + w(0), -200, 230 + w(1), 0);
  c.quadraticCurveTo(170, 20 + w(2) * 0.5, 115 + w(2), -4); c.quadraticCurveTo(60, 18, 0 + w(3) * 0.5, -6); c.quadraticCurveTo(-60, 18, -115 + w(4), -4);
  c.quadraticCurveTo(-170, 20, -230 + w(5), 0);
  c.bezierCurveTo(-200 + w(6), -200, -160, -420, -104, -470);
  c.bezierCurveTo(-100, -560, -70, -640, 0, -640); c.closePath();
  const cg = c.createLinearGradient(0, -640, 0, 0); cg.addColorStop(0, '#3a1c63'); cg.addColorStop(1, '#100620');
  fillStroke(c, cg, 6, '#06020d');
  // inner lining + zeros on cape
  c.strokeStyle = 'rgba(214,120,255,.55)'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(-104, -470); c.bezierCurveTo(-60, -300, -50, -150, -40, -10); c.moveTo(104, -470); c.bezierCurveTo(60, -300, 50, -150, 40, -10); c.stroke();
  c.strokeStyle = 'rgba(214,120,255,.3)'; c.lineWidth = 4;
  for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(-150 + k * 75, -140 + (k % 2) * 50, 14, 20, 0, 0, TAU); c.stroke(); }
  // arm
  if (o.arm === 'up' || o.arm === 'point') {
    const up = o.arm === 'up';
    c.save(); c.translate(90, -450); c.rotate(up ? -2.4 : -1.75);
    c.beginPath(); c.moveTo(-34, 0); c.lineTo(-28, 210); c.lineTo(34, 210); c.lineTo(34, 0); c.closePath(); fillStroke(c, '#2c1450', 5, '#06020d');
    c.beginPath(); c.arc(0, 232, 26, 0, TAU); fillStroke(c, '#e9e4f2', 4, '#06020d');
    if (up) { const g = c.createRadialGradient(0, 270, 4, 0, 270, 70 + Math.sin(t * 9) * 10); g.addColorStop(0, '#fff'); g.addColorStop(0.3, '#e07bff'); g.addColorStop(1, 'rgba(180,92,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 270, 80, 0, TAU); c.fill(); }
    c.restore();
  }
  // hood opening + mask
  c.beginPath(); c.ellipse(0, -515, 68, 82, 0, 0, TAU); c.fillStyle = '#07020f'; c.fill();
  c.beginPath(); c.moveTo(-44, -560); c.quadraticCurveTo(0, -600, 44, -560); c.quadraticCurveTo(54, -470, 0, -440); c.quadraticCurveTo(-54, -470, -44, -560); c.closePath();
  const mg = c.createLinearGradient(-40, -580, 40, -440); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, '#b9b2cc');
  fillStroke(c, mg, 4, '#06020d');
  const glow = o.glow ?? (0.7 + Math.sin(t * 5) * 0.3);
  c.save(); c.shadowColor = '#e07bff'; c.shadowBlur = 30 * glow;
  c.strokeStyle = `rgba(224,123,255,${0.6 + glow * 0.4})`; c.lineWidth = 9; c.beginPath(); c.ellipse(0, -525, 17, 22, 0, 0, TAU); c.stroke();
  c.restore();
  c.strokeStyle = '#06020d'; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, -470); c.lineTo(18, -470); c.stroke();
  // collar spikes
  c.beginPath(); c.moveTo(-104, -470); c.lineTo(-140, -520); c.lineTo(-70, -455); c.lineTo(0, -430); c.lineTo(70, -455); c.lineTo(140, -520); c.lineTo(104, -470); c.closePath(); fillStroke(c, '#4a2384', 4, '#06020d');
  c.restore();
  if (o.glitch) glitchBars(c, x, y - 320 * s, 260 * s, 680 * s, t, o.glitch);
}
function glitchBars(c, x, y, w, h, t, amt) {
  const r = rng(Math.floor(t * 18) + 3);
  for (let i = 0; i < 6 * amt; i++) {
    const yy = y + (r() - 0.5) * h, hh = 4 + r() * 14;
    c.fillStyle = r() < 0.5 ? 'rgba(255,60,200,.55)' : 'rgba(60,240,255,.5)';
    c.fillRect(x - w / 2 + (r() - 0.5) * 60, yy, w * (0.4 + r()), hh);
  }
}

// Glitchling minion
function drawGlitchling(c, x, y, s, t, seed, o = {}) {
  const r0 = rng(seed);
  const ph = r0() * 10;
  c.save(); c.translate(x, y + Math.sin(t * 5 + ph) * 8 * s); c.scale(s, s);
  if (o.pop != null) { const p = o.pop; c.globalAlpha = 1 - p; c.scale(1 + p * 1.2, 1 + p * 1.2); }
  const r = rng(seed * 31 + Math.floor(t * 12));
  const pts = [];
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, rr = 52 + r() * 14 + (i % 2 ? 0 : 8); pts.push([Math.cos(a) * rr, Math.sin(a) * rr * 0.9]); }
  poly(c, pts);
  const g = c.createRadialGradient(-10, -14, 4, 0, 0, 66); g.addColorStop(0, '#6a3aa0'); g.addColorStop(1, '#25103f');
  fillStroke(c, g, 5, '#ff4fd8');
  c.fillStyle = 'rgba(255,255,255,.25)';
  for (let i = 0; i < 5; i++) c.fillRect(-40 + r() * 50, -30 + r() * 60, 10 + r() * 26, 3);
  const look = Math.sin(t * 2 + ph) * 4;
  for (const sx of [-1, 1]) { c.fillStyle = '#fff'; c.fillRect(sx * 20 - 10 + look, -18, 20, 20); c.fillStyle = '#ff2bd0'; c.fillRect(sx * 20 - 4 + look, -12, 9, 9); }
  c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-16, 18); c.lineTo(-8, 12); c.lineTo(0, 18); c.lineTo(8, 12); c.lineTo(16, 18); c.stroke();
  c.restore();
}

// ---------------------------------------------------------------- backgrounds (cached)
let K = 1; // canvas pixels per world unit (set by player)
const BG = {};
const cacheStore = {};
function cached(name, x0, y0, w, h, fn) {
  const key = name + '@' + K;
  let e = cacheStore[key];
  if (!e) {
    const cv = document.createElement('canvas');
    cv.width = Math.ceil(w * K); cv.height = Math.ceil(h * K);
    const cx = cv.getContext('2d'); cx.scale(K, K); cx.translate(-x0, -y0);
    fn(cx);
    e = cacheStore[key] = { cv, x0, y0, w, h };
  }
  return e;
}
let bgAlpha = 1; // lets an episode cross-fade two cached backgrounds
function blit(c, e, alpha = 1) { alpha *= bgAlpha; if (alpha <= 0) return; c.globalAlpha = alpha; c.drawImage(e.cv, e.x0, e.y0, e.w, e.h); c.globalAlpha = 1; }
function clearCache() { for (const k in cacheStore) delete cacheStore[k]; }

function skyline(c, seed, y, hMin, hMax, col, win, x0 = -200, x1 = 1800, wmin = 60, wmax = 160) {
  const r = rng(seed); let x = x0;
  const rects = [];
  while (x < x1) { const w = wmin + r() * (wmax - wmin), h = hMin + r() * (hMax - hMin); rects.push([x, y - h, w, h]); x += w + r() * 8; }
  c.fillStyle = col;
  for (const b of rects) { c.fillRect(b[0], b[1], b[2], b[3] + 400); if (r() < 0.3) { c.fillRect(b[0] + b[2] * 0.4, b[1] - 30, 6, 30); } }
  return rects;
}
function windows(c, rects, seed, col, p = 0.45) {
  const r = rng(seed);
  for (const b of rects) for (let yy = b[1] + 16; yy < b[1] + b[3] - 10; yy += 26) for (let xx = b[0] + 12; xx < b[0] + b[2] - 14; xx += 22) if (r() < p) { c.fillStyle = col[(r() * col.length) | 0]; c.fillRect(xx, yy, 10, 14); }
}
const NIGHT_X0 = -100, NIGHT_Y0 = -900, NIGHT_W = 1800, NIGHT_H = 1900;
let nightRects = null, nightRects2 = null;
BG.night = (c) => blit(c, cached('night', NIGHT_X0, NIGHT_Y0, NIGHT_W, NIGHT_H, x => {
  const g = x.createLinearGradient(0, -900, 0, 1000);
  g.addColorStop(0, '#04061a'); g.addColorStop(0.45, '#0c1242'); g.addColorStop(0.75, '#2b2466'); g.addColorStop(1, '#5a2d73');
  x.fillStyle = g; x.fillRect(-100, -900, 1800, 1900);
  const r = rng(5);
  for (let i = 0; i < 420; i++) { x.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.8})`; const s = r() < 0.08 ? 3 : 1.6; x.fillRect(-100 + r() * 1800, -900 + r() * 1500, s, s); }
  // moon
  const mg = x.createRadialGradient(1260, 120, 20, 1260, 120, 260); mg.addColorStop(0, 'rgba(255,240,210,.5)'); mg.addColorStop(1, 'rgba(255,240,210,0)');
  x.fillStyle = mg; x.beginPath(); x.arc(1260, 120, 260, 0, TAU); x.fill();
  x.fillStyle = '#fff4dc'; x.beginPath(); x.arc(1260, 120, 82, 0, TAU); x.fill();
  x.fillStyle = 'rgba(220,200,170,.5)'; for (const [a, b, rr] of [[1235, 100, 16], [1290, 140, 11], [1270, 85, 8]]) { x.beginPath(); x.arc(a, b, rr, 0, TAU); x.fill(); }
  // floating sky library island
  skyIsland(x, 430, -330);
  nightRects2 = skyline(x, 11, 700, 120, 330, '#1a1a52', null);
  windows(x, nightRects2, 12, ['#3d3f8f', '#4a4aa0']);
  nightRects = skyline(x, 21, 820, 80, 300, '#0b0c2c', null, -200, 1800, 90, 190);
  x.fillStyle = '#07071d'; x.fillRect(-100, 820, 1800, 200);
}));
BG.nightLights = (c, a) => blit(c, cached('nightL', NIGHT_X0, NIGHT_Y0, NIGHT_W, NIGHT_H, x => {
  if (!nightRects) return;
  windows(x, nightRects, 22, ['#ffd86b', '#ffe9a8', '#ffb347', '#9ff0ff'], 0.5);
}), a);
function skyIsland(x, cx, cy, sc = 1) {
  // rock underside
  x.save(); x.translate(cx, cy); x.scale(sc, sc);
  const g = x.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#5a4a8a'); g.addColorStop(1, '#1d173d');
  poly(x, [[-260, 0], [-200, 70], [-150, 90], [-120, 170], [-60, 190], [-30, 280], [20, 210], [80, 190], [110, 120], [170, 90], [230, 40], [270, 0]]); x.fillStyle = g; x.fill();
  x.fillStyle = '#3b2f6b'; x.fillRect(-270, -14, 540, 22);
  // library building
  x.fillStyle = '#2a2560'; x.fillRect(-200, -120, 400, 110);
  x.fillStyle = '#353078'; poly(x, [[-220, -120], [0, -200], [220, -120]]); x.fill();
  x.fillStyle = '#ffdf8a'; for (let i = -170; i <= 150; i += 44) x.fillRect(i, -95, 18, 60);
  // tower
  x.fillStyle = '#2f2a6c'; x.fillRect(-55, -420, 110, 300);
  poly(x, [[-75, -420], [0, -520], [75, -420]]); x.fillStyle = '#3d3586'; x.fill();
  x.restore();
}
// clock on the tower in the night scene: drawn live
function towerClock(c, cx, cy, r, t, blank) {
  c.save(); c.translate(cx, cy);
  const g = c.createRadialGradient(0, 0, 4, 0, 0, r * 1.8); g.addColorStop(0, 'rgba(255,230,160,.35)'); g.addColorStop(1, 'rgba(255,230,160,0)');
  if (!blank) { c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.8, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(0, 0, r, 0, TAU); fillStroke(c, blank ? '#5a5680' : '#fff0c9', r * 0.12, '#1d1840');
  c.strokeStyle = '#1d1840'; c.lineCap = 'round';
  if (!blank) {
    c.lineWidth = r * 0.12; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * 0.55); c.stroke();
    c.lineWidth = r * 0.08; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(-0.08) * r * 0.8, -Math.cos(-0.08) * r * 0.8); c.stroke();
  }
  c.restore();
}

BG.street = (c) => blit(c, cached('street', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#5ec2ff'); g.addColorStop(1, '#d8f1ff');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  cloud(x, 300, 140, 1.2); cloud(x, 1050, 90, 0.9); cloud(x, 1450, 200, 1);
  // far buildings
  const far = skyline(x, 41, 560, 150, 330, '#a9c9ec', null, -100, 1700, 90, 200);
  windows(x, far, 42, ['#cfe4fb'], 0.4);
  // shops
  const cols = ['#ffd6a5', '#ffadad', '#caffbf', '#bde0fe', '#fdffb6', '#ffc6ff'];
  const r = rng(43); let xx = -40;
  while (xx < 1640) {
    const w = 220 + r() * 120, h = 260 + r() * 120, col = cols[(r() * cols.length) | 0];
    x.fillStyle = col; x.fillRect(xx, 640 - h, w, h);
    x.strokeStyle = 'rgba(29,20,48,.6)'; x.lineWidth = 3; x.strokeRect(xx, 640 - h, w, h);
    x.fillStyle = shade(col); x.fillRect(xx, 640 - h, w, 16);
    x.fillStyle = '#8fd0ff'; for (let wy = 640 - h + 40; wy < 520; wy += 70) for (let wx = xx + 24; wx < xx + w - 60; wx += 70) { x.fillRect(wx, wy, 44, 44); x.fillStyle = 'rgba(255,255,255,.6)'; x.fillRect(wx + 4, wy + 4, 10, 30); x.fillStyle = '#8fd0ff'; }
    // awning
    const aw = ['#ff595e', '#1982c4', '#8ac926', '#ff924c'][(r() * 4) | 0];
    for (let k = 0; k < w; k += 30) { x.fillStyle = (k / 30) % 2 ? '#fff' : aw; x.fillRect(xx + k, 545, 30, 26); }
    x.fillStyle = '#5b4a6e'; x.fillRect(xx + 20, 571, w - 40, 69);
    x.fillStyle = 'rgba(160,220,255,.7)'; x.fillRect(xx + 30, 580, w - 60, 50);
    xx += w + 6;
  }
  // pavement + road
  x.fillStyle = '#d5d1df'; x.fillRect(0, 640, W, 90);
  x.strokeStyle = '#b4afc3'; x.lineWidth = 2; for (let k = 0; k < W; k += 80) { x.beginPath(); x.moveTo(k, 640); x.lineTo(k - 30, 730); x.stroke(); }
  x.fillStyle = '#8f8ba0'; x.fillRect(0, 728, W, 10);
  x.fillStyle = '#4a4658'; x.fillRect(0, 738, W, 170);
  x.fillStyle = '#fff'; for (let k = 20; k < W; k += 160) x.fillRect(k, 815, 90, 10);
  // utility poles + wires
  for (const px of [140, 1180]) { x.fillStyle = '#6d6478'; x.fillRect(px, 120, 16, 520); x.fillRect(px - 50, 160, 116, 10); x.fillRect(px - 36, 200, 88, 8); }
  x.strokeStyle = '#2b2436'; x.lineWidth = 2.5;
  for (const [y1, sag] of [[165, 60], [180, 70], [204, 50]]) { x.beginPath(); x.moveTo(-20, y1 + 10); x.quadraticCurveTo(70, y1 + sag * 0.5, 148, y1); x.quadraticCurveTo(660, y1 + sag * 2, 1188, y1); x.quadraticCurveTo(1400, y1 + sag, 1620, y1 + 20); x.stroke(); }
}));
function cloud(x, cx, cy, s) {
  x.fillStyle = '#ffffff';
  for (const [a, b, r] of [[-70, 10, 45], [-20, -15, 60], [40, -5, 52], [90, 15, 38], [10, 20, 50]]) { x.beginPath(); x.arc(cx + a * s, cy + b * s, r * s, 0, TAU); x.fill(); }
}
BG.hill = (c) => blit(c, cached('hill', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#6c5fa8'); g.addColorStop(0.6, '#c99ad6'); g.addColorStop(1, '#ffd1c4');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // town far below
  const t = skyline(x, 61, 760, 40, 120, '#7f6aa6', null, -100, 1700, 40, 90); windows(x, t, 62, ['#ffe9a8'], 0.25);
  // hill
  x.beginPath(); x.moveTo(-50, 900); x.bezierCurveTo(200, 520, 600, 430, 900, 440); x.bezierCurveTo(1250, 450, 1500, 560, 1700, 700); x.lineTo(1700, 900); x.closePath();
  const hg = x.createLinearGradient(0, 430, 0, 900); hg.addColorStop(0, '#5fbf72'); hg.addColorStop(1, '#2f7d55'); x.fillStyle = hg; x.fill();
  x.strokeStyle = '#1d5a3f'; x.lineWidth = 4; x.stroke();
  // path
  x.beginPath(); x.moveTo(700, 900); x.bezierCurveTo(760, 700, 980, 640, 900, 500); x.lineTo(960, 500); x.bezierCurveTo(1050, 640, 860, 720, 900, 900); x.closePath(); x.fillStyle = '#e8d6b0'; x.fill();
  // observatory
  x.save(); x.translate(930, 470);
  x.fillStyle = '#d9d4e8'; x.fillRect(-170, -150, 340, 150); x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(-170, -150, 340, 150);
  x.beginPath(); x.arc(0, -150, 170, Math.PI, 0); x.closePath(); const dg = x.createLinearGradient(-170, -320, 170, -150); dg.addColorStop(0, '#ffffff'); dg.addColorStop(1, '#a9a2c6'); x.fillStyle = dg; x.fill(); x.stroke();
  x.fillStyle = '#2a2050'; x.beginPath(); x.moveTo(-22, -318); x.lineTo(22, -318); x.lineTo(30, -150); x.lineTo(-30, -150); x.closePath(); x.fill();
  x.fillStyle = '#4a3b78'; rrect(x, -50, -110, 100, 110, 12); x.fill(); x.stroke();
  x.fillStyle = '#7ff0ff'; x.fillRect(-14, -70, 28, 18);
  x.restore();
}));
BG.dome = (c) => blit(c, cached('dome', 0, 0, W, H, x => {
  const g = x.createRadialGradient(800, 380, 50, 800, 420, 900); g.addColorStop(0, '#2a1f55'); g.addColorStop(1, '#07051a');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(140,120,220,.25)'; x.lineWidth = 6;
  for (let i = -6; i <= 6; i++) { x.beginPath(); x.moveTo(800, -260); x.quadraticCurveTo(800 + i * 230, 120, 800 + i * 150, 700); x.stroke(); }
  for (const r of [300, 520, 760]) { x.beginPath(); x.ellipse(800, -260, r * 1.5, r, 0, 0, Math.PI); x.stroke(); }
  // roof slit
  x.fillStyle = '#ffe9a8'; x.beginPath(); x.moveTo(770, 0); x.lineTo(830, 0); x.lineTo(816, 60); x.lineTo(784, 60); x.closePath(); x.fill();
  // floor
  x.fillStyle = '#140f2c'; x.fillRect(0, 700, W, 200);
  x.strokeStyle = 'rgba(140,120,220,.3)'; x.lineWidth = 3;
  for (let k = -12; k <= 12; k++) { x.beginPath(); x.moveTo(800 + k * 40, 700); x.lineTo(800 + k * 160, 900); x.stroke(); }
  for (const yy of [730, 775, 840]) { x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
  // old telescope
  x.save(); x.translate(260, 700); x.fillStyle = '#3c3266'; x.fillRect(-20, -160, 40, 160); x.rotate(-0.7); rrect(x, -40, -340, 80, 260, 20); x.fill(); x.restore();
}));
BG.roof = (c) => blit(c, cached('roof', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#5b3c8f'); g.addColorStop(0.45, '#ff7aa2'); g.addColorStop(0.8, '#ffb36b'); g.addColorStop(1, '#ffe08a');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sg = x.createRadialGradient(1100, 520, 30, 1100, 520, 380); sg.addColorStop(0, 'rgba(255,250,210,1)'); sg.addColorStop(0.25, 'rgba(255,220,140,.8)'); sg.addColorStop(1, 'rgba(255,180,120,0)');
  x.fillStyle = sg; x.fillRect(0, 0, W, H);
  x.fillStyle = '#fff6d6'; x.beginPath(); x.arc(1100, 520, 90, 0, TAU); x.fill();
  x.fillStyle = 'rgba(255,255,255,.5)'; for (const [a, b, w] of [[200, 160, 300], [900, 220, 380], [1300, 120, 260]]) { rrect(x, a, b, w, 16, 8); x.fill(); rrect(x, a + 40, b + 22, w * 0.6, 12, 6); x.fill(); }
  const sk = skyline(x, 81, 640, 100, 300, '#4b2d66', null); windows(x, sk, 82, ['#ffd86b', '#ffb347'], 0.3);
  skyIsland(x, 300, 250, 0.55);
  // rooftop
  x.fillStyle = '#6d5b86'; x.fillRect(0, 640, W, 260);
  x.fillStyle = '#86739f'; x.fillRect(0, 640, W, 18);
  // fence
  x.strokeStyle = 'rgba(40,24,60,.7)'; x.lineWidth = 3;
  for (let k = -400; k < W + 400; k += 36) { x.beginPath(); x.moveTo(k, 470); x.lineTo(k + 170, 640); x.moveTo(k + 170, 470); x.lineTo(k, 640); x.stroke(); }
  x.lineWidth = 8; x.beginPath(); x.moveTo(0, 470); x.lineTo(W, 470); x.stroke();
  for (let k = 40; k < W; k += 300) x.fillRect(k, 462, 10, 180);
}));

// ---------------------------------------------------------------- effects
function speedLines(c, cx, cy, t, col = 'rgba(255,255,255,.85)', n = 70, inner = 260) {
  const r = rng(Math.floor(t * 16) + 1);
  c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, w = 0.004 + r() * 0.012, r0 = inner + r() * 200;
    c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    c.lineTo(cx + Math.cos(a - w) * 1500, cy + Math.sin(a - w) * 1500); c.lineTo(cx + Math.cos(a + w) * 1500, cy + Math.sin(a + w) * 1500); c.closePath(); c.fill();
  }
}
function streaks(c, t, col, bg, dir = -1) {
  c.fillStyle = bg; c.fillRect(-50, -50, W + 100, H + 100);
  const r = rng(77);
  c.fillStyle = col;
  for (let i = 0; i < 46; i++) {
    const y = r() * H, len = 200 + r() * 600, sp = 2400 + r() * 1800, th = 2 + r() * 8;
    const x = ((r() * 3000 + dir * t * sp) % 3000 + 3000) % 3000 - 700;
    c.fillRect(x, y, len, th);
  }
}
function flash(c, a, col = '#fff') { if (a <= 0) return; c.globalAlpha = clamp(a, 0, 1); c.fillStyle = col; c.fillRect(-50, -50, W + 100, H + 100); c.globalAlpha = 1; }
function sparkle(c, x, y, s, col = '#fff') {
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
  c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(3, -3, 20, 0); c.quadraticCurveTo(3, 3, 0, 20); c.quadraticCurveTo(-3, 3, -20, 0); c.quadraticCurveTo(-3, -3, 0, -20); c.fill(); c.restore();
}
const RAINBOW = ['#ff3b3b', '#ff8c1a', '#ffe02e', '#3ddc5a', '#2f8cff', '#4b3bd1', '#a23bff'];
function digitFont(sz) { return `${sz}px ${FONT_TITLE}`; }
let FONT_TITLE = '"Bangers", Impact, sans-serif', FONT_BODY = '"M PLUS Rounded 1c", "Trebuchet MS", sans-serif';
// floating glowing number particles
function digits(c, t, seed, n, fn) {
  const r = rng(seed);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i < n; i++) {
    const d = (r() * 10) | 0, ph = r(), sp = 0.6 + r() * 0.8, sz = 22 + r() * 30;
    const p = fn(i, ph, sp, r);
    if (!p) continue;
    c.globalAlpha = p.a ?? 1;
    c.font = digitFont(sz * (p.s || 1));
    c.shadowColor = p.col || '#7ff0ff'; c.shadowBlur = 16;
    c.fillStyle = p.col || '#d8fbff'; c.fillText(d, p.x, p.y);
  }
  c.restore();
}
function caption(c, text, a = 1) {
  if (a <= 0) return;
  c.save(); c.globalAlpha = a; c.font = `40px ${FONT_BODY}`; c.textBaseline = 'middle';
  const w = c.measureText(text).width + 50;
  c.fillStyle = 'rgba(10,8,30,.75)'; rrect(c, 50, 50, w, 70, 10); c.fill();
  c.fillStyle = '#ffd23f'; c.fillRect(50, 50, 10, 70);
  c.fillStyle = '#fff'; c.fillText(text, 80, 87); c.restore();
}
function prismIcon(c, x, y, s, beam = 1, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (beam > 0) {
    c.globalAlpha = beam;
    c.fillStyle = 'rgba(255,255,255,.9)'; poly(c, [[-400, -6], [-20, -4], [-20, 4], [-400, 6]]); c.fill();
    RAINBOW.forEach((col, i) => { c.fillStyle = col; poly(c, [[20, -10 + i * 3], [420, -90 + i * 26 + Math.sin(t * 6 + i) * 2], [420, -64 + i * 26], [20, -7 + i * 3]]); c.fill(); });
    c.globalAlpha = 1;
  }
  poly(c, [[0, -70], [-62, 40], [62, 40]]);
  const g = c.createLinearGradient(-60, -70, 60, 40); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(160,230,255,.7)');
  fillStroke(c, g, 5);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-8, -50); c.lineTo(-40, 20); c.stroke();
  c.restore();
}
