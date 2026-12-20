'use strict';
// Prism Code art for Episode 3 (The Frozen Fountain): snow, ice, thermometers, Frostbyte.
CH.frost = { name: 'Frostbyte', tag: '#9be8ff' };
OFFSCREEN.add('frost');

// a six-armed snowflake
function flake(c, x, y, r, a = 0, col = '#fff') {
  c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = col; c.lineWidth = Math.max(1.5, r * 0.16); c.lineCap = 'round';
  for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); c.moveTo(0, -r * 0.55); c.lineTo(r * 0.28, -r * 0.8); c.moveTo(0, -r * 0.55); c.lineTo(-r * 0.28, -r * 0.8); c.stroke(); }
  c.restore();
}
// falling snow over the whole screen (screen space). amt 0..1
function snowfall(c, t, amt = 1, seed = 7) {
  const r = rng(seed), n = Math.round(90 * amt);
  c.save(); c.fillStyle = '#fff';
  for (let i = 0; i < n; i++) {
    const sp = 40 + r() * 70, x0 = r() * W, ph = r() * 1000, sz = 3 + r() * 6;
    const y = ((ph + t * sp) % (H + 40)) - 20, x = (x0 + Math.sin(t * 0.8 + ph) * 30 + 2000) % W;
    c.globalAlpha = 0.55 + (sz / 9) * 0.45; c.beginPath(); c.arc(x, y, sz, 0, TAU); c.fill();
  }
  c.restore();
}
// rising steam wisps at (x,y)
function steam(c, x, y, t, s = 1, n = 3, a = 0.6) {
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const k = ((t * 0.5 + i / n) % 1);
    c.globalAlpha = a * Math.sin(k * Math.PI); c.strokeStyle = '#fff'; c.lineWidth = 10 * s;
    c.beginPath();
    for (let j = 0; j <= 10; j++) { const yy = y - (k * 120 + j * 9) * s, xx = x + (i - (n - 1) / 2) * 26 * s + Math.sin(j * 0.7 + t * 3 + i) * 10 * s; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
    c.stroke();
  }
  c.restore();
}
// breath puff for characters out in the cold
function puff(c, x, y, t, s = 1) {
  const k = (t * 0.7) % 1; if (k > 0.6) return;
  c.save(); c.globalAlpha = 0.6 * (1 - k / 0.6); c.fillStyle = '#fff';
  for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x + (k * 80 + i * 14) * s, y - (k * 30 + i * 6) * s, (10 + k * 30 + i * 4) * s, 0, TAU); c.fill(); }
  c.restore();
}

// ---------------------------------------------------------------- places
BG.snowpark = (c) => blit(c, cached('snowpark', 0, 0, W, H, x => {
  const g = x.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, '#9fb6d8'); g.addColorStop(1, '#e6eef8'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const far = skyline(x, 401, 520, 120, 260, '#aebcd4', null); windows(x, far, 402, ['#e8eef8'], 0.4);
  x.fillStyle = '#f4f8ff'; for (const b of far) x.fillRect(b[0] - 3, b[1] - 6, b[2] + 6, 12);
  x.fillStyle = '#f2f6fc'; x.fillRect(0, 520, W, 380);
  x.fillStyle = '#e1e9f5'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(i * 210 + 40, 560 + (i % 3) * 40, 160, 22, 0, 0, TAU); x.fill(); }
  for (const [tx, ty, s] of [[120, 560, 1.2], [1450, 570, 1.1], [330, 540, 0.8], [1250, 545, 0.85]]) {
    x.fillStyle = '#6a4a30'; x.fillRect(tx - 14 * s, ty - 60 * s, 28 * s, 160 * s);
    for (const [a, b, r] of [[0, -150, 90], [-70, -100, 70], [70, -100, 70]]) {
      x.fillStyle = '#4f7f68'; x.beginPath(); x.arc(tx + a * s, ty + b * s, r * s, 0, TAU); x.fill();
      x.fillStyle = '#fbfdff'; x.beginPath(); x.arc(tx + a * s, ty + b * s - r * s * 0.35, r * s * 0.8, Math.PI * 1.05, Math.PI * 1.95); x.closePath(); x.fill();
    }
  }
  // icy path
  x.fillStyle = '#cfe6f7'; x.beginPath(); x.ellipse(800, 760, 700, 120, 0, 0, TAU); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 5; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(300 + i * 160, 730 + (i % 2) * 40); x.lineTo(360 + i * 160, 720 + (i % 2) * 40); x.stroke(); }
  // a bench with snow on it
  x.fillStyle = '#7a5230'; x.fillRect(1080, 640, 220, 18); x.fillRect(1090, 658, 14, 50); x.fillRect(1276, 658, 14, 50); x.fillRect(1080, 600, 220, 14);
  x.fillStyle = '#fff'; rrect(x, 1076, 590, 228, 14, 7); x.fill(); rrect(x, 1076, 630, 228, 14, 7); x.fill();
}));
// the same park with the snow gone (end of the episode)
BG.cafe = (c) => blit(c, cached('cafe', 0, 0, W, H, x => {
  x.fillStyle = '#ffe2bf'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#f6cf9f'; for (let k = 0; k < W; k += 80) x.fillRect(k, 0, 40, 620);
  // big window with melting snow outside
  const g = x.createLinearGradient(0, 120, 0, 520); g.addColorStop(0, '#8fd0ff'); g.addColorStop(1, '#eaf6ff'); x.fillStyle = g; x.fillRect(420, 110, 760, 400);
  cloud(x, 620, 210, 0.7); x.fillStyle = '#f2f6fc'; x.fillRect(420, 440, 760, 70); x.fillStyle = '#7cc47f'; x.fillRect(420, 470, 300, 40); x.fillRect(900, 480, 280, 30);
  x.strokeStyle = '#8a5a34'; x.lineWidth = 18; x.strokeRect(420, 110, 760, 400); x.beginPath(); x.moveTo(800, 110); x.lineTo(800, 510); x.stroke();
  // lamps
  for (const lx of [200, 1400]) { x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(lx, 0); x.lineTo(lx, 120); x.stroke(); x.beginPath(); x.moveTo(lx - 50, 170); x.lineTo(lx - 20, 120); x.lineTo(lx + 20, 120); x.lineTo(lx + 50, 170); x.closePath(); fillStroke(x, '#ff924c', 4); const lg = x.createRadialGradient(lx, 180, 5, lx, 180, 160); lg.addColorStop(0, 'rgba(255,230,150,.7)'); lg.addColorStop(1, 'rgba(255,230,150,0)'); x.fillStyle = lg; x.beginPath(); x.arc(lx, 180, 160, 0, TAU); x.fill(); }
  // menu board
  rrect(x, 1260, 240, 260, 300, 14); fillStroke(x, '#2b3a2f', 8, '#8a5a34');
  x.fillStyle = '#f4f1e6'; x.font = `34px ${FONT_TITLE}`; x.textAlign = 'center'; x.fillText('MENU', 1390, 290);
  x.font = `600 24px ${FONT_BODY}`; ['Hot chocolate  £2', 'Marshmallows  20p', 'Banana bread  £1', 'Warm cookie  50p'].forEach((s, i) => x.fillText(s, 1390, 345 + i * 50));
  // table / counter
  x.fillStyle = '#a86a3c'; x.fillRect(0, 620, W, 280); x.fillStyle = '#c4834f'; x.fillRect(0, 620, W, 26);
}));

// ---------------------------------------------------------------- props
// park fountain, base centre (x,y). o {t, frozen 0..1, gate 0..1 (glow under the ice), hole 0..1, sealed}
function drawFountain(c, x, y, s, o = {}) {
  const t = o.t || 0, fz = o.frozen ?? 0, gate = o.gate ?? 0;
  c.save(); c.translate(x, y); c.scale(s, s);
  // pool rim back
  c.beginPath(); c.ellipse(0, -40, 460, 110, 0, Math.PI, TAU); fillStroke(c, '#b9b3c8', 8);
  // pool surface: water or ice
  c.beginPath(); c.ellipse(0, -40, 420, 88, 0, 0, TAU);
  const wg = c.createLinearGradient(0, -130, 0, 50);
  if (fz > 0.5) { wg.addColorStop(0, '#e9f8ff'); wg.addColorStop(1, '#9fd8f2'); } else { wg.addColorStop(0, '#6ec8ff'); wg.addColorStop(1, '#2f7fc0'); }
  c.fillStyle = wg; c.fill();
  // the gate glowing under the surface
  if (gate > 0) {
    c.save(); c.beginPath(); c.ellipse(0, -40, 420, 88, 0, 0, TAU); c.clip();
    const gg = c.createRadialGradient(0, -40, 10, 0, -40, 260); const col = o.sealed ? '127,240,255' : '255,79,216';
    gg.addColorStop(0, `rgba(${col},${0.8 * gate})`); gg.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gg; c.fillRect(-420, -130, 840, 180);
    c.save(); c.scale(1, 0.22); drawGateDoor(c, 0, -180, 0.6, { t, num: 3, sealed: o.sealed ? 1 : 0 }); c.restore();
    c.restore();
  }
  if (fz > 0.5) { // cracks and shine on the ice
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4;
    for (let i = 0; i < 6; i++) { const a = i * 1.1; c.beginPath(); c.moveTo(Math.cos(a) * 80, -40 + Math.sin(a) * 18); c.lineTo(Math.cos(a) * 300, -40 + Math.sin(a) * 66); c.stroke(); }
    if (o.hole) { c.beginPath(); c.ellipse(0, -40, 160 * o.hole, 36 * o.hole, 0, 0, TAU); c.fillStyle = '#4fb2ec'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.stroke(); }
  } else { // ripples
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(0, -40, 60 + k * 340, 14 + k * 72, 0, 0, TAU); c.stroke(); }
    c.globalAlpha = 1;
  }
  // pool rim front
  c.beginPath(); c.ellipse(0, -40, 460, 110, 0, 0, Math.PI); c.lineTo(-460, 20); c.ellipse(0, 20, 460, 110, 0, Math.PI, 0, true); c.closePath(); fillStroke(c, '#d6d0e2', 8);
  if (fz > 0.5) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, -46, 468, 112, 0, 0.1, Math.PI - 0.1); c.lineWidth = 14; c.strokeStyle = '#fff'; c.stroke(); }
  // pillar and bowl
  c.beginPath(); c.moveTo(-40, -60); c.lineTo(-26, -300); c.lineTo(26, -300); c.lineTo(40, -60); c.closePath(); fillStroke(c, '#c9c2d8', 7);
  c.beginPath(); c.ellipse(0, -310, 170, 40, 0, 0, TAU); fillStroke(c, '#d6d0e2', 7);
  c.beginPath(); c.ellipse(0, -300, 170, 40, 0, 0, Math.PI); c.lineTo(-120, -260); c.quadraticCurveTo(0, -230, 120, -260); c.closePath(); fillStroke(c, '#bdb6cc', 7);
  // water jets or ice spikes
  if (fz < 0.5) {
    c.strokeStyle = 'rgba(160,220,255,.9)'; c.lineWidth = 12; c.lineCap = 'round';
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(0, -330); c.quadraticCurveTo(sx * 140, -560 - Math.sin(t * 8) * 8, sx * 260, -80); c.stroke(); }
    c.beginPath(); c.moveTo(0, -330); c.lineTo(0, -520 - Math.sin(t * 9) * 10); c.stroke();
    c.fillStyle = 'rgba(220,245,255,.8)'; for (let i = 0; i < 8; i++) { const k = (t * 1.6 + i / 8) % 1; c.beginPath(); c.arc((i % 2 ? 1 : -1) * (60 + k * 200), -460 + k * 380, 6, 0, TAU); c.fill(); }
  } else {
    c.lineJoin = 'round';
    for (const [sx, h, w] of [[0, 230, 36], [-70, 150, 26], [70, 160, 26], [-130, 90, 20], [130, 100, 20]]) { poly(c, [[sx - w, -330], [sx, -330 - h], [sx + w, -330]]); fillStroke(c, 'rgba(210,245,255,.95)', 5, '#4f8fb8'); }
    for (let i = -6; i <= 6; i++) { if (!i) continue; const l = 20 + ((i * 37) % 30 + 30) % 30; poly(c, [[i * 25 - 8, -268], [i * 25, -268 + l], [i * 25 + 8, -268]]); fillStroke(c, '#e9f8ff', 3, '#6aa8cc'); }
    for (let i = -8; i <= 8; i++) { const l = 18 + ((i * 53) % 26 + 26) % 26; poly(c, [[i * 52 - 9, 54], [i * 52, 54 + l], [i * 52 + 9, 54]]); fillStroke(c, '#e9f8ff', 3, '#6aa8cc'); }
  }
  c.restore();
}
// thermometer (Celsius, -12..12). base bulb at (x,y)
function drawThermo(c, x, y, s, temp, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const lo = o.lo ?? -12, hi = o.hi ?? 12, top = -620, bot = -90, yy = v => lerp(bot, top, (v - lo) / (hi - lo));
  rrect(c, -70, top - 50, 140, bot - top + 120, 40); fillStroke(c, 'rgba(255,255,255,.95)', 6);
  rrect(c, -16, top - 20, 32, bot - top + 40, 16); fillStroke(c, '#eef3fa', 4);
  const tv = clamp(temp, lo, hi), col = tv < 0 ? '#2f8cff' : '#ff3b3b';
  c.fillStyle = col; c.fillRect(-10, yy(tv), 20, bot - yy(tv) + 30);
  c.beginPath(); c.arc(0, 0, 50, 0, TAU); fillStroke(c, col, 6);
  c.font = `600 26px ${FONT_BODY}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = INK; c.strokeStyle = INK;
  for (let v = lo; v <= hi; v++) { const w = v % 5 === 0 ? 24 : 12; c.lineWidth = v === 0 ? 5 : 3; c.beginPath(); c.moveTo(22, yy(v)); c.lineTo(22 + w, yy(v)); c.stroke(); if (v % 4 === 0) { c.textAlign = 'left'; c.fillText(v < 0 ? '−' + (-v) : String(v), 52, yy(v)); } }
  c.restore();
  if (o.label !== false) titleText(c, (temp < 0 ? '−' + (-temp) : temp) + ' °C', x, y + 95 * s, 56 * s, temp < 0 ? '#bfe6ff' : '#ffd0c0');
}
// horizontal number line from lo..hi, centred at x. o {mark, hops:[[from,to],...], hopK 0..1, labelEvery}
function numberLine(c, x, y, w, lo, hi, o = {}) {
  const xx = v => x - w / 2 + (v - lo) / (hi - lo) * w;
  c.save();
  // cold-to-warm band
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#2f8cff'); g.addColorStop(0.5, '#e9e4ff'); g.addColorStop(1, '#ff6a3b');
  rrect(c, x - w / 2 - 20, y - 14, w + 40, 28, 14); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  c.font = `40px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'top';
  for (let v = lo; v <= hi; v++) {
    c.lineWidth = v === 0 ? 6 : 3; c.beginPath(); c.moveTo(xx(v), y - (v === 0 ? 34 : 22)); c.lineTo(xx(v), y + (v === 0 ? 34 : 22)); c.stroke();
    if (!o.labelEvery || v % o.labelEvery === 0) { c.fillStyle = v < 0 ? '#2f6fe0' : v > 0 ? '#e0522f' : INK; c.fillText(v < 0 ? '−' + (-v) : String(v), xx(v), y + 40); }
  }
  if (o.hops) {
    const k = o.hopK ?? 1, n = o.hops.length;
    o.hops.forEach(([a, b], i) => {
      const kk = clamp(k * n - i, 0, 1); if (kk <= 0) return;
      const steps = Math.abs(b - a), dir = Math.sign(b - a);
      for (let j = 0; j < steps * kk; j++) {
        const v0 = a + dir * j, v1 = v0 + dir, mx = (xx(v0) + xx(v1)) / 2;
        c.strokeStyle = i ? '#2f8cff' : '#ff7a1a'; c.lineWidth = 6; c.beginPath(); c.moveTo(xx(v0), y - 30); c.quadraticCurveTo(mx, y - 100, xx(v1), y - 30); c.stroke();
      }
    });
  }
  if (o.mark != null) for (const m of [].concat(o.mark)) { c.beginPath(); c.arc(xx(m), y, 20, 0, TAU); fillStroke(c, '#ffd23f', 5); }
  c.restore();
}
// solid / liquid / gas particle panels, centred at (x,y)
function statesPanel(c, x, y, s, t, show = 3) {
  const P3 = [['SOLID', 'ice', '#bfe6ff'], ['LIQUID', 'water', '#6ec8ff'], ['GAS', 'steam', '#e9e4ff']];
  c.save(); c.translate(x, y); c.scale(s, s);
  P3.forEach(([name, what, col], i) => {
    if (i >= show) return;
    const px = (i - 1) * 440;
    rrect(c, px - 200, -230, 400, 380, 26); fillStroke(c, 'rgba(16,10,46,.85)', 6, col);
    c.save(); rrect(c, px - 180, -210, 360, 300, 18); c.clip(); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(px - 180, -210, 360, 300);
    const r = rng(50 + i);
    for (let k = 0; k < 30; k++) {
      let bx, by;
      if (i === 0) { bx = px - 125 + (k % 6) * 50 + Math.sin(t * 20 + k) * 3; by = -150 + Math.floor(k / 6) * 50 + Math.cos(t * 23 + k) * 3; }
      else if (i === 1) { const a = r() * TAU + t * (0.4 + r() * 0.5); bx = px + Math.cos(a) * (40 + r() * 110); by = -10 + Math.sin(a) * 50 + r() * 30; }
      else { if (k > 12) continue; const vx = (r() - 0.5) * 420, vy = (r() - 0.5) * 360; bx = px + (((r() * 360 + t * vx) % 360) + 360) % 360 - 180; by = -210 + (((r() * 300 + t * vy) % 300) + 300) % 300; }
      c.beginPath(); c.arc(bx, by, 20, 0, TAU); fillStroke(c, col, 3, '#ffffff');
    }
    c.restore();
    titleText(c, name, px, 120, 56, col);
    c.font = `600 30px ${FONT_BODY}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(what, px, 168 + 10);
  });
  c.restore();
}
// Frostbyte: an ice golem. feet at (x,y), ~620 tall. o {melt 0..1, hit, swing, look}
function drawFrostbyte(c, x, y, s, t, o = {}) {
  const melt = o.melt || 0;
  c.save(); c.translate(x + (o.hit ? Math.sin(t * 60) * 10 : 0), y); c.scale(s, s * (1 - melt * 0.75));
  const ag = c.createRadialGradient(0, -320, 30, 0, -320, 440); ag.addColorStop(0, 'rgba(160,230,255,.4)'); ag.addColorStop(1, 'rgba(160,230,255,0)');
  c.fillStyle = ag; c.beginPath(); c.arc(0, -320, 440, 0, TAU); c.fill();
  const ice = (pts, light) => { poly(c, pts); const g = c.createLinearGradient(-200, -600, 200, 0); g.addColorStop(0, light ? '#f4fcff' : '#d4f1ff'); g.addColorStop(1, light ? '#9fd8f2' : '#6fb6dc'); fillStroke(c, g, 6, '#2f6a96'); };
  // legs
  ice([[-150, 0], [-130, -170], [-50, -170], [-40, 0]]); ice([[40, 0], [50, -170], [130, -170], [150, 0]]);
  // arms
  const sw = Math.sin(t * 1.8) * 0.15 + (o.swing || 0);
  for (const sx of [-1, 1]) { c.save(); c.translate(sx * 190, -440); c.rotate(sx * (0.25 + (sx > 0 ? sw : -sw))); ice([[-50, 0], [50, 0], [70, 220], [0, 300], [-70, 220]], true); c.restore(); }
  // body crystal
  ice([[-200, -460], [-150, -180], [0, -130], [150, -180], [200, -460], [90, -540], [-90, -540]]);
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-120, -470); c.lineTo(-90, -240); c.moveTo(60, -500); c.lineTo(110, -330); c.stroke();
  // shoulder spikes
  for (const sx of [-1, 1]) { poly(c, [[sx * 150, -520], [sx * 250, -640], [sx * 200, -500]]); fillStroke(c, '#e9f8ff', 5, '#2f6a96'); }
  // core
  c.beginPath(); c.arc(0, -340, 58, 0, TAU); const cg = c.createRadialGradient(-10, -350, 5, 0, -340, 58); cg.addColorStop(0, '#ffd6f7'); cg.addColorStop(0.5, '#ff4fd8'); cg.addColorStop(1, '#4a0f6b'); fillStroke(c, cg, 6);
  // head
  ice([[-90, -540], [-100, -660], [-40, -700], [40, -700], [100, -660], [90, -540]], true);
  for (const [hx, h] of [[-60, 70], [0, 100], [60, 70]]) { poly(c, [[hx - 22, -695], [hx, -695 - h], [hx + 22, -695]]); fillStroke(c, '#f4fcff', 4, '#2f6a96'); }
  c.save(); c.shadowColor = '#ff4fd8'; c.shadowBlur = 25; c.strokeStyle = '#ff9ae8'; c.lineWidth = 10; c.beginPath(); c.ellipse((o.look || 0) * 20, -615, 20, 27, 0, 0, TAU); c.stroke(); c.restore();
  // drips when melting
  if (melt > 0) { c.fillStyle = '#6ec8ff'; for (let i = 0; i < 9; i++) { const k = (t * 1.3 + i / 9) % 1; c.beginPath(); c.arc(-170 + i * 42, -150 + k * 160, 9, 0, TAU); c.fill(); } }
  c.restore();
  if (!o.hit && melt < 0.5) glitchBars(c, x, y - 340 * s, 420 * s, 680 * s, t, 0.15);
  if (melt > 0) { c.save(); c.globalAlpha = melt; c.fillStyle = '#6ec8ff'; c.beginPath(); c.ellipse(x, y, 260 * s * (0.6 + melt), 40 * s, 0, 0, TAU); c.fill(); c.restore(); }
}
// Baron's freezing machine: a dish with a snowflake core. o {on 0..1}
function drawFreezer(c, x, y, s, t, o = {}) {
  const on = o.on ?? 1;
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.moveTo(-160, 300); c.lineTo(-90, 120); c.lineTo(90, 120); c.lineTo(160, 300); c.closePath(); fillStroke(c, '#3a2c66', 6);
  c.save(); c.rotate(-0.35);
  c.beginPath(); c.ellipse(0, 0, 250, 110, 0, 0, TAU); fillStroke(c, '#5b4a9a', 7);
  c.beginPath(); c.ellipse(0, 0, 200, 80, 0, 0, TAU); const g = c.createRadialGradient(0, 0, 10, 0, 0, 200); g.addColorStop(0, `rgba(220,250,255,${0.5 + on * 0.5})`); g.addColorStop(1, '#1d3f6a'); c.fillStyle = g; c.fill();
  c.restore();
  flake(c, 0, 0, 70, t * 2 * on, '#ffffff');
  c.restore();
}
// Mika's Salt Blaster. o {charge 0..1, fire}
function drawBlaster(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rrect(c, -170, -60, 300, 120, 30); fillStroke(c, '#13a89e', 6);
  rrect(c, 120, -40, 120, 80, 16); fillStroke(c, '#ffd23f', 6);
  c.beginPath(); c.arc(240, 0, 30, 0, TAU); fillStroke(c, '#1d1430', 5);
  rrect(c, -110, -150, 140, 100, 16); fillStroke(c, '#f4f1e6', 5);
  c.fillStyle = INK; c.font = `34px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('SALT', -40, -100);
  for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(-130 + i * 60, 30, 14, 0, TAU); fillStroke(c, i < (o.charge ?? 1) * 4 ? '#7cf07c' : '#245', 4); }
  rrect(c, -40, 60, 50, 110, 14); fillStroke(c, '#0e7a72', 5);
  c.restore();
}
// glowing Zero Crystal
function drawCrystal(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createRadialGradient(0, 0, 10, 0, 0, 160); g.addColorStop(0, 'rgba(255,79,216,.7)'); g.addColorStop(1, 'rgba(255,79,216,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 160 + Math.sin(t * 4) * 12, 0, TAU); c.fill();
  poly(c, [[0, -100], [55, -30], [40, 80], [-40, 80], [-55, -30]]); const cg = c.createLinearGradient(-50, -100, 50, 80); cg.addColorStop(0, '#ffd6f7'); cg.addColorStop(1, '#a01b8f'); fillStroke(c, cg, 5, '#4a0f6b');
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -100); c.lineTo(0, 80); c.moveTo(-55, -30); c.lineTo(55, -30); c.stroke();
  titleText(c, '0', 0, 18, 64, '#fff', { stroke: '#4a0f6b' });
  c.restore();
}
function drawMug(c, x, y, s, t, col = '#ff7a1a') {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.beginPath(); c.arc(70, -60, 34, -1.2, 1.2); c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 9; c.strokeStyle = col; c.stroke();
  rrect(c, -70, -130, 140, 130, 20); fillStroke(c, col, 6);
  c.beginPath(); c.ellipse(0, -128, 66, 16, 0, 0, TAU); fillStroke(c, '#6b3b1e', 4);
  c.fillStyle = '#fff'; for (const [mx, my] of [[-26, -132], [12, -126], [30, -136]]) { rrect(c, mx - 12, my - 8, 24, 16, 5); c.fill(); }
  c.restore();
  steam(c, x, y - 140 * s, t, s * 0.9, 3, 0.6);
}
function snowball(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, TAU); fillStroke(c, '#ffffff', 4, '#7aa2c8'); }
function splat(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.strokeStyle = '#9fc2e0'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = i % 2 ? 60 : 100; i ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(r, 0); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
// snowman, base at (x,y). o {parts 1..3, nose:'carrot'|'banana', scarf, labels}
function drawSnowman(c, x, y, s, o = {}) {
  const parts = o.parts ?? 3, R = [[0, -100, 100], [0, -255, 70], [0, -370, 50]];
  c.save(); c.translate(x, y); c.scale(s, s);
  R.forEach(([bx, by, r], i) => { if (i >= parts) return; c.beginPath(); c.arc(bx, by, r, 0, TAU); fillStroke(c, '#ffffff', 5, '#8fb3d4'); c.fillStyle = 'rgba(143,179,212,.25)'; c.beginPath(); c.arc(bx + r * 0.25, by + r * 0.2, r * 0.8, 0, TAU); c.fill(); });
  if (parts >= 2) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, -290 + i * 34, 8, 0, TAU); c.fillStyle = INK; c.fill(); }
  if (parts >= 3) {
    c.fillStyle = INK; for (const ex of [-18, 18]) { c.beginPath(); c.arc(ex, -385, 7, 0, TAU); c.fill(); }
    if (o.nose === 'banana') { c.save(); c.translate(10, -368); c.rotate(-0.3); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(40, 20, 80, -8); c.quadraticCurveTo(40, 6, 0, -10); fillStroke(c, '#ffd23f', 4); c.restore(); }
    else { poly(c, [[0, -375], [60, -366], [0, -360]]); fillStroke(c, '#ff7a1a', 3); }
    c.beginPath(); c.arc(0, -362, 22, 0.3, Math.PI - 0.3); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    if (o.scarf) { rrect(c, -55, -335, 110, 22, 10); fillStroke(c, '#ff7a1a', 4); rrect(c, 20, -330, 26, 70, 8); fillStroke(c, '#ff7a1a', 4); }
  }
  c.restore();
  if (o.labels) R.forEach(([, by, r], i) => { if (i < parts) titleText(c, o.labels[i], x - (r + 60) * s - 40, y + by * s, 44, '#2f6fe0', { align: 'right' }); });
}
