'use strict';
// Prism Code: art added for Episode 2 onward (Jack, Bananas, gates, gears, new places).

CH.jack = { name: 'Jack', tag: '#eef2ff', skin: '#ffe6d6', skinS: '#efbea4', hair: '#e9c46a', hairS: '#b98d2f', hairH: '#fff1b8',
  eye: '#4aa3ff', eyeD: '#123c7a', coat: '#f6f7ff', coatS: '#c3cae2', shirt: '#2b3a67', pants: '#3b4566', shoe: '#ffd23f', style: 'swept' };
CH.jack.badge = (c, sh) => jackBadge(c, 30, sh + 70, 0.9);
CH.bananas = { name: 'Bananas', tag: '#c98a4b' };
CH.teacher = { name: 'Ms Hart', tag: '#9be38f' };
CH.keeper = { name: 'Mr Tock', tag: '#e0b15a' };
CH.golem = { name: 'Gear Golem', tag: '#ff4fd8' };
CH.glitch = { name: 'Glitchling', tag: '#ff4fd8' };
CH.narrator = { name: 'Narrator', tag: '#ffd23f' };
CH.kids = { name: 'Ren & Jack', tag: '#ffd23f' };

HAIR.swept = {
  back: [[-100, 40], [-120, -20], [-114, -82], [-72, -130], [-10, -148], [52, -142], [102, -110], [124, -50], [118, 10], [100, 40]],
  front: [[-100, 34], [-108, -60], [-80, -114], [-20, -136], [40, -132], [92, -106], [110, -54], [104, 34], [90, -16], [74, -44], [36, -8], [48, -54], [4, -30], [-16, -72], [-40, -22], [-64, -64], [-80, -14], [-90, -36]],
};

// cowlick + "11" badge hooks for Jack, patched into the shared drawing functions
(() => {
  const head0 = drawHead;
  drawHead = function (c, ch, o) {
    if (ch === CH.jack) { poly(c, [[-14, -140], [6, -186], [34, -146]]); fillStroke(c, ch.hair); }
    head0(c, ch, o);
    if (ch === CH.jack && o.face === 'sight') {
      c.save(); c.font = `22px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#bff8ff'; c.shadowBlur = 14; c.fillStyle = '#e9fdff';
      const r = rng(Math.floor((o.t || 0) * 8));
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + (o.t || 0); c.globalAlpha = 0.5 + r() * 0.5; c.fillText((r() * 10) | 0, Math.cos(a) * 150, 20 + Math.sin(a) * 110); }
      c.restore();
    }
  };
  const bust0 = drawBust;
  drawBust = function (c, ch, x, y, s, o = {}) {
    bust0(c, ch, x, y, s, o);
    if (ch !== CH.jack) return;
    c.save(); c.translate(x, y + Math.sin((o.t || 0) * 2.1) * 2 * s); c.scale(s * (o.flip ? -1 : 1), s);
    c.strokeStyle = '#e2b13c'; c.lineWidth = 6; c.beginPath(); c.moveTo(-36, 152); c.lineTo(-60, 230); c.moveTo(36, 152); c.lineTo(60, 230); c.stroke();
    c.beginPath(); c.arc(-120, 290, 36, 0, TAU); fillStroke(c, '#ffd23f', 4);
    c.scale(o.flip ? -1 : 1, 1); titleText(c, '11', o.flip ? 120 : -120, 292, 40, '#2b3a67', { stroke: '#fff' });
    c.restore();
  };
  const fig0 = drawFig;
  drawFig = function (c, ch, x, y, s, o = {}) {
    fig0(c, ch, x, y, s, o);
  };
})();
// Jack's chest number on the full figure is drawn by the eye effect-free helper below
function jackBadge(c, x, y, s, facing = 1) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.arc(0, 0, 26, 0, TAU); fillStroke(c, '#ffd23f', 4); titleText(c, '11', 0, 2, 30, '#2b3a67', { stroke: '#fff' }); c.restore(); }

// Number Sight eyes: glowing white irises
(() => {
  const eye0 = eye;
  eye = function (c, ch, x, y, side, o) {
    if (o.face !== 'sight') return eye0(c, ch, x, y, side, o);
    const glowCh = Object.assign({}, ch, { eye: '#e9fdff', eyeD: '#38d9ff' });
    c.save(); c.shadowColor = '#7ff0ff'; c.shadowBlur = 25;
    eye0(c, glowCh, x, y, side, Object.assign({}, o, { face: 'determined' }));
    c.restore();
  };
})();

// ---------------------------------------------------------------- Bananas the monkey
// feet at (x,y), ~260 tall. o {t, pose:'sit'|'leap'|'wave'|'hang', face:'happy'|'cheeky'|'surprised'|'sad', banana, flip, talk}
function drawMonkey(c, x, y, s, o = {}) {
  const t = o.t || 0, pose = o.pose || 'sit', f = o.face || 'cheeky';
  const BR = '#8a5a35', BRS = '#5e3a1f', CR = '#ffe0b8';
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
  const hop = pose === 'leap' ? 0 : -Math.abs(Math.sin(t * 3)) * 6;
  c.translate(0, hop);
  if (pose === 'leap') c.rotate(-0.35);
  // tail
  c.strokeStyle = INK; c.lineWidth = 20; c.lineCap = 'round';
  const tw = Math.sin(t * 4) * 18;
  const tail = () => { c.beginPath(); c.moveTo(-30, -50); c.bezierCurveTo(-120, -40, -130 + tw, -170, -70 + tw, -190); c.arc(-80 + tw, -170, 18, -0.6, Math.PI * 1.4); };
  tail(); c.stroke(); c.strokeStyle = BR; c.lineWidth = 12; tail(); c.stroke();
  // legs
  const leg = (sx, a) => { c.lineWidth = 26; c.strokeStyle = INK; c.beginPath(); c.moveTo(sx * 26, -50); c.lineTo(sx * 26 + Math.sin(a) * 50, -50 + Math.cos(a) * 50); c.stroke(); c.lineWidth = 18; c.strokeStyle = BR; c.stroke(); c.beginPath(); c.ellipse(sx * 26 + Math.sin(a) * 50 + sx * 8, -50 + Math.cos(a) * 50 + 4, 18, 11, 0, 0, TAU); fillStroke(c, CR, 4); };
  if (pose === 'leap') { leg(-1, -1.2); leg(1, -0.9); } else { leg(-1, -0.5); leg(1, 0.5); }
  // body
  c.beginPath(); c.ellipse(0, -90, 52, 62, 0, 0, TAU); fillStroke(c, BR);
  c.beginPath(); c.ellipse(0, -80, 32, 42, 0, 0, TAU); c.fillStyle = CR; c.fill();
  // arms
  const arm = (sx, a, b) => { const ex = sx * 44 + Math.sin(a) * 46, ey = -120 + Math.cos(a) * 46, hx = ex + Math.sin(a + b) * 40, hy = ey + Math.cos(a + b) * 40; c.lineWidth = 22; c.strokeStyle = INK; c.beginPath(); c.moveTo(sx * 40, -120); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.lineWidth = 14; c.strokeStyle = BR; c.stroke(); c.beginPath(); c.arc(hx, hy, 13, 0, TAU); fillStroke(c, CR, 4); return [hx, hy]; };
  let h1;
  if (pose === 'leap') { arm(-1, 2.6, 0.2); h1 = arm(1, -2.6, -0.2); }
  else if (pose === 'wave') { arm(-1, 0.3, 0.6); h1 = arm(1, -2.7 + Math.sin(t * 10) * 0.3, -0.5); }
  else if (pose === 'hang') { arm(-1, 2.9, 0); h1 = arm(1, -2.9, 0); }
  else { arm(-1, 0.6, 1.2); h1 = arm(1, -0.6, -1.2); }
  if (o.banana) { c.save(); c.translate(h1[0], h1[1] - 10); c.rotate(-0.5); c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(0, 30, 34, -6); c.quadraticCurveTo(0, 14, -30, 0); fillStroke(c, '#ffd23f', 4); c.restore(); }
  // head
  c.save(); c.translate(0, -190); c.rotate(Math.sin(t * 2) * 0.06);
  for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 62, -6, 26, 0, TAU); fillStroke(c, BR); c.beginPath(); c.arc(sx * 62, -6, 15, 0, TAU); c.fillStyle = CR; c.fill(); }
  c.beginPath(); c.arc(0, 0, 58, 0, TAU); fillStroke(c, BR);
  c.beginPath(); c.moveTo(0, -28); c.bezierCurveTo(-30, -52, -52, -10, -40, 14); c.bezierCurveTo(-36, 52, 36, 52, 40, 14); c.bezierCurveTo(52, -10, 30, -52, 0, -28); c.fillStyle = CR; c.fill();
  // eyes
  for (const sx of [-1, 1]) {
    c.save(); c.translate(sx * 20, -4);
    if (f === 'happy' || o.blink) { c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 6, 10, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
    else { const sc = f === 'surprised' ? 0.8 : 1; c.beginPath(); c.ellipse(0, 0, 12 * sc, 15 * sc, 0, 0, TAU); c.fillStyle = '#2a170a'; c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-4, -6, 5, 0, TAU); c.fill(); c.beginPath(); c.arc(4, 5, 2.4, 0, TAU); c.fill(); }
    c.restore();
  }
  // muzzle + mouth
  c.beginPath(); c.ellipse(0, 24, 26, 18, 0, 0, TAU); c.fillStyle = '#ffd09a'; c.fill();
  c.fillStyle = INK; c.beginPath(); c.arc(-5, 16, 2.5, 0, TAU); c.arc(5, 16, 2.5, 0, TAU); c.fill();
  c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round';
  if (o.talk || f === 'surprised') { c.beginPath(); c.ellipse(0, 31, 9, 4 + (o.talk || 0.5) * 7, 0, 0, TAU); fillStroke(c, '#8a2438', 3); }
  else if (f === 'sad') { c.beginPath(); c.arc(0, 38, 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  else { c.beginPath(); c.arc(0, 24, 13, 0.2, Math.PI - 0.2); c.stroke(); if (f === 'cheeky') { c.fillStyle = '#ff7d8f'; c.beginPath(); c.ellipse(6, 36, 6, 5, 0, 0, TAU); c.fill(); } }
  c.fillStyle = 'rgba(255,120,130,.35)'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 34, 18, 9, 5, 0, 0, TAU); c.fill(); }
  c.restore();
  c.restore();
}

// ---------------------------------------------------------------- gears, golem, gates
function drawGear(c, x, y, r, teeth, ang, col, hole = 0.3) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a0 = i / (teeth * 2) * TAU, a1 = (i + 1) / (teeth * 2) * TAU, rr = i % 2 ? r : r * 1.16;
    c.lineTo(Math.cos(a0) * rr, Math.sin(a0) * rr); c.lineTo(Math.cos(a1) * rr, Math.sin(a1) * rr);
  }
  c.closePath(); fillStroke(c, col, Math.max(3, r * 0.05));
  c.beginPath(); c.arc(0, 0, r * 0.72, 0, TAU); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = r * 0.08; c.stroke();
  c.beginPath(); c.arc(0, 0, r * hole, 0, TAU); fillStroke(c, '#2a1d3d', 3);
  c.restore();
}
function drawGolem(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x + (o.hit ? Math.sin(t * 60) * 10 : 0), y); c.scale(s, s);
  const ag = c.createRadialGradient(0, -300, 30, 0, -300, 420); ag.addColorStop(0, 'rgba(255,79,216,.35)'); ag.addColorStop(1, 'rgba(255,79,216,0)');
  c.fillStyle = ag; c.beginPath(); c.arc(0, -300, 420, 0, TAU); c.fill();
  // legs
  drawGear(c, -90, -60, 60, 10, -t * 2, '#7a6a52'); drawGear(c, 90, -60, 60, 10, t * 2, '#7a6a52');
  // arms (chains of gears)
  const sw = Math.sin(t * 2) * 0.3 + (o.swing || 0);
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const a = sx * (1.1 + sw * sx) + Math.PI / 2 * 0; const px = sx * (160 + k * 60), py = -330 + k * 70 + (sx > 0 ? sw * 60 : -sw * 60) * k * 0.5; drawGear(c, px, py, 40 - k * 4, 8, t * 3 * sx + k, k === 2 ? '#a08a62' : '#8c7856'); }
  // body
  drawGear(c, 0, -300, 150, 16, t * 0.8, '#b8954f', 0.45);
  c.beginPath(); c.arc(0, -300, 64, 0, TAU); const cg = c.createRadialGradient(-10, -310, 5, 0, -300, 64); cg.addColorStop(0, '#ffd6f7'); cg.addColorStop(0.5, '#ff4fd8'); cg.addColorStop(1, '#4a0f6b'); fillStroke(c, cg, 6);
  // head
  drawGear(c, 0, -520, 70, 12, -t * 1.5, '#a08a62', 0.5);
  c.save(); c.shadowColor = '#ff4fd8'; c.shadowBlur = 25; c.strokeStyle = '#ff9ae8'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, -520, 18, 24, 0, 0, TAU); c.stroke(); c.restore();
  c.restore();
  if (!o.hit) glitchBars(c, x, y - 300 * s, 380 * s, 600 * s, t, 0.2);
}
// Number Gate: centre (x,y). o {t, open 0..1 (glowing swirl), sealed 0..1, num}
function drawGateDoor(c, x, y, s, o = {}) {
  const t = o.t || 0, sealed = o.sealed || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  const hex = r => { const p = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; p.push([Math.cos(a) * r, Math.sin(a) * r]); } return p; };
  poly(c, hex(300)); fillStroke(c, '#4b4270', 10);
  poly(c, hex(250));
  const g = c.createRadialGradient(0, 0, 10, 0, 0, 250);
  if (sealed > 0.5) { g.addColorStop(0, '#ffffff'); g.addColorStop(0.4, '#7ff0ff'); g.addColorStop(1, '#1d4f8a'); }
  else { g.addColorStop(0, '#ffd6f7'); g.addColorStop(0.35, '#ff4fd8'); g.addColorStop(1, '#2a0a45'); }
  fillStroke(c, g, 8);
  // swirl
  c.save(); poly(c, hex(250)); c.clip();
  c.strokeStyle = sealed > 0.5 ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.35)'; c.lineWidth = 8;
  for (let k = 0; k < 5; k++) { c.beginPath(); for (let a = 0; a < 12; a += 0.2) { const r = a * 22, an = a + t * (sealed > 0.5 ? 0.3 : 1.5) + k * TAU / 5; a ? c.lineTo(Math.cos(an) * r, Math.sin(an) * r) : c.moveTo(0, 0); } c.stroke(); }
  c.restore();
  // 7 slots around
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + i / 7 * TAU; c.beginPath(); c.arc(Math.cos(a) * 276, Math.sin(a) * 276, 14, 0, TAU); fillStroke(c, i < (o.lit ?? 0) ? '#7ff0ff' : '#1a1438', 4); }
  if (o.num != null) titleText(c, String(o.num), 0, 8, 190 * (0.6 + sealed * 0.4), sealed > 0.5 ? '#ffffff' : '#ffd6f7', { stroke: sealed > 0.5 ? '#1d4f8a' : '#3a0a50' });
  c.restore();
}
// gate tracker: 7 diamonds, n sealed
function drawTracker(c, x, y, s, n, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(10,8,32,.8)'; rrect(c, -250, -50, 500, 100, 50); c.fill();
  for (let i = 0; i < 7; i++) { const px = -195 + i * 65; c.save(); c.translate(px, 0); c.rotate(Math.PI / 4); c.beginPath(); c.rect(-18, -18, 36, 36); fillStroke(c, i < n ? '#7ff0ff' : '#2a2050', 4, i < n ? '#fff' : '#5a4a8a'); c.restore(); if (i < n) sparkle(c, px, -2, 0.4 + Math.sin(t * 5 + i) * 0.15); }
  c.restore();
}

// ---------------------------------------------------------------- places
BG.class = (c) => blit(c, cached('class', 0, 0, W, H, x => {
  x.fillStyle = '#f3ecd9'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#e6dcc2'; x.fillRect(0, 600, W, 300);
  x.fillStyle = '#b5946a'; x.fillRect(0, 640, W, 260);
  x.strokeStyle = '#9c7d55'; x.lineWidth = 3; for (let k = 0; k < W; k += 110) { x.beginPath(); x.moveTo(k, 640); x.lineTo(k - 60, 900); x.stroke(); }
  // windows
  for (const wx of [40, 300]) { const g = x.createLinearGradient(0, 120, 0, 520); g.addColorStop(0, '#6ec8ff'); g.addColorStop(1, '#d8f1ff'); x.fillStyle = g; x.fillRect(wx, 120, 220, 400); cloud(x, wx + 110, 220, 0.6); x.strokeStyle = '#fff'; x.lineWidth = 14; x.strokeRect(wx, 120, 220, 400); x.beginPath(); x.moveTo(wx + 110, 120); x.lineTo(wx + 110, 520); x.moveTo(wx, 320); x.lineTo(wx + 220, 320); x.stroke(); }
  // whiteboard
  x.fillStyle = '#6d6478'; x.fillRect(590, 110, 760, 420); x.fillStyle = '#fbfbff'; x.fillRect(605, 125, 730, 390);
  x.fillStyle = '#c9c2d6'; x.fillRect(600, 525, 750, 16);
  // posters
  const pc = [['#ff7a1a', '×'], ['#2f6fe0', '÷'], ['#13a89e', '+']];
  pc.forEach(([col, sym], i) => { x.fillStyle = col; x.fillRect(1400, 130 + i * 150, 150, 120); titleText(x, sym, 1475, 192 + i * 150, 80, '#fff'); });
  // clock (blank: numbers are back after ep1 though)
  x.beginPath(); x.arc(970, 60, 38, 0, TAU); fillStroke(x, '#fff', 5);
  x.fillStyle = INK; x.font = `16px ${FONT_TITLE}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, q]) => { const a = q * Math.PI / 2 - Math.PI / 2; x.fillText(n, 970 + Math.cos(a) * 26, 61 + Math.sin(a) * 26); });
  x.strokeStyle = INK; x.lineCap = 'round'; x.lineWidth = 4; x.beginPath(); x.moveTo(970, 60); x.lineTo(970 + 14, 60 - 8); x.moveTo(970, 60); x.lineTo(970 - 4, 60 - 22); x.stroke();
}));
BG.market = (c) => blit(c, cached('market', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#fff1d6'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  cloud(x, 250, 110, 0.9); cloud(x, 1350, 80, 1.1);
  // clock tower
  x.fillStyle = '#c98f5a'; x.fillRect(690, 60, 220, 520); x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(690, 60, 220, 520);
  poly(x, [[670, 60], [800, -60], [930, 60]]); fillStroke(x, '#8a4e2e', 5);
  x.beginPath(); x.arc(800, 190, 90, 0, TAU); fillStroke(x, '#fff6e0', 8);
  x.strokeStyle = INK; x.lineCap = 'round'; x.lineWidth = 9; x.beginPath(); x.moveTo(800, 190); x.lineTo(800, 128); x.moveTo(800, 190); x.lineTo(842, 212); x.stroke(); x.beginPath(); x.arc(800, 190, 9, 0, TAU); x.fillStyle = INK; x.fill();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; x.lineWidth = i % 3 ? 3 : 6; x.beginPath(); x.moveTo(800 + Math.cos(a) * 72, 190 + Math.sin(a) * 72); x.lineTo(800 + Math.cos(a) * 82, 190 + Math.sin(a) * 82); x.stroke(); }
  x.fillStyle = '#7a4a2a'; for (let k = 0; k < 3; k++) x.fillRect(720 + k * 60, 330, 40, 70);
  // buildings either side
  const cols = ['#f4a261', '#e9c46a', '#e76f51', '#9cc5a1', '#b8a1e3'];
  const r = rng(201);
  for (const [x0, x1] of [[-20, 690], [910, 1620]]) { let xx = x0; while (xx < x1) { const w = 140 + r() * 80, h = 260 + r() * 160; x.fillStyle = cols[(r() * cols.length) | 0]; x.fillRect(xx, 560 - h, Math.min(w, x1 - xx), h); x.strokeStyle = 'rgba(29,20,48,.5)'; x.lineWidth = 3; x.strokeRect(xx, 560 - h, Math.min(w, x1 - xx), h); x.fillStyle = '#8fd0ff'; for (let wy = 560 - h + 30; wy < 480; wy += 70) for (let wx = xx + 20; wx < xx + w - 50 && wx < x1 - 40; wx += 60) x.fillRect(wx, wy, 34, 40); xx += w + 4; } }
  // cobbles
  x.fillStyle = '#cdbfa6'; x.fillRect(0, 560, W, 340);
  x.fillStyle = '#b9aa8e'; for (let yy = 580; yy < 900; yy += 40) for (let xx = (yy / 40 % 2) * 30; xx < W; xx += 60) { rrect(x, xx, yy, 52, 32, 10); x.fill(); }
  // stalls
  const aw = [['#ff595e', '#fff'], ['#1982c4', '#fff'], ['#8ac926', '#fff'], ['#ffca3a', '#fff'], ['#6a4c93', '#fff']];
  for (let i = 0; i < 5; i++) {
    const sx = 40 + i * 320 + (i >= 2 ? 20 : 0); if (i === 2) continue;
    x.fillStyle = '#8a5a35'; x.fillRect(sx + 10, 480, 12, 160); x.fillRect(sx + 238, 480, 12, 160);
    for (let k = 0; k < 260; k += 26) { x.fillStyle = (k / 26) % 2 ? aw[i][1] : aw[i][0]; x.fillRect(sx + k, 440, 26, 50); }
    x.strokeStyle = INK; x.lineWidth = 4; x.strokeRect(sx, 440, 260, 50);
    x.fillStyle = '#c08552'; x.fillRect(sx, 590, 260, 60); x.strokeRect(sx, 590, 260, 60);
    for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(sx + 30 + k * 50, 580, 18, 0, TAU); fillStroke(x, ['#ff595e', '#ffca3a', '#8ac926', '#ff924c', '#c0c0d0'][k], 3); }
    // blank price tags
    for (let k = 0; k < 3; k++) { x.fillStyle = '#fff'; x.fillRect(sx + 30 + k * 80, 605, 50, 30); x.strokeStyle = '#555'; x.lineWidth = 2; x.strokeRect(sx + 30 + k * 80, 605, 50, 30); }
  }
}));
BG.tower = (c, t) => {
  blit(c, cached('tower', 0, 0, W, H, x => {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2414'); g.addColorStop(1, '#1a0f08'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,200,120,.12)'; x.lineWidth = 3; for (let k = 0; k < W; k += 90) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, H); x.stroke(); }
    x.fillStyle = '#2a1a0e'; x.fillRect(0, 720, W, 180); x.fillStyle = '#4a2f1a'; x.fillRect(0, 720, W, 14);
    // back of the clock face (a round window)
    x.beginPath(); x.arc(800, 260, 200, 0, TAU); x.fillStyle = 'rgba(255,240,200,.5)'; x.fill(); x.lineWidth = 16; x.strokeStyle = '#7a4a2a'; x.stroke();
  }));
  const T = t || 0;
  drawGear(c, 160, 220, 150, 18, T * 0.3, '#8c6a3c'); drawGear(c, 390, 120, 90, 12, -T * 0.5, '#a07a44');
  drawGear(c, 1430, 250, 170, 20, -T * 0.25, '#8c6a3c'); drawGear(c, 1200, 110, 80, 10, T * 0.55, '#a07a44');
  drawGear(c, 1350, 620, 110, 14, T * 0.4, '#6e5230'); drawGear(c, 220, 640, 100, 12, -T * 0.45, '#6e5230');
};
BG.lair = (c, t) => {
  blit(c, cached('lair', 0, 0, W, H, x => {
    const g = x.createRadialGradient(800, 350, 50, 800, 400, 1000); g.addColorStop(0, '#2a1046'); g.addColorStop(1, '#05020c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    // great round window with moon
    x.beginPath(); x.arc(800, 300, 260, 0, TAU); x.fillStyle = '#0a0d2e'; x.fill();
    const r = rng(301); for (let i = 0; i < 60; i++) { x.fillStyle = 'rgba(255,255,255,.8)'; x.fillRect(560 + r() * 480, 60 + r() * 480, 2, 2); }
    x.fillStyle = '#fff4dc'; x.beginPath(); x.arc(900, 220, 60, 0, TAU); x.fill();
    x.lineWidth = 26; x.strokeStyle = '#3a1c63'; x.beginPath(); x.arc(800, 300, 260, 0, TAU); x.stroke();
    x.lineWidth = 10; x.strokeStyle = '#b45cff'; x.beginPath(); x.arc(800, 300, 240, 0, TAU); x.stroke();
    // floor
    x.fillStyle = '#0d0618'; x.fillRect(0, 700, W, 200);
    x.strokeStyle = 'rgba(180,92,255,.25)'; x.lineWidth = 3; for (let k = -10; k <= 10; k++) { x.beginPath(); x.moveTo(800 + k * 50, 700); x.lineTo(800 + k * 200, 900); x.stroke(); }
    // monitors
    for (const [mx, my] of [[150, 160], [150, 400], [1290, 160], [1290, 400]]) { rrect(x, mx, my, 220, 150, 12); fillStroke(x, '#120a24', 6, '#3a1c63'); }
  }));
  // monitor content: Aurora Bay skyline and a pulsing zero
  for (const [mx, my, k] of [[150, 160, 0], [150, 400, 1], [1290, 160, 2], [1290, 400, 3]]) {
    c.save(); rrect(c, mx + 8, my + 8, 204, 134, 8); c.clip();
    c.fillStyle = '#1a0b30'; c.fillRect(mx, my, 220, 150);
    c.fillStyle = 'rgba(255,79,216,.6)'; for (let i = 0; i < 8; i++) c.fillRect(mx + 10 + i * 26, my + 150 - 30 - ((i * 37 + k * 11) % 60), 20, 120);
    c.globalAlpha = 0.5 + Math.sin((t || 0) * 3 + k) * 0.3; titleText(c, '0', mx + 110, my + 70, 70, '#ff9ae8', { stroke: '#3a0a50' }); c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,255,255,.08)'; for (let y = my; y < my + 150; y += 6) c.fillRect(mx, y, 220, 2);
    c.restore();
  }
};
BG.park = (c) => blit(c, cached('park', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#9fd8ff'); g.addColorStop(1, '#eaf7ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  cloud(x, 300, 120, 1); cloud(x, 1250, 160, 0.8);
  const far = skyline(x, 401, 520, 120, 260, '#b6cde8', null); windows(x, far, 402, ['#d8e8fa'], 0.4);
  x.fillStyle = '#7cc47f'; x.fillRect(0, 520, W, 380);
  for (const [tx, ty, s] of [[120, 560, 1.2], [1450, 570, 1.1], [330, 540, 0.8], [1250, 545, 0.85]]) { x.fillStyle = '#7a5230'; x.fillRect(tx - 14 * s, ty - 60 * s, 28 * s, 160 * s); x.fillStyle = '#3f9b54'; for (const [a, b, r] of [[0, -150, 90], [-70, -100, 70], [70, -100, 70]]) { x.beginPath(); x.arc(tx + a * s, ty + b * s, r * s, 0, TAU); x.fill(); } }
  x.fillStyle = '#e8dcc0'; x.beginPath(); x.ellipse(800, 760, 700, 120, 0, 0, TAU); x.fill();
}));
