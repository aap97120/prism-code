'use strict';
// Prism Code art for Episode 6 (Mika's Big Build): workshop, harbour, tunnel, Snapper the crab, bridges, angles, tides.
CH.snapper = { name: 'Snapper', tag: '#ff5a3c' };
OFFSCREEN.add('snapper');

// ---------------------------------------------------------------- places
BG.workshop = (c) => blit(c, cached('workshop', 0, 0, W, H, x => {
  x.fillStyle = '#3a4a6a'; x.fillRect(0, 0, W, H);
  // pegboard
  x.fillStyle = '#c9a874'; x.fillRect(120, 90, 760, 380);
  x.fillStyle = '#a5844f'; for (let i = 0; i < 19; i++) for (let j = 0; j < 9; j++) { x.beginPath(); x.arc(150 + i * 40, 115 + j * 40, 4, 0, TAU); x.fill(); }
  // tools on pegboard
  x.lineCap = 'round';
  const tool = (tx, ty, a, len, col, head) => { x.save(); x.translate(tx, ty); x.rotate(a); x.strokeStyle = INK; x.lineWidth = 18; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, len); x.stroke(); x.strokeStyle = col; x.lineWidth = 12; x.stroke(); if (head) { rrect(x, -34, -16, 68, 30, 8); fillStroke(x, '#8a94a6', 5); } x.restore(); };
  tool(220, 150, 0, 220, '#ff7a1a', 1); tool(340, 140, 0.15, 200, '#2f8cff', 0); tool(470, 150, -0.1, 210, '#3ddc5a', 0);
  x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.arc(620, 240, 70, 0, TAU); x.stroke(); x.strokeStyle = '#ffd23f'; x.lineWidth = 3; x.stroke();
  tool(760, 140, 0.05, 230, '#e64980', 1);
  // blueprint
  x.save(); x.translate(1000, 100); x.rotate(0.02);
  x.fillStyle = '#1f5fb0'; x.fillRect(0, 0, 460, 330); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(14, 14, 432, 302);
  x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 1; for (let i = 0; i < 23; i++) { x.beginPath(); x.moveTo(i * 20, 0); x.lineTo(i * 20, 330); x.stroke(); } for (let j = 0; j < 17; j++) { x.beginPath(); x.moveTo(0, j * 20); x.lineTo(460, j * 20); x.stroke(); }
  x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(60, 240); x.lineTo(400, 240); x.moveTo(60, 240); for (let k = 0; k < 4; k++) { x.lineTo(60 + k * 85 + 42, 150); x.lineTo(60 + (k + 1) * 85, 240); } x.moveTo(102, 150); x.lineTo(357, 150); x.stroke();
  x.fillStyle = '#fff'; x.font = `34px ${FONT_TITLE}`; x.textAlign = 'center'; x.fillText('BRIDGE v1', 230, 70);
  x.restore();
  // window
  x.fillStyle = '#9fd8ff'; x.fillRect(930, 470, 0, 0);
  // workbench
  x.fillStyle = '#2a3550'; x.fillRect(0, 600, W, 300);
  x.fillStyle = '#8a5a30'; x.fillRect(60, 560, 1480, 50); x.fillStyle = '#6a4020'; x.fillRect(60, 600, 1480, 14);
  x.fillStyle = '#4a2a12'; for (const lx of [100, 760, 1480]) x.fillRect(lx, 614, 30, 286);
  // shelf of jars and boxes
  x.fillStyle = '#6a4020'; x.fillRect(80, 500, 360, 14);
  for (let i = 0; i < 5; i++) { rrect(x, 100 + i * 66, 440, 50, 60, 8); fillStroke(x, ['#ffd23f', '#38d9ff', '#ff7a1a', '#3ddc5a', '#e64980'][i], 4); }
}));

BG.harbour = (c) => blit(c, cached('harbour', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, '#5a3a8a'); g.addColorStop(0.55, '#ff8a5c'); g.addColorStop(1, '#ffd08a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(1180, 430, 90, 0, TAU); x.fill();
  const far = skyline(x, 611, 470, 60, 200, '#7a4a7a', null); windows(x, far, 612, ['#ffcf7a'], 0.35);
  // sea
  const s = x.createLinearGradient(0, 470, 0, 900); s.addColorStop(0, '#3a6ab0'); s.addColorStop(1, '#1d3a70'); x.fillStyle = s; x.fillRect(0, 470, W, 430);
  x.strokeStyle = 'rgba(255,220,160,.5)'; x.lineWidth = 4; for (let i = 0; i < 14; i++) { const wx = 900 + (i % 5) * 120 - i * 10, wy = 500 + i * 18; x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + 80, wy); x.stroke(); }
  // boats
  for (const [bx, by, sc, col] of [[260, 560, 1, '#e64980'], [520, 600, 0.8, '#2f8cff'], [1420, 580, 0.9, '#3ddc5a']]) {
    x.save(); x.translate(bx, by); x.scale(sc, sc);
    x.beginPath(); x.moveTo(-90, 0); x.lineTo(90, 0); x.lineTo(60, 40); x.lineTo(-60, 40); x.closePath(); fillStroke(x, col, 5);
    x.strokeStyle = INK; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -150); x.stroke();
    x.beginPath(); x.moveTo(6, -140); x.lineTo(80, -20); x.lineTo(6, -20); x.closePath(); fillStroke(x, '#fff', 4);
    x.restore();
  }
  // stone sea wall with tunnel arch
  x.fillStyle = '#8a8070'; x.fillRect(620, 380, 980, 300);
  x.strokeStyle = '#6a6050'; x.lineWidth = 3; for (let r = 0; r < 6; r++) for (let i = 0; i < 14; i++) { x.strokeRect(620 + i * 72 + (r % 2) * 36, 380 + r * 50, 72, 50); }
  x.fillStyle = '#1a1420'; x.beginPath(); x.moveTo(900, 680); x.lineTo(900, 520); x.arc(1060, 520, 160, Math.PI, 0); x.lineTo(1220, 680); x.closePath(); x.fill();
  x.strokeStyle = '#5a5040'; x.lineWidth = 14; x.beginPath(); x.moveTo(900, 680); x.lineTo(900, 520); x.arc(1060, 520, 160, Math.PI, 0); x.lineTo(1220, 680); x.stroke();
  x.fillStyle = '#ffd23f'; x.font = `40px ${FONT_TITLE}`; x.textAlign = 'center'; x.fillText('OLD TUNNEL', 1060, 340);
  // pier
  x.fillStyle = '#8a5a30'; x.fillRect(0, 680, W, 50); x.fillStyle = '#6a4020'; x.fillRect(0, 724, W, 16);
  for (let i = 0; i < 12; i++) x.fillRect(40 + i * 140, 740, 24, 160);
  x.fillStyle = '#a5744a'; x.fillRect(0, 730, W, 170);
  x.strokeStyle = '#7a5230'; x.lineWidth = 3; for (let i = 0; i < 30; i++) { x.beginPath(); x.moveTo(i * 60, 730); x.lineTo(i * 60, 900); x.stroke(); }
}));

BG.tunnel = (c) => blit(c, cached('tunnel', 0, 0, W, H, x => {
  x.fillStyle = '#231a28'; x.fillRect(0, 0, W, H);
  // brick arch rings receding
  for (let k = 0; k < 5; k++) {
    const s = 1 - k * 0.17, cx = 800, cy = 520;
    x.strokeStyle = ['#6a5048', '#5a4040', '#4a3438', '#3a2a30', '#2a2028'][k]; x.lineWidth = 60 * s;
    x.beginPath(); x.moveTo(cx - 760 * s, cy + 400 * s); x.lineTo(cx - 760 * s, cy - 120 * s); x.arc(cx, cy - 120 * s, 760 * s, Math.PI, 0); x.lineTo(cx + 760 * s, cy + 400 * s); x.stroke();
  }
  // brick lines on the near ring
  x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 3; for (let a = 0; a < 24; a++) { const ang = Math.PI + a / 24 * Math.PI; x.beginPath(); x.moveTo(800 + Math.cos(ang) * 730, 400 + Math.sin(ang) * 730); x.lineTo(800 + Math.cos(ang) * 790, 400 + Math.sin(ang) * 790); x.stroke(); }
  // far end glow (the gate chamber)
  const g = x.createRadialGradient(800, 450, 10, 800, 450, 200); g.addColorStop(0, 'rgba(120,255,220,.55)'); g.addColorStop(1, 'rgba(120,255,220,0)'); x.fillStyle = g; x.fillRect(500, 200, 600, 500);
  // lamps
  for (const [lx, ly] of [[200, 300], [1400, 300], [420, 360], [1180, 360]]) { x.fillStyle = '#ffd23f'; x.beginPath(); x.arc(lx, ly, 16, 0, TAU); x.fill(); const lg = x.createRadialGradient(lx, ly, 4, lx, ly, 120); lg.addColorStop(0, 'rgba(255,210,63,.35)'); lg.addColorStop(1, 'rgba(255,210,63,0)'); x.fillStyle = lg; x.fillRect(lx - 120, ly - 120, 240, 240); }
  // channel floor (dark, water drawn on top)
  x.fillStyle = '#120c18'; x.fillRect(0, 680, W, 220);
  // walkways left and right with broken ends (gap between 560 and 1040)
  x.fillStyle = '#7a7068'; x.beginPath(); x.moveTo(0, 640); x.lineTo(560, 640); x.lineTo(540, 665); x.lineTo(565, 690); x.lineTo(0, 690); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(1600, 640); x.lineTo(1040, 640); x.lineTo(1060, 662); x.lineTo(1035, 690); x.lineTo(1600, 690); x.closePath(); x.fill();
  x.fillStyle = '#5a5048'; x.fillRect(0, 690, 560, 30); x.fillRect(1040, 690, 560, 30);
  x.strokeStyle = '#4a4038'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 64, 640); x.lineTo(i * 64, 690); x.stroke(); x.beginPath(); x.moveTo(1040 + i * 64, 640); x.lineTo(1040 + i * 64, 690); x.stroke(); }
}));

// rising water. level = y of the surface
function drawWater(c, level, t, x0 = -50, x1 = 1650, col = 'rgba(40,110,190,.85)') {
  c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(x0, H + 50);
  for (let x = x0; x <= x1; x += 40) c.lineTo(x, level + Math.sin(x * 0.02 + t * 2) * 8);
  c.lineTo(x1, H + 50); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(200,240,255,.7)'; c.lineWidth = 5; c.beginPath();
  for (let x = x0; x <= x1; x += 40) { const y = level + Math.sin(x * 0.02 + t * 2) * 8; x === x0 ? c.moveTo(x, y) : c.lineTo(x, y); }
  c.stroke(); c.restore();
}

// ---------------------------------------------------------------- Snapper the robot crab
function drawCrab(c, x, y, s, t, o = {}) {
  const snap = o.snap ?? (0.5 + 0.5 * Math.sin(t * 3)), hit = o.hit || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  if (hit) c.translate(Math.sin(t * 60) * 10, 0);
  const RED = hit ? '#fff' : '#e8483a', DK = '#a02a20';
  // legs
  c.lineCap = 'round';
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const bx = sd * (90 + i * 40), ph = Math.sin(t * 8 + i + (sd > 0 ? 1 : 0)) * 12;
    c.strokeStyle = INK; c.lineWidth = 22; c.beginPath(); c.moveTo(bx, -30); c.lineTo(bx + sd * 80, -90 + ph); c.lineTo(bx + sd * 120, 40); c.stroke();
    c.strokeStyle = DK; c.lineWidth = 14; c.stroke();
  }
  // claws
  for (const sd of [-1, 1]) {
    if (o.stuck && sd > 0) continue;
    c.save(); c.translate(sd * 170, -120); c.rotate(sd * -0.5);
    c.strokeStyle = INK; c.lineWidth = 26; c.beginPath(); c.moveTo(-sd * 40, 60); c.lineTo(0, 0); c.stroke(); c.strokeStyle = DK; c.lineWidth = 16; c.stroke();
    const op = 0.15 + snap * 0.5;
    c.save(); c.rotate(-op); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sd * 30, -110, sd * 90, -110); c.quadraticCurveTo(sd * 60, -50, sd * 10, 10); c.closePath(); fillStroke(c, RED, 6); c.restore();
    c.save(); c.rotate(op); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sd * 60, -40, sd * 100, -60); c.quadraticCurveTo(sd * 70, 0, sd * 10, 20); c.closePath(); fillStroke(c, RED, 6); c.restore();
    c.restore();
  }
  // body
  c.beginPath(); c.ellipse(0, -40, 160, 90, 0, 0, TAU); fillStroke(c, RED, 7);
  c.fillStyle = DK; c.beginPath(); c.ellipse(0, -10, 130, 40, 0, 0, Math.PI); c.fill();
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(i * 50, -70, 9, 0, TAU); fillStroke(c, '#8a94a6', 3); }
  // eye stalks with zero eyes
  for (const sd of [-1, 1]) {
    const ex = sd * 50, ey = -175 + Math.sin(t * 4 + sd) * 6;
    c.strokeStyle = INK; c.lineWidth = 14; c.beginPath(); c.moveTo(sd * 40, -110); c.lineTo(ex, ey); c.stroke(); c.strokeStyle = '#8a94a6'; c.lineWidth = 8; c.stroke();
    c.beginPath(); c.arc(ex, ey, 30, 0, TAU); fillStroke(c, '#1a1420', 5);
    c.strokeStyle = o.off ? '#555' : '#ff4fd8'; c.lineWidth = 6; c.beginPath(); c.ellipse(ex + (o.look || 0) * 6, ey, 9, 14, 0, 0, TAU); c.stroke();
  }
  if (o.off) { c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; c.globalAlpha = 1 - k; c.beginPath(); c.arc(-40 + i * 30, -140 - k * 120, 14 + k * 20, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  c.restore();
}

// ---------------------------------------------------------------- props
// a straw frame: square or triangle. push 0..1 squashes the square
function drawFrame(c, x, y, s, shape, push = 0, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = o.col || '#ffd23f';
  let pts;
  if (shape === 'square') { const sh = push * 120; pts = [[-120, 120], [120, 120], [120 + sh, -120 + push * 40], [-120 + sh, -120 + push * 40]]; }
  else pts = [[-140, 120], [140, 120], [0, -122]];
  c.lineJoin = 'round';
  poly(c, pts); c.strokeStyle = INK; c.lineWidth = 22; c.stroke(); c.strokeStyle = col; c.lineWidth = 12; c.stroke();
  for (const p of pts) { c.beginPath(); c.arc(p[0], p[1], 14, 0, TAU); fillStroke(c, '#fff', 4); }
  if (o.hand) { const p = pts[shape === 'square' ? 3 : 2]; c.fillStyle = '#ffdcc0'; c.beginPath(); c.arc(p[0] - 40, p[1] - 10, 26, 0, TAU); fillStroke(c, '#ffdcc0', 4); }
  c.restore();
}

// a truss bridge. n triangles along the bottom; prog 0..1 builds it; count lights numbers
function drawTruss(c, x, y, w, h, prog = 1, o = {}) {
  const n = o.n || 6, step = w / n, col = o.col || '#c0392b';
  c.save(); c.translate(x, y); c.lineCap = 'round';
  const members = [];
  for (let i = 0; i < n; i++) {
    const a = [i * step, 0], b = [(i + 1) * step, 0], top = [(i + 0.5) * step, -h];
    members.push([a, b], [a, top], [top, b]);
    if (i < n - 1) members.push([top, [(i + 1.5) * step, -h]]);
  }
  const show = Math.floor(members.length * clamp(prog, 0, 1));
  // deck
  if (prog >= 1 || o.deck) { c.fillStyle = '#8a5a30'; c.fillRect(-10, 0, w + 20, 22); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-10, 0, w + 20, 22); }
  for (let i = 0; i < show; i++) { const [p, q] = members[i]; c.strokeStyle = INK; c.lineWidth = 20; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); c.strokeStyle = col; c.lineWidth = 11; c.stroke(); }
  for (let i = 0; i <= n; i++) { if (i * 3 > show + 2) break; c.beginPath(); c.arc(i * step, 0, 9, 0, TAU); fillStroke(c, '#ddd', 3); }
  if (o.count) for (let i = 0; i < Math.min(n, o.count); i++) { c.font = `${Math.round(h * 0.45)}px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = INK; c.strokeText(String(i + 1), (i + 0.5) * step, -h * 0.35); c.fillStyle = '#ffd23f'; c.fillText(String(i + 1), (i + 0.5) * step, -h * 0.35); }
  c.restore();
}

// an angle: arc from a0 by deg degrees (anticlockwise on screen), with label
function drawAngle(c, x, y, r, a0, deg, label, col = '#ffd23f', o = {}) {
  const a1 = a0 - deg * Math.PI / 180;
  c.save(); c.translate(x, y); c.lineCap = 'round';
  c.strokeStyle = '#fff'; c.lineWidth = 10;
  c.beginPath(); c.moveTo(Math.cos(a0) * r * 1.6, Math.sin(a0) * r * 1.6); c.lineTo(0, 0); c.lineTo(Math.cos(a1) * r * 1.6, Math.sin(a1) * r * 1.6); c.stroke();
  if (Math.abs(deg - 90) < 0.5 && !o.arc) { const q = r * 0.45; c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.moveTo(Math.cos(a0) * q, Math.sin(a0) * q); c.lineTo(Math.cos(a0) * q + Math.cos(a1) * q, Math.sin(a0) * q + Math.sin(a1) * q); c.lineTo(Math.cos(a1) * q, Math.sin(a1) * q); c.stroke(); }
  else { c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, r * 0.5, a0, a1, true); c.stroke(); }
  if (label) { const am = (a0 + a1) / 2; titleText(c, label, Math.cos(am) * r * 0.95, Math.sin(am) * r * 0.95, Math.round(r * 0.32), col); }
  c.restore();
}

// Earth, Moon and the tidal bulge
function drawTides(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const ma = o.moonA ?? t * 0.3, mx = Math.cos(ma) * 520, my = Math.sin(ma) * 140;
  // water bulge (an ellipse stretched toward the moon)
  c.save(); c.rotate(Math.atan2(my, mx)); c.beginPath(); c.ellipse(0, 0, 200, 160, 0, 0, TAU); c.fillStyle = 'rgba(56,140,255,.75)'; c.fill(); c.restore();
  // earth
  c.beginPath(); c.arc(0, 0, 150, 0, TAU); fillStroke(c, '#2f8cff', 6);
  c.fillStyle = '#3ddc5a'; for (const [a, b, r] of [[-50, -40, 50], [40, 30, 60], [-20, 70, 34], [70, -60, 30]]) { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); }
  // pull arrows
  c.strokeStyle = '#ffd23f'; c.lineWidth = 8; c.setLineDash([16, 14]); c.lineDashOffset = -t * 40; c.beginPath(); c.moveTo(Math.cos(ma) * 220, Math.sin(ma) * 60); c.lineTo(mx * 0.8, my * 0.8); c.stroke(); c.setLineDash([]);
  // moon
  c.beginPath(); c.arc(mx, my, 60, 0, TAU); fillStroke(c, '#e8e4d8', 5);
  c.fillStyle = '#c8c2b0'; for (const [a, b, r] of [[-15, -12, 12], [18, 14, 9], [10, -24, 6]]) { c.beginPath(); c.arc(mx + a, my + b, r, 0, TAU); c.fill(); }
  c.restore();
}

// a measuring post in water, with cm marks
function drawGauge(c, x, top, bottom, level, o = {}) {
  c.save();
  c.fillStyle = '#fff'; c.fillRect(x - 30, top, 60, bottom - top); c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(x - 30, top, 60, bottom - top);
  const marks = o.marks || 4;
  for (let i = 0; i <= marks; i++) { const yy = top + (bottom - top) * i / marks; c.fillStyle = i % 2 ? '#e64980' : INK; c.fillRect(x - 30, yy - 3, 60, 6); c.font = `600 30px ${FONT_BODY}`; c.textAlign = 'left'; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; const lab = (o.labels || [])[i]; if (lab) { c.strokeText(lab, x + 44, yy + 10); c.fillText(lab, x + 44, yy + 10); } }
  c.restore();
}

// a pile of steel beams
function beamPile(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 5; i++) { c.save(); c.translate((i % 2) * 20, -i * 26); c.rotate((i % 3 - 1) * 0.04); rrect(c, -150, -12, 300, 24, 4); fillStroke(c, '#c0392b', 4); c.restore(); }
  c.restore();
}

// the triangle lock on Gate 5
function triLock(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const A = [-220, 150], B = [220, 150], C = [-220, -104];
  c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.lineTo(...C); c.closePath(); fillStroke(c, 'rgba(20,40,60,.85)', 8, '#7affdc');
  // right angle at A
  c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.beginPath(); c.moveTo(-170, 150); c.lineTo(-170, 100); c.lineTo(-220, 100); c.stroke();
  titleText(c, '90°', -150, 70, 44, '#ffd23f');
  c.beginPath(); c.arc(220, 150, 90, Math.PI, Math.PI + 0.524); c.strokeStyle = '#38d9ff'; c.stroke(); titleText(c, o.b || '30°', 80, 122, 44, '#38d9ff');
  c.beginPath(); c.arc(-220, -104, 70, 0.524, Math.PI / 2); c.strokeStyle = '#ff7ae0'; c.stroke(); titleText(c, o.c || '?', -170, 15, 54, '#ff7ae0');
  c.restore();
}
