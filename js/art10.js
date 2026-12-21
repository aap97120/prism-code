'use strict';
// Prism Code art for Episode 10: the Number Keeper unmasked, the cracked mask, the Library by day, townsfolk, bananas, the infinity island, credits.

// the Number Keeper without the mask: silver hair, kind purple eyes, Baron's old cloak
CH.oldkeeper = { name: 'The Number Keeper', tag: '#ffdf8a', skin: '#f1d9c6', skinS: '#d6b49c', hair: '#dcd8ea', hairS: '#a9a3c4', hairH: '#ffffff',
  eye: '#b45cff', eyeD: '#4a1a80', coat: '#3a1c63', coatS: '#241040', shirt: '#ffdf8a', pants: '#2c1450', shoe: '#1a0c30', style: 'swept' };
CH.orin = Object.assign({}, CH.oldkeeper, { name: 'Orin' });
// the mystery voice at the very end
CH.voice2 = { name: '???', tag: '#7fffd4' };
OFFSCREEN.add('voice2');

// people of Aurora Bay (recoloured, so the crowd looks varied)
const FOLK = [
  Object.assign({}, CH.ren, { name: 'Townsperson', hair: '#5a3a1f', hairS: '#3a2410', hairH: '#8a6a4a', coat: '#d64545', coatS: '#a23030', scarf: null, style: 'swept', skin: '#c98e64', skinS: '#a86f4a', eye: '#3a2412', eyeD: '#140a02' }),
  Object.assign({}, CH.mika, { name: 'Townsperson', hair: '#1d1430', hairS: '#0d0818', hairH: '#4a3a6a', coat: '#ffb020', coatS: '#c88000', skin: '#8d5a3b', skinS: '#6e4129', eye: '#3a2412', eyeD: '#140a02' }),
  Object.assign({}, CH.ren, { name: 'Townsperson', hair: '#e6c35a', hairS: '#b8942e', hairH: '#fff0a0', coat: '#3ddc5a', coatS: '#25a040', scarf: null, style: 'swept' }),
  Object.assign({}, CH.mika, { name: 'Townsperson', hair: '#a0522d', hairS: '#70381c', hairH: '#d08a5a', coat: '#a23bff', coatS: '#7020c0', skin: '#ffe0c8' }),
  Object.assign({}, CH.ren, { name: 'Townsperson', hair: '#2a2a2a', hairS: '#111', hairH: '#555', coat: '#2f8cff', coatS: '#1f5ec0', scarf: null, style: 'swept', skin: '#e0b48a', skinS: '#c09068' }),
];
function drawFolk(c, i, x, y, s, P, o = {}) { drawFig(c, FOLK[i % FOLK.length], x, y, s, Object.assign({ t: P.T + i, face: 'happy', blink: (P.T * 0.7 + i * 0.37) % 4 < 0.12 }, o)); }

// the Sky Library in daylight, resting on the sea
BG.libday = (c) => blit(c, cached('libday', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5ab0ff'); g.addColorStop(0.7, '#bfe6ff'); g.addColorStop(1, '#fff2d0'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  cloud(x, 220, 140, 1); cloud(x, 1380, 110, 0.8); cloud(x, 1000, 220, 0.5);
  x.fillStyle = '#2f8cd0'; x.fillRect(0, 620, W, 280);
  x.fillStyle = '#353078'; x.fillRect(300, 260, 1000, 420);
  x.fillStyle = '#4a44a0'; poly(x, [[260, 260], [800, 60], [1340, 260]]); x.fill();
  x.strokeStyle = '#d4af37'; x.lineWidth = 8; x.beginPath(); x.moveTo(260, 260); x.lineTo(800, 60); x.lineTo(1340, 260); x.stroke();
  for (let i = 0; i < 9; i++) { x.fillStyle = '#6a62c0'; x.fillRect(340 + i * 110, 280, 40, 400); x.fillStyle = '#ffdf8a'; if (i % 2) x.fillRect(370 + i * 110, 320, 50, 120); }
  x.fillStyle = '#ffdf8a'; x.beginPath(); x.moveTo(700, 680); x.lineTo(700, 470); x.arc(800, 470, 100, Math.PI, 0); x.lineTo(900, 680); x.closePath(); x.fill();
  x.strokeStyle = '#d4af37'; x.lineWidth = 8; x.stroke();
  x.fillStyle = '#5bbf6a'; x.fillRect(0, 680, W, 220);
  x.fillStyle = '#4aa058'; for (let i = 0; i < 20; i++) { x.beginPath(); x.arc(i * 90, 690, 30, Math.PI, 0); x.fill(); }
  x.fillStyle = '#e8d8a8'; poly(x, [[720, 680], [880, 680], [1040, 900], [560, 900]]); x.fill();
  // bunting
  x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(300, 300); x.quadraticCurveTo(800, 380, 1300, 300); x.stroke();
  for (let i = 0; i < 16; i++) { const k = (i + 0.5) / 16, bx = lerp(300, 1300, k), by = 300 + Math.sin(k * Math.PI) * 40; x.fillStyle = RAINBOW[i % 7]; poly(x, [[bx - 18, by], [bx + 18, by], [bx, by + 36]]); x.fill(); }
}));

// Aurora Bay by day with its numbers (k = how much of them is back)
function cityDay(c, P, k = 1, dark = 0) {
  c.save(); cam(c, 800, 450, 1.05); BG.market(c); c.restore();
  if (dark) { c.fillStyle = `rgba(10,14,50,${0.55 * dark})`; c.fillRect(0, 0, W, H); }
  const signs = [[230, 260, 'BUS 37'], [640, 210, '£2.50'], [1060, 300, 'No. 11'], [1380, 230, '9:45']];
  signs.forEach(([x, y, txt], i) => {
    const kk = clamp(k * 4 - i, 0, 1);
    rrect(c, x - 130, y - 55, 260, 110, 16); fillStroke(c, '#fff', 6);
    c.save(); c.globalAlpha = kk; titleText(c, txt, x, y, 64 * (1 + (1 - kk) * 0.4), INK, { stroke: '#fff' }); c.restore();
    if (kk < 1) { c.save(); c.globalAlpha = 1 - kk; titleText(c, '?', x, y, 64, '#bbb'); c.restore(); }
    if (kk > 0 && kk < 1) sparkle(c, x + 110, y - 50, 1.2, '#ffd23f');
  });
}

// Baron's mask. crack 0..1 grows the cracks, split 0..1 pulls the halves apart and drops them
function drawMask(c, x, y, s, t, o = {}) {
  const crack = o.crack || 0, split = o.split || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const sd of [-1, 1]) {
    if (o.only && o.only !== sd) continue;
    c.save();
    if (o.rest) { c.translate(sd * 50, 30); c.rotate(sd * 0.5 + 1.4); }
    else if (split > 0) { c.translate(sd * split * 140, split * split * 500); c.rotate(sd * split * 0.9); }
    c.beginPath();
    if (split > 0) { c.rect(sd < 0 ? -80 : 0, -100, 80, 200); c.clip(); c.beginPath(); }
    c.moveTo(-44, -60); c.quadraticCurveTo(0, -100, 44, -60); c.quadraticCurveTo(54, 30, 0, 60); c.quadraticCurveTo(-54, 30, -44, -60); c.closePath();
    const mg = c.createLinearGradient(-40, -80, 40, 60); mg.addColorStop(0, '#ffffff'); mg.addColorStop(1, '#b9b2cc'); fillStroke(c, mg, 4, '#06020d');
    c.strokeStyle = `rgba(224,123,255,${o.glow ?? 0.8})`; c.lineWidth = 9; c.beginPath(); c.ellipse(0, -25, 17, 22, 0, 0, TAU); c.stroke();
    c.restore();
    if (split <= 0 && !o.only) break;
  }
  if (crack > 0 && split <= 0) {
    c.strokeStyle = '#06020d'; c.lineWidth = 3; c.beginPath();
    const pts = [[0, -88], [6, -60], [-4, -40], [5, -10], [-6, 20], [3, 58]], n = Math.ceil(crack * pts.length);
    pts.slice(0, n).forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b));
    if (crack > 0.5) { c.moveTo(-4, -40); c.lineTo(-26, -50); c.moveTo(5, -10); c.lineTo(28, 0); }
    c.stroke();
    c.save(); c.globalAlpha = crack * 0.8; c.strokeStyle = '#ffdf8a'; c.lineWidth = 1.5; c.stroke(); c.restore();
  }
  c.restore();
}

// a banana (rot in radians)
function drawBanana(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.beginPath(); c.moveTo(-50, -10); c.quadraticCurveTo(0, 40, 50, -10); c.quadraticCurveTo(0, 18, -50, -10); c.closePath(); fillStroke(c, '#ffd23f', 4);
  c.fillStyle = '#5a3a1f'; c.fillRect(46, -16, 8, 8); c.fillRect(-54, -14, 6, 6);
  c.restore();
}

// a floating island with a glowing infinity sign above it
function drawInfIsland(c, x, y, s, t, a = 1) {
  c.save(); c.globalAlpha = a; c.translate(x, y + Math.sin(t * 0.9) * 10); c.scale(s, s);
  const g = c.createRadialGradient(0, -160, 20, 0, -160, 420); g.addColorStop(0, 'rgba(127,255,212,.55)'); g.addColorStop(1, 'rgba(127,255,212,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, -160, 420, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-260, 0); c.quadraticCurveTo(0, -40, 260, 0); c.lineTo(140, 120); c.lineTo(40, 260); c.lineTo(-20, 180); c.lineTo(-120, 130); c.closePath(); fillStroke(c, '#3a3060', 6, '#120c24');
  c.fillStyle = '#4a7a6a'; c.beginPath(); c.ellipse(0, -6, 262, 26, 0, 0, TAU); c.fill();
  // the infinity sign
  c.save(); c.translate(0, -190); c.shadowColor = '#7fffd4'; c.shadowBlur = 40;
  c.strokeStyle = '#7fffd4'; c.lineWidth = 22; c.beginPath();
  for (let i = 0; i <= 80; i++) { const u = i / 80 * TAU, d = 1 + Math.sin(u) ** 2; const px = 150 * Math.cos(u) / d, py = 150 * Math.sin(u) * Math.cos(u) / d; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.closePath(); c.stroke(); c.restore();
  // a dot running round the sign
  const u = t * 1.4, d = 1 + Math.sin(u) ** 2; c.fillStyle = '#fff'; c.beginPath(); c.arc(150 * Math.cos(u) / d, -190 + 150 * Math.sin(u) * Math.cos(u) / d, 12, 0, TAU); c.fill();
  c.restore();
}

// a white glove reaching down (reach 0..1)
function drawGlove(c, x, y, s, reach) {
  c.save(); c.translate(x, y - (1 - reach) * 1200); c.scale(s, s);
  c.fillStyle = '#14304a'; c.fillRect(-46, -700, 92, 600); // sleeve
  rrect(c, -60, -130, 120, 40, 10); fillStroke(c, '#7fffd4', 5); // cuff
  c.beginPath(); c.moveTo(-50, -90); c.lineTo(50, -90); c.lineTo(56, 10); c.quadraticCurveTo(0, 40, -56, 10); c.closePath(); fillStroke(c, '#f4f6ff', 5);
  for (let i = 0; i < 4; i++) { rrect(c, -50 + i * 26, 0, 22, 60 - Math.abs(i - 1.5) * 8, 10); fillStroke(c, '#f4f6ff', 4); }
  rrect(c, 46, -40, 22, 50, 10); fillStroke(c, '#f4f6ff', 4);
  c.restore();
}
