'use strict';
// Prism Code art for Episode 4 (Monkey Business): the museum, butterflies, animals, mirror maze.
CH.curator = { name: 'Dr Fern', tag: '#9be38f', skin: '#c98e64', skinS: '#a86f4a', hair: '#e4e0ea', hairS: '#b5afc0', hairH: '#ffffff',
  eye: '#6b4a2a', eyeD: '#2e1a08', coat: '#5f7f4a', coatS: '#46603a', shirt: '#f3ead8', pants: '#4a3d2e', shoe: '#7a4a2a', style: 'swept', glasses: true };

// round glasses for characters that wear them
(() => {
  const head0 = drawHead;
  drawHead = function (c, ch, o) {
    head0(c, ch, o);
    if (!ch.glasses) return;
    const lx = (o.look || 0) * 14;
    c.save(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 6;
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 40 + lx, 24, 32, 0, TAU); c.stroke(); }
    c.beginPath(); c.moveTo(-8 + lx, 20); c.quadraticCurveTo(lx, 12, 8 + lx, 20); c.stroke();
    c.restore();
  };
})();

// ---------------------------------------------------------------- places
BG.museum = (c) => blit(c, cached('museum', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#efe3c8'); g.addColorStop(1, '#f8f0de'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // skylight
  x.fillStyle = '#bfe3ff'; x.beginPath(); x.ellipse(800, 0, 520, 110, 0, 0, Math.PI); x.fill(); x.strokeStyle = '#c9b48a'; x.lineWidth = 10; x.stroke();
  for (let i = -4; i <= 4; i++) { x.beginPath(); x.moveTo(800, 0); x.lineTo(800 + i * 120, 108 - Math.abs(i) * 8); x.lineWidth = 4; x.stroke(); }
  // columns
  for (const cx of [90, 380, 1220, 1510]) {
    x.fillStyle = '#fffaf0'; x.fillRect(cx - 50, 120, 100, 500); x.strokeStyle = '#d6c7a6'; x.lineWidth = 4;
    for (let k = -30; k <= 30; k += 20) { x.beginPath(); x.moveTo(cx + k, 140); x.lineTo(cx + k, 600); x.stroke(); }
    x.fillStyle = '#e8dcc0'; x.fillRect(cx - 66, 104, 132, 26); x.fillRect(cx - 66, 600, 132, 30);
  }
  // banners
  for (const [bx, col, txt] of [[640, '#2f6fe0', 'FOSSILS'], [960, '#13a89e', 'ANIMALS']]) {
    x.fillStyle = col; x.beginPath(); x.moveTo(bx - 70, 140); x.lineTo(bx + 70, 140); x.lineTo(bx + 70, 380); x.lineTo(bx, 340); x.lineTo(bx - 70, 380); x.closePath(); x.fill();
    x.save(); x.translate(bx, 250); x.rotate(Math.PI / 2); x.fillStyle = '#fff'; x.font = `44px ${FONT_TITLE}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 0, 0); x.restore();
  }
  x.fillStyle = '#5b3a1f'; x.font = `54px ${FONT_TITLE}`; x.textAlign = 'center'; x.fillText('AURORA BAY MUSEUM', 800, 90 + 20);
  // floor: checked marble
  x.fillStyle = '#d9cdb4'; x.fillRect(0, 620, W, 280);
  for (let r = 0; r < 5; r++) for (let q = -4; q < 24; q++) { if ((r + q) % 2) continue; const y0 = 620 + r * 56, sk = (q - 10) * 18; x.fillStyle = '#c2b394'; x.beginPath(); x.moveTo(q * 80 + sk * r * 0.1, y0); x.lineTo(q * 80 + 80 + sk * r * 0.1, y0); x.lineTo(q * 80 + 80 + sk * (r + 1) * 0.1, y0 + 56); x.lineTo(q * 80 + sk * (r + 1) * 0.1, y0 + 56); x.closePath(); x.fill(); }
  x.fillStyle = '#b39b72'; x.fillRect(0, 612, W, 12);
}));
BG.butterfly = (c) => blit(c, cached('butterfly', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#c8f2e0'); g.addColorStop(1, '#eafff4'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // glass house frame
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 10;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 200, 0); x.lineTo(i * 200, 640); x.stroke(); }
  for (const y of [160, 360]) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  // plants
  const r = rng(77);
  for (let i = 0; i < 26; i++) { const px = r() * W, h = 120 + r() * 260, col = ['#3f9b54', '#2f7f45', '#58b86a'][i % 3]; x.fillStyle = col; x.beginPath(); x.ellipse(px, 660 - h / 2, 40 + r() * 50, h / 2, (r() - 0.5) * 0.6, 0, TAU); x.fill(); }
  for (let i = 0; i < 30; i++) { const px = r() * W, py = 480 + r() * 160; x.fillStyle = ['#ff6fae', '#ffd23f', '#ff924c', '#b45cff'][i % 4]; for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; x.beginPath(); x.arc(px + Math.cos(a) * 12, py + Math.sin(a) * 12, 9, 0, TAU); x.fill(); } x.fillStyle = '#fff6c0'; x.beginPath(); x.arc(px, py, 7, 0, TAU); x.fill(); }
  x.fillStyle = '#8a6a48'; x.fillRect(0, 640, W, 260); x.fillStyle = '#a07a52'; x.fillRect(0, 640, W, 16);
  x.fillStyle = '#d9cdb4'; x.beginPath(); x.ellipse(800, 790, 650, 90, 0, 0, TAU); x.fill();
}));
BG.animalhall = (c) => blit(c, cached('animalhall', 0, 0, W, H, x => {
  x.fillStyle = '#1f2f4a'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#26395a'; for (let k = 0; k < W; k += 140) x.fillRect(k, 0, 70, 620);
  for (const [cx, w] of [[230, 300], [800, 360], [1370, 300]]) {
    const lg = x.createRadialGradient(cx, 80, 10, cx, 300, 380); lg.addColorStop(0, 'rgba(255,240,190,.45)'); lg.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = lg; x.fillRect(cx - 300, 0, 600, 620);
    rrect(x, cx - w / 2, 170, w, 330, 16); x.fillStyle = 'rgba(200,230,255,.18)'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#c9b48a'; x.stroke();
    x.fillStyle = '#c9b48a'; x.fillRect(cx - w / 2 - 20, 500, w + 40, 40);
  }
  x.fillStyle = '#3a2a1e'; x.fillRect(0, 620, W, 280); x.fillStyle = '#5a4030'; x.fillRect(0, 620, W, 14);
}));
BG.mirrors = (c, t) => {
  blit(c, cached('mirrors', 0, 0, W, H, x => {
    x.fillStyle = '#2a1d5c'; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) {
      const mx = -60 + i * 200, w = 170;
      const g = x.createLinearGradient(mx, 0, mx + w, 0); g.addColorStop(0, '#9aa6d8'); g.addColorStop(0.4, '#e8ecff'); g.addColorStop(0.6, '#c4cbef'); g.addColorStop(1, '#8590c4');
      rrect(x, mx, 60, w, 580, 20); x.fillStyle = g; x.fill(); x.lineWidth = 10; x.strokeStyle = '#d4af37'; x.stroke();
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 8; x.beginPath(); x.moveTo(mx + 30, 140); x.lineTo(mx + 70, 100); x.moveTo(mx + 30, 200); x.lineTo(mx + 110, 120); x.stroke();
    }
    x.fillStyle = '#1a1240'; x.fillRect(0, 640, W, 260);
    x.strokeStyle = 'rgba(180,160,255,.25)'; x.lineWidth = 3; for (let k = -10; k <= 10; k++) { x.beginPath(); x.moveTo(800 + k * 60, 640); x.lineTo(800 + k * 220, 900); x.stroke(); }
  }));
  const T = t || 0; c.save(); c.globalAlpha = 0.25; c.fillStyle = '#fff';
  for (let i = 0; i < 9; i++) { const mx = -60 + i * 200, k = ((T * 0.3 + i * 0.37) % 1.4) - 0.2; c.beginPath(); c.moveTo(mx + k * 170, 60); c.lineTo(mx + k * 170 + 40, 60); c.lineTo(mx + k * 170 - 60, 640); c.lineTo(mx + k * 170 - 100, 640); c.closePath(); c.fill(); }
  c.restore();
};

// ---------------------------------------------------------------- props
// T. rex skeleton, feet at (x,y), facing left. o {t, wobble}
function drawDino(c, x, y, s, o = {}) {
  const t = o.t || 0, wob = o.wobble || 0;
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 20) * 0.01 * wob);
  const bone = '#f4ecd6';
  c.lineCap = 'round'; c.lineJoin = 'round';
  const line = (pts, w) => { c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.lineWidth = w + 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = bone; c.stroke(); };
  // stand
  rrect(c, -260, -20, 520, 30, 10); fillStroke(c, '#7a5230', 5);
  c.fillStyle = '#5a5a6a'; c.fillRect(-6, -300, 12, 280); c.fillRect(196, -260, 12, 240);
  // legs
  line([[30, -330], [60, -200], [20, -90], [50, -20]], 26); line([[90, -320], [140, -190], [110, -80], [150, -20]], 26);
  // spine and tail
  const spine = []; for (let i = 0; i <= 18; i++) { const u = i / 18; spine.push([lerp(-180, 520, u), -380 + Math.sin(u * 3.2 + 0.4) * 60 + u * u * 160]); }
  line(spine, 20);
  spine.forEach(([a, b], i) => { if (i % 2) return; c.beginPath(); c.arc(a, b, 16 - i * 0.5, 0, TAU); fillStroke(c, bone, 5); });
  // ribs
  for (let i = 0; i < 6; i++) { const a = -120 + i * 40, b = -400 + Math.sin(i * 0.4) * 10; c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a - 30, b + 80, a + 10, b + 140 - i * 10); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = bone; c.stroke(); }
  // tiny arms
  line([[-150, -330], [-190, -280], [-170, -250]], 12);
  // skull
  c.save(); c.translate(-260, -470); c.rotate(-0.1 + Math.sin(t * 2) * 0.03);
  poly(c, [[-170, 20], [-150, -50], [-40, -90], [60, -70], [90, -10], [60, 50], [-60, 60], [-160, 50]]); fillStroke(c, bone, 6);
  c.beginPath(); c.arc(10, -30, 26, 0, TAU); c.fillStyle = INK; c.fill();
  c.beginPath(); c.ellipse(-110, -20, 18, 12, 0, 0, TAU); c.fill();
  poly(c, [[-160, 50], [-60, 60], [40, 60], [20, 100], [-140, 90]]); fillStroke(c, bone, 6);
  c.fillStyle = '#fff'; for (let k = 0; k < 7; k++) { poly(c, [[-150 + k * 26, 52], [-140 + k * 26, 74], [-130 + k * 26, 52]]); fillStroke(c, '#fff', 3); }
  c.restore();
  c.restore();
}
// a butterfly; o {t, cols:[wing, spot], half (draw left wing only + mirror line), flap}
function drawButterfly(c, x, y, s, o = {}) {
  const t = o.t || 0, cols = o.cols || ['#ff924c', '#2b3a67'], flap = o.flap ?? 1;
  c.save(); c.translate(x, y); c.scale(s, s);
  const k = 0.75 + Math.sin(t * 9) * 0.25 * flap;
  for (const sx of [-1, 1]) {
    if (o.half && sx > 0) continue;
    c.save(); c.scale(sx * k, 1);
    c.beginPath(); c.moveTo(0, -10); c.bezierCurveTo(60, -150, 220, -170, 200, -40); c.bezierCurveTo(190, 10, 60, 10, 0, 0); fillStroke(c, cols[0], 5);
    c.beginPath(); c.moveTo(0, 10); c.bezierCurveTo(60, 30, 180, 60, 130, 150); c.bezierCurveTo(90, 190, 20, 120, 0, 20); fillStroke(c, cols[0], 5);
    c.fillStyle = cols[1]; for (const [a, b, r] of [[140, -80, 26], [90, -40, 14], [90, 90, 18]]) { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(150, -90, 8, 0, TAU); c.fill();
    c.restore();
  }
  c.beginPath(); c.ellipse(0, 10, 14, 80, 0, 0, TAU); fillStroke(c, '#3a2a1a', 4);
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-4, -64); c.quadraticCurveTo(-30, -120, -40, -130); c.moveTo(4, -64); c.quadraticCurveTo(30, -120, 40, -130); c.stroke();
  if (o.half) { c.setLineDash([16, 12]); c.strokeStyle = '#ff3b5c'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -220); c.lineTo(0, 220); c.stroke(); c.setLineDash([]); }
  c.restore();
}
// simple animal and plant pictures for cards. kind: bat owl fish frog beetle fox rabbit tree caterpillar bird mouse spider
function drawCritter(c, kind, x, y, s, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
  const eyes = (pts, r = 7) => { c.fillStyle = INK; for (const [a, b] of pts) { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); } };
  if (kind === 'bat') { for (const sx of [-1, 1]) { c.save(); c.scale(sx, 1); poly(c, [[10, -10], [70, -40], [110, -10], [90, 10], [70, 0], [50, 20], [30, 5]]); fillStroke(c, '#4a3a6a', 4); c.restore(); } c.beginPath(); c.ellipse(0, 0, 26, 32, 0, 0, TAU); fillStroke(c, '#5a4a7a', 4); poly(c, [[-18, -24], [-12, -48], [-4, -26]]); fillStroke(c, '#5a4a7a', 3); poly(c, [[18, -24], [12, -48], [4, -26]]); fillStroke(c, '#5a4a7a', 3); eyes([[-9, -6], [9, -6]], 5); }
  else if (kind === 'owl') { c.beginPath(); c.ellipse(0, 0, 50, 62, 0, 0, TAU); fillStroke(c, '#a87a4a', 4); for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 20, -14, 18, 0, TAU); fillStroke(c, '#fff', 3); } eyes([[-20, -14], [20, -14]], 8); poly(c, [[-6, 0], [6, 0], [0, 14]]); fillStroke(c, '#ffb020', 3); poly(c, [[-40, -46], [-30, -70], [-16, -52]]); fillStroke(c, '#a87a4a', 3); poly(c, [[40, -46], [30, -70], [16, -52]]); fillStroke(c, '#a87a4a', 3); }
  else if (kind === 'fish') { c.beginPath(); c.ellipse(0, 0, 60, 34, 0, 0, TAU); fillStroke(c, '#38a8ff', 4); poly(c, [[52, 0], [90, -30], [90, 30]]); fillStroke(c, '#2f7fd0', 4); eyes([[-30, -6]], 6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 24, -1, 1); c.stroke(); }
  else if (kind === 'frog') { c.beginPath(); c.ellipse(0, 10, 58, 40, 0, 0, TAU); fillStroke(c, '#58b86a', 4); for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 26, -26, 18, 0, TAU); fillStroke(c, '#58b86a', 4); } eyes([[-26, -28], [26, -28]], 7); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, 4, 26, 0.3, Math.PI - 0.3); c.stroke(); }
  else if (kind === 'beetle' || kind === 'spider') {
    const legs = kind === 'beetle' ? 3 : 4; c.strokeStyle = INK; c.lineWidth = 5;
    for (let i = 0; i < legs; i++) for (const sx of [-1, 1]) { const yy = -20 + i * (40 / (legs - 1)); c.beginPath(); c.moveTo(sx * 20, yy); c.lineTo(sx * 58, yy - 10 + i * 8); c.lineTo(sx * 70, yy + 20 + i * 6); c.stroke(); }
    c.beginPath(); c.ellipse(0, 6, 36, 42, 0, 0, TAU); fillStroke(c, kind === 'beetle' ? '#2f8f5a' : '#3a3046', 4);
    c.beginPath(); c.arc(0, -40, 20, 0, TAU); fillStroke(c, kind === 'beetle' ? '#226a42' : '#2a2236', 4);
    if (kind === 'beetle') { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -34); c.lineTo(0, 46); c.stroke(); }
    eyes([[-7, -42], [7, -42]], 4);
  }
  else if (kind === 'fox') { poly(c, [[-60, -30], [-40, -80], [-14, -44], [14, -44], [40, -80], [60, -30], [0, 50]]); fillStroke(c, '#ff7a1a', 4); poly(c, [[-30, 10], [0, 50], [30, 10], [0, 22]]); fillStroke(c, '#fff', 3); eyes([[-20, -10], [20, -10]], 6); c.beginPath(); c.arc(0, 44, 7, 0, TAU); c.fillStyle = INK; c.fill(); }
  else if (kind === 'rabbit') { for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 16, -66, 12, 38, sx * 0.15, 0, TAU); fillStroke(c, '#e9e2f0', 4); } c.beginPath(); c.ellipse(0, 0, 44, 40, 0, 0, TAU); fillStroke(c, '#e9e2f0', 4); eyes([[-16, -6], [16, -6]], 6); c.beginPath(); c.arc(0, 10, 6, 0, TAU); c.fillStyle = '#ff9ab0'; c.fill(); }
  else if (kind === 'mouse') { for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 30, -30, 20, 0, TAU); fillStroke(c, '#b8aab8', 4); } c.beginPath(); c.ellipse(0, 4, 38, 32, 0, 0, TAU); fillStroke(c, '#c8bcc8', 4); eyes([[-12, -2], [12, -2]], 5); c.beginPath(); c.arc(0, 22, 6, 0, TAU); c.fillStyle = '#ff9ab0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(36, 20); c.quadraticCurveTo(80, 40, 70, -10); c.stroke(); }
  else if (kind === 'tree') { c.fillStyle = '#7a5230'; c.fillRect(-12, -10, 24, 70); for (const [a, b, r] of [[0, -60, 46], [-36, -30, 34], [36, -30, 34]]) { c.beginPath(); c.arc(a, b, r, 0, TAU); fillStroke(c, '#3f9b54', 4); } c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(80, -90, 20, 0, TAU); c.fill(); }
  else if (kind === 'leaf') { c.beginPath(); c.moveTo(-50, 30); c.quadraticCurveTo(-40, -50, 50, -40); c.quadraticCurveTo(40, 40, -50, 30); fillStroke(c, '#58b86a', 4); c.strokeStyle = '#2f7f45'; c.lineWidth = 4; c.beginPath(); c.moveTo(-50, 30); c.lineTo(40, -32); c.stroke(); }
  else if (kind === 'caterpillar') { for (let i = 4; i >= 0; i--) { c.beginPath(); c.arc(-50 + i * 24, Math.sin(t * 6 + i) * 6, i === 4 ? 24 : 20, 0, TAU); fillStroke(c, i === 4 ? '#7cd06a' : '#9be38f', 4); } eyes([[48, -6]], 5); }
  else if (kind === 'bird') { c.beginPath(); c.ellipse(0, 0, 46, 36, 0, 0, TAU); fillStroke(c, '#ff5f6a', 4); c.beginPath(); c.ellipse(-6, 4, 26, 16, -0.4, 0, TAU); fillStroke(c, '#e0454f', 3); poly(c, [[40, -6], [66, 2], [40, 10]]); fillStroke(c, '#ffb020', 3); eyes([[24, -10]], 5); poly(c, [[-44, -4], [-76, -16], [-70, 12]]); fillStroke(c, '#e0454f', 3); }
  c.restore();
}
// a museum card with a picture and a label
function critterCard(c, kind, label, x, y, s, t, col = '#fffaf0', tag) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rrect(c, -110, -120, 220, 250, 18); fillStroke(c, col, 6, '#c9b48a');
  drawCritter(c, kind, 0, -20, 0.95, t);
  c.font = `34px ${FONT_TITLE}`; c.textAlign = 'center'; c.fillStyle = INK; c.fillText(label, 0, 100);
  if (tag) { rrect(c, -90, -150, 180, 44, 22); fillStroke(c, tag[1], 4); c.font = `28px ${FONT_TITLE}`; c.fillStyle = '#fff'; c.fillText(tag[0], 0, -118); }
  c.restore();
}
function arrow(c, x1, y1, x2, y2, col = '#ffd23f') {
  c.save(); c.strokeStyle = INK; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  c.strokeStyle = col; c.lineWidth = 9; c.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1); c.translate(x2, y2); c.rotate(a); poly(c, [[10, 0], [-24, -20], [-24, 20]]); fillStroke(c, col, 4); c.restore();
}
// the old map hologram the crystal projects: the Sky Library, 7 gates, and a lone figure
function drawHoloMap(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.globalAlpha = 0.9;
  const g = c.createRadialGradient(0, 0, 20, 0, 0, 520); g.addColorStop(0, 'rgba(255,79,216,.25)'); g.addColorStop(1, 'rgba(255,79,216,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 520, 0, TAU); c.fill();
  c.strokeStyle = '#ff9ae8'; c.lineWidth = 5; c.fillStyle = 'rgba(255,154,232,.18)';
  // island
  c.beginPath(); c.moveTo(-300, 40); c.lineTo(300, 40); c.lineTo(160, 140); c.lineTo(0, 260); c.lineTo(-160, 140); c.closePath(); c.fill(); c.stroke();
  // library building
  c.beginPath(); c.rect(-180, -120, 360, 160); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-220, -120); c.lineTo(0, -230); c.lineTo(220, -120); c.closePath(); c.fill(); c.stroke();
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.rect(i * 66 - 14, -100, 28, 120); c.stroke(); }
  // vault door under the island
  c.beginPath(); c.arc(0, 150, 46, 0, TAU); c.stroke(); titleText(c, '0', 0, 152, 60, '#ffd6f7', { stroke: '#7a1a6a' });
  // seven gate dots in a ring
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + i / 7 * TAU; const px = Math.cos(a) * 420, py = 40 + Math.sin(a) * 230; c.beginPath(); c.arc(px, py, 18, 0, TAU); c.fillStyle = i < (o.sealed ?? 0) ? '#7ff0ff' : '#ff9ae8'; c.fill(); c.setLineDash([8, 10]); c.beginPath(); c.moveTo(px, py); c.lineTo(0, 150); c.stroke(); c.setLineDash([]); }
  // the keeper: a small figure with a crystal
  if (o.keeper) { c.save(); c.translate(260, -40); c.fillStyle = 'rgba(255,214,247,.8)'; c.beginPath(); c.arc(0, -70, 22, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-34, 40); c.lineTo(-20, -44); c.lineTo(20, -44); c.lineTo(34, 40); c.closePath(); c.fill(); c.fillStyle = '#fff'; poly(c, [[30, -40], [44, -60], [56, -40], [44, -20]]); c.fill(); c.restore(); }
  c.fillStyle = 'rgba(255,255,255,.07)'; for (let yy = -300; yy < 300; yy += 8) c.fillRect(-520, yy + (t * 40) % 8, 1040, 3);
  c.restore();
}
// Code Breaker badge
function drawBadge(c, x, y, s, t = 0) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-60, -60, 60, 60); RAINBOW.forEach((col, i) => g.addColorStop(i / 6, col));
  c.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = i % 2 ? 62 : 80; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); fillStroke(c, g, 6);
  c.beginPath(); c.arc(0, 0, 46, 0, TAU); fillStroke(c, '#100a2e', 5);
  prismIcon(c, 0, 4, 0.35, 0);
  c.restore();
  sparkle(c, x + 60 * s, y - 60 * s, 0.8 + Math.sin(t * 5) * 0.3);
}
