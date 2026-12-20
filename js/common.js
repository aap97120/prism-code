'use strict';
// Prism Code: shot builders shared by Episode 2 onward.
const OFFSCREEN = new Set(['teacher', 'keeper', 'narrator', 'glitch', 'golem', 'all', 'kids']);

// draw one cast member. kind 'bust' (head at x,y) or 'fig' (feet at x,y; tetra at its centre)
function castDraw(c, k, P, kind, x, y, s, o = {}) {
  const face = P.face(k);
  if (k === 'tetra') return drawTetra(c, x, y, kind === 'bust' ? 1.5 * s : s, TET(P, o));
  if (k === 'bananas') {
    const mo = Object.assign({ t: P.T, face: face === 'neutral' ? 'cheeky' : face, talk: P.talk('bananas'), blink: P.blink('bananas') }, o);
    if (kind === 'bust') { const sc = 1.7 * s; return drawMonkey(c, x, y + 190 * sc, sc, mo); }
    return drawMonkey(c, x, y, s, mo);
  }
  if (k === 'baron') {
    const bo = Object.assign({ t: P.T, glow: P.talk('baron') ? 1 : 0.5 }, o);
    if (kind === 'bust') { const sc = 1.9 * s; return drawBaron(c, x, y + 525 * sc, sc, bo); }
    return drawBaron(c, x, y, s, bo);
  }
  if (k === 'golem') return drawGolem(c, x, y, s, P.T, o);
  if (k === 'frost') return drawFrostbyte(c, x, y, s, P.T, o);
  const ch = CH[k]; if (!ch || !ch.skin) return;
  return kind === 'bust' ? drawBust(c, ch, x, y, s * 1.3, F(k, P, o)) : drawFig(c, ch, x, y, s, F(k, P, o));
}
function lastOnscreen(P, cast) {
  const s = P.shot(); if (!s || !s.lines) return cast && cast[0];
  for (let k = Math.min(P.li, s.lines.length - 1); k >= 0; k--) { const w = s.lines[k].who; if (w && !OFFSCREEN.has(w) && (!cast || cast.includes(w))) return w; }
  const f = s.lines.find(l => l.who && !OFFSCREEN.has(l.who) && (!cast || cast.includes(l.who)));
  return f ? f.who : cast && cast[0];
}
const toLines = lines => lines.map(l => Array.isArray(l) ? Object.assign({ who: l[0], text: l[1] }, l[2] ? { face: l[2] } : {}, l[3] || {}) : l);

// a dialogue shot. o: {ch, music, bg, cam:[x,y,z] or fn(t,P), mode:'one'|'two'|'wide'|'none', cast, opts:{who:{...}}, under, back, over, at, fade, faces, sfx, dur, tail}
function talk(o, lines) {
  const shot = { at: o.at ?? 0.4, lines: toLines(lines) };
  for (const k of ['ch', 'music', 'fade', 'faces', 'sfx', 'dur', 'tail']) if (o[k] != null) shot[k] = o[k];
  shot.draw = (c, t, P) => {
    if (o.bg) {
      c.save(); const cm = typeof o.cam === 'function' ? o.cam(t, P) : (o.cam || [800, 450, 1]); const z = Math.max(1, cm[2]), hx = W / 2 / z, hy = H / 2 / z; cam(c, clamp(cm[0], hx, W - hx), clamp(cm[1], hy, H - hy), z);
      BG[o.bg](c, P.T); if (o.under) o.under(c, t, P); c.restore();
    }
    if (o.back) o.back(c, t, P);
    const mode = o.mode || 'two', op = k => Object.assign({}, (o.opts && o.opts[k]) || {});
    if (mode === 'one') { const k = lastOnscreen(P, o.cast); if (k) castDraw(c, k, P, 'bust', 800, 420, 1.1, op(k)); }
    else if (mode === 'two') { const [a, b] = o.cast; castDraw(c, a, P, 'bust', 430, 450, 0.95, Object.assign({ look: 0.6 }, op(a))); castDraw(c, b, P, 'bust', 1170, 450, 0.95, Object.assign({ flip: 1, look: -0.6 }, op(b))); }
    else if (mode === 'wide') for (const e of o.cast) { const [k, x, y, s, oo] = e; castDraw(c, k, P, 'fig', x, y, s, typeof oo === 'function' ? oo(t, P) : (oo || {})); }
    if (o.over) o.over(c, t, P);
  };
  return shot;
}
// a plain action shot with a fixed length
const act = (o, draw) => Object.assign({ dur: o.dur || 4 }, o, { draw });

function blackFill(col) { return (c) => { c.fillStyle = col; c.fillRect(-50, -50, W + 100, H + 100); }; }

// opening titles for Episode 2 onward
function opening(num, title) {
  const shots = [];
  shots.push(act({ ch: 'Opening', music: 'theme', dur: 3.2, sfx: [[0.1, 'whoosh']] }, (c, t, P) => {
    streaks(c, t, 'rgba(255,255,255,.5)', '#2f6fe0');
    c.fillStyle = '#ff7a1a'; poly(c, [[0, 640], [W, 520], [W, 900], [0, 900]]); c.fill();
    drawFig(c, CH.jack, lerp(-500, 520, easeOut(seg(t, 0.2, 1.4))), 830, 0.95, F('jack', P, { pose: 'run', face: 'grin' }));
    drawFig(c, CH.ren, lerp(-200, 900, easeOut(seg(t, 0, 1.2))), 830, 1.05, F('ren', P, { pose: 'run', face: 'grin' }));
    drawMonkey(c, lerp(-700, 300, easeOut(seg(t, 0.4, 1.6))), 300, 0.7, { t: P.T, pose: 'leap', face: 'happy' });
    drawTetra(c, lerp(-500, 1220, easeOut(seg(t, 0.4, 1.6))), 280, 0.75, TET(P, { mood: 'happy' }));
  }));
  shots.push(act({ ch: 'Opening', dur: 3.2, sfx: [[0.35, 'slam'], [1.2, 'sparkle']] }, (c, t) => {
    c.fillStyle = '#100a2e'; c.fillRect(0, 0, W, H);
    RAINBOW.forEach((col, i) => { c.fillStyle = col; c.globalAlpha = 0.85; poly(c, [[800, 450], [lerp(-400, 2000, i / 7) + t * 60, -100], [lerp(-400, 2000, (i + 1) / 7) + t * 60, -100]]); c.fill(); poly(c, [[800, 450], [lerp(2000, -400, i / 7) - t * 60, 1000], [lerp(2000, -400, (i + 1) / 7) - t * 60, 1000]]); c.fill(); });
    c.globalAlpha = 1; logo(c, 830, 450, 0.2 + easeBack(seg(t, 0.15, 0.55)) * 0.8, t);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 560, 450 + Math.sin(a) * 250, 1 + Math.sin(t * 6 + i) * 0.6); }
    flash(c, t > 0.35 ? 0.9 - (t - 0.35) * 3 : 0);
  }));
  const card = (a, b, name, tag, side, drawWho, sfx = 'swish') => act({ ch: 'Opening', dur: 2.4, sfx: [[0.1, sfx]] }, (c, t, P) => { cardPanel(c, t, a, b, name, tag, side); drawWho(c, t, P, side > 0 ? lerp(-200, 420, easeOut(seg(t, 0, 0.5))) : lerp(1800, 1180, easeOut(seg(t, 0, 0.5)))); });
  shots.push(card('#ff7a1a', '#2f6fe0', 'REN', 'Counts everything', 1, (c, t, P, x) => drawBust(c, CH.ren, x, 380, 1.35, F('ren', P, { face: 'grin' }))));
  shots.push(card('#13a89e', '#ff6fae', 'MIKA', 'Can build anything', -1, (c, t, P, x) => drawBust(c, CH.mika, x, 380, 1.35, F('mika', P, { face: 'happy' }))));
  shots.push(card('#2b3a67', '#f6f7ff', 'JACK', 'Sees the maths in everything', 1, (c, t, P, x) => { drawBust(c, CH.jack, x, 380, 1.35, F('jack', P, { face: 'sight' })); }));
  shots.push(card('#5e3a1f', '#ffd23f', 'BANANAS', 'Cheeky. Very cheeky.', -1, (c, t, P, x) => drawMonkey(c, x, 860, 2, { t: P.T, pose: 'wave', face: 'happy' }), 'ook'));
  shots.push(card('#1b2f6b', '#38d9ff', 'TETRA', '4 faces. 1 big heart.', 1, (c, t, P, x) => drawTetra(c, x, 430, 1.7, TET(P, { mood: 'happy' }))));
  shots.push(card('#0a0518', '#3a1c63', 'BARON ZERO', 'Wants a world with no numbers', -1, (c, t, P, x) => drawBaron(c, x, 1180, 1.6, { t: P.T, glitch: 0.4, glow: 1 }), 'glitch'));
  shots.push(act({ ch: 'Opening', dur: 5.2, sfx: [[1.4, 'slam']] }, (c, t, P) => {
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f6fe0'); g.addColorStop(1, '#ff9a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    speedLines(c, 800, 360, P.T, 'rgba(255,255,255,.4)', 60, 300);
    drawFig(c, CH.mika, 400, 860, 0.9, F('mika', P, { pose: 'cheer', face: 'happy' }));
    drawFig(c, CH.ren, 800, 860, 0.95, F('ren', P, { pose: 'point', face: 'grin' }));
    drawFig(c, CH.jack, 1200, 860, 0.9, F('jack', P, { pose: 'wave', face: 'happy', facing: -1 }));
    drawMonkey(c, 1200, 330, 0.5, { t: P.T, pose: 'wave', face: 'happy' });
    drawTetra(c, 600, 250, 0.6, TET(P, { mood: 'happy' }));
    const k = easeBack(seg(t, 1.3, 1.8));
    c.save(); c.globalAlpha = seg(t, 1.3, 1.5);
    c.fillStyle = 'rgba(16,10,46,.85)'; c.fillRect(0, 640 + (1 - k) * 300, W, 200);
    titleText(c, 'EPISODE ' + num, 800, 690 + (1 - k) * 300, 56, '#ffd23f');
    titleText(c, title, 800, 770 + (1 - k) * 300, 84, '#fff');
    c.restore();
    flash(c, seg(t, 4.6, 5.2), '#000');
  }));
  return shots;
}
function nextTime(num, title, preview) {
  return act({ ch: 'Next time', music: 'theme', dur: 7, sfx: [[0.3, 'slam']] }, (c, t, P) => {
    c.fillStyle = '#100a2e'; c.fillRect(0, 0, W, H);
    speedLines(c, 800, 450, P.T, 'rgba(255,210,63,.25)', 60, 280);
    if (preview) preview(c, t, P);
    titleText(c, 'NEXT TIME ON', 560, 210, 64, '#ffd23f', { skew: -0.1 });
    logo(c, 600, 340, 0.55, t);
    c.globalAlpha = easeOut(seg(t, 0.8, 1.6));
    titleText(c, 'Episode ' + num, 560, 520, 70, '#fff', { skew: -0.1 });
    titleText(c, title, 560, 610, 90, '#38d9ff', { skew: -0.1 });
    c.globalAlpha = 1;
    flash(c, t > 0.3 ? 0.8 - (t - 0.3) * 3 : 0);
    flash(c, seg(t, 6.2, 7), '#000');
  });
}
// "Number Sight" overlay: glowing grid and lines (screen space)
function sightOverlay(c, t, a = 1) {
  c.save(); c.globalAlpha = a * 0.7;
  c.strokeStyle = '#bff8ff'; c.lineWidth = 2;
  for (let x = ((t * 80) % 100) - 100; x < W; x += 100) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = ((t * 50) % 100) - 100; y < H; y += 100) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.globalAlpha = a; c.font = `30px ${FONT_TITLE}`; c.fillStyle = '#e9fdff'; c.shadowColor = '#38d9ff'; c.shadowBlur = 12;
  const r = rng(Math.floor(t * 6));
  for (let i = 0; i < 26; i++) c.fillText(['11', '×', '÷', '+', '=', '3', '7', '42', '90°', '½'][(r() * 10) | 0], r() * W, r() * H);
  c.restore();
}
