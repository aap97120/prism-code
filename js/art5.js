'use strict';
// Prism Code art for Episode 5 (The Silent Orchestra): concert hall, notes, drums, strings, Hushbot.
CH.maestro = { name: 'Maestro Lark', tag: '#ffb020', skin: '#8d5a3b', skinS: '#6e4129', hair: '#1d1430', hairS: '#0d0818', hairH: '#4a3a6a',
  eye: '#3a2412', eyeD: '#140a02', coat: '#1d1a2e', coatS: '#0e0c18', shirt: '#ffffff', pants: '#1d1a2e', shoe: '#0e0c18', style: 'swept' };
CH.hush = { name: 'Hushbot', tag: '#ff4fd8' };
OFFSCREEN.add('hush');

// ---------------------------------------------------------------- places
BG.hall = (c) => blit(c, cached('hall', 0, 0, W, H, x => {
  x.fillStyle = '#2a0f1c'; x.fillRect(0, 0, W, H);
  // golden arch
  x.fillStyle = '#5a1020'; x.beginPath(); x.moveTo(120, 900); x.lineTo(120, 220); x.quadraticCurveTo(800, -60, 1480, 220); x.lineTo(1480, 900); x.closePath(); x.fill();
  x.lineWidth = 26; x.strokeStyle = '#d4af37'; x.beginPath(); x.moveTo(120, 900); x.lineTo(120, 220); x.quadraticCurveTo(800, -60, 1480, 220); x.lineTo(1480, 900); x.stroke();
  // back wall with organ pipes
  const g = x.createLinearGradient(0, 120, 0, 560); g.addColorStop(0, '#3a1a2a'); g.addColorStop(1, '#6a2a3a'); x.fillStyle = g; x.fillRect(160, 150, 1280, 420);
  for (let i = 0; i < 21; i++) { const px = 380 + i * 42, h = 140 + Math.abs(10 - i) * -8 + 120; x.fillStyle = '#e0c060'; x.fillRect(px, 420 - h, 26, h); x.fillStyle = '#b08a30'; x.fillRect(px, 420 - h, 6, h); x.beginPath(); x.ellipse(px + 13, 420 - h, 13, 5, 0, 0, TAU); x.fillStyle = '#7a5a20'; x.fill(); }
  // curtains
  for (const sx of [-1, 1]) {
    x.save(); if (sx > 0) { x.translate(W, 0); x.scale(-1, 1); }
    x.fillStyle = '#b0182f'; x.beginPath(); x.moveTo(140, 140); x.lineTo(420, 140); x.quadraticCurveTo(300, 400, 360, 640); x.lineTo(140, 640); x.closePath(); x.fill();
    x.strokeStyle = '#7a0d1f'; x.lineWidth = 6; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(170 + k * 45, 150); x.quadraticCurveTo(160 + k * 40, 400, 170 + k * 38, 640); x.stroke(); }
    x.fillStyle = '#d4af37'; x.beginPath(); x.arc(330, 420, 16, 0, TAU); x.fill();
    x.restore();
  }
  x.fillStyle = '#b0182f'; x.beginPath(); x.moveTo(140, 130); for (let k = 0; k <= 12; k++) x.quadraticCurveTo(140 + k * 110 - 55, 220, 140 + k * 110, 130); x.closePath(); x.fill();
  // stage floor
  x.fillStyle = '#8a5a30'; x.fillRect(120, 560, 1360, 120);
  x.strokeStyle = '#6a4020'; x.lineWidth = 3; for (let k = 0; k < 16; k++) { x.beginPath(); x.moveTo(120 + k * 90, 560); x.lineTo(80 + k * 96, 680); x.stroke(); }
  x.fillStyle = '#4a2a12'; x.fillRect(120, 670, 1360, 26);
  // chairs and music stands
  for (let i = 0; i < 8; i++) { const cx = 320 + i * 140; x.fillStyle = '#2a1a10'; x.fillRect(cx - 24, 560, 48, 12); x.fillRect(cx - 20, 572, 6, 40); x.fillRect(cx + 14, 572, 6, 40); x.fillRect(cx - 24, 520, 48, 10); x.strokeStyle = '#999'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx + 50, 620); x.lineTo(cx + 50, 520); x.stroke(); x.fillStyle = '#ddd'; x.fillRect(cx + 26, 500, 48, 30); }
  // audience seats
  x.fillStyle = '#1a0810'; x.fillRect(0, 696, W, 204);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) { x.fillStyle = r % 2 ? '#7a1020' : '#8a1828'; rrect(x, -40 + i * 96 + (r % 2) * 48, 730 + r * 60, 80, 70, 18); x.fill(); }
}));

// ---------------------------------------------------------------- props
// a music note. type: whole | half | quarter | eighth
function drawNote(c, x, y, s, type = 'quarter', col = '#ffd23f') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.rotate(-0.35); c.beginPath(); c.ellipse(0, 0, 34, 24, 0, 0, TAU);
  if (type === 'whole' || type === 'half') { c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); c.lineWidth = 7; c.strokeStyle = col; c.stroke(); }
  else { fillStroke(c, col, 5); }
  c.restore();
  if (type !== 'whole') { c.fillStyle = INK; c.fillRect(26, -150, 10, 150); c.fillStyle = col; c.fillRect(28, -148, 6, 146); }
  if (type === 'eighth') { c.beginPath(); c.moveTo(34, -150); c.quadraticCurveTo(90, -100, 70, -40); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = col; c.stroke(); }
  c.restore();
}
// floating music notes over the scene
function noteSwirl(c, t, n = 10, a = 1, seed = 3) {
  const r = rng(seed), types = ['quarter', 'eighth', 'half'];
  c.save(); c.globalAlpha = a;
  for (let i = 0; i < n; i++) { const sp = 30 + r() * 40, ph = r() * 1000, x = (r() * W + t * sp) % (W + 100) - 50, y = 120 + r() * 420 + Math.sin(t * 2 + ph) * 30; drawNote(c, x, y, 0.35 + r() * 0.2, types[i % 3], RAINBOW[i % 7]); }
  c.restore();
}
// sound waves spreading from (x,y)
function soundWaves(c, x, y, t, s = 1, col = '#ffd23f', amt = 1, dir = 0) {
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i / 4) % 1; c.globalAlpha = amt * (1 - k); c.strokeStyle = col; c.lineWidth = 10 * s; c.beginPath(); c.arc(x, y, (40 + k * 260) * s, dir - 0.7, dir + 0.7); c.stroke(); }
  c.restore();
}
// a drum (top at y). o {hit 0..1, rice}
function drawDrum(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const hit = o.hit || 0, wob = Math.sin(t * 60) * 6 * hit;
  c.beginPath(); c.moveTo(-140, 0); c.lineTo(-140, 170); c.ellipse(0, 170, 140, 40, 0, Math.PI, 0, true); c.lineTo(140, 0); c.closePath(); fillStroke(c, '#d6334a', 6);
  c.strokeStyle = '#ffd23f'; c.lineWidth = 6; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 60, 20); c.lineTo(k * 60 + 30, 190); c.stroke(); }
  c.beginPath(); c.ellipse(0, wob * 0.3, 140, 40 + wob, 0, 0, TAU); fillStroke(c, '#f6f0e0', 6);
  if (o.rice) { const r = rng(5); c.fillStyle = '#fff'; c.strokeStyle = '#998'; c.lineWidth = 2; for (let i = 0; i < 24; i++) { const rx = (r() - 0.5) * 200, ry = (r() - 0.5) * 50, up = hit * Math.abs(Math.sin(t * 25 + i)) * 60; c.beginPath(); c.ellipse(rx, ry - up, 7, 4, r() * 3, 0, TAU); c.fill(); c.stroke(); } }
  c.restore();
}
// piano keys strip; lit = index of a pressed white key (or -1)
function drawKeys(c, x, y, w, h, lit = -1) {
  const n = 14, kw = w / n;
  for (let i = 0; i < n; i++) { c.fillStyle = i === lit ? '#ffd23f' : '#fffdf6'; c.fillRect(x + i * kw, y, kw - 3, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x + i * kw, y, kw - 3, h); }
  for (let i = 0; i < n - 1; i++) { if ([2, 6, 9, 13].includes(i % 7 === 2 || i % 7 === 6 ? i : -1)) continue; if (i % 7 === 2 || i % 7 === 6) continue; c.fillStyle = INK; c.fillRect(x + (i + 1) * kw - kw * 0.3, y, kw * 0.55, h * 0.6); }
}
// strings of different lengths on a board. lens: list of lengths (px). pluck: index plucked
function drawStrings(c, x, y, s, t, lens, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rrect(c, -40, -60, lens.length * 110 + 20, 120 + Math.max(...lens), 20); fillStroke(c, '#a06a3a', 6);
  lens.forEach((L, i) => {
    const sx = 30 + i * 110, plucked = o.pluck === i, thick = (o.thick && o.thick[i]) || 5;
    c.fillStyle = '#5a3a1a'; c.fillRect(sx - 20, -30, 40, 16); c.fillRect(sx - 20, L, 40, 16);
    c.strokeStyle = '#e8e0c8'; c.lineWidth = thick; c.beginPath(); c.moveTo(sx, -20);
    if (plucked) c.quadraticCurveTo(sx + Math.sin(t * 70) * 14, L / 2, sx, L); else c.lineTo(sx, L); c.stroke();
    if (o.labels) { c.font = `36px ${FONT_TITLE}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(o.labels[i], sx, L + 70); }
  });
  c.restore();
}
// Hushbot: a gramophone-horn robot that swallows sound. feet at (x,y). o {suck 0..1, hit, burst 0..1}
function drawHushbot(c, x, y, s, t, o = {}) {
  const burst = o.burst || 0;
  c.save(); c.translate(x + (o.hit ? Math.sin(t * 60) * 10 : 0), y); c.scale(s * (1 + burst * 0.2), s * (1 + burst * 0.2));
  const ag = c.createRadialGradient(0, -360, 20, 0, -360, 420); ag.addColorStop(0, 'rgba(255,79,216,.3)'); ag.addColorStop(1, 'rgba(255,79,216,0)'); c.fillStyle = ag; c.beginPath(); c.arc(0, -360, 420, 0, TAU); c.fill();
  // legs (springs)
  for (const sx of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); for (let k = 0; k <= 12; k++) { const yy = -k * 14, xx = sx * 70 + (k % 2 ? 20 : -20); k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.beginPath(); c.ellipse(sx * 70, 0, 50, 16, 0, 0, TAU); fillStroke(c, '#3a2c66', 5); }
  // box body
  rrect(c, -150, -400, 300, 230, 24); fillStroke(c, '#5a2a6a', 7);
  c.fillStyle = '#3a1a4a'; for (let k = 0; k < 5; k++) c.fillRect(-120 + k * 52, -360, 30, 150);
  c.beginPath(); c.arc(0, -290, 46, 0, TAU); fillStroke(c, '#1a0b30', 5); titleText(c, '0', 0, -288, 60, '#ff9ae8', { stroke: '#4a0f6b' });
  // arm crank
  c.save(); c.translate(150, -300); c.rotate(t * 3); c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 0); c.lineTo(70, 40); c.stroke(); c.restore();
  // horn
  c.save(); c.translate(0, -420); c.rotate(-0.25);
  c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(-40, -120, -190, -250); c.lineTo(190, -250); c.quadraticCurveTo(40, -120, 20, 0); c.closePath();
  const hg = c.createLinearGradient(-190, -250, 190, -250); hg.addColorStop(0, '#d4af37'); hg.addColorStop(0.5, '#fff2b0'); hg.addColorStop(1, '#a8841c'); fillStroke(c, hg, 7);
  c.beginPath(); c.ellipse(0, -250, 190, 50, 0, 0, TAU); fillStroke(c, '#2a0a3a', 7);
  c.save(); c.beginPath(); c.ellipse(0, -250, 180, 44, 0, 0, TAU); c.clip(); c.strokeStyle = '#ff4fd8'; c.lineWidth = 6; for (let k = 0; k < 4; k++) { c.beginPath(); for (let a = 0; a < 14; a += 0.3) { const r = a * 13, an = a - t * 4 * (o.suck ?? 1) + k * TAU / 4; a ? c.lineTo(Math.cos(an) * r, -250 + Math.sin(an) * r * 0.25) : c.moveTo(0, -250); } c.stroke(); } c.restore();
  c.restore();
  c.restore();
  if (!o.hit && burst < 0.5) glitchBars(c, x, y - 400 * s, 400 * s, 700 * s, t, 0.12);
}
// a bar of music with beats counted underneath. notes: list of types. o {lit}
const BEATS = { whole: 4, half: 2, quarter: 1, eighth: 0.5 };
function musicBar(c, x, y, w, notes, o = {}) {
  c.save();
  c.fillStyle = 'rgba(255,255,255,.95)'; rrect(c, x - 30, y - 150, w + 60, 290, 24); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x, y - 60 + k * 24); c.lineTo(x + w, y - 60 + k * 24); c.stroke(); }
  c.lineWidth = 6; c.beginPath(); c.moveTo(x, y - 60); c.lineTo(x, y + 36); c.moveTo(x + w, y - 60); c.lineTo(x + w, y + 36); c.stroke();
  const total = notes.reduce((a, n) => a + BEATS[n], 0); let acc = 0;
  notes.forEach((n, i) => {
    const nx = o.even ? x + 70 + i * (w - 160) / Math.max(1, notes.length - 1) : x + 50 + (acc / Math.max(4, total)) * (w - 80);
    drawNote(c, nx, y + 6, 0.55, n, (o.lit ?? 99) > i ? '#ff7a1a' : '#2b3a67');
    if (o.count !== false) { c.font = `34px ${FONT_TITLE}`; c.textAlign = 'center'; c.fillStyle = '#2f6fe0'; c.fillText(BEATS[n] + (BEATS[n] === 1 ? ' beat' : ' beats'), nx + 10, y + 110); }
    acc += BEATS[n];
  });
  c.restore();
}
// a conductor's baton line (screen space) for fun
function baton(c, x, y, t, s = 1) { c.save(); c.translate(x, y); c.rotate(Math.sin(t * 4) * 0.6 - 0.6); c.strokeStyle = '#fff'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(0, 0); c.lineTo(120 * s, -40 * s); c.stroke(); c.restore(); }
