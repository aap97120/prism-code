'use strict';
// Prism Code, Episode 1: The Night the Numbers Fell.
// Each shot: {ch, music, dur, at, fade, faces, sfx:[[time,name]], lines:[...], draw(c,t,P)}
// A line: {who, text, face, sfx, act(P), delay} or {puzzle:{...}}.
const F = (who, P, o = {}) => Object.assign({ t: P.T, face: P.face(who), talk: P.talk(who), blink: P.blink(who) }, o);
const TET = (P, o = {}) => Object.assign({ t: P.T, mood: P.face('tetra') || 'ok', blink: P.blink('tetra') }, o);
function cam(c, x, y, z) { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); }

// ---------- props used in several shots
const BRICK = (c) => blit(c, cached('bricks', 0, 0, W, H, x => {
  x.fillStyle = '#2a2350'; x.fillRect(0, 0, W, H);
  const r = rng(91);
  for (let y = 0; y < H; y += 60) for (let k = -1; k < 20; k++) {
    const bx = k * 120 + (y / 60 % 2) * 60;
    x.fillStyle = `hsl(${250 + r() * 14},${25 + r() * 10}%,${20 + r() * 8}%)`; x.fillRect(bx + 3, y + 3, 114, 54);
  }
  const g = x.createRadialGradient(800, 450, 100, 800, 450, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,20,.75)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
}));
function bigClock(c, cx, cy, r, t, o = {}) {
  const fly = o.fly || 0;
  c.save(); c.translate(cx, cy);
  if (!o.blank) { const g = c.createRadialGradient(0, 0, r * 0.8, 0, 0, r * 1.5); g.addColorStop(0, 'rgba(255,220,140,.5)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.5, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(0, 0, r * 1.08, 0, TAU); fillStroke(c, '#c99a3c', 8);
  c.beginPath(); c.arc(0, 0, r, 0, TAU); fillStroke(c, o.blank ? '#8b86a8' : '#fff3d6', 6);
  c.strokeStyle = '#3a2a4a';
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, l = k % 5 ? 0.05 : 0.11; c.lineWidth = k % 5 ? 3 : 7; c.beginPath(); c.moveTo(Math.sin(a) * r * 0.95, -Math.cos(a) * r * 0.95); c.lineTo(Math.sin(a) * r * (0.95 - l), -Math.cos(a) * r * (0.95 - l)); c.stroke(); }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (let n = 1; n <= 12; n++) {
    const a = n / 12 * TAU, rr = r * 0.74;
    let x = Math.sin(a) * rr, y = -Math.cos(a) * rr, s = 1, al = 1;
    if (fly > 0) {
      const d = clamp(fly * 1.6 - (n % 4) * 0.12, 0, 1);
      if (d <= 0 && o.blank) continue;
      x += Math.sin(a) * d * r * 2.2 + d * d * r * 1.5; y += -Math.cos(a) * d * r * 1.4 - d * r * 1.6; s = 1 + d * 0.8; al = 1 - d;
      c.save(); c.globalAlpha = al; c.shadowColor = '#7ff0ff'; c.shadowBlur = 30 * d; c.font = `${r * 0.2 * s}px ${FONT_TITLE}`; c.fillStyle = d > 0 ? '#bff8ff' : '#2a1d3d'; c.fillText(n, x, y); c.restore();
    } else if (!o.blank) { c.font = `${r * 0.2}px ${FONT_TITLE}`; c.fillStyle = '#2a1d3d'; c.fillText(n, x, y); }
  }
  c.lineCap = 'round'; c.strokeStyle = '#2a1d3d';
  const ha = o.hour ?? -0.04, ma = o.min ?? -0.1;
  c.lineWidth = r * 0.06; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * r * 0.45, -Math.cos(ha) * r * 0.45); c.stroke();
  c.lineWidth = r * 0.035; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * r * 0.7, -Math.cos(ma) * r * 0.7); c.stroke();
  if (o.sec != null) { c.strokeStyle = '#e0304a'; c.lineWidth = r * 0.015; c.beginPath(); c.moveTo(-Math.sin(o.sec) * r * 0.15, Math.cos(o.sec) * r * 0.15); c.lineTo(Math.sin(o.sec) * r * 0.82, -Math.cos(o.sec) * r * 0.82); c.stroke(); }
  c.beginPath(); c.arc(0, 0, r * 0.05, 0, TAU); c.fillStyle = '#c99a3c'; c.fill();
  c.restore();
}
function streetClock(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#3d4a6b'; c.fillRect(-12, -380, 24, 380); c.fillRect(-40, -20, 80, 20);
  c.beginPath(); c.arc(0, -440, 84, 0, TAU); fillStroke(c, '#3d4a6b', 5);
  c.beginPath(); c.arc(0, -440, 70, 0, TAU); fillStroke(c, '#f4f1ff', 4);
  c.strokeStyle = '#3d4a6b'; c.lineWidth = 8; c.lineCap = 'round'; const wob = Math.sin(t * 9) * 0.08;
  c.beginPath(); c.moveTo(0, -440); c.lineTo(Math.sin(2.1 + wob) * 36, -440 - Math.cos(2.1 + wob) * 36); c.moveTo(0, -440); c.lineTo(Math.sin(-0.5 - wob) * 56, -440 - Math.cos(-0.5 - wob) * 56); c.stroke();
  c.restore();
}
function engine(c, x, y, s, t, o = {}) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const core = o.core ?? 1, sp = o.spin ?? 1;
  // pedestal
  c.beginPath(); c.moveTo(-170, 330); c.lineTo(-110, 160); c.lineTo(110, 160); c.lineTo(170, 330); c.closePath(); fillStroke(c, '#3a2c66', 6);
  c.fillStyle = '#ff4fd8'; for (let k = -2; k <= 2; k++) { c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6 + k); c.fillRect(k * 40 - 8, 230, 16, 40); } c.globalAlpha = 1;
  // glow
  const g0 = c.createRadialGradient(0, 0, 20, 0, 0, 380); g0.addColorStop(0, o.white ? 'rgba(255,255,255,.9)' : `rgba(255,80,220,${0.45 * core})`); g0.addColorStop(1, 'rgba(255,80,220,0)');
  c.fillStyle = g0; c.beginPath(); c.arc(0, 0, 380, 0, TAU); c.fill();
  // rings
  for (let k = 0; k < 3; k++) {
    const a = t * sp * (0.8 + k * 0.35) + k;
    c.save(); c.rotate(k * 1.05 + 0.3);
    c.beginPath(); c.ellipse(0, 0, 230 + k * 30, Math.abs(Math.cos(a)) * (230 + k * 30) + 12, 0, 0, TAU);
    c.lineWidth = 16; c.strokeStyle = INK; c.stroke(); c.lineWidth = 9; c.strokeStyle = ['#8a63ff', '#c45cff', '#5b3bd1'][k]; c.stroke();
    c.restore();
  }
  // core
  const cg = c.createRadialGradient(-30, -30, 10, 0, 0, 120);
  if (o.white) { cg.addColorStop(0, '#fff'); cg.addColorStop(1, '#bff8ff'); }
  else { cg.addColorStop(0, '#ffd6f7'); cg.addColorStop(0.4, '#ff4fd8'); cg.addColorStop(1, '#4a0f6b'); }
  c.beginPath(); c.arc(0, 0, 115 + Math.sin(t * 5) * 5, 0, TAU); fillStroke(c, cg, 7);
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 10; c.beginPath(); c.ellipse(0, -4, 36, 46, 0, 0, TAU); c.stroke();
  c.restore();
}
function tetra3d(c, x, y, s, t, labels) {
  const V = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], Fc = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]];
  const ay = t * 0.7, ax = 0.6 + Math.sin(t * 0.5) * 0.3;
  const P = V.map(([a, b, d]) => { let X = a * Math.cos(ay) + d * Math.sin(ay), Z = -a * Math.sin(ay) + d * Math.cos(ay), Y = b; const Y2 = Y * Math.cos(ax) - Z * Math.sin(ax), Z2 = Y * Math.sin(ax) + Z * Math.cos(ax); return [x + X * s, y + Y2 * s, Z2]; });
  const cols = ['#ff5c8a', '#ffd23f', '#38d9ff', '#7cf07c'];
  const order = Fc.map((f, i) => [i, (P[f[0]][2] + P[f[1]][2] + P[f[2]][2]) / 3]).sort((a, b) => b[1] - a[1]);
  c.save();
  for (const [i] of order) {
    const f = Fc[i]; poly(c, f.map(k => [P[k][0], P[k][1]]));
    c.globalAlpha = 0.55; c.fillStyle = cols[i]; c.fill(); c.globalAlpha = 1; c.lineWidth = 7; c.strokeStyle = '#fff'; c.lineJoin = 'round'; c.stroke();
    if (labels) { const mx = (P[f[0]][0] + P[f[1]][0] + P[f[2]][0]) / 3, my = (P[f[0]][1] + P[f[1]][1] + P[f[2]][1]) / 3; c.font = `56px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 8; c.strokeStyle = INK; c.strokeText(i + 1, mx, my); c.fillStyle = '#fff'; c.fillText(i + 1, mx, my); }
  }
  c.restore();
}
function titleText(c, text, x, y, size, fill, o = {}) {
  c.save(); c.font = `${size}px ${FONT_TITLE}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle';
  if (o.skew) c.transform(1, 0, o.skew, 1, 0, 0);
  c.lineJoin = 'round'; c.lineWidth = size * 0.16; c.strokeStyle = o.stroke || INK; c.strokeText(text, x, y);
  c.fillStyle = fill; c.fillText(text, x, y); c.restore();
}
function logo(c, x, y, s, t) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-420, 0, 420, 0); RAINBOW.forEach((col, i) => g.addColorStop(i / 6, col));
  c.save(); c.transform(1, 0, -0.12, 1, 0, 0);
  c.font = `190px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineJoin = 'round'; c.lineWidth = 34; c.strokeStyle = '#fff'; c.strokeText('PRISM CODE', 0, 0);
  c.lineWidth = 18; c.strokeStyle = INK; c.strokeText('PRISM CODE', 0, 0);
  c.fillStyle = g; c.fillText('PRISM CODE', 0, 0);
  c.restore();
  prismIcon(c, -470, -10, 0.9, 0);
  c.restore();
}
function cardPanel(c, t, colA, colB, name, tag, side) {
  c.fillStyle = colA; c.fillRect(0, 0, W, H);
  c.fillStyle = colB; poly(c, [[side > 0 ? 700 : 0, 0], [side > 0 ? W : 900, 0], [side > 0 ? W : 700, H], [side > 0 ? 900 : 0, H]]); c.fill();
  speedLines(c, side > 0 ? 400 : 1200, 450, t, 'rgba(255,255,255,.18)', 40, 200);
  const k = easeOut(seg(t, 0.15, 0.6));
  const tx = side > 0 ? lerp(1700, 1080, k) : lerp(-100, 520, k);
  titleText(c, name, tx, 380, 120, '#fff', { skew: -0.12 });
  c.save(); c.globalAlpha = seg(t, 0.5, 0.9); titleText(c, tag, tx, 490, 54, '#ffd23f', { skew: -0.12 }); c.restore();
}

// ---------- the episode
const EP1 = {
  id: 'ep1', num: 1, title: 'The Night the Numbers Fell',
  blurb: 'Every number in Aurora Bay vanishes overnight. Ren, Mika and their robot Tetra follow a trail of glowing digits to stop Baron Zero, and they need your help to crack three code locks.',
  next: { num: 2, title: 'The New Code Breaker' },
  shots: [
    // ===================== COLD OPEN
    { ch: 'Cold open', music: 'mystery', dur: 8, fade: 1.2, sfx: [[5.6, 'tick'], [6.6, 'tock'], [7.6, 'tick']],
      draw(c, t, P) {
        c.save(); cam(c, 800, lerp(-330, 430, ease(seg(t, 0.5, 7.5))), 1);
        BG.night(c); BG.nightLights(c, 1); towerClock(c, 430, -660, 40, t, false);
        digits(c, P.T, 4, 14, (i, ph, sp) => ({ x: 100 + ph * 1400, y: 760 - ((P.T * 20 * sp + i * 60) % 400), a: 0.25 }));
        c.restore();
        caption(c, 'Aurora Bay. 11:59 at night.', seg(t, 1.5, 2.3) - seg(t, 6.8, 7.6));
      } },
    { ch: 'Cold open', dur: 4.6, sfx: [[0.2, 'tick'], [1.2, 'tock'], [2.2, 'tick'], [3.2, 'tock']],
      draw(c, t, P) {
        c.save(); cam(c, 800, 450, lerp(1, 1.12, t / 4.6));
        BRICK(c);
        const sec = Math.floor(t) / 60 * TAU + 54 / 60 * TAU, min = t > 3.2 ? 0 : -0.1;
        bigClock(c, 800, 450, 320, t, { sec, min });
        c.restore();
        if (t > 3.2) flash(c, 0.5 - (t - 3.2) * 0.8, '#ffe9a8');
      } },
    { ch: 'Cold open', at: 0.8,
      lines: [{ who: 'baron', text: 'Tick... tock. Tick... tock.' }, { who: 'baron', text: 'Every clock. Every sum. Every number in this city...' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 450, lerp(1, 1.15, ease(t / 9)));
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05061c'); g.addColorStop(1, '#2b1f5c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        const mg = c.createRadialGradient(800, 330, 100, 800, 330, 520); mg.addColorStop(0, 'rgba(255,240,210,.55)'); mg.addColorStop(1, 'rgba(255,240,210,0)'); c.fillStyle = mg; c.fillRect(0, 0, W, H);
        c.fillStyle = '#fff4dc'; c.beginPath(); c.arc(800, 330, 250, 0, TAU); c.fill();
        c.fillStyle = '#1a1640'; c.fillRect(0, 760, W, 200); c.fillRect(560, 690, 480, 80);
        drawBaron(c, 800, 790, 0.95, { t: P.T, glow: P.talk('baron') ? 1 : 0.4 });
        c.restore();
      } },
    { ch: 'Cold open', at: 0.4, sfx: [[0.4, 'glitch']],
      lines: [{ who: 'baron', text: '...will belong to ZERO!' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 450, lerp(1, 1.25, ease(t / 3)));
        c.fillStyle = '#0a0518'; c.fillRect(-50, -50, W + 100, H + 100);
        speedLines(c, 800, 400, P.T, 'rgba(180,92,255,.35)', 50, 300);
        drawBaron(c, 800, 400 + 520 * 2.6, 2.6, { t: P.T, glow: 1, glitch: t < 0.8 ? 1 : 0.15 });
        c.restore();
      } },
    { ch: 'Cold open', dur: 5.6, sfx: [[0.5, 'zap'], [1.1, 'boom'], [1.6, 'whoosh']],
      draw(c, t, P) {
        const sh = t > 1.1 && t < 1.8 ? (1.8 - t) * 30 : 0;
        c.save(); c.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
        cam(c, lerp(430, 640, ease(seg(t, 1.5, 5.5))), lerp(-600, -420, ease(seg(t, 1.5, 5.5))), lerp(1.7, 1.2, ease(seg(t, 1.5, 5.5))));
        BG.night(c); BG.nightLights(c, 1);
        const blank = t > 1.1;
        towerClock(c, 430, -660, 40, t, blank);
        // beam from the dark
        if (t > 0.4 && t < 1.3) { const k = seg(t, 0.4, 1.0); c.save(); c.globalAlpha = 1 - seg(t, 1.0, 1.3); c.strokeStyle = '#e07bff'; c.shadowColor = '#ff4fd8'; c.shadowBlur = 40; c.lineWidth = 18; c.beginPath(); c.moveTo(-200, -900); c.lineTo(lerp(-200, 430, k), lerp(-900, -660, k)); c.stroke(); c.restore(); }
        if (t > 1.1) {
          digits(c, t, 9, 60, (i, ph, sp) => { const d = (t - 1.1) * sp * 0.6 - ph * 0.3; if (d < 0) return null; return { x: 430 + Math.cos(ph * TAU) * d * 260 + d * d * 300, y: -660 + Math.sin(ph * TAU) * d * 160 + d * d * 220, a: clamp(1.6 - d, 0, 1), s: 1 + d * 0.4 }; });
        }
        c.restore();
        flash(c, t > 1.1 ? 1 - (t - 1.1) * 2 : 0);
      } },
    { ch: 'Cold open', at: 2.4, dur: 6.5,
      lines: [{ who: 'baron', text: 'Ha ha ha ha ha!', face: 'laugh' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, lerp(380, 450, t / 6), 1.05);
        BG.night(c);
        // lights go out from left to right
        const cut = lerp(-200, 1900, ease(seg(t, 0.6, 3.6)));
        c.save(); c.beginPath(); c.rect(cut, -900, 2400, 2000); c.clip(); BG.nightLights(c, 1); c.restore();
        towerClock(c, 430, -660, 40, t, true);
        digits(c, P.T, 12, 70, (i, ph, sp) => { const x0 = -100 + ph * 1800; if (x0 > cut) return null; const d = ((t - (x0 + 200) / 2100 * 3 - 0.6) * sp * 0.5); if (d < 0 || d > 1) return null; return { x: lerp(x0, 430, d * d), y: lerp(780 - (i % 5) * 60, -560, d), a: 1 - d * 0.6, s: 1 - d * 0.5 }; });
        c.restore();
        flash(c, seg(t, 5.6, 6.5), '#000');
      } },

    // ===================== OPENING TITLES
    { ch: 'Opening', music: 'theme', dur: 3.2, sfx: [[0.1, 'whoosh']],
      draw(c, t, P) {
        streaks(c, t, 'rgba(255,255,255,.5)', '#2f6fe0');
        c.fillStyle = '#ff7a1a'; poly(c, [[0, 640], [W, 520], [W, 900], [0, 900]]); c.fill();
        drawFig(c, CH.ren, lerp(-200, 800, easeOut(seg(t, 0, 1.2))), 830, 1.1, F('ren', P, { pose: 'run', face: 'grin', t: P.T }));
        drawTetra(c, lerp(-500, 1180, easeOut(seg(t, 0.4, 1.6))), 300, 0.8, TET(P, { mood: 'happy' }));
      } },
    { ch: 'Opening', dur: 3.4, sfx: [[0.35, 'slam'], [1.2, 'sparkle']],
      draw(c, t, P) {
        c.fillStyle = '#100a2e'; c.fillRect(0, 0, W, H);
        RAINBOW.forEach((col, i) => { c.fillStyle = col; c.globalAlpha = 0.85; poly(c, [[800, 450], [lerp(-400, 2000, i / 7) + t * 60, -100], [lerp(-400, 2000, (i + 1) / 7) + t * 60, -100]]); c.fill(); poly(c, [[800, 450], [lerp(2000, -400, i / 7) - t * 60, 1000], [lerp(2000, -400, (i + 1) / 7) - t * 60, 1000]]); c.fill(); });
        c.globalAlpha = 1;
        const k = easeBack(seg(t, 0.15, 0.55));
        logo(c, 830, 450, 0.2 + k * 0.8, t);
        for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 560, 450 + Math.sin(a) * 250, 1 + Math.sin(t * 6 + i) * 0.6); }
        flash(c, t > 0.35 ? 0.9 - (t - 0.35) * 3 : 0);
      } },
    { ch: 'Opening', dur: 2.7, sfx: [[0.1, 'swish']], faces: { ren: 'grin' },
      draw(c, t, P) { cardPanel(c, t, '#ff7a1a', '#2f6fe0', 'REN HOSHINO', 'Counts everything', 1); drawBust(c, CH.ren, lerp(-200, 420, easeOut(seg(t, 0, 0.5))), 380, 1.35, F('ren', P)); } },
    { ch: 'Opening', dur: 2.7, sfx: [[0.1, 'swish']], faces: { mika: 'happy' },
      draw(c, t, P) { cardPanel(c, t, '#13a89e', '#ff6fae', 'MIKA AOYAMA', 'Can build anything', -1); drawBust(c, CH.mika, lerp(1800, 1180, easeOut(seg(t, 0, 0.5))), 380, 1.35, F('mika', P)); } },
    { ch: 'Opening', dur: 2.7, sfx: [[0.1, 'swish'], [0.6, 'beep']],
      draw(c, t, P) { cardPanel(c, t, '#1b2f6b', '#38d9ff', 'TETRA', '4 faces. 1 big heart.', 1); drawTetra(c, lerp(-200, 420, easeOut(seg(t, 0, 0.5))), 430, 1.7, TET(P, { mood: 'happy' })); } },
    { ch: 'Opening', dur: 2.9, sfx: [[0.1, 'glitch']],
      draw(c, t, P) { cardPanel(c, t, '#0a0518', '#3a1c63', 'BARON ZERO', 'Wants a world with no numbers', -1); drawBaron(c, lerp(1800, 1180, easeOut(seg(t, 0, 0.5))), 1180, 1.6, { t: P.T, glitch: 0.4, glow: 1 }); } },
    { ch: 'Opening', dur: 5.2, sfx: [[1.4, 'slam']], faces: { ren: 'grin', mika: 'happy' },
      draw(c, t, P) {
        const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f6fe0'); g.addColorStop(1, '#ff9a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
        speedLines(c, 800, 360, P.T, 'rgba(255,255,255,.4)', 60, 300);
        drawFig(c, CH.mika, 560, 860, 1, F('mika', P, { pose: 'cheer' }));
        drawFig(c, CH.ren, 1040, 860, 1, F('ren', P, { pose: 'point' }));
        drawTetra(c, 800, 290, 0.8, TET(P, { mood: 'happy' }));
        const k = easeBack(seg(t, 1.3, 1.8));
        c.save(); c.globalAlpha = seg(t, 1.3, 1.5);
        c.fillStyle = 'rgba(16,10,46,.85)'; c.fillRect(0, 640 + (1 - k) * 300, W, 200);
        titleText(c, 'EPISODE 1', 800, 690 + (1 - k) * 300, 56, '#ffd23f');
        titleText(c, 'The Night the Numbers Fell', 800, 770 + (1 - k) * 300, 84, '#fff');
        c.restore();
        flash(c, seg(t, 4.6, 5.2), '#000');
      } },

    // ===================== MORNING
    { ch: 'Morning', music: 'day', at: 0.6, fade: 0.6, faces: { ren: 'worried' },
      lines: [{ who: 'ren', text: 'Late, late, LATE! My alarm clock didn\'t ring!' }, { who: 'ren', text: 'It just showed... nothing!' }],
      draw(c, t, P) {
        const off = (P.T * 900) % W;
        c.save(); c.translate(-off, 0); BG.street(c); c.translate(W, 0); BG.street(c); c.restore();
        streaks(c, P.T, 'rgba(255,255,255,.35)', 'rgba(0,0,0,0)', -1);
        drawFig(c, CH.ren, 760, 860, 1, F('ren', P, { pose: 'run', headExtra: x => { if (P.talk('ren') > 0.05) return; x.save(); x.translate(10, 98); x.rotate(0.1); rrect(x, -50, -26, 100, 52, 14); fillStroke(x, '#f6c26b', 5); rrect(x, -38, -16, 76, 32, 8); x.fillStyle = '#ffe7a8'; x.fill(); x.restore(); } }));
      } },
    { ch: 'Morning', at: 0.7, faces: { ren: 'surprised' }, sfx: [[0.3, 'step']],
      lines: [{ who: 'ren', text: 'Huh? That clock has no numbers on it!' }, { who: 'ren', text: 'And the hands are just... wobbling.', face: 'worried' }],
      draw(c, t, P) {
        c.save(); cam(c, 900, 420, 1.25); BG.street(c); streetClock(c, 1120, 730, 1.15, P.T); c.restore();
        drawBust(c, CH.ren, 430, 420, 1.35, F('ren', P, { look: 0.8 }));
      } },
    { ch: 'Morning', at: 0.5, faces: { ren: 'worried' },
      lines: [{ who: 'ren', text: 'The bus sign is blank. Even the traffic lights are confused!' }],
      draw(c, t, P) {
        c.save(); cam(c, 700, 420, 1.3); BG.street(c); c.restore();
        // bus sign
        c.save(); c.translate(520, 260); rrect(c, -330, -90, 660, 180, 16); fillStroke(c, '#1b1b2a', 8);
        c.font = `64px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = Math.sin(P.T * 13) > 0 ? '#ffb020' : '#6b4a10'; c.fillText('BUS ___  IN __ MIN', 0, 0); c.restore();
        // traffic light
        c.save(); c.translate(520, 470); rrect(c, -70, -10, 140, 330, 20); fillStroke(c, '#2b2b3a', 6);
        const k = Math.floor(P.T * 7) % 3; ['#ff3b3b', '#ffd23f', '#3ddc5a'].forEach((col, i) => { c.beginPath(); c.arc(0, 60 + i * 100, 40, 0, TAU); c.fillStyle = i === k ? col : '#444'; c.fill(); });
        c.restore();
        drawBust(c, CH.ren, 1200, 430, 1.35, F('ren', P, { look: -0.8, flip: 1 }));
      } },
    { ch: 'Morning', at: 1.2, faces: { mika: 'surprised', ren: 'surprised' },
      lines: [{ who: 'mika', text: 'Ren! You noticed it too?' }, { who: 'ren', text: 'Mika! Every number in town has disappeared!' }],
      draw(c, t, P) {
        BG.street(c);
        const k = easeOut(seg(t, 0, 1.2));
        drawFig(c, CH.ren, 520, 860, 0.95, F('ren', P, { pose: 'stand' }));
        drawFig(c, CH.mika, lerp(1800, 1060, k), 860, 0.95, F('mika', P, { pose: k < 1 ? 'run' : 'stand', facing: -1 }));
        drawTetra(c, lerp(1900, 1300, easeOut(seg(t, 0.2, 1.5))), 380, 0.55, TET(P));
      } },
    { ch: 'Morning', at: 0.5, faces: { tetra: 'alarm' }, sfx: [[0.3, 'beep']],
      lines: [{ who: 'tetra', text: 'Beep boop! Scanning... Number level in Aurora Bay: ZERO percent!' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 450, 1.6); BG.street(c); c.restore();
        c.fillStyle = 'rgba(20,40,90,.35)'; c.fillRect(0, 0, W, H);
        // scan lines
        c.strokeStyle = 'rgba(120,240,255,.5)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { const y = (P.T * 300 + k * 160) % H; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        drawTetra(c, 800, 420, 2.2, TET(P));
        titleText(c, '0%', 1330, 230, 130, '#ff3b5c');
      } },
    { ch: 'Morning', at: 0.4, faces: { mika: 'neutral', ren: 'surprised' },
      lines: [{ who: 'mika', text: 'Tetra picked up something strange last night. A trail of glowing numbers!' }, { who: 'ren', text: 'Glowing numbers? Where did they go?' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 400, 1.15); BG.street(c); c.restore();
        drawBust(c, CH.mika, 450, 440, 1.3, F('mika', P, { look: 0.6 }));
        drawBust(c, CH.ren, 1170, 450, 1.25, F('ren', P, { look: -0.6, flip: 1 }));
      } },
    { ch: 'Morning', at: 0.8, faces: { ren: 'determined', tetra: 'ok' },
      lines: [{ who: 'mika', text: 'Up there. They lead to the old observatory on Comet Hill.' }, { who: 'ren', text: 'Then that\'s where we\'re going!' }, { who: 'tetra', text: 'But school starts in... ERROR. I can\'t count!', face: 'alarm' }],
      draw(c, t, P) {
        c.save(); cam(c, lerp(700, 900, ease(t / 8)), lerp(560, 420, ease(t / 8)), 1.1); BG.hill(c);
        digits(c, P.T, 21, 40, (i, ph, sp) => { const d = (P.T * 0.12 * sp + ph) % 1; return { x: lerp(200, 930, d) + Math.sin(d * 9 + i) * 40, y: lerp(880, 380, d) + Math.cos(d * 7 + i) * 30, a: Math.sin(d * Math.PI) }; });
        c.restore();
      } },

    // ===================== OBSERVATORY
    { ch: 'The observatory', music: 'tension', at: 2.2, fade: 0.6,
      lines: [{ who: 'mika', text: 'Look! The door has some kind of number lock.', face: 'surprised' }],
      draw(c, t, P) {
        c.save(); cam(c, 900, 520, 1.35); BG.hill(c);
        c.save(); c.globalAlpha = 0.6 + Math.sin(P.T * 3) * 0.2; c.fillStyle = '#ff4fd8'; c.beginPath(); c.ellipse(930, 250, 260, 50, 0, 0, TAU); c.fill(); c.restore();
        const k = easeOut(seg(t, 0, 2.2)), walking = t < 2.2;
        drawFig(c, CH.mika, lerp(560, 820, k), 790, 0.36, F('mika', P, { pose: walking ? 'walk' : 'point' }));
        drawFig(c, CH.ren, lerp(450, 720, k), 800, 0.36, F('ren', P, { pose: walking ? 'walk' : 'stand' }));
        drawTetra(c, lerp(380, 650, k), 560, 0.22, TET(P));
        c.restore();
      } },
    { ch: 'The observatory', at: 0.6, faces: { ren: 'neutral', mika: 'happy' },
      lines: [
        { who: 'ren', text: 'It\'s a pattern! Each number is...' },
        { who: 'mika', text: 'Wait! Don\'t say it! Let\'s see if YOU can crack it first!' },
        { puzzle: { id: 'p1', title: 'Code lock 1', q: 'What number comes next?', show: '3, 6, 12, 24, ?', options: [30, 36, 42, 48], answer: 48,
          hints: { 30: 'Not quite! The jumps get bigger each time. 3 to 6 is +3, but 6 to 12 is +6.', 36: 'Close thinking! What do you do to 3 to get 6? And to 6 to get 12?', 42: 'Hmm. Try doubling: 3 doubled is 6, 6 doubled is 12...' } } },
        { who: 'ren', text: '48! Each number doubles, and 24 doubled is 48!', face: 'grin', sfx: 'door', act: P => P.flags.door = P.t },
        { who: 'mika', text: 'The door\'s opening!', face: 'surprised' },
      ],
      draw(c, t, P) {
        c.fillStyle = '#4a3b78'; c.fillRect(0, 0, W, H);
        const op = P.flags.door ? easeOut(seg(t - P.flags.door, 0.3, 2.3)) : 0;
        // dark inside
        const g = c.createRadialGradient(800, 450, 20, 800, 450, 600); g.addColorStop(0, '#ff4fd8'); g.addColorStop(0.3, '#3a1060'); g.addColorStop(1, '#07020f');
        c.fillStyle = g; c.fillRect(200, 0, 1200, H);
        for (const sd of [-1, 1]) {
          c.save(); c.translate(sd * op * 600, 0);
          c.beginPath(); c.rect(sd < 0 ? 200 : 800, 0, 600, H); const mg = c.createLinearGradient(200, 0, 1400, 0); mg.addColorStop(0, '#8d86ab'); mg.addColorStop(0.5, '#c9c4dc'); mg.addColorStop(1, '#8d86ab'); fillStroke(c, mg, 8);
          c.fillStyle = '#6f6890'; for (let y = 60; y < H; y += 120) for (const x of sd < 0 ? [240, 760] : [840, 1360]) { c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); }
          c.restore();
        }
        // keypad display
        if (op < 0.2) {
          c.save(); c.globalAlpha = 1 - op * 5; c.translate(800, 220);
          rrect(c, -560, -110, 1120, 220, 26); fillStroke(c, '#141028', 10);
          const vals = ['3', '6', '12', '24', P.flags.door ? '48' : '?'];
          vals.forEach((v, i) => { const x = -440 + i * 220; rrect(c, x - 90, -80, 180, 160, 18); fillStroke(c, i === 4 ? (P.flags.door ? '#1f6b3a' : '#3a1c63') : '#1c2b52', 5, '#38d9ff');
            c.save(); c.shadowColor = '#38d9ff'; c.shadowBlur = 20; titleText(c, v, x, 6, 110, i === 4 ? (P.flags.door ? '#7cf07c' : '#ff9ae8') : '#d8fbff', { stroke: '#0a0a1a' }); c.restore(); });
          c.restore();
        }
        const who = P.speaker();
        if (who === 'mika') drawBust(c, CH.mika, 1380, 520, 0.95, F('mika', P, { look: -0.7, flip: 1 }));
        else drawBust(c, CH.ren, 220, 520, 0.95, F('ren', P, { look: 0.7 }));
      } },

    // ===================== GLITCHLINGS
    { ch: 'Glitchlings', at: 1.0, fade: 0.8, faces: { mika: 'surprised', ren: 'surprised' },
      lines: [{ who: 'mika', text: 'Whoa... it\'s some kind of giant machine!' }, { who: 'ren', text: 'It\'s sucking up all the numbers in the city!', face: 'angry' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, lerp(380, 440, t / 8), 1); BG.dome(c);
        engine(c, 800, 340, 0.8, P.T);
        digits(c, P.T, 31, 50, (i, ph, sp) => { const d = (P.T * 0.25 * sp + ph) % 1, a = ph * TAU + d * 4; return { x: 800 + Math.cos(a) * (1 - d) * 700, y: 340 + Math.sin(a) * (1 - d) * 380, a: d < 0.9 ? 1 : (1 - d) * 10, s: 1 - d * 0.6 }; });
        drawFig(c, CH.ren, 300, 870, 0.6, F('ren', P, { pose: 'stand' }));
        drawFig(c, CH.mika, 140, 870, 0.6, F('mika', P, { pose: 'stand' }));
        drawTetra(c, 460, 520, 0.35, TET(P));
        c.restore();
      } },
    { ch: 'Glitchlings', music: 'battle', at: 1.4, faces: { tetra: 'alarm', ren: 'determined', mika: 'worried' }, sfx: [[0.2, 'pop'], [0.4, 'pop'], [0.6, 'pop'], [0.8, 'glitch'], [1.0, 'pop']],
      lines: [{ who: 'tetra', text: 'Warning! Glitchlings! They gobble up numbers!' }, { who: 'ren', text: 'Stay behind me!' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 470, 1.05); BG.dome(c); engine(c, 800, 300, 0.6, P.T, { core: 0.6 }); c.restore();
        const G = [[1000, 600], [1150, 480], [1300, 640], [1120, 760], [1420, 470], [1460, 720]];
        G.forEach((g, i) => { const k = easeBack(seg(t, 0.2 + i * 0.16, 0.5 + i * 0.16)); if (k > 0) drawGlitchling(c, g[0], g[1], 0.85 * k, P.T, i + 1); });
        drawFig(c, CH.mika, 230, 880, 0.62, F('mika', P, { pose: 'stand' }));
        drawFig(c, CH.ren, 520, 880, 0.66, F('ren', P, { pose: 'fight' }));
        drawTetra(c, 380, 420, 0.38, TET(P));
      } },
    { ch: 'Glitchlings', at: 1.6, faces: { tetra: 'low', mika: 'worried' }, sfx: [[0.7, 'zap'], [1.0, 'powerdown']],
      lines: [{ who: 'tetra', text: 'Power... low... To reboot me... answer my... shape question...' }, { who: 'mika', text: 'Tetra\'s backup code! We have to answer it, quick!' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 470, 1.05); BG.dome(c); engine(c, 800, 300, 0.6, P.T, { core: 0.6 }); c.restore();
        const G = [[1000, 600], [1150, 480], [1300, 640], [1120, 760], [1420, 470], [1460, 720]];
        const rush = easeOut(seg(t, 0.2, 0.7)), back = easeOut(seg(t, 0.9, 1.6));
        G.forEach((g, i) => drawGlitchling(c, lerp(g[0], lerp(500, g[0], back), rush * (i < 3 ? 1 : 0.3)), lerp(g[1], lerp(450, g[1], back), rush * (i < 3 ? 1 : 0.3)), 0.85, P.T, i + 1));
        drawFig(c, CH.mika, 230, 880, 0.62, F('mika', P, { pose: 'stand' }));
        drawFig(c, CH.ren, 620, 880, 0.66, F('ren', P, { pose: 'fight' }));
        const f = easeOut(seg(t, 0.7, 1.3));
        drawTetra(c, lerp(380, 420, f), lerp(420, 770, f), 0.38, TET(P, { mood: t < 0.7 ? 'alarm' : 'low' }));
        if (t > 0.7 && t < 1.0) flash(c, 0.6 - (t - 0.7) * 2, '#ff4fd8');
      } },
    { ch: 'Glitchlings', at: 0.3, faces: { tetra: 'low' },
      lines: [
        { puzzle: { id: 'p2', title: 'Tetra\'s reboot code', q: 'How many faces does a tetrahedron have?', show: 'A tetrahedron is a pyramid made only of triangles.', options: [3, 4, 5, 6], answer: 4,
          hints: { 3: 'So close! Don\'t forget the face underneath, on the bottom.', 5: 'That\'s a square-based pyramid. A tetrahedron has a triangle on the bottom.', 6: '6 is how many EDGES it has! Faces are the flat sides.' } } },
        { who: 'tetra', text: 'Reboot complete! 4 faces, 6 edges, 4 corners. I feel GREAT!', face: 'happy', sfx: 'powerup', act: P => P.flags.tetra = P.t },
      ],
      draw(c, t, P) {
        c.fillStyle = '#0d0a26'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(56,217,255,.18)'; c.lineWidth = 2; for (let x = 0; x < W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        const ok = P.flags.tetra != null;
        tetra3d(c, ok ? 1150 : 800, ok ? 300 : 250, ok ? 120 : 150, P.T, ok);
        if (ok) { const k = easeBack(seg(t - P.flags.tetra, 0, 0.8)); drawTetra(c, 520, lerp(760, 380, k), 0.9, TET(P)); for (let i = 0; i < 6; i++) sparkle(c, 520 + Math.cos(P.T * 3 + i) * 180, 400 + Math.sin(P.T * 3 + i) * 140, 1.2); }
        else drawTetra(c, 800, 780, 0.5, TET(P, { mood: 'low' }));
      } },
    { ch: 'Glitchlings', at: 0.3, faces: { mika: 'determined', ren: 'worried' },
      lines: [{ who: 'mika', text: 'Ren! Glitchlings are made of static. Static HATES bright light!' }, { who: 'ren', text: 'But it\'s too dark in here!' }, { who: 'mika', text: 'Then use THIS! Catch!', face: 'grin', sfx: 'whoosh' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 400, 1.2); BG.dome(c); c.restore();
        speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.12)', 30, 350);
        const who = P.speaker();
        if (who === 'ren') drawBust(c, CH.ren, 800, 420, 1.45, F('ren', P));
        else drawBust(c, CH.mika, 800, 420, 1.45, F('mika', P, { tilt: who === 'mika' && P.li === 2 ? -0.1 : 0 }));
      } },
    { ch: 'Glitchlings', at: 1.5, faces: { mika: 'neutral', ren: 'surprised' }, sfx: [[0.1, 'swish'], [1.3, 'sparkle']],
      lines: [{ who: 'mika', text: 'Sunlight looks white, but it\'s really ALL the colours mixed together.' }, { who: 'mika', text: 'A prism splits them up!' }, { who: 'ren', text: 'Red, orange, yellow, green, blue, indigo, violet... Got it!', face: 'determined' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 450, 1); BG.dome(c);
        // sunbeam from roof slit
        const bg = c.createLinearGradient(800, 0, 760, 560); bg.addColorStop(0, 'rgba(255,240,180,.9)'); bg.addColorStop(1, 'rgba(255,240,180,.15)');
        c.fillStyle = bg; poly(c, [[784, 60], [816, 60], [700, 560], [640, 560]]); c.fill();
        const k = seg(t, 0, 1.2), px = lerp(1500, 660, k), py = lerp(300, 520, k) - Math.sin(k * Math.PI) * 300;
        drawFig(c, CH.ren, 640, 880, 0.7, F('ren', P, { pose: k < 1 ? 'stand' : 'hold' }));
        if (k < 1) { c.save(); c.translate(px, py); c.rotate(t * 12); prismIcon(c, 0, 0, 0.55, 0); c.restore(); }
        else { prismIcon(c, 670, 545, 0.5, 0.25 + seg(t, 1.2, 2.2) * 0.75, P.T); }
        drawFig(c, CH.mika, 1180, 880, 0.62, F('mika', P, { pose: 'point', facing: -1 }));
        c.restore();
      } },
    { ch: 'Glitchlings', at: 0.2, dur: 2.6, faces: { ren: 'determined' }, sfx: [[0.1, 'slam']],
      lines: [{ who: 'ren', text: 'PRISM...' }],
      draw(c, t, P) {
        streaks(c, P.T, 'rgba(255,255,255,.4)', '#ff7a1a', 1);
        c.save(); poly(c, [[0, 250], [W, 150], [W, 650], [0, 750]]); c.clip();
        c.fillStyle = '#1a1540'; c.fillRect(0, 0, W, H);
        drawBust(c, CH.ren, 800, 360, 3.6, F('ren', P));
        c.restore();
        c.strokeStyle = '#fff'; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 250); c.lineTo(W, 150); c.moveTo(0, 750); c.lineTo(W, 650); c.stroke();
      } },
    { ch: 'Glitchlings', at: 0.3, dur: 4.6, faces: { ren: 'determined' }, sfx: [[0.3, 'burst'], [1.6, 'pop'], [1.8, 'pop'], [2.0, 'pop'], [2.2, 'pop']],
      lines: [{ who: 'ren', text: '...BURST!!' }],
      draw(c, t, P) {
        const sh = t < 1.4 ? 12 : 0;
        c.save(); c.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
        c.fillStyle = '#120c30'; c.fillRect(-50, -50, W + 100, H + 100);
        speedLines(c, 360, 520, P.T, 'rgba(255,255,255,.35)', 80, 220);
        const sweep = ease(seg(t, 0.3, 2.4));
        const G = [[1000, 600], [1150, 480], [1300, 640], [1120, 760], [1420, 470], [1460, 720]];
        G.forEach((g, i) => { const hitT = 0.6 + i * 0.25; const p = seg(t, hitT, hitT + 0.5); if (p < 1) drawGlitchling(c, g[0], g[1], 0.85, P.T, i + 1, { pop: p }); else for (let k = 0; k < 3; k++) sparkle(c, g[0] + Math.cos(i + k * 2) * 60, g[1] + Math.sin(i + k * 2) * 60 - (t - hitT) * 40, clamp(2 - (t - hitT), 0, 1.4), RAINBOW[(i + k) % 7]); });
        // rainbow beam
        c.save(); c.translate(420, 520); c.rotate(lerp(-0.35, 0.35, Math.sin(sweep * Math.PI * 1.5) * 0.5 + 0.5));
        c.globalAlpha = seg(t, 0.25, 0.4) * (1 - seg(t, 3.6, 4.4));
        RAINBOW.forEach((col, i) => { c.fillStyle = col; poly(c, [[0, -14 + i * 4], [1600, -170 + i * 50], [1600, -120 + i * 50], [0, -10 + i * 4]]); c.fill(); });
        c.fillStyle = 'rgba(255,255,255,.7)'; poly(c, [[0, -4], [1600, -30], [1600, 30], [0, 4]]); c.fill();
        c.restore();
        drawFig(c, CH.ren, 300, 880, 0.75, F('ren', P, { pose: 'blast' }));
        prismIcon(c, 420, 520, 0.45, 0, P.T);
        c.restore();
        flash(c, t > 0.3 ? 0.9 - (t - 0.3) * 2.5 : 0);
      } },
    { ch: 'Glitchlings', music: 'victory', at: 0.8, faces: { ren: 'grin', mika: 'happy', tetra: 'happy' }, sfx: [[0.2, 'sparkle']],
      lines: [{ who: 'mika', text: 'You did it, Ren!' }, { who: 'tetra', text: 'Glitchlings remaining: ZERO. Ha! Now zero is on OUR side!' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 470, 1.05); BG.dome(c); engine(c, 800, 300, 0.6, P.T, { core: 0.6 }); c.restore();
        digits(c, P.T, 41, 30, (i, ph, sp) => { const d = (P.T * 0.1 * sp + ph) % 1; return { x: 100 + ph * 1400, y: lerp(-40, 900, d), a: 0.8, col: RAINBOW[i % 7] }; });
        drawFig(c, CH.mika, 560, 880, 0.66, F('mika', P, { pose: 'cheer' }));
        drawFig(c, CH.ren, 960, 880, 0.66, F('ren', P, { pose: 'cheer', facing: -1 }));
        drawTetra(c, 760, 380, 0.42, TET(P));
      } },

    // ===================== BARON ZERO
    { ch: 'Baron Zero', music: 'tension', at: 1.8, faces: { ren: 'surprised', mika: 'surprised' }, sfx: [[0.3, 'glitch'], [1.0, 'glitch']],
      lines: [
        { who: 'baron', text: 'So. Two children and a triangle.' },
        { who: 'tetra', text: 'Tetrahedron, actually!', face: 'alarm' },
        { who: 'baron', text: 'SILENCE!', sfx: 'zap', act: P => P.flags.shake = P.t },
      ],
      draw(c, t, P) {
        const sh = P.flags.shake && t - P.flags.shake < 0.6 ? 16 : 0;
        c.save(); c.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
        cam(c, 800, 460, 1.05); BG.dome(c); engine(c, 800, 300, 0.6, P.T);
        const k = easeOut(seg(t, 0, 1.6));
        c.globalAlpha = seg(t, 0, 0.6); drawBaron(c, 800, lerp(-100, 470, k), 0.62, { t: P.T, glitch: t < 1.6 ? 1 : 0.1, glow: P.talk('baron') ? 1 : 0.5 }); c.globalAlpha = 1;
        drawFig(c, CH.mika, 280, 880, 0.6, F('mika', P, { pose: 'stand' }));
        drawFig(c, CH.ren, 470, 880, 0.62, F('ren', P, { pose: 'fight' }));
        drawTetra(c, 1250, 600, 0.4, TET(P, { look: -1 }));
        c.restore();
      } },
    { ch: 'Baron Zero', at: 0.4,
      lines: [{ who: 'baron', text: 'Numbers cause nothing but trouble. Homework! Bills! Waiting for the bus!' }, { who: 'baron', text: 'Without numbers, nobody ever has to count anything again!' }],
      draw(c, t, P) {
        c.fillStyle = '#0a0518'; c.fillRect(0, 0, W, H);
        digits(c, P.T, 51, 40, (i, ph, sp) => ({ x: ph * W, y: ((P.T * 60 * sp + i * 97) % (H + 100)) - 50, a: 0.25, col: '#b45cff' }));
        drawBaron(c, 800, 380 + 520 * 1.9, 1.9, { t: P.T, glow: P.talk('baron') ? 1 : 0.5, glitch: 0.05 });
      } },
    { ch: 'Baron Zero', at: 0.3, faces: { ren: 'angry', mika: 'determined' },
      lines: [{ who: 'ren', text: 'But without numbers, nothing works! No clocks, no music, no recipes, no rockets!' }, { who: 'mika', text: 'Numbers aren\'t trouble. They\'re how we understand the world!' }],
      draw(c, t, P) {
        const who = P.speaker();
        c.fillStyle = who === 'mika' ? '#13a89e' : '#2f6fe0'; c.fillRect(0, 0, W, H);
        speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.3)', 60, 320);
        if (who === 'mika') drawBust(c, CH.mika, 800, 400, 1.6, F('mika', P));
        else drawBust(c, CH.ren, 800, 400, 1.6, F('ren', P));
      } },
    { ch: 'Baron Zero', at: 0.5, sfx: [],
      lines: [
        { who: 'baron', text: 'Then stop my Zero Engine... if you can. Its core answers to only ONE number.' },
        { who: 'baron', text: 'And this is only the first gate, little Code Breakers. Ha ha ha!', face: 'laugh', sfx: 'glitch', act: P => P.flags.vanish = P.t },
      ],
      draw(c, t, P) {
        c.save(); cam(c, 800, 420, 1.15); BG.dome(c); engine(c, 800, 300, 0.6, P.T, { spin: 1.6 }); c.restore();
        const v = P.flags.vanish ? seg(t - P.flags.vanish, 1.2, 3.2) : 0;
        if (v < 1) { c.save(); c.globalAlpha = 1 - v; drawBaron(c, 1180, 900, 0.85, { t: P.T, arm: 'point', glitch: 0.1 + v, glow: P.talk('baron') ? 1 : 0.5 }); c.restore(); }
      } },
    { ch: 'Baron Zero', at: 0.6, faces: { mika: 'neutral', ren: 'neutral' },
      lines: [
        { who: 'mika', text: 'A riddle! Remember, a prime number has exactly two factors: 1 and itself.' },
        { who: 'ren', text: 'Prime... between 20 and 30... and the digits add up to 5...', face: 'worried' },
        { puzzle: { id: 'p3', title: 'The Zero Engine core', q: 'I am prime. I am between 20 and 30. My digits add up to 5. Who am I?', options: [21, 23, 25, 29], answer: 23,
          hints: { 21: '21 is 3 × 7, so it has more than two factors. Not prime!', 25: '25 is 5 × 5, so it isn\'t prime.', 29: '29 IS prime! But 2 + 9 = 11, not 5.' } } },
        { who: 'ren', text: '23! It\'s prime, and 2 plus 3 makes 5!', face: 'grin', act: P => P.flags.core = P.t },
      ],
      draw(c, t, P) {
        c.fillStyle = '#0a0518'; c.fillRect(0, 0, W, H);
        engine(c, 800, 400, 0.95, P.T, { spin: P.flags.core ? 0.2 : 1.4, white: !!P.flags.core });
        if (!P.flags.core) {
          c.save(); c.fillStyle = 'rgba(40,8,60,.85)'; rrect(c, 230, 30, 1140, 120, 24); c.fill(); c.lineWidth = 5; c.strokeStyle = '#ff4fd8'; c.stroke(); c.restore();
          c.save(); c.shadowColor = '#ff4fd8'; c.shadowBlur = 18; titleText(c, 'I AM PRIME  •  BETWEEN 20 AND 30  •  MY DIGITS ADD TO 5', 800, 92, 54, '#fff', { stroke: '#3a0a50' }); c.restore();
        }
        if (P.flags.core) titleText(c, '23', 800, 400, 180, '#38d9ff');
        const who = P.speaker();
        if (who === 'mika') drawBust(c, CH.mika, 1400, 520, 0.9, F('mika', P, { flip: 1, look: -0.6 }));
        else drawBust(c, CH.ren, 200, 520, 0.9, F('ren', P, { look: 0.6 }));
      } },
    { ch: 'Baron Zero', music: 'victory', dur: 4.6, sfx: [[0.2, 'rumble'], [1.2, 'boom'], [1.6, 'fireworks']],
      draw(c, t, P) {
        const sh = t < 1.4 ? t * 10 : Math.max(0, (2.4 - t) * 14);
        c.save(); c.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
        c.save(); cam(c, 800, 420, 1); BG.dome(c); c.restore();
        if (t < 1.2) engine(c, 800, 300, 0.8, P.T, { spin: 4, white: true });
        else digits(c, t, 61, 120, (i, ph, sp, r) => { const d = (t - 1.2) * sp * 0.55; const a = ph * TAU; return { x: 800 + Math.cos(a) * d * 900, y: 300 + Math.sin(a) * d * 600, a: clamp(1.3 - d, 0, 1), s: 1 + d, col: RAINBOW[i % 7] }; });
        c.restore();
        flash(c, t > 1.2 ? 1 - (t - 1.2) * 1.2 : 0);
      } },
    { ch: 'Baron Zero', at: 0.8, faces: { tetra: 'happy', ren: 'grin' }, sfx: [[0.3, 'fireworks'], [2.5, 'fireworks']],
      lines: [{ who: 'tetra', text: 'Number level in Aurora Bay... 100 percent!' }, { who: 'ren', text: 'Listen! The clocks are ticking again!', sfx: 'tick' }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 470, 1.05); BG.hill(c);
        for (let k = 0; k < 6; k++) { const ph = (P.T * 0.35 + k / 6) % 1, x = 200 + ((k * 263) % 1200), y = 400 - ph * 200; digits(c, k + Math.floor(P.T * 0.35 + k / 6), 100 + k, 14, (i, p2) => { const a = p2 * TAU; return { x: x + Math.cos(a) * ph * 220, y: y + Math.sin(a) * ph * 160 + ph * ph * 80, a: 1 - ph, col: RAINBOW[(i + k) % 7] }; }); }
        c.restore();
        drawTetra(c, 1250, 380, 0.8, TET(P));
        titleText(c, '100%', 1250, 160, 110, '#7cf07c');
      } },

    // ===================== SUNSET
    { ch: 'Sunset', music: 'sunset', at: 1.2, fade: 1.0, faces: { ren: 'neutral', mika: 'neutral', tetra: 'ok' },
      lines: [
        { who: 'ren', text: 'Baron Zero said that was only the first gate.' },
        { who: 'mika', text: 'Then there are more gates. And we\'re going to need more help.', face: 'worried' },
        { who: 'tetra', text: 'My scanners say... there is another Code Breaker out there.' },
      ],
      draw(c, t, P) {
        c.save(); cam(c, lerp(760, 820, t / 14), 480, 1.08); BG.roof(c);
        drawFig(c, CH.ren, 560, 670, 0.85, F('ren', P, { pose: 'sit' }));
        drawFig(c, CH.mika, 880, 670, 0.82, F('mika', P, { pose: 'sit' }));
        drawTetra(c, 1150, 300, 0.45, TET(P, { look: -0.6 }));
        c.restore();
      } },
    { ch: 'Sunset', at: 1.4, faces: { ren: 'surprised' }, sfx: [[0.4, 'sparkle']],
      lines: [{ who: 'ren', text: 'Another Code Breaker? Who?' }, { who: 'tetra', text: 'Unknown! Even I don\'t know what they look like... yet.' }],
      draw(c, t, P) {
        c.fillStyle = '#0a0820'; c.fillRect(0, 0, W, H);
        const sg = c.createRadialGradient(800, 500, 30, 800, 520, 520); sg.addColorStop(0, 'rgba(255,240,200,.35)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
        c.fillStyle = sg; c.fillRect(0, 0, W, H);
        c.globalAlpha = seg(t, 0, 1.2);
        drawFig(c, CH.shadow, 800, 860, 1.05, { t: P.T, pose: 'stand', face: 'determined', blink: P.blink('new') });
        titleText(c, '?', 1120, 300, 260, '#ffd23f');
        c.globalAlpha = 1;
      } },
    { ch: 'Sunset', at: 0.4, faces: { ren: 'grin' },
      lines: [{ who: 'ren', text: 'Hey... maybe YOU can help us find out!', act: P => P.flags.wink = P.t }],
      draw(c, t, P) {
        c.save(); cam(c, 800, 400, 1.4); BG.roof(c); c.restore();
        const wink = P.flags.wink != null && t - P.flags.wink > 1.6;
        drawBust(c, CH.ren, 800, 400, 1.7, F('ren', P, { face: wink ? 'happy' : 'grin', tilt: wink ? 0.1 : 0 }));
        if (wink) sparkle(c, 1060, 300, 2.2, '#ffd23f');
      } },
    { ch: 'Next time', music: 'theme', dur: 7, sfx: [[0.3, 'slam']],
      draw(c, t, P) {
        c.fillStyle = '#100a2e'; c.fillRect(0, 0, W, H);
        speedLines(c, 800, 450, P.T, 'rgba(255,210,63,.25)', 60, 280);
        c.globalAlpha = 0.9; drawFig(c, CH.shadow, 1220, 880, 0.9, { t: P.T, pose: 'stand', face: 'determined' }); c.globalAlpha = 1;
        titleText(c, 'NEXT TIME ON', 560, 210, 64, '#ffd23f', { skew: -0.1 });
        logo(c, 600, 340, 0.55, t);
        const k = easeOut(seg(t, 0.8, 1.6));
        c.globalAlpha = k;
        titleText(c, 'Episode 2', 560, 520, 70, '#fff', { skew: -0.1 });
        titleText(c, 'The New Code Breaker', 560, 610, 90, '#38d9ff', { skew: -0.1 });
        c.globalAlpha = 1;
        flash(c, t > 0.3 ? 0.8 - (t - 0.3) * 3 : 0);
        flash(c, seg(t, 6.2, 7), '#000');
      } },
  ],
};
