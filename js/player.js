'use strict';
// Prism Code player: runs shots, dialogue, voices, puzzles and the controls.
const PL = (() => {
  const cv = document.getElementById('screen'), c = cv.getContext('2d');
  const $ = id => document.getElementById(id);
  const store = { get(k, d) { try { const v = localStorage.getItem('prismcode.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('prismcode.' + k, JSON.stringify(v)); } catch (e) { } } };
  const S = store.get('settings', { voices: true, music: true });

  const P = {
    ep: null, i: 0, t: 0, T: 0, li: -1, lt: 0, typed: 0, lineStart: [], faces: {}, flags: {}, paused: true, playing: false,
    puzzle: null, waitGap: 0, linesDone: false, linesEndT: 0, fired: 0, fadeIn: 0, speechDone: true, solved: {}, tries: {},
    face(who) { return P.faces[who] || (who === 'tetra' ? 'ok' : 'neutral'); },
    speaking(who) {
      const L = P.line(); if (!L || L.who !== who || L.puzzle) return false;
      return P.typed < L.text.length || (!P.speechDone && S.voices && P.lt < L.text.length * 0.09 + 1.5);
    },
    talk(who) { if (!P.speaking(who)) return 0; return 0.35 + 0.65 * Math.abs(Math.sin(P.T * 13 + Math.sin(P.T * 5) * 2)); },
    blink(who) { const ph = (P.T * 0.33 + hash(who.length * 7 + who.charCodeAt(0))) % 1; return ph < 0.035; },
    line() { const s = P.shot(); return s && s.lines && P.li >= 0 ? s.lines[P.li] : null; },
    shot() { return P.ep && P.ep.shots[P.i]; },
    speaker() { const s = P.shot(); if (!s || !s.lines) return null; for (let k = Math.min(P.li, s.lines.length - 1); k >= 0; k--) if (s.lines[k].who) return s.lines[k].who; const f = s.lines.find(l => l.who); return f ? f.who : null; },
  };

  // ---------- canvas sizing
  function fit() {
    const st = $('stage'), vw = st.clientWidth, vh = st.clientHeight;
    let w = vw, h = vw * 9 / 16; if (h > vh) { h = vh; w = vh * 16 / 9; }
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.min(Math.round(w * dpr), 2048);
    if (cv.width !== pw) { cv.width = pw; cv.height = Math.round(pw * 9 / 16); K = cv.width / W; clearCache(); }
    const r = cv.getBoundingClientRect(), sr = st.getBoundingClientRect();
    const pz = $('puzzle'); pz.style.left = (r.left - sr.left) + 'px'; pz.style.top = (r.top - sr.top) + 'px'; pz.style.width = w + 'px'; pz.style.height = h + 'px';
    pz.style.fontSize = (w / 1600 * 100) + 'px';
  }
  addEventListener('resize', fit);

  // ---------- voices (browser speech; optional)
  // Each character gets a different system voice where the device has one, plus its own pitch.
  // Young anime boys are usually voiced by women, so Ren prefers a female voice pitched lower than Mika's.
  const CAST = ['ren', 'mika', 'jack', 'baron', 'tetra', 'narrator'];
  // minor characters borrow a main voice with their own pitch; creatures make sounds instead of words
  const BORROW = { curator: 'jack', maestro: 'narrator', numkeeper: 'baron', oldkeeper: 'baron', voice2: 'narrator', shade: 'baron', teacher: 'mika', keeper: 'baron', kids: 'ren', all: 'ren' };
  const NOISE = { bananas: 'ook', glitch: 'glitch', golem: 'clank', frost: 'frost', hush: 'glitch', snapper: 'clank' };
  const VOICE = { ren: [1.15, 1.05], mika: [1.5, 1.05], tetra: [1.8, 1.12], baron: [0.45, 0.82], jack: [1.25, 1.08], narrator: [1.0, 0.95], teacher: [1.1, 1], keeper: [1.15, 0.95], curator: [0.95, 0.92], maestro: [1.05, 1], numkeeper: [0.7, 0.88], oldkeeper: [0.7, 0.88], voice2: [0.5, 0.8], shade: [1.5, 1.1], kids: [1.3, 1.05], all: [1.3, 1] };
  const FEMALE = /Samantha|Serena|Kate|Martha|Karen|Tessa|Moira|Fiona|Veena|Catherine|Kathy|Victoria|Allison|Ava|Susan|Zoe|Nicky|Stephanie|Female|Libby|Sonia|Hazel|Emma|Amy|Joanna|Salli|Kimberly|Ivy|Shelley|Sandy|Flo|Grandma/i;
  const MALE = /Daniel|Arthur|Oliver|Rishi|Aaron|Gordon|Fred|Alex|Tom|Lee|Ralph|Albert|Junior|Reed|Rocko|Eddy|Grandpa|Male|Ryan|Thomas|George|Brian|Matthew|Joey|Justin|Evan|Nathan/i;
  const SILLY = /Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Whisper|Wobble|Deranged|Hysterical|Pipe Organ/i;
  const PREF = {
    ren: [/Karen|Tessa|Moira|Fiona|Veena|Catherine/i, FEMALE],
    mika: [/Samantha|Serena|Kate|Martha|Allison|Ava|Zoe/i, FEMALE],
    baron: [/Daniel|Arthur|Gordon|Oliver|Albert/i, MALE],
    tetra: [/Trinoids|Zarvox|Fred|Ralph|Junior|Rocko|Eddy/i, MALE],
    // Jack is a boy too, so like Ren he gets a third female voice, pitched a little lower than Mika
    jack: [/Tessa|Samantha|Catherine|Moira|Serena|Allison|Ava/i, FEMALE],
    narrator: [/Arthur|Gordon|Oliver|Rishi|Aaron|Daniel/i, /./],
  };
  let VOX = {}, allVoices = [];
  function pickVoices() {
    try { allVoices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch (e) { allVoices = []; }
    const saved = store.get('cast', {});
    const used = new Set(); VOX = {};
    const byName = n => allVoices.find(v => v.name === n);
    for (const who of CAST) if (saved[who] && byName(saved[who])) { VOX[who] = byName(saved[who]); used.add(saved[who]); }
    const gb = v => /en-GB/i.test(v.lang) ? 0 : /en-(IE|AU|IN)/i.test(v.lang) ? 1 : 2;
    const sorted = allVoices.slice().sort((a, b) => gb(a) - gb(b) || (b.localService - a.localService));
    for (const who of CAST) {
      if (VOX[who]) continue;
      const ok = v => !used.has(v.name) && !SILLY.test(v.name) || (who === 'tetra' && /Trinoids|Zarvox/i.test(v.name) && !used.has(v.name));
      const v = sorted.find(v => ok(v) && PREF[who][0].test(v.name)) || sorted.find(v => ok(v) && PREF[who][1].test(v.name)) || sorted.find(v => ok(v) && !SILLY.test(v.name)) || sorted.find(v => !SILLY.test(v.name)) || null;
      if (v) { VOX[who] = v; used.add(v.name); }
    }
    castUI();
  }
  if (window.speechSynthesis) { pickVoices(); speechSynthesis.onvoiceschanged = pickVoices; setTimeout(pickVoices, 800); }
  function utter(text, who) {
    const u = new SpeechSynthesisUtterance(text.replace(/\.\.\./g, ', ').replace(/×/g, ' times '));
    const p = VOICE[who] || VOICE.all, v = VOX[who] || VOX[BORROW[who]] || VOX.ren || null;
    u.pitch = p[0]; u.rate = p[1];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    return u;
  }
  function speak(L) {
    P.speechDone = true; P.speechStarted = false;
    if (!S.voices || !window.speechSynthesis) return;
    if (NOISE[L.who]) { try { speechSynthesis.cancel(); } catch (e) { } AU.sfx(NOISE[L.who]); return; }
    try {
      speechSynthesis.cancel();
      const u = utter(L.text, L.who);
      P.speechDone = false; P.speechStarted = false;
      u.onstart = () => { P.speechStarted = true; };
      u.onend = u.onerror = () => { P.speechDone = true; };
      speechSynthesis.speak(u);
    } catch (e) { P.speechDone = true; }
  }
  const SAMPLE = { ren: 'I\'m Ren. I count everything!', mika: 'I\'m Mika. I can build anything!', tetra: 'Beep boop. I am Tetra. Four faces, one big heart.', baron: 'I am Baron Zero. Your numbers belong to me!', jack: 'I\'m Jack, and eleven is my lucky number!', narrator: 'Previously, on Prism Code.' };
  function castUI() {
    const box = document.getElementById('castlist'); if (!box) return;
    box.innerHTML = '';
    if (!allVoices.length) { box.textContent = 'This device has no English voices for reading aloud, so the episode will use subtitles and sound blips.'; return; }
    for (const who of CAST) {
      const row = document.createElement('div'); row.className = 'castrow';
      const lab = document.createElement('label'); lab.textContent = CH[who].name; lab.htmlFor = 'cast-' + who; lab.style.color = CH[who].tag;
      const sel = document.createElement('select'); sel.id = 'cast-' + who;
      for (const v of allVoices) { const o = document.createElement('option'); o.value = v.name; o.textContent = v.name + ' (' + v.lang + ')'; if (VOX[who] && VOX[who].name === v.name) o.selected = true; sel.appendChild(o); }
      sel.addEventListener('change', () => { const c = store.get('cast', {}); c[who] = sel.value; store.set('cast', c); VOX[who] = allVoices.find(v => v.name === sel.value); test(who); });
      const b = document.createElement('button'); b.className = 'castbtn'; b.textContent = 'Test';
      b.addEventListener('click', () => test(who));
      row.append(lab, sel, b); box.appendChild(row);
    }
  }
  function test(who) { try { speechSynthesis.cancel(); speechSynthesis.speak(utter(SAMPLE[who], who)); } catch (e) { } }
  document.getElementById('castreset')?.addEventListener('click', () => { store.set('cast', {}); pickVoices(); });
  function hush() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { } P.speechDone = true; }

  // ---------- running shots
  function startShot(i) {
    const ep = P.ep; P.i = i; P.t = 0; P.li = -1; P.lt = 0; P.typed = 0; P.lineStart = []; P.fired = 0; P.flags = {};
    P.linesDone = !ep.shots[i] || !ep.shots[i].lines; P.linesEndT = 0; P.waitGap = 0; hidePuzzle();
    const s = ep.shots[i];
    if (!s) { finish(); return; }
    P.faces = Object.assign({}, s.faces || {});
    if (s.music && S.music) AU.music(s.music);
    P.fadeIn = s.fade || 0;
    $('chapname').textContent = s.ch;
  }
  function beginLine(k) {
    const s = P.shot(); P.li = k; P.lt = 0; P.typed = 0; P.lineStart[k] = P.t;
    const L = s.lines[k];
    if (L.face && L.who) P.faces[L.who] = L.face;
    if (L.sfx) AU.sfx(L.sfx);
    if (L.act) L.act(P);
    if (L.puzzle) { hush(); showPuzzle(L.puzzle); return; }
    speak(L);
  }
  function lineFinished(L) {
    if (L.puzzle) return P.puzzle === null;
    const n = L.text.length;
    if (P.typed < n) return false;
    const read = 1.1 + n * 0.055;
    if (S.voices && window.speechSynthesis) { if (!P.speechStarted) return P.lt > read; return (P.speechDone && P.lt > n * 0.03 + 0.5) || P.lt > read + 3 + n * 0.04; }
    return P.lt > read;
  }
  function nextLine() {
    const s = P.shot();
    if (P.li + 1 < s.lines.length) { P.waitGap = s.lines[P.li + 1].delay || 0.3; }
    else { P.linesDone = true; P.linesEndT = P.t; }
  }
  let blipAcc = 0;
  function update(dt) {
    P.T += dt;
    if (P.paused) return;
    const s = P.shot(); if (!s) return;
    P.t += dt;
    if (s.sfx) while (P.fired < s.sfx.length && s.sfx[P.fired][0] <= P.t) AU.sfx(s.sfx[P.fired++][1]);
    if (s.lines && !P.linesDone) {
      if (P.li < 0) { if (P.t >= (s.at ?? 0.5)) beginLine(0); }
      else if (P.waitGap > 0) { P.waitGap -= dt; if (P.waitGap <= 0) { P.waitGap = 0; beginLine(P.li + 1); } }
      else {
        const L = s.lines[P.li];
        if (!L.puzzle) {
          P.lt += dt;
          const before = Math.floor(P.typed);
          P.typed = Math.min(L.text.length, P.typed + dt * 38);
          if (!S.voices || !window.speechSynthesis) { blipAcc += Math.floor(P.typed) - before; if (blipAcc >= 3) { blipAcc = 0; if (L.text[Math.floor(P.typed) - 1] !== ' ') AU.blip(L.who); } }
        }
        if (lineFinished(L)) nextLine();
      }
    }
    const end = s.lines ? (P.linesDone ? Math.max(s.dur || 0, P.linesEndT + (s.tail ?? 0.7)) : Infinity) : s.dur;
    if (P.t >= end) startShot(P.i + 1);
  }

  // ---------- drawing
  function wrap(text, maxW) {
    const words = text.split(' '), out = []; let cur = '';
    for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (c.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; }
    if (cur) out.push(cur); return out;
  }
  function subtitle() {
    const L = P.line(); if (!L || L.puzzle || P.waitGap > 0 && false) return;
    const ch = CH[L.who] || CH.all;
    c.save();
    c.font = `600 44px ${FONT_BODY}`;
    const full = wrap(L.text, 1260);
    const shown = L.text.slice(0, Math.floor(P.typed));
    const lines = []; let used = 0;
    for (const ln of full) { const take = Math.max(0, Math.min(ln.length, shown.length - used)); lines.push(ln.slice(0, take)); used += ln.length + 1; }
    const bh = 70 + full.length * 56, by = H - bh - 26;
    c.fillStyle = 'rgba(10,8,32,.84)'; rrect(c, 140, by, 1320, bh, 22); c.fill();
    c.lineWidth = 5; c.strokeStyle = ch.tag; c.stroke();
    c.font = `40px ${FONT_TITLE}`; const nw = c.measureText(ch.name).width + 44;
    c.fillStyle = ch.tag; rrect(c, 170, by - 30, nw, 54, 27); c.fill();
    c.fillStyle = '#100a2e'; c.textBaseline = 'middle'; c.fillText(ch.name, 192, by - 1);
    c.font = `600 44px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textBaseline = 'alphabetic';
    lines.forEach((ln, k) => c.fillText(ln, 190, by + 72 + k * 56));
    c.restore();
  }
  function render() {
    const s = P.shot();
    c.setTransform(K, 0, 0, K, 0, 0);
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (!s) return;
    c.save(); s.draw(c, P.t, P); c.restore();
    c.setTransform(K, 0, 0, K, 0, 0);
    if (P.fadeIn) flash(c, 1 - P.t / P.fadeIn, '#000');
    subtitle();
  }
  let last = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (P.playing) { update(dt); render(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- puzzles (DOM overlay)
  function showPuzzle(pz) {
    P.puzzle = pz; P.tries[pz.id] = 0;
    const el = $('puzzle');
    el.innerHTML = '';
    const card = document.createElement('div'); card.className = 'pcard';
    const h = document.createElement('div'); h.className = 'ptitle'; h.textContent = 'Code Breaker challenge: ' + pz.title; card.appendChild(h);
    const q = document.createElement('div'); q.className = 'pq'; q.textContent = pz.q; card.appendChild(q);
    if (pz.show) { const sh = document.createElement('div'); sh.className = 'pshow'; sh.textContent = pz.show; card.appendChild(sh); }
    const row = document.createElement('div'); row.className = 'popts';
    const hint = document.createElement('div'); hint.className = 'phint'; hint.textContent = 'Tap your answer.';
    for (const o of pz.options) {
      const b = document.createElement('button'); b.className = 'popt'; b.textContent = o;
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        if (b.disabled || P.puzzle !== pz) return;
        if (o === pz.answer) {
          b.classList.add('right'); hint.textContent = 'Yes! Code cracked!'; hint.className = 'phint good'; AU.sfx('chime'); AU.sfx('sparkle');
          if (!(pz.id in P.solved)) P.solved[pz.id] = P.tries[pz.id] === 0 ? 3 : P.tries[pz.id] === 1 ? 2 : 1;
          row.querySelectorAll('button').forEach(x => x.disabled = true);
          setTimeout(() => { if (P.puzzle === pz) { P.puzzle = null; hidePuzzle(); } }, 1300);
        } else {
          P.tries[pz.id]++; b.disabled = true; b.classList.add('wrong'); AU.sfx('buzz');
          hint.textContent = (pz.hints && pz.hints[o]) || 'Not that one. Try again!'; hint.className = 'phint';
        }
      });
      row.appendChild(b);
    }
    card.appendChild(row); card.appendChild(hint); el.appendChild(card);
    el.hidden = false;
  }
  function hidePuzzle() { const el = $('puzzle'); el.hidden = true; el.innerHTML = ''; }

  // ---------- controls
  function tap() {
    if (!P.playing) return;
    showControls();
    if (P.paused) return;
    const s = P.shot(), L = P.line();
    if (!L || L.puzzle || P.waitGap > 0) return;
    if (P.typed < L.text.length) { P.typed = L.text.length; return; }
    hush(); P.lt = 1e3; // finishes the line on next update
  }
  let hideT = 0;
  function showControls() { document.body.classList.add('ui'); clearTimeout(hideT); hideT = setTimeout(() => { if (!P.paused) document.body.classList.remove('ui'); }, 3500); }
  function setPaused(p) {
    P.paused = p; $('pause').textContent = p ? 'Play' : 'Pause';
    if (p) { hush(); AU.suspend(); document.body.classList.add('ui'); } else { AU.resume(); showControls(); const L = P.line(); if (L && !L.puzzle && P.typed >= L.text.length) P.speechDone = true; }
  }
  function syncToggles() { $('vox').textContent = 'Voices: ' + (S.voices ? 'on' : 'off'); $('mus').textContent = 'Music: ' + (S.music ? 'on' : 'off'); }
  function chapters() {
    const list = $('chlist'); list.innerHTML = '';
    let lastCh = null;
    P.ep.shots.forEach((s, i) => { if (s.ch !== lastCh) { lastCh = s.ch; const b = document.createElement('button'); b.textContent = s.ch; b.addEventListener('click', e => { e.stopPropagation(); $('chmenu').hidden = true; hush(); startShot(i); if (P.ep.shots[i].music == null) { for (let k = i; k >= 0; k--) if (P.ep.shots[k].music) { AU.music(S.music ? P.ep.shots[k].music : null); break; } } setPaused(false); }); list.appendChild(b); } });
  }
  function play(ep) {
    AU.init(); AU.setMusic(S.music);
    try { if (window.speechSynthesis && S.voices) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) { }
    P.ep = ep; P.solved = {}; P.playing = true;
    document.body.classList.add('watching'); $('hub').hidden = true; $('end').hidden = true;
    fit(); chapters();
    startShot(0); setPaused(false);
    try { const st = $('stage'); if (st.requestFullscreen && matchMedia('(max-width: 1400px)').matches) st.requestFullscreen().catch(() => { }); } catch (e) { }
  }
  const EPISODES = [EP1, EP2, EP3, EP4, EP5, EP6, EP7, EP8, EP9, EP10];
  const locks = ep => ep.shots.reduce((n, s) => n + (s.lines || []).filter(l => l.puzzle).length, 0);
  const mins = ep => ({ ep1: 5, ep2: 15, ep3: 15, ep4: 15, ep5: 15, ep6: 15, ep7: 15, ep8: 15, ep9: 15, ep10: 17 })[ep.id] || 15;
  function finish() {
    P.playing = false; hush(); AU.music(null);
    document.body.classList.remove('watching');
    const ep = P.ep, total = locks(ep);
    const n = Object.keys(P.solved).length, stars = Object.values(P.solved).reduce((a, b) => a + b, 0);
    const best = store.get(ep.id, { watched: 0, stars: 0 });
    best.watched++; best.stars = Math.max(best.stars, stars); store.set(ep.id, best);
    $('endstats').textContent = `You cracked ${n} of ${total} code locks and earned ${stars} of ${total * 3} stars.`;
    $('enddesign').hidden = ep.num !== 1 || EPISODES.length > 1;
    const nx = EPISODES.find(e => e.num === ep.num + 1);
    $('next').hidden = !nx;
    $('endnext').hidden = !ep.next;
    if (ep.next && ep.next.season) { $('endnexth').textContent = `That's the end of season 1! Next: Season ${ep.next.season}, ${ep.next.title}`; $('endnextp').textContent = 'Coming soon. Keep your Code Breaker brain warm!'; }
    else if (ep.next) { $('endnexth').textContent = `Next: Episode ${ep.next.num}, ${ep.next.title}`; $('endnextp').textContent = nx ? 'It is ready to watch now!' : 'Coming soon. Keep your Code Breaker brain warm!'; }
    $('end').hidden = false;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { }
  }
  function exit() { P.playing = false; P.paused = true; hush(); AU.music(null); hidePuzzle(); document.body.classList.remove('watching', 'ui'); $('hub').hidden = false; $('end').hidden = true; try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { } refreshHub(); }
  function refreshHub() {
    const box = $('eps'); box.innerHTML = '';
    const newest = EPISODES[EPISODES.length - 1];
    $('play1').textContent = 'Play Episode ' + newest.num;
    for (const ep of EPISODES.slice().reverse()) {
      const sec = document.createElement('section'); sec.className = 'ep' + (ep === newest ? ' new' : '');
      const b = store.get(ep.id, null), total = locks(ep);
      const h2 = document.createElement('h2'); h2.textContent = 'Episode ' + ep.num + (ep === newest && !b ? '  NEW!' : '');
      const h3 = document.createElement('h3'); h3.textContent = ep.title;
      const p = document.createElement('p'); p.textContent = ep.blurb;
      const note = document.createElement('p'); note.className = 'note';
      note.textContent = b ? `Watched ${b.watched} time${b.watched === 1 ? '' : 's'}. Best: ${b.stars} of ${total * 3} stars.` : `About ${mins(ep)} minutes. ${total} code locks to crack.`;
      const go = document.createElement('button'); go.className = 'play'; go.textContent = 'Play';
      go.addEventListener('click', () => play(ep));
      sec.append(h2, h3, p, note, go); box.appendChild(sec);
    }
    if (newest.next) {
      const sec = document.createElement('section'); sec.className = 'ep locked';
      const h2 = document.createElement('h2'); h2.textContent = newest.next.season ? 'Season ' + newest.next.season : 'Episode ' + newest.next.num;
      const h3 = document.createElement('h3'); h3.textContent = newest.next.title;
      const p = document.createElement('p'); p.textContent = 'Coming soon.';
      sec.append(h2, h3, p); box.insertBefore(sec, box.firstChild);
    }
  }

  $('stage').addEventListener('click', tap);
  $('pause').addEventListener('click', e => { e.stopPropagation(); setPaused(!P.paused); });
  $('vox').addEventListener('click', e => { e.stopPropagation(); S.voices = !S.voices; store.set('settings', S); if (!S.voices) hush(); syncToggles(); showControls(); });
  $('mus').addEventListener('click', e => { e.stopPropagation(); S.music = !S.music; store.set('settings', S); AU.setMusic(S.music); syncToggles(); showControls(); });
  $('chap').addEventListener('click', e => { e.stopPropagation(); $('chmenu').hidden = !$('chmenu').hidden; setPaused(true); });
  $('chclose').addEventListener('click', e => { e.stopPropagation(); $('chmenu').hidden = true; });
  $('quit').addEventListener('click', e => { e.stopPropagation(); exit(); });
  $('play1').addEventListener('click', () => play(EPISODES[EPISODES.length - 1]));
  $('again').addEventListener('click', () => play(P.ep));
  $('next').addEventListener('click', () => { const nx = EPISODES.find(e => e.num === P.ep.num + 1); if (nx) play(nx); });
  $('home').addEventListener('click', exit);
  document.addEventListener('visibilitychange', () => { if (document.hidden && P.playing && !P.paused) setPaused(true); });
  addEventListener('keydown', e => { if (!P.playing) return; if (e.key === ' ') { e.preventDefault(); setPaused(!P.paused); } if (e.key === 'ArrowRight' || e.key === 'Enter') tap(); });
  syncToggles(); refreshHub();

  // hub key art
  function hubArt() {
    const hc = $('hubart'); if (!hc) return;
    const w = hc.clientWidth || 800; hc.width = Math.min(2048, Math.round(w * Math.min(devicePixelRatio || 1, 2))); hc.height = Math.round(hc.width * 9 / 16);
    const x = hc.getContext('2d'); const k = hc.width / W; const oldK = K; K = k; x.setTransform(k, 0, 0, k, 0, 0);
    const fake = { T: 1.3, face: w => ({ ren: 'grin', mika: 'happy', tetra: 'happy' })[w] || 'neutral', talk: () => 0, blink: () => false };
    BG.roof(x);
    x.fillStyle = 'rgba(16,10,46,.25)'; x.fillRect(0, 0, W, H);
    drawFig(x, CH.mika, 520, 880, 0.9, F('mika', fake, { pose: 'cheer' }));
    drawFig(x, CH.ren, 1080, 880, 0.95, F('ren', fake, { pose: 'point', facing: -1 }));
    drawTetra(x, 800, 330, 0.6, TET(fake));
    logo(x, 830, 150, 0.62, 0);
    K = oldK;
  }

  // debug hook for tests: render one frame of shot i at time t with line li fully typed
  window.PCdebug = {
    P, ep: EP1, seek(i, t, li = -1, flags = {}) {
      P.ep = this.ep; P.playing = false; fit(); startShot(i); P.t = t; P.T = t + 10; Object.assign(P.flags, flags);
      const s = P.shot();
      if (s.lines && li >= 0) { for (let k = 0; k <= li; k++) { P.li = k; const L = s.lines[k]; if (L.face && L.who) P.faces[L.who] = L.face; if (L.act) L.act(P); } P.lt = 0.5; const L = s.lines[li]; P.typed = L.text ? L.text.length * 0.6 : 0; P.speechDone = true; if (L.puzzle) showPuzzle(L.puzzle); }
      render();
    },
    count() { return this.ep.shots.length; },
    run(n, dt) { for (let k = 0; k < n; k++) update(dt); return { i: P.i, t: P.t, li: P.li, playing: P.playing, puzzle: !!P.puzzle }; },
  };
  return { fit, hubArt, P };
})();
