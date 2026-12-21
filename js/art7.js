'use strict';
// Prism Code art for Episode 7 (Tetra's Secret): solar tower, tower top, sky library memory, the Number Keeper, space props.

CH.numkeeper = { name: 'The Number Keeper', tag: '#ffdf8a' };
OFFSCREEN.add('numkeeper');

// ---------------------------------------------------------------- places
BG.solar = (c) => blit(c, cached('solar', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#5fb8ff'); g.addColorStop(1, '#dff3ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#fff6c8'; x.beginPath(); x.arc(1350, 140, 70, 0, TAU); x.fill();
  cloud(x, 260, 160, 0.9); cloud(x, 980, 110, 0.7);
  const far = skyline(x, 711, 600, 60, 180, '#a9c6e6', null); windows(x, far, 712, ['#d8e8fa'], 0.4);
  // the tower
  x.fillStyle = '#e8eef6'; poly(x, [[730, 620], [760, 150], [840, 150], [870, 620]]); x.fill();
  x.strokeStyle = '#b8c4d4'; x.lineWidth = 4; for (let i = 0; i < 9; i++) { const yy = 200 + i * 48; x.beginPath(); x.moveTo(758 - i * 3, yy); x.lineTo(842 + i * 3, yy); x.stroke(); }
  x.fillStyle = '#ffd23f'; rrect(x, 735, 90, 130, 80, 12); x.fill(); x.strokeStyle = INK; x.lineWidth = 5; x.stroke();
  x.fillStyle = '#fff'; x.font = `30px ${FONT_TITLE}`; x.textAlign = 'center'; x.fillText('347 m', 800, 140);
  // ground and mirror field
  x.fillStyle = '#c8b88a'; x.fillRect(0, 600, W, 300);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) {
    const mx = 60 + i * 135 + (r % 2) * 60, my = 640 + r * 62, sc = 0.6 + r * 0.15;
    if (Math.abs(mx - 800) < 110 && r < 2) continue;
    x.save(); x.translate(mx, my); x.scale(sc, sc);
    x.fillStyle = '#556'; x.fillRect(-4, 0, 8, 40);
    x.save(); x.rotate(mx < 800 ? 0.25 : -0.25); rrect(x, -50, -30, 100, 34, 4); x.fillStyle = '#8fd4ff'; x.fill(); x.strokeStyle = INK; x.lineWidth = 4; x.stroke(); x.fillStyle = 'rgba(255,255,255,.6)'; x.fillRect(-40, -26, 30, 6); x.restore();
    x.restore();
  }
}));

BG.towertop = (c) => blit(c, cached('towertop', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#2f6fe0'); g.addColorStop(1, '#bfe6ff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  cloud(x, 220, 560, 1.2); cloud(x, 1380, 600, 1); cloud(x, 700, 640, 0.9);
  const sg = x.createRadialGradient(1300, 150, 20, 1300, 150, 200); sg.addColorStop(0, '#fffbe0'); sg.addColorStop(0.35, '#ffe14d'); sg.addColorStop(1, 'rgba(255,200,60,0)'); x.fillStyle = sg; x.beginPath(); x.arc(1300, 150, 200, 0, TAU); x.fill();
  // deck
  x.fillStyle = '#dfe6ee'; x.fillRect(0, 700, W, 200);
  x.fillStyle = '#b8c4d4'; x.fillRect(0, 700, W, 18);
  x.strokeStyle = '#c8d2de'; x.lineWidth = 3; for (let i = 0; i < 20; i++) { x.beginPath(); x.moveTo(i * 90, 718); x.lineTo(i * 90 - 60, 900); x.stroke(); }
  // railing
  x.strokeStyle = '#8a94a6'; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 620); x.lineTo(W, 620); x.stroke();
  for (let i = 0; i < 17; i++) { x.beginPath(); x.moveTo(i * 100, 620); x.lineTo(i * 100, 700); x.stroke(); }
}));

BG.library = (c) => blit(c, cached('library', 0, 0, W, H, x => {
  x.fillStyle = '#2a2050'; x.fillRect(0, 0, W, H);
  // big round window with clouds
  x.fillStyle = '#9fd8ff'; x.beginPath(); x.arc(800, 330, 230, 0, TAU); x.fill();
  cloud(x, 720, 380, 0.7); cloud(x, 900, 300, 0.5);
  x.strokeStyle = '#d4af37'; x.lineWidth = 18; x.beginPath(); x.arc(800, 330, 230, 0, TAU); x.stroke();
  x.lineWidth = 8; x.beginPath(); x.moveTo(570, 330); x.lineTo(1030, 330); x.moveTo(800, 100); x.lineTo(800, 560); x.stroke();
  // shelves both sides
  for (const sx of [0, 1180]) {
    x.fillStyle = '#4a2a12'; x.fillRect(sx + 20, 60, 380, 760);
    for (let r = 0; r < 6; r++) {
      x.fillStyle = '#2a1608'; x.fillRect(sx + 34, 80 + r * 124, 352, 108);
      const rr = rng(700 + r + sx); let bx = sx + 40;
      while (bx < sx + 370) { const bw = 14 + rr() * 20, bh = 70 + rr() * 34; x.fillStyle = ['#e64980', '#2f8cff', '#ffd23f', '#3ddc5a', '#ff7a1a', '#a23bff', '#38d9ff'][Math.floor(rr() * 7)]; x.fillRect(bx, 186 + r * 124 - bh, bw, bh); bx += bw + 3; }
    }
  }
  // floor
  x.fillStyle = '#3a2a6a'; x.fillRect(0, 760, W, 140);
  x.strokeStyle = '#d4af37'; x.lineWidth = 4; x.beginPath(); x.ellipse(800, 830, 360, 50, 0, 0, TAU); x.stroke();
  // floating numbers
  x.fillStyle = 'rgba(255,223,138,.5)'; x.font = `48px ${FONT_TITLE}`; x.textAlign = 'center';
  [[500, 200, '7'], [1100, 180, '3'], [470, 520, '1'], [1120, 540, '9'], [640, 640, '4'], [960, 660, '2']].forEach(([a, b, d]) => x.fillText(d, a, b));
}));

// ---------------------------------------------------------------- characters and props
// the Number Keeper, seen in Tetra's memory: a gentle robed figure in gold light, face always in shadow
function drawKeeper(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s);
  const gl = c.createRadialGradient(0, -380, 20, 0, -380, 380); gl.addColorStop(0, 'rgba(255,223,138,.5)'); gl.addColorStop(1, 'rgba(255,223,138,0)'); c.fillStyle = gl; c.beginPath(); c.arc(0, -380, 380, 0, TAU); c.fill();
  // robe
  c.beginPath(); c.moveTo(0, -560); c.bezierCurveTo(90, -560, 110, -460, 120, -360); c.lineTo(170, 0); c.lineTo(-170, 0); c.lineTo(-120, -360); c.bezierCurveTo(-110, -460, -90, -560, 0, -560); c.closePath(); fillStroke(c, '#5a4aa0', 7);
  c.strokeStyle = '#ffdf8a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -470); c.lineTo(0, -10); c.stroke();
  // hood and shadowed face
  c.beginPath(); c.ellipse(0, -580, 80, 95, 0, 0, TAU); fillStroke(c, '#4a3a90', 7);
  c.beginPath(); c.ellipse(0, -565, 52, 64, 0, 0, TAU); c.fillStyle = '#1a1430'; c.fill();
  c.fillStyle = 'rgba(255,223,138,.8)'; c.beginPath(); c.arc(-18, -570, 5, 0, TAU); c.arc(18, -570, 5, 0, TAU); c.fill();
  // arms holding something (o.hold: 'tetra' | 'crystal')
  c.strokeStyle = INK; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(-100, -420); c.lineTo(-60, -300); c.lineTo(0, -290); c.moveTo(100, -420); c.lineTo(60, -300); c.lineTo(0, -290); c.stroke();
  c.strokeStyle = '#5a4aa0'; c.lineWidth = 24; c.stroke();
  c.restore();
}

// a stream of glowing pixel crumbs (the Glitchling trail), labelled with place-value digits
function pixelCrumb(c, x, y, s, t, label) {
  c.save(); c.translate(x, y + Math.sin(t * 3 + x) * 4); c.scale(s, s);
  c.fillStyle = '#ff4fd8'; c.fillRect(-26, -26, 52, 52); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(-26, -26, 52, 52);
  c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-20, -20, 14, 14);
  if (label) titleText(c, label, 0, 70, 34, '#fff');
  c.restore();
}

// place value chart. cols: [[label, digit], ...]
function pvChart(c, x, y, cols, o = {}) {
  const cw = o.cw || 230, n = cols.length, x0 = x - cw * n / 2;
  c.save();
  cols.forEach(([lab, d, col], i) => {
    const cx = x0 + i * cw;
    rrect(c, cx + 8, y, cw - 16, 70, 14); fillStroke(c, col || ['#e64980', '#2f8cff', '#ffd23f', '#3ddc5a', '#a23bff'][i % 5], 5);
    titleText(c, lab, cx + cw / 2, y + 36, 38, '#fff');
    rrect(c, cx + 8, y + 82, cw - 16, 140, 14); fillStroke(c, '#fff', 5);
    if (d !== '' && d != null) titleText(c, String(d), cx + cw / 2, y + 152, 100, INK, { stroke: '#fff' });
  });
  c.restore();
}

// Sun on the left, spinning Earth with a day and a night side, and a little person who goes round
function drawDayNight(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  // sun and rays
  const sg = c.createRadialGradient(-520, 0, 20, -520, 0, 200); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.5, '#ffd23f'); sg.addColorStop(1, 'rgba(255,160,40,0)'); c.fillStyle = sg; c.beginPath(); c.arc(-520, 0, 200, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(255,210,63,.5)'; c.lineWidth = 6; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-380, i * 50); c.lineTo(-180, i * 50); c.stroke(); }
  // earth
  c.beginPath(); c.arc(0, 0, 160, 0, TAU); fillStroke(c, '#2f8cff', 6);
  c.save(); c.beginPath(); c.arc(0, 0, 160, 0, TAU); c.clip();
  const spin = o.spin ?? t * 0.8;
  c.fillStyle = '#3ddc5a'; for (const [a, r, rr] of [[0, 80, 50], [1.8, 90, 40], [3.6, 70, 60], [5, 100, 34]]) { const aa = a + spin; c.beginPath(); c.arc(Math.cos(aa) * r, Math.sin(aa) * r * 0.5, rr, 0, TAU); c.fill(); }
  c.fillStyle = 'rgba(10,10,40,.6)'; c.fillRect(0, -170, 180, 340);
  c.restore();
  // little person standing on the surface
  const pa = spin * 1;
  c.save(); c.rotate(pa); c.translate(0, -160); c.fillStyle = '#ff7a1a'; c.beginPath(); c.arc(0, -30, 14, 0, TAU); c.fill(); c.fillRect(-8, -18, 16, 22); c.restore();
  if (o.labels) { titleText(c, 'day', -90, 220, 50, '#ffd23f'); titleText(c, 'night', 90, 220, 50, '#9fb0ff'); }
  c.restore();
}

// the planets in order from the Sun
const PLANETS = [['Mercury', '#b0a090', 14], ['Venus', '#e8c070', 22], ['Earth', '#2f8cff', 23], ['Mars', '#e0603a', 17], ['Jupiter', '#d8a878', 48], ['Saturn', '#e8d090', 40], ['Uranus', '#8fe0e8', 30], ['Neptune', '#3a6ae8', 29]];
function drawPlanets(c, x, y, w, t, o = {}) {
  c.save();
  const sg = c.createRadialGradient(x, y, 10, x, y, 150); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.6, '#ffb020'); sg.addColorStop(1, 'rgba(255,140,30,0)'); c.fillStyle = sg; c.beginPath(); c.arc(x, y, 150, 0, TAU); c.fill();
  PLANETS.forEach(([name, col, r], i) => {
    const px = x + 160 + i * (w - 200) / 7, py = y + Math.sin(t + i) * 6;
    if (o.hide && o.hide.includes(i)) { c.setLineDash([8, 8]); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(px, py, r + 6, 0, TAU); c.stroke(); c.setLineDash([]); titleText(c, '?', px, py, 44, '#ffd23f'); return; }
    if (name === 'Saturn') { c.strokeStyle = '#c8b070'; c.lineWidth = 6; c.beginPath(); c.ellipse(px, py, r * 1.7, r * 0.45, -0.2, 0, TAU); c.stroke(); }
    c.beginPath(); c.arc(px, py, r, 0, TAU); fillStroke(c, col, 4, '#fff');
    if (o.names) { c.save(); c.font = `600 22px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(name, px, py + r + 32); c.restore(); }
    if (o.hi === i) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.arc(px, py, r + 14 + Math.sin(t * 6) * 4, 0, TAU); c.stroke(); }
  });
  c.restore();
}

// a capture net hanging from a Glitchling, with Tetra inside
function tetraNet(c, x, y, s, t, P) {
  c.save(); c.translate(x, y); c.scale(s, s);
  drawTetra(c, 0, 0, 0.6, TET(P, { mood: 'alarm' }));
  c.strokeStyle = '#ff4fd8'; c.lineWidth = 4;
  for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 30, -130); c.quadraticCurveTo(i * 36, 40, i * 18, 130); c.stroke(); }
  for (let j = 0; j < 6; j++) { c.beginPath(); c.ellipse(0, -100 + j * 44, 120 - j * 8, 16, 0, 0, TAU); c.stroke(); }
  c.restore();
}

// a solar mirror on a stand. a = tilt
function solarMirror(c, x, y, s, a, glint = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#556'; c.fillRect(-8, 0, 16, 120);
  c.rotate(a); rrect(c, -110, -60, 220, 70, 8); c.fillStyle = '#8fd4ff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
  c.fillStyle = `rgba(255,255,255,${0.4 + glint * 0.6})`; c.fillRect(-90, -52, 60, 10);
  c.restore();
}
