'use strict';
// Prism Code art for Episode 8 (The Code Breakers Split): lighthouse, caves, Shade the shadow creature, shadow science.
CH.shade = { name: 'Shade', tag: '#6a5a9a' };
OFFSCREEN.add('shade');

// ---------------------------------------------------------------- places
BG.lighthouse = (c) => blit(c, cached('lighthouse', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#1d1a4a'); g.addColorStop(0.6, '#6a3a7a'); g.addColorStop(1, '#ff8a5c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(801); x.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { x.globalAlpha = r() * 0.8; x.fillRect(r() * W, r() * 320, 3, 3); } x.globalAlpha = 1;
  // sea
  x.fillStyle = '#24305a'; x.fillRect(0, 600, W, 300);
  x.strokeStyle = 'rgba(255,170,120,.4)'; x.lineWidth = 4; for (let i = 0; i < 12; i++) { const wx = (i * 173) % 1500, wy = 640 + (i * 37) % 200; x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + 90, wy); x.stroke(); }
  // cliff
  x.fillStyle = '#3a3048'; poly(x, [[700, 900], [760, 640], [880, 600], [1100, 590], [1300, 620], [1480, 700], [1600, 700], [1600, 900]]); x.fill();
  x.fillStyle = '#4a7a4a'; poly(x, [[760, 640], [880, 600], [1100, 590], [1300, 620], [1300, 640], [1100, 612], [880, 622]]); x.fill();
  // lighthouse
  x.fillStyle = '#f4f0ea'; poly(x, [[1020, 600], [1050, 220], [1150, 220], [1180, 600]]); x.fill();
  x.fillStyle = '#e64980'; for (const [a, b] of [[300, 360], [440, 500]]) { const wa = 1050 - (a - 220) * 0.08, wb = 1050 - (b - 220) * 0.08; poly(x, [[wa, a], [2200 - wa, a], [2200 - wb, b], [wb, b]]); x.fill(); }
  x.fillStyle = '#2a2a3a'; x.fillRect(1030, 205, 140, 20); x.fillRect(1060, 140, 80, 70);
  x.fillStyle = '#ffe9a8'; x.fillRect(1070, 150, 60, 50);
  x.fillStyle = '#2a2a3a'; poly(x, [[1050, 140], [1100, 100], [1150, 140]]); x.fill();
  x.fillStyle = '#2a2a3a'; rrect(x, 1080, 520, 40, 80, 18); x.fill();
}));

BG.lamproom = (c) => blit(c, cached('lamproom', 0, 0, W, H, x => {
  x.fillStyle = '#141228'; x.fillRect(0, 0, W, H);
  // windows all round
  for (let i = 0; i < 6; i++) { x.fillStyle = '#2a3a6a'; x.fillRect(80 + i * 250, 120, 210, 380); x.strokeStyle = '#4a4a5a'; x.lineWidth = 14; x.strokeRect(80 + i * 250, 120, 210, 380); }
  const r = rng(802); x.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { x.globalAlpha = r() * 0.7; x.fillRect(80 + r() * 1440, 130 + r() * 360, 3, 3); } x.globalAlpha = 1;
  // floor and railing
  x.fillStyle = '#3a3448'; x.fillRect(0, 640, W, 260);
  x.strokeStyle = '#5a5468'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 560); x.lineTo(W, 560); x.stroke();
  for (let i = 0; i < 20; i++) { x.beginPath(); x.moveTo(i * 85, 560); x.lineTo(i * 85, 640); x.stroke(); }
  // the big lamp base
  x.fillStyle = '#5a5468'; rrect(x, 700, 520, 200, 140, 10); x.fill();
}));

BG.caves = (c) => blit(c, cached('caves', 0, 0, W, H, x => {
  x.fillStyle = '#1a1420'; x.fillRect(0, 0, W, H);
  const rr = rng(803);
  for (let i = 0; i < 30; i++) { x.fillStyle = ['#2a2230', '#342a3a', '#241c2a'][i % 3]; x.beginPath(); x.ellipse(rr() * W, rr() * 600, 80 + rr() * 160, 60 + rr() * 120, rr(), 0, TAU); x.fill(); }
  // stalactites
  x.fillStyle = '#3a3042'; for (let i = 0; i < 16; i++) { const sx = i * 105 + rr() * 40, h = 60 + rr() * 120; poly(x, [[sx - 26, 0], [sx + 26, 0], [sx, h]]); x.fill(); }
  // floor
  x.fillStyle = '#2e2636'; poly(x, [[0, 680], [300, 650], [700, 670], [1100, 650], [1600, 680], [1600, 900], [0, 900]]); x.fill();
  // glowing crystals
  for (let i = 0; i < 8; i++) { const cx = 80 + i * 200 + rr() * 60, cy = 660 + rr() * 30; x.fillStyle = 'rgba(122,255,220,.6)'; poly(x, [[cx, cy], [cx + 14, cy - 50], [cx + 28, cy]]); x.fill(); }
}));

// ---------------------------------------------------------------- Shade the shadow creature
function drawShade(c, x, y, s, t, o = {}) {
  const fade = o.fade ?? 1; if (fade <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = fade;
  // wispy body
  c.fillStyle = '#0a0812';
  c.beginPath(); c.moveTo(-160, 0);
  for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, rr = 180 + Math.sin(t * 3 + i * 1.7) * 24; c.lineTo(Math.cos(a) * rr, -200 + Math.sin(a) * rr * 1.1); }
  c.lineTo(160, 0);
  for (let i = 0; i <= 8; i++) { const px = 160 - i * 40; c.lineTo(px, 30 + Math.sin(t * 6 + i) * 22 + (i % 2) * 30); }
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,140,255,.35)'; c.lineWidth = 8; c.stroke();
  // eyes
  const blink = Math.sin(t * 1.3) > 0.97 ? 0.15 : 1;
  for (const sd of [-1, 1]) { c.save(); c.translate(sd * 55, -230); c.scale(1, blink); c.beginPath(); c.ellipse(0, 0, 30, 18, sd * 0.25, 0, TAU); c.fillStyle = o.scared ? '#ffd23f' : '#fff'; c.fill(); c.restore(); }
  // grin
  if (!o.scared) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(0, -170, 50, 0.2, Math.PI - 0.2); c.stroke(); }
  else { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -160, 20, 28, 0, 0, TAU); c.fill(); }
  c.restore();
}

// a light (torch or lamp) with a cone towards angle a
function lightCone(c, x, y, a, len, spread, col = 'rgba(255,240,170,', k = 1) {
  c.save(); c.translate(x, y); c.rotate(a);
  const g = c.createLinearGradient(0, 0, len, 0); g.addColorStop(0, col + (0.55 * k) + ')'); g.addColorStop(1, col + '0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(len, -len * spread); c.lineTo(len, len * spread); c.closePath(); c.fill();
  c.restore();
}
function drawTorch(c, x, y, s, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
  rrect(c, -70, -16, 80, 32, 8); fillStroke(c, '#ff7a1a', 4); rrect(c, 10, -24, 30, 48, 6); fillStroke(c, '#ddd', 4);
  c.restore();
}

// shadow science: a lamp, an object and its shadow on a wall. lamp at (lx, ly), object at ox, wall at wx
function shadowDemo(c, lx, ly, ox, oy, oh, wx, o = {}) {
  c.save();
  // wall
  c.fillStyle = '#e8e0d0'; c.fillRect(wx, 160, 40, 560); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(wx, 160, 40, 560);
  // light rays past the top and bottom of the object
  const top = oy - oh, k1 = (wx - lx) / (ox - lx);
  const sy1 = ly + (top - ly) * k1, sy2 = ly + (oy - ly) * k1;
  c.fillStyle = 'rgba(255,240,170,.25)'; c.beginPath(); c.moveTo(lx, ly); c.lineTo(wx, 160); c.lineTo(wx, 720); c.closePath(); c.fill();
  c.fillStyle = 'rgba(10,8,18,.85)'; c.beginPath(); c.moveTo(ox + 30, top); c.lineTo(wx, clamp(sy1, 160, 720)); c.lineTo(wx, clamp(sy2, 160, 720)); c.lineTo(ox + 30, oy); c.closePath(); c.fill();
  c.fillStyle = '#0a0812'; c.fillRect(wx - 6, clamp(sy1, 160, 720), 12, clamp(sy2, 160, 720) - clamp(sy1, 160, 720));
  // object (a little figure)
  c.fillStyle = o.objCol || '#ff7a1a'; rrect(c, ox - 30, top + 50, 60, oh - 50, 12); c.fill(); c.beginPath(); c.arc(ox, top + 28, 28, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  // lamp
  c.beginPath(); c.arc(lx, ly, 34, 0, TAU); fillStroke(c, '#fff6c8', 5);
  c.restore();
}

// a stick and its shadow under a sun that is high or low
function sunStick(c, x, y, sunA, t, o = {}) {
  // sunA: 0 = on the horizon to the left, PI/2 = overhead
  c.save();
  c.fillStyle = '#7cc47f'; c.fillRect(x - 380, y, 760, 20);
  const sx = x - Math.cos(sunA) * 340, sy = y - Math.sin(sunA) * 340;
  const sg = c.createRadialGradient(sx, sy, 6, sx, sy, 70); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.5, '#ffd23f'); sg.addColorStop(1, 'rgba(255,200,60,0)'); c.fillStyle = sg; c.beginPath(); c.arc(sx, sy, 70, 0, TAU); c.fill();
  const len = Math.min(360, 160 / Math.tan(Math.max(0.2, sunA)));
  c.fillStyle = 'rgba(10,8,18,.8)'; c.beginPath(); c.ellipse(x + len / 2, y + 6, len / 2 + 6, 10, 0, 0, TAU); c.fill();
  c.strokeStyle = '#8a5a30'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 160); c.stroke();
  if (o.label) titleText(c, o.label, x, y + 70, 40, '#fff');
  c.restore();
}

// four coloured tunnel mouths in the caves
const PATHS = [['red', '#e64980'], ['blue', '#2f8cff'], ['green', '#3ddc5a'], ['yellow', '#ffd23f']];
function cavePaths(c, x, y, t, o = {}) {
  PATHS.forEach(([n, col], i) => {
    const px = x + i * 300;
    c.fillStyle = '#0a0810'; c.beginPath(); c.moveTo(px - 100, y); c.lineTo(px - 100, y - 160); c.arc(px, y - 160, 100, Math.PI, 0); c.lineTo(px + 100, y); c.closePath(); c.fill();
    c.strokeStyle = col; c.lineWidth = 16; c.stroke();
    if (o.pick === i) { c.save(); c.globalAlpha = 0.4 + Math.sin(t * 6) * 0.3; c.fillStyle = col; c.fill(); c.restore(); }
    titleText(c, n, px, y + 50, 44, col);
  });
}

// the fake gate: a cardboard copy of a gate door with a peeling corner
function fakeGate(c, x, y, s, t, peel = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  drawGateDoor(c, 0, 0, 1, { t, num: 7 });
  if (peel > 0) {
    c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(260 - peel * 200, 150); c.lineTo(260, 150 - peel * 200); c.lineTo(260, 150); c.closePath(); c.fill();
    c.strokeStyle = '#8a6030'; c.lineWidth = 4; c.stroke();
    c.fillStyle = '#a07a50'; c.font = `40px ${FONT_TITLE}`; c.textAlign = 'center'; if (peel > 0.6) c.fillText('cardboard!', 150, 220);
  }
  c.restore();
}
