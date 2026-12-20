'use strict';
// Prism Code: music and sound effects, all made live with WebAudio (no sound files).
const AU = (() => {
  let ctx = null, master, musicG, sfxG, noiseBuf;
  let song = null, step = 0, nextT = 0, timer = null;
  let musicOn = true, sfxOn = true;
  const NOTE = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const midi = s => { const m = s.match(/^([A-G][#b]?)(-?\d)$/); return NOTE[m[1]] + 12 * (+m[2] + 1); };

  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    comp.connect(ctx.destination);
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(comp);
    musicG = ctx.createGain(); musicG.gain.value = musicOn ? 0.3 : 0; musicG.connect(master);
    sfxG = ctx.createGain(); sfxG.gain.value = sfxOn ? 0.55 : 0; sfxG.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    timer = setInterval(pump, 25);
  }

  function tone(dest, type, f, t0, dur, vol, o = {}) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, t0);
    if (o.slide) osc.frequency.exponentialRampToValueAtTime(o.slide, t0 + dur);
    if (o.det) osc.detune.value = o.det;
    const a = o.a ?? 0.008, r = Math.min(o.r ?? 0.06, dur * 0.6);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + a);
    g.gain.setValueAtTime(vol, t0 + Math.max(a, dur - r));
    g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    let n = osc;
    if (o.lp) { const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; osc.connect(fl); n = fl; }
    n.connect(g); g.connect(dest);
    osc.start(t0); osc.stop(t0 + dur + 0.03);
  }
  function noise(dest, t0, dur, vol, type, freq, o = {}) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0);
    if (o.sweep) f.frequency.exponentialRampToValueAtTime(o.sweep, t0 + dur);
    f.Q.value = o.q ?? 1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + (o.a ?? 0.004));
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.03);
  }

  // ---------- drums ----------
  const kick = (t, v = 0.9) => tone(musicG, 'sine', 150, t, 0.22, v, { slide: 42, r: 0.1 });
  const snare = (t, v = 0.5) => { noise(musicG, t, 0.16, v, 'bandpass', 1900, { q: 0.7 }); tone(musicG, 'triangle', 210, t, 0.07, v * 0.6); };
  const hat = (t, v = 0.18) => noise(musicG, t, 0.045, v, 'highpass', 7500);

  // ---------- songs ----------
  function chord(name) {
    const m = name.match(/^([A-G][#b]?)(m?)$/);
    const r = NOTE[m[1]], minor = m[2] === 'm';
    return [r, r + (minor ? 3 : 4), r + 7];
  }
  const SONGS = {
    theme: { bpm: 150, prog: 'D A Bm G D A G A', bass: 'drive', arp: 'up16', drums: 'rock', pad: true,
      mel: ['D5 - F#5 - A5 - - F#5', 'E5 - - C#5 E5 - A5 -', 'F#5 - - D5 F#5 - B5 -', 'A5 - G5 - F#5 - E5 -',
            'D5 - F#5 - A5 - D6 -', 'C#6 - B5 - A5 - E5 -', 'G5 - F#5 - E5 - B5 -', 'A5 - - - - - . .'] },
    mystery: { bpm: 72, prog: 'Am F Dm E', bass: 'long', arp: 'up8', arpWave: 'sine', drums: 'none', pad: true,
      mel: ['E5 - - - . . . .', '. . . . C5 - - -', 'D5 - - - F5 - - -', 'E5 - - - - - G#4 -'], lead: 'sine' },
    day: { bpm: 120, prog: 'F C Dm Bb', bass: 'pulse', arp: 'up8', drums: 'light', pad: false,
      mel: ['C5 . F5 . A5 . G5 F5', 'E5 . G5 . C6 - . .', 'D5 . F5 . A5 . F5 D5', 'Bb4 . D5 . F5 - . .'] },
    tension: { bpm: 100, prog: 'Dm Dm Bb A', bass: 'drive', arp: 'none', drums: 'half', pad: true,
      mel: ['D4 . D4 . F4 . E4 .', 'D4 . D4 . A4 . G4 .', 'D4 . D4 . F4 . E4 .', 'C#4 . E4 . A4 - . .'], lead: 'triangle' },
    battle: { bpm: 160, prog: 'Em C D B', bass: 'drive', arp: 'up16', drums: 'battle', pad: false,
      mel: ['E5 - G5 - B5 - A5 G5', 'E5 - - - C5 - E5 -', 'F#5 - A5 - D6 - C6 B5', 'B5 - - - D#5 - F#5 -'] },
    victory: { bpm: 140, prog: 'C F G C', bass: 'drive', arp: 'up16', drums: 'rock', pad: true, loop: false,
      mel: ['C5 G4 C5 E5 G5 - - -', 'A5 - F5 - A5 C6 - -', 'B5 - G5 - D6 - B5 -', 'C6 - - - - - - -'] },
    snow: { bpm: 96, prog: 'Em C G D', bass: 'long', arp: 'up16', arpWave: 'sine', drums: 'light', pad: true,
      mel: ['B5 - G5 - E5 - G5 -', 'E6 - - - C6 - B5 -', 'D6 - B5 - G5 - B5 -', 'A5 - - - F#5 - - -'], lead: 'sine' },
    sunset: { bpm: 84, prog: 'G D Em C', bass: 'long', arp: 'up8', arpWave: 'triangle', drums: 'none', pad: true,
      mel: ['B4 - D5 - G5 - - -', 'F#5 - - E5 D5 - - -', 'E5 - G5 - B5 - - A5', 'G5 - - - - - . .'], lead: 'triangle' },
  };
  for (const k in SONGS) {
    const s = SONGS[k];
    s.chords = s.prog.split(' ').map(chord);
    s.bars = Math.max(s.chords.length, s.mel ? s.mel.length : 0);
    // melody -> per-16th events
    s.ev = {};
    if (s.mel) s.mel.forEach((bar, bi) => {
      const toks = bar.split(' ');
      toks.forEach((tk, ti) => {
        if (tk === '-' || tk === '.') return;
        let len = 1; while (toks[ti + len] === '-') len++;
        s.ev[bi * 16 + ti * 2] = [midi(tk), len * 2];
      });
    });
  }

  function playStep(s, st, t) {
    const sd = 60 / s.bpm / 4;
    const bar = Math.floor(st / 16) % s.bars, i = st % 16;
    const ch = s.chords[bar % s.chords.length];
    // bass
    const broot = 36 + ch[0] + (ch[0] > 6 ? -12 : 0) + 12;
    if (s.bass === 'drive' && i % 2 === 0) tone(musicG, 'triangle', hz(broot - 12 + (i % 8 === 6 ? 12 : 0)), t, sd * 1.8, 0.5, { r: 0.03 });
    if (s.bass === 'pulse' && (i === 0 || i === 6 || i === 8 || i === 12)) tone(musicG, 'triangle', hz(broot - 12), t, sd * 2.5, 0.5);
    if (s.bass === 'long' && i === 0) tone(musicG, 'triangle', hz(broot - 12), t, sd * 15, 0.45, { a: 0.05, r: 0.4 });
    // pad
    if (s.pad && i === 0) ch.forEach((n, k) => tone(musicG, 'sawtooth', hz(60 + n), t, sd * 16, 0.035, { a: 0.25, r: 0.4, lp: 900, det: k * 4 - 4 }));
    // arp
    if (s.arp === 'up16' || (s.arp === 'up8' && i % 2 === 0)) {
      const k = s.arp === 'up16' ? i : i / 2;
      const n = ch[k % 3] + 12 * (k % 6 >= 3 ? 1 : 0);
      tone(musicG, s.arpWave || 'square', hz(72 + n), t, sd * 0.9, s.arpWave ? 0.08 : 0.035, { r: 0.03 });
    }
    // drums
    const d = s.drums;
    if (d === 'rock') { if (i === 0 || i === 8 || i === 10) kick(t); if (i === 4 || i === 12) snare(t); if (i % 2 === 0) hat(t); }
    if (d === 'battle') { if (i === 0 || i === 3 || i === 8 || i === 11) kick(t); if (i === 4 || i === 12) snare(t); hat(t, i % 2 ? 0.08 : 0.16); }
    if (d === 'light') { if (i === 0 || i === 8) kick(t, 0.6); if (i === 4 || i === 12) hat(t, 0.25); }
    if (d === 'half') { if (i === 0) kick(t, 0.8); if (i === 8) snare(t, 0.35); if (i % 4 === 2) hat(t, 0.1); }
    // melody
    const e = s.ev[st % (s.bars * 16)];
    if (e) {
      const w = s.lead || 'square';
      tone(musicG, w, hz(e[0]), t, sd * e[1] * 0.95, w === 'square' ? 0.07 : 0.16, { r: 0.05 });
      if (w === 'square') tone(musicG, w, hz(e[0]), t, sd * e[1] * 0.95, 0.03, { det: 9, r: 0.05 });
    }
  }

  function pump() {
    if (!ctx || !song) return;
    const sd = 60 / song.bpm / 4;
    while (nextT < ctx.currentTime + 0.12) {
      if (song.loop === false && step >= song.bars * 16) { song = null; return; }
      playStep(song, step, nextT);
      nextT += sd; step++;
    }
  }

  function music(name) {
    if (!ctx) return;
    const s = name ? SONGS[name] : null;
    if (s === song && s && s.loop !== false) return;
    song = s; step = 0; nextT = ctx.currentTime + 0.06;
  }

  // ---------- sound effects ----------
  const FX = {
    tick: t => tone(sfxG, 'square', 1900, t, 0.03, 0.25),
    tock: t => tone(sfxG, 'square', 1250, t, 0.03, 0.25),
    glitch: t => { for (let i = 0; i < 7; i++) tone(sfxG, 'square', 200 + Math.random() * 2400, t + i * 0.04, 0.035, 0.18); noise(sfxG, t, 0.3, 0.3, 'bandpass', 3000); },
    zap: t => { tone(sfxG, 'sawtooth', 1400, t, 0.5, 0.3, { slide: 70 }); noise(sfxG, t, 0.4, 0.35, 'highpass', 2000); },
    boom: t => { tone(sfxG, 'sine', 110, t, 1.1, 0.9, { slide: 28, r: 0.6 }); noise(sfxG, t, 1.4, 0.7, 'lowpass', 500, { sweep: 80 }); },
    whoosh: t => noise(sfxG, t, 0.5, 0.45, 'bandpass', 350, { sweep: 3200, q: 1.5, a: 0.15 }),
    sparkle: t => ['C7', 'E7', 'G7', 'C8'].forEach((n, i) => tone(sfxG, 'sine', hz(midi(n)), t + i * 0.06, 0.18, 0.15)),
    chime: t => ['E5', 'G5', 'C6', 'E6'].forEach((n, i) => tone(sfxG, 'triangle', hz(midi(n)), t + i * 0.09, 0.6, 0.3, { r: 0.4 })),
    buzz: t => { tone(sfxG, 'square', 150, t, 0.18, 0.2); tone(sfxG, 'square', 110, t + 0.18, 0.25, 0.2); },
    door: t => { noise(sfxG, t, 1.5, 0.5, 'lowpass', 260); tone(sfxG, 'sawtooth', 55, t, 1.3, 0.12, { lp: 200 }); },
    beep: t => { tone(sfxG, 'square', 1400, t, 0.07, 0.15); tone(sfxG, 'square', 1900, t + 0.09, 0.07, 0.15); },
    pop: t => tone(sfxG, 'sine', 500, t, 0.1, 0.4, { slide: 1300 }),
    powerdown: t => tone(sfxG, 'sawtooth', 700, t, 1.1, 0.2, { slide: 50, lp: 1500 }),
    powerup: t => { tone(sfxG, 'sawtooth', 90, t, 0.9, 0.2, { slide: 1100, lp: 2500 }); FX.sparkle(t + 0.8); },
    burst: t => { tone(sfxG, 'sawtooth', 300, t, 1.2, 0.25, { slide: 2400, lp: 4000 }); noise(sfxG, t, 1.4, 0.5, 'highpass', 1200, { a: 0.1 }); FX.sparkle(t + 0.5); FX.sparkle(t + 0.9); },
    slam: t => { tone(sfxG, 'sine', 140, t, 0.5, 1, { slide: 35 }); noise(sfxG, t, 1.6, 0.5, 'highpass', 5000); noise(sfxG, t, 0.3, 0.6, 'bandpass', 1500); },
    swish: t => noise(sfxG, t, 0.25, 0.35, 'bandpass', 1500, { sweep: 6000, q: 2, a: 0.05 }),
    step: t => noise(sfxG, t, 0.05, 0.2, 'lowpass', 900),
    rumble: t => noise(sfxG, t, 2.5, 0.45, 'lowpass', 140, { a: 0.4 }),
    ook: t => { [0, 0.16, 0.32].forEach((d, i) => tone(sfxG, 'square', 700 + i * 120, t + d, 0.12, 0.12, { slide: 1300 + i * 100 })); },
    bell: t => { [0, 0.5, 1.0].forEach(d => { tone(sfxG, 'sine', 1320, t + d, 0.45, 0.25, { r: 0.35 }); tone(sfxG, 'sine', 1980, t + d, 0.3, 0.08); }); },
    clank: t => { noise(sfxG, t, 0.25, 0.5, 'bandpass', 2600, { q: 4 }); tone(sfxG, 'square', 320, t, 0.15, 0.15, { slide: 180 }); },
    frost: t => { noise(sfxG, t, 1.2, 0.35, 'highpass', 6000, { a: 0.3 }); ['E7', 'B6', 'G#6'].forEach((n, i) => tone(sfxG, 'sine', hz(midi(n)), t + 0.2 + i * 0.15, 0.4, 0.08)); },
    fireworks: t => { for (let i = 0; i < 6; i++) { const u = t + i * 0.28; noise(sfxG, u, 0.6, 0.35, 'bandpass', 900 + Math.random() * 2000); tone(sfxG, 'sine', 1800 + Math.random() * 1500, u + 0.05, 0.25, 0.06, { slide: 600 }); } },
  };
  function sfx(name) { if (!ctx || !sfxOn || !FX[name]) return; FX[name](ctx.currentTime + 0.01); }
  const BLIP = { ren: ['square', 520], mika: ['square', 760], tetra: ['sine', 1250], baron: ['sawtooth', 120], all: ['square', 600], jack: ['square', 600], bananas: ['sine', 900], glitch: ['sawtooth', 1500], golem: ['sawtooth', 90], teacher: ['triangle', 660], keeper: ['triangle', 380], narrator: ['triangle', 500] };
  function blip(who) {
    if (!ctx || !sfxOn) return;
    const b = BLIP[who] || BLIP.all;
    tone(sfxG, b[0], b[1] * (0.9 + Math.random() * 0.25), ctx.currentTime + 0.005, 0.045, b[0] === 'sine' ? 0.22 : 0.09);
  }
  function setMusic(on) { musicOn = on; if (musicG) musicG.gain.setTargetAtTime(on ? 0.3 : 0, ctx.currentTime, 0.1); }
  function setSfx(on) { sfxOn = on; if (sfxG) sfxG.gain.setTargetAtTime(on ? 0.55 : 0, ctx.currentTime, 0.05); }
  function suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); }
  function resume() { if (ctx && ctx.state !== 'running') ctx.resume(); }
  return { init, music, sfx, blip, setMusic, setSfx, suspend, resume, get on() { return !!ctx; } };
})();
