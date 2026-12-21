'use strict';
// Prism Code art for Episodes 9 and 10: the sky route, the Sky Library outside, the Zero Vault, Mika's Sky Bubble balloon, map grids.

// ---------------------------------------------------------------- places
BG.skyroute = (c) => blit(c, cached('skyroute', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0e3a'); g.addColorStop(0.6, '#2a2a7a'); g.addColorStop(1, '#5a4aa0'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(901); x.fillStyle = '#fff'; for (let i = 0; i < 120; i++) { x.globalAlpha = 0.3 + r() * 0.7; const s = r() < 0.1 ? 4 : 2; x.fillRect(r() * W, r() * H * 0.7, s, s); } x.globalAlpha = 1;
  x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(1350, 160, 70, 0, TAU); x.fill(); x.fillStyle = '#e8e0c8'; x.beginPath(); x.arc(1330, 150, 14, 0, TAU); x.arc(1370, 180, 9, 0, TAU); x.fill();
  // cloud sea
  x.fillStyle = 'rgba(200,190,255,.35)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(i * 130, 820 + (i % 3) * 20, 160, 70, 0, 0, TAU); x.fill(); }
  x.fillStyle = 'rgba(230,225,255,.55)'; for (let i = 0; i < 12; i++) { x.beginPath(); x.ellipse(60 + i * 150, 880, 150, 60, 0, 0, TAU); x.fill(); }
}));

BG.libout = (c) => blit(c, cached('libout', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0e3a'); g.addColorStop(1, '#3a3a8a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(902); x.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { x.globalAlpha = 0.3 + r() * 0.7; x.fillRect(r() * W, r() * 500, 2, 2); } x.globalAlpha = 1;
  // the library building, close up
  x.fillStyle = '#2a2560'; x.fillRect(300, 260, 1000, 420);
  x.fillStyle = '#353078'; poly(x, [[260, 260], [800, 60], [1340, 260]]); x.fill();
  x.strokeStyle = '#d4af37'; x.lineWidth = 8; x.beginPath(); x.moveTo(260, 260); x.lineTo(800, 60); x.lineTo(1340, 260); x.stroke();
  for (let i = 0; i < 9; i++) { x.fillStyle = '#4a42a0'; x.fillRect(340 + i * 110, 280, 40, 400); x.fillStyle = '#ffdf8a'; if (i % 2) x.fillRect(370 + i * 110, 320, 50, 120); }
  // big doors
  x.fillStyle = '#1a1440'; x.beginPath(); x.moveTo(700, 680); x.lineTo(700, 470); x.arc(800, 470, 100, Math.PI, 0); x.lineTo(900, 680); x.closePath(); x.fill();
  x.strokeStyle = '#d4af37'; x.lineWidth = 8; x.stroke();
  // garden ground
  x.fillStyle = '#3b6a5a'; x.fillRect(0, 680, W, 220);
  x.fillStyle = '#2e5446'; for (let i = 0; i < 20; i++) { x.beginPath(); x.arc(i * 90, 690, 30, Math.PI, 0); x.fill(); }
  x.fillStyle = '#c8b88a'; poly(x, [[720, 680], [880, 680], [1040, 900], [560, 900]]); x.fill();
}));

BG.vault = (c) => blit(c, cached('vault', 0, 0, W, H, x => {
  const g = x.createRadialGradient(800, 400, 50, 800, 450, 900); g.addColorStop(0, '#2a1a50'); g.addColorStop(1, '#07051a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // stone rings
  x.strokeStyle = '#3a2a6a'; for (let k = 0; k < 4; k++) { x.lineWidth = 40 - k * 6; x.beginPath(); x.arc(800, 420, 420 + k * 80, 0, TAU); x.stroke(); }
  x.fillStyle = '#1a1230'; x.fillRect(0, 720, W, 180); x.fillStyle = '#2a1a50'; x.fillRect(0, 720, W, 12);
  // carved digits round the walls
  x.fillStyle = 'rgba(255,223,138,.25)'; x.font = `56px ${FONT_TITLE}`; x.textAlign = 'center';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * TAU; x.fillText(String(i), 800 + Math.cos(a) * 520, 440 + Math.sin(a) * 520); }
}));

// ---------------------------------------------------------------- props
// the round Zero Vault door. open 0..1 slides the two halves apart. crystal = the Zero Crystal is in the slot
function drawVault(c, x, y, s, t, o = {}) {
  const open = o.open || 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  if (open > 0) { // the void behind
    const g = c.createRadialGradient(0, 0, 10, 0, 0, 300); g.addColorStop(0, '#fff'); g.addColorStop(0.3, 'rgba(255,79,216,.8)'); g.addColorStop(1, 'rgba(20,0,40,1)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 300, 0, TAU); c.fill();
  }
  for (const sd of [-1, 1]) {
    c.save(); c.translate(sd * open * 260, 0);
    c.beginPath(); c.arc(0, 0, 300, sd < 0 ? Math.PI / 2 : -Math.PI / 2, sd < 0 ? Math.PI * 1.5 : Math.PI / 2); c.closePath(); fillStroke(c, '#5a4a8a', 10);
    c.strokeStyle = '#d4af37'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 250, sd < 0 ? Math.PI / 2 : -Math.PI / 2, sd < 0 ? Math.PI * 1.5 : Math.PI / 2); c.stroke();
    c.restore();
  }
  if (open < 0.05) {
    c.lineWidth = 26; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 0, 90, 130, 0, 0, TAU); c.stroke(); c.lineWidth = 14; c.strokeStyle = '#ff4fd8'; c.stroke();
    if (o.crystal) drawCrystal(c, 0, 0, 0.45, t);
  }
  c.restore();
}

// Mika's balloon: the Sky Bubble
function drawBalloon(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y + Math.sin(t * 1.5) * 8); c.scale(s, s);
  // envelope with stripes
  c.save(); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-260, -40, -260, -440, 0, -460); c.bezierCurveTo(260, -440, 260, -40, 0, 0); c.closePath(); c.clip();
  RAINBOW.forEach((col, i) => { c.fillStyle = col; c.fillRect(-260 + i * 75, -470, 75, 480); });
  c.restore();
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-260, -40, -260, -440, 0, -460); c.bezierCurveTo(260, -440, 260, -40, 0, 0); c.closePath(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
  // burner flame
  if (o.flame) { c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-20, 40); c.quadraticCurveTo(0, -40 - Math.sin(t * 20) * 20, 20, 40); c.fill(); }
  // ropes and basket
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-70, -20); c.lineTo(-110, 120); c.moveTo(70, -20); c.lineTo(110, 120); c.stroke();
  rrect(c, -130, 120, 260, 130, 16); fillStroke(c, '#c08040', 6);
  c.strokeStyle = '#8a5a30'; c.lineWidth = 4; for (let i = -100; i <= 100; i += 40) { c.beginPath(); c.moveTo(i, 124); c.lineTo(i, 246); c.stroke(); }
  c.restore();
}

// a coordinate grid. icons: [[x, y, kind]] kinds: gate, tree, tower, fountain, monkey, star
function coordGrid(c, x, y, cell, n, icons = [], o = {}) {
  c.save(); c.translate(x, y);
  c.fillStyle = 'rgba(20,24,60,.9)'; c.fillRect(-20, -cell * n - 20, cell * n + 40, cell * n + 40);
  c.strokeStyle = 'rgba(160,220,255,.5)'; c.lineWidth = 3;
  for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * cell, 0); c.lineTo(i * cell, -n * cell); c.stroke(); c.beginPath(); c.moveTo(0, -i * cell); c.lineTo(n * cell, -i * cell); c.stroke(); }
  c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -n * cell - 10); c.lineTo(0, 0); c.lineTo(n * cell + 10, 0); c.stroke();
  c.font = `${Math.round(cell * 0.4)}px ${FONT_TITLE}`; c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let i = 0; i <= n; i++) { c.fillText(String(i), i * cell, cell * 0.4); if (i) c.fillText(String(i), -cell * 0.4, -i * cell); }
  for (const [gx, gy, kind] of icons) {
    const px = gx * cell, py = -gy * cell, r = cell * 0.32;
    if (kind === 'gate') { const hex = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; hex.push([px + Math.cos(a) * r, py + Math.sin(a) * r]); } poly(c, hex); fillStroke(c, '#ff4fd8', 4, '#fff'); }
    else if (kind === 'tree') { c.beginPath(); c.arc(px, py - 6, r, 0, TAU); fillStroke(c, '#3ddc5a', 4, '#fff'); }
    else if (kind === 'tower') { rrect(c, px - r * 0.5, py - r, r, r * 2, 4); fillStroke(c, '#2f8cff', 4, '#fff'); }
    else if (kind === 'fountain') { c.beginPath(); c.ellipse(px, py, r, r * 0.6, 0, 0, TAU); fillStroke(c, '#38d9ff', 4, '#fff'); }
    else if (kind === 'monkey') { drawMonkey(c, px, py + r * 1.6, cell / 240, { t: 0, pose: 'sit', face: 'happy' }); }
    else if (kind === 'star') { c.fillStyle = '#ffd23f'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; c.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } c.closePath(); c.fill(); }
    else if (kind === 'dot') { c.beginPath(); c.arc(px, py, 12, 0, TAU); fillStroke(c, '#ff7a1a', 4, '#fff'); }
  }
  if (o.path) { c.strokeStyle = '#ff7a1a'; c.lineWidth = 8; c.setLineDash([16, 10]); c.beginPath(); o.path.forEach(([gx, gy], i) => i ? c.lineTo(gx * cell, -gy * cell) : c.moveTo(gx * cell, -gy * cell)); c.stroke(); c.setLineDash([]); }
  if (o.shape) { c.strokeStyle = '#3ddc5a'; c.lineWidth = 8; c.beginPath(); o.shape.forEach(([gx, gy], i) => i ? c.lineTo(gx * cell, -gy * cell) : c.moveTo(gx * cell, -gy * cell)); c.closePath(); c.stroke(); }
  c.restore();
}

// a sheet of paper falling flat, or a crumpled ball
function paperDrop(c, x, y, t, crumpled) {
  c.save(); c.translate(x, y);
  if (crumpled) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 34 + (i % 2) * 10; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fillStroke(c, '#fff', 4); }
  else { c.rotate(Math.sin(t * 3) * 0.4); c.fillStyle = '#fff'; c.fillRect(-80, -6, 160, 12); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-80, -6, 160, 12); }
  c.restore();
}

// an old music box
function musicBox(c, x, y, s, t, open = 1) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rrect(c, -150, -80, 300, 120, 12); fillStroke(c, '#8a4a2a', 6);
  c.save(); c.translate(-150, -80); c.rotate(-open * 1.2); rrect(c, 0, -20, 300, 24, 8); fillStroke(c, '#a05a30', 6); c.restore();
  c.fillStyle = '#d4af37'; c.beginPath(); c.arc(0, -20, 26, 0, TAU); c.fill();
  if (open > 0.5) { c.save(); c.translate(0, -60); c.rotate(t); drawCrystal ? null : 0; c.fillStyle = '#ffdf8a'; c.beginPath(); c.moveTo(0, -40); c.lineTo(20, 0); c.lineTo(-20, 0); c.closePath(); c.fill(); c.restore(); }
  c.restore();
}
