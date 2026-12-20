'use strict';
// Prism Code, Episode 3: The Frozen Fountain.
const snowy = (amt = 1) => (c, t, P) => snowfall(c, P.T, amt);
const neg = v => v < 0 ? '−' + (-v) : String(v);
const FOUNT = [1050, 760, 0.8]; // fountain spot in the park shots
function parkFountain(c, P, o = {}) { drawFountain(c, FOUNT[0], FOUNT[1], FOUNT[2], Object.assign({ t: P.T, frozen: 1, gate: 0.6 }, o)); }

const EP3 = {
  id: 'ep3', num: 3, title: 'The Frozen Fountain',
  blurb: 'Overnight, Aurora Bay is buried in snow and the park fountain is frozen solid, with Gate 3 trapped underneath. Can the Code Breakers beat Frostbyte, the ice giant, using negative numbers and some clever science?',
  next: { num: 4, title: 'Monkey Business' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, lerp(1.1, 1, Math.min(1, t / 10))); BG.market(c); c.restore();
      drawFig(c, CH.jack, 800, 880, 0.85, F('jack', P, { pose: 'wave', face: 'happy' }));
      drawMonkey(c, 800, 880 - 460 * 0.85 - 40, 0.4, { t: P.T, pose: 'wave', face: 'happy' });
      c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, W, H);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'A new Code Breaker arrived: Jack, with his cheeky monkey Bananas and his amazing power, Number Sight.'],
    ]),
    talk({ ch: 'Previously', mode: 'none', at: 0.3, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.dome(c); c.restore(); c.fillStyle = 'rgba(10,8,40,.4)'; c.fillRect(0, 0, W, H);
      drawGateDoor(c, 800, 380, 0.75, { t: P.T, num: 2, sealed: 1 });
      drawTracker(c, 800, 700, 1.2, 2, P.T);
    } }, [
      ['narrator', 'Together, the team sealed Gate 2 at the Clockwork Market.'],
      ['narrator', 'But Baron Zero had already set his sights on Gate 3... and he warned that it would be frozen solid.'],
    ]),
    // ===================== COLD OPEN
    talk({ ch: 'Cold open', music: 'tension', bg: 'lair', cam: [800, 470, 1.05], mode: 'none', fade: 0.8, at: 1,
      over: (c, t, P) => { drawFreezer(c, 1200, 520, 0.9, P.T, { on: P.li >= 3 ? 1 : 0.3 }); castDraw(c, 'baron', P, 'fig', 560, 880, 0.75); [[300, 800], [860, 820]].forEach((g, i) => drawGlitchling(c, g[0], g[1], 0.55, P.T, 30 + i)); } }, [
      ['baron', 'Under the fountain in Fountain Park lies Gate number three.'],
      ['baron', 'The running water keeps the gate locked tight. So... I shall stop the water.'],
      ['glitch', 'Bzzt? Zzzt zzt?'],
      ['baron', 'How? Simple. I will make the park so cold that the water freezes into solid ice!', 'laugh', { sfx: 'powerup' }],
    ]),
    act({ ch: 'Cold open', dur: 6, sfx: [[0.4, 'zap'], [1.2, 'frost'], [2.6, 'frost'], [3.8, 'rumble']] }, (c, t, P) => {
      c.save(); cam(c, 800, -200, 1); BG.night(c); c.restore();
      c.fillStyle = 'rgba(20,30,80,.35)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#1a2440'; c.fillRect(0, 640, W, 260);
      const fz = seg(t, 1.5, 3.6);
      drawFountain(c, 800, 820, 0.75, { t: P.T, frozen: fz > 0.5 ? 1 : 0, gate: 0.4 });
      if (t > 0.4 && t < 3.6) { c.save(); c.globalAlpha = 0.7; c.strokeStyle = '#bff8ff'; c.lineWidth = 40 + Math.sin(P.T * 30) * 8; c.beginPath(); c.moveTo(W + 50, -50); c.lineTo(800, 560); c.stroke(); c.restore(); for (let i = 0; i < 10; i++) flake(c, lerp(W, 800, ((P.T * 1.5 + i / 10) % 1)), lerp(-50, 560, ((P.T * 1.5 + i / 10) % 1)), 18, P.T * 3 + i); }
      flash(c, (fz > 0.48 && fz < 0.6) ? 0.8 : 0, '#e0f8ff');
      snowfall(c, P.T, seg(t, 2, 4));
      caption(c, 'Fountain Park, midnight', seg(t, 0.3, 0.9) - seg(t, 5, 5.6));
    }),
    talk({ ch: 'Cold open', mode: 'none', at: 1.6, sfx: [[0.2, 'rumble'], [1.2, 'frost']], back: (c, t, P) => {
      c.save(); cam(c, 800, -200, 1); BG.night(c); c.restore(); c.fillStyle = 'rgba(20,30,80,.35)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#1a2440'; c.fillRect(0, 700, W, 200);
      const up = easeOut(seg(t, 0.2, 1.6));
      c.save(); c.beginPath(); c.rect(0, 0, W, 760); c.clip(); drawFrostbyte(c, 800, 760 + (1 - up) * 700, 1, P.T, { look: Math.sin(P.T) }); c.restore();
      snowfall(c, P.T, 1);
    } }, [
      ['baron', 'Rise, Frostbyte! Guard the ice until my Glitchlings break through to the gate.'],
      ['frost', 'CRRRRK. FREEEEZE.'],
    ]),
    talk({ ch: 'Cold open', mode: 'none', at: 1.2, sfx: [[0.5, 'whoosh'], [1.1, 'pop']], back: (c, t, P) => {
      c.save(); cam(c, 800, -200, 1); BG.night(c); c.restore(); c.fillStyle = 'rgba(20,30,80,.35)'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#cfe6f7'; c.fillRect(0, 640, W, 260);
      for (let i = 0; i < 3; i++) { const x = ((P.T * 260 + i * 520) % 2000) - 200, spin = P.T * 6 + i; c.save(); c.translate(x, 560); c.rotate(Math.sin(spin) * 0.6); drawGlitchling(c, 0, 0, 0.9, P.T, 80 + i); c.restore(); }
      snowfall(c, P.T, 1);
    } }, [
      ['glitch', 'Bzzt! Zzzt! WHEEEE!'],
      ['baron', 'Stop sliding about on the ice, you fools! DRILL!'],
    ]),
    // ===================== OPENING
    ...opening(3, 'The Frozen Fountain'),
    // ===================== SNOW DAY
    act({ ch: 'Snow day', music: 'snow', dur: 4.5, fade: 0.8 }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(380, 450, ease(t / 4.5)), 1.12); BG.snowpark(c); c.restore();
      snowfall(c, P.T, 1);
      caption(c, 'Aurora Bay, the next morning', seg(t, 0.6, 1.2) - seg(t, 3.8, 4.4));
    }),
    talk({ ch: 'Snow day', bg: 'snowpark', mode: 'wide', at: 0.6, faces: { ren: 'grin', mika: 'worried', jack: 'happy' },
      cast: [['mika', 420, 880, 0.78], ['ren', 800, 880, 0.8, { pose: 'cheer' }], ['jack', 1180, 880, 0.78, { facing: -1 }], ['bananas', 1180, 880 - 460 * 0.78 - 60, 0.34]],
      over: (c, t, P) => { snowfall(c, P.T, 0.8); const s = P.speaker(); const X = { mika: 420, ren: 800, jack: 1180 }[s]; if (X) puff(c, X + 50, 470, P.T, 0.8); } }, [
      ['ren', 'SNOW! Real snow! It NEVER snows in Aurora Bay!'],
      ['mika', 'That\'s what worries me. Yesterday it was warm and sunny.'],
      ['jack', 'Bananas has never seen snow before. Look at him!'],
      ['bananas', 'Ook? Ook ook!', 'surprised'],
    ]),
    act({ ch: 'Snow day', dur: 5, sfx: [[0.6, 'ook'], [2.3, 'whoosh'], [3.3, 'pop']] }, (c, t, P) => {
      c.save(); cam(c, 800, 520, 1.5); BG.snowpark(c); c.restore();
      const k = seg(t, 2.2, 3.3);
      const mx = t < 2.2 ? 700 + Math.sin(t * 3) * 60 : lerp(700, 1150, k), my = 820 - (t < 2.2 ? Math.abs(Math.sin(t * 5)) * 60 : 0);
      if (t < 3.3) drawMonkey(c, mx, my, 0.9, { t: P.T, pose: t < 2.2 ? 'leap' : 'sit', face: t < 2.2 ? 'happy' : 'surprised', flip: 0 });
      else { // face-first in a snow pile
        c.beginPath(); c.ellipse(1150, 820, 200, 90, 0, Math.PI, TAU); fillStroke(c, '#ffffff', 5, '#9fc2e0');
        c.save(); c.translate(1150, 760); c.rotate(Math.PI); c.fillStyle = '#7a4b2a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-40 + Math.sin(P.T * 8) * 20, 60, 10, 110); c.lineWidth = 14; c.strokeStyle = '#7a4b2a'; c.stroke(); c.restore();
        for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(1150 + sx * 40, 730, 18, 30, sx * 0.4 + Math.sin(P.T * 10) * 0.3, 0, TAU); fillStroke(c, '#7a4b2a', 4); }
      }
      if (t < 2.2) for (let i = 0; i < 5; i++) flake(c, 700 + i * 80 - 160, 500 + ((P.T * 60 + i * 40) % 200), 16, P.T + i);
      snowfall(c, P.T, 0.6);
      caption(c, 'Splat!', seg(t, 3.3, 3.5) - seg(t, 4.6, 5));
    }),
    talk({ ch: 'Snow day', bg: 'snowpark', cam: [800, 450, 1.05], mode: 'two', cast: ['ren', 'jack'], at: 0.4, faces: { ren: 'grin', jack: 'happy' },
      over: (c, t, P) => {
        if (P.li === 2) { const k = seg(P.t - P.lineStart[2], 0.4, 1); if (k < 1) snowball(c, lerp(1700, 430, k), lerp(700, 330, k) - Math.sin(k * Math.PI) * 120, 34); else splat(c, 430, 330, 1.1); }
        if (P.li >= 3) splat(c, 430, 330, 1.1);
        snowfall(c, P.T, 0.5);
      } }, [
      ['ren', 'Hey, Jack! Snowball fight! Ready?'],
      ['jack', 'Number Sight says your snowball will miss me by about one metre.', 'sight'],
      ['ren', 'How could you possibly know th... BLEURGH!', 'shock', { sfx: 'pop', delay: 0.2 }],
      ['jack', 'I didn\'t say anything about BANANAS\' snowball.', 'laugh'],
      ['bananas', 'Ook ook ook!', 'happy'],
    ]),
    // snowman
    talk({ ch: 'Snow day', bg: 'snowpark', cam: [800, 450, 1], mode: 'wide', at: 0.5, faces: { mika: 'happy', jack: 'happy', ren: 'grin' },
      cast: [['mika', 330, 880, 0.72], ['ren', 1150, 880, 0.74, { facing: -1 }], ['jack', 1380, 880, 0.72, { facing: -1 }]],
      under: (c, t, P) => drawSnowman(c, 760, 720, 0.95, { parts: P.li < 1 ? 1 : P.li < 2 ? 2 : 3, scarf: P.li >= 4 }),
      over: snowy(0.5) }, [
      ['mika', 'Before we go anywhere, we HAVE to build a snowman. It\'s the law.'],
      ['ren', 'One big ball for the body. One medium ball for the tummy...'],
      ['jack', '...and one small ball for the head. Three spheres, getting smaller each time.', 'sight'],
      ['mika', 'He needs a nose. I brought a carrot!'],
      ['ren', 'And he can borrow my scarf. Just for today.', 'grin'],
    ]),
    talk({ ch: 'Snow day', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 760, 470, 1.25); BG.snowpark(c); c.restore();
      drawSnowman(c, 900, 720, 1.25, { parts: 3, scarf: 1, labels: ['50 cm', '35 cm', '25 cm'] });
      if (P.flags.snowman) titleText(c, '50 + 35 + 25 = 110 cm', 1280, 150, 64, '#ff7a1a', { skew: -0.1 });
      snowfall(c, P.T, 0.4);
    } }, [
      ['jack', 'The bottom ball is 50 centimetres tall. The middle one is 35. The head is 25.'],
      { puzzle: { id: 'e3p7', title: 'Snowman', q: 'The snowman\'s balls are 50 cm, 35 cm and 25 cm tall. How tall is the whole snowman?', show: '50 + 35 + 25 = ?', options: ['100 cm', '105 cm', '110 cm', '115 cm'], answer: '110 cm',
        hints: { '100 cm': 'A bit short! 50 + 35 is 85. Now add the 25.', '105 cm': 'Nearly. 85 + 25: try 85 + 15 = 100, then add 10 more.', '115 cm': 'Just a bit too tall. 50 + 35 = 85, and 85 + 25 = ?' } } },
      ['jack', '110 centimetres. That\'s taller than Bananas and me stacked up!', 'grin', { act: P => P.flags.snowman = 1 }],
    ]),
    talk({ ch: 'Snow day', bg: 'snowpark', cam: [760, 420, 1.4], mode: 'none', at: 0.4, faces: { bananas: 'happy' },
      under: (c, t, P) => drawSnowman(c, 760, 720, 0.95, { parts: 3, scarf: 1, nose: P.li >= 1 ? 'banana' : 'carrot' }),
      over: (c, t, P) => { if (P.li >= 1) drawMonkey(c, 960, 740, 0.45, { t: P.T, pose: 'sit', face: 'happy', talk: P.talk('bananas') }); snowfall(c, P.T, 0.4); } }, [
      ['mika', 'Hang on. Where did the carrot go?', 'surprised'],
      ['bananas', 'Ook! Crunch crunch crunch.', 'happy'],
      ['jack', 'Bananas swapped the carrot for a banana. That is his idea of a fair trade.', 'laugh'],
      ['tetra', 'Fun fact. Every snowflake has six points. Bananas has eaten one carrot. These facts are not related.', 'happy'],
    ]),
    // the thermometer
    talk({ ch: 'Snow day', bg: 'snowpark', cam: [700, 420, 1.3], mode: 'one', cast: ['mika', 'ren'], at: 0.4, faces: { mika: 'worried' },
      over: (c, t, P) => { drawThermo(c, 1330, 560, 0.75, P.li >= 1 ? -5 : 3); snowfall(c, P.T, 0.5); } }, [
      ['mika', 'My Thermo-Tracker says it was 3 degrees this morning when I left home.'],
      ['mika', 'Now it says minus 5 degrees. That\'s colder than zero!'],
      ['ren', 'Minus 5? How can anything be smaller than zero? Zero is nothing!', 'surprised'],
    ]),
    talk({ ch: 'Snow day', mode: 'none', at: 0.5, faces: { jack: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1d1450'; c.fillRect(0, 0, W, H); sightOverlay(c, P.T, 0.25);
      titleText(c, 'colder', 200, 170, 60, '#8fd0ff', { skew: -0.1 }); titleText(c, 'warmer', 1220, 170, 60, '#ffb08a', { skew: -0.1 });
      c.fillStyle = 'rgba(255,255,255,.93)'; rrect(c, 60, 250, 1300, 250, 30); c.fill();
      const hop = P.flags.hop ? seg(P.t - P.flags.hop, 0, 2.5) : 0;
      numberLine(c, 710, 390, 1140, -6, 6, { mark: P.li >= 2 ? [3, -5] : P.li >= 1 ? 0 : null, hops: hop ? [[3, 0], [0, -5]] : null, hopK: hop });
      if (hop >= 1) titleText(c, '3 + 5 = 8 steps colder', 710, 210, 64, '#ffd23f', { skew: -0.1 });
      castDraw(c, 'jack', P, 'bust', 1470, 560, 0.5, { flip: 1, look: -0.6 });
    } }, [
      ['jack', 'Think of a number line, like a thermometer lying on its side.'],
      ['jack', 'Zero is in the middle. Numbers below zero are negative numbers. The further left you go, the colder it gets.'],
      ['jack', 'So 3 degrees is here... and minus 5 is all the way down here.', 'sight'],
      { puzzle: { id: 'e3p1', title: 'Cold snap', q: 'It was 3 °C this morning. Now it is −5 °C. How many degrees colder is it now?', show: 'Count the steps on the number line from 3 down to −5.', options: [2, 5, 8, 9], answer: 8,
        hints: { 2: 'That is 5 − 3. But we cross zero, so count the steps on each side.', 5: 'That only gets you from 0 down to −5. Add the 3 steps from 3 down to 0.', 9: 'Nearly! 3 to 0 is 3 steps, and 0 to −5 is 5 steps.' } } },
      ['jack', 'Eight degrees colder! Three steps down to zero, then five more.', 'grin', { act: P => P.flags.hop = P.t }],
      ['ren', 'Huh. So below zero isn\'t nothing. It\'s just... colder nothing.', 'grin'],
    ]),
    // alarm
    talk({ ch: 'Snow day', music: 'tension', mode: 'none', at: 0.4, faces: { tetra: 'alarm' }, sfx: [[0.2, 'beep'], [0.9, 'beep']],
      back: (c, t, P) => { c.save(); cam(c, 800, 450, 1.4); BG.snowpark(c); c.restore(); c.fillStyle = 'rgba(120,10,40,.3)'; c.fillRect(0, 0, W, H); drawTetra(c, 800, 400, 2, TET(P)); snowfall(c, P.T, 0.6); } }, [
      ['tetra', 'Alert! Alert! The fountain in the middle of the park has frozen solid!'],
      ['tetra', 'And I am detecting a Number Gate underneath the ice!'],
      ['mika', 'Gate three! Baron Zero said it would be frozen.', 'worried'],
      ['ren', 'Then what are we waiting for? Code Breakers, GO!', 'determined'],
    ]),
    talk({ ch: 'Snow day', mode: 'none', at: 0.6, faces: { jack: 'worried', mika: 'grin', ren: 'grin' },
      back: (c, t, P) => {
        const off = (P.T * 600) % W; c.save(); c.translate(-off, 0); BG.snowpark(c); c.translate(W, 0); BG.snowpark(c); c.restore();
        const fell = P.li >= 1 && P.lt > 2.2;
        drawFig(c, CH.ren, 1050, 880, 0.8, F('ren', P, { pose: fell ? 'fall' : 'run' }));
        drawFig(c, CH.mika, 760, 880, 0.78, F('mika', P, { pose: 'run' }));
        drawFig(c, CH.jack, 470, 880, 0.78, F('jack', P, { pose: 'run' }));
        drawMonkey(c, 500, 430 - Math.abs(Math.sin(P.T * 11)) * 16, 0.4, { t: P.T, face: 'happy' });
        drawTetra(c, 1300, 300, 0.5, TET(P));
        snowfall(c, P.T, 0.7);
      } }, [
      ['jack', 'Careful, Ren! The path is really icy!'],
      ['ren', 'I\'m fine! I\'m totally fine! I\'m totally... WHOA!', 'shock', { sfx: 'whoosh' }],
      ['mika', 'Ice is slippery because a thin layer of water on top acts like a slide. Walk like a penguin!', 'laugh'],
    ]),
    // ===================== THE FROZEN FOUNTAIN
    act({ ch: 'The Frozen Fountain', dur: 5.5, sfx: [[1, 'rumble'], [2.4, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, lerp(700, 900, ease(t / 5.5)), 470, 1.15); BG.snowpark(c);
      parkFountain(c, P);
      [[760, 700], [1300, 690], [900, 780]].forEach((g, i) => { drawGlitchling(c, g[0] + Math.sin(P.T * 30 + i) * 4, g[1], 0.45, P.T, 40 + i); c.fillStyle = '#888'; c.fillRect(g[0] - 6, g[1] + 20, 12, 30); });
      c.restore();
      snowfall(c, P.T, 0.6);
      caption(c, 'The Frozen Fountain', seg(t, 0.6, 1.2) - seg(t, 4.6, 5.2));
    }),
    talk({ ch: 'The Frozen Fountain', bg: 'snowpark', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'worried', jack: 'worried', ren: 'determined' },
      cast: [['mika', 200, 880, 0.7], ['jack', 360, 880, 0.7], ['ren', 520, 880, 0.72]],
      under: (c, t, P) => { parkFountain(c, P); [[960, 700], [1300, 690]].forEach((g, i) => drawGlitchling(c, g[0] + Math.sin(P.T * 30 + i) * 4, g[1], 0.45, P.T, 40 + i)); },
      over: snowy(0.5) }, [
      ['mika', 'Look! The Glitchlings are drilling into the ice!'],
      ['jack', 'If they break through, they can open the gate underneath.'],
      ['ren', 'Not if I can help it. PRISM... BURST!', 'determined', { sfx: 'powerup' }],
    ]),
    act({ ch: 'The Frozen Fountain', dur: 4.2, sfx: [[0.3, 'burst'], [1.6, 'swish'], [2.6, 'rumble']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.snowpark(c); parkFountain(c, P); c.restore();
      drawFig(c, CH.ren, 380, 880, 0.75, F('ren', P, { pose: 'blast', face: 'determined' }));
      const k = seg(t, 0.3, 1);
      if (t > 0.3 && t < 2.4) RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 12; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(470, 560 + i * 4); const ex = lerp(470, 1050, k); c.lineTo(ex, 640 + i * 4); if (k >= 1) c.lineTo(1500, 520 + i * 26); c.stroke(); });
      c.globalAlpha = 1;
      if (t > 1.6) caption(c, 'The light shines straight through the clear ice...', seg(t, 1.6, 2) - seg(t, 3.8, 4.2));
      snowfall(c, P.T, 0.5);
    }),
    talk({ ch: 'The Frozen Fountain', music: 'battle', mode: 'none', at: 0.8, sfx: [[0.1, 'rumble'], [0.8, 'frost']], back: (c, t, P) => {
      c.save(); cam(c, 800, 330, 1.25); BG.snowpark(c); c.restore();
      const up = easeOut(seg(t, 0, 0.8)); drawFrostbyte(c, 800, 1000 + (1 - up) * 400, 1.2, P.T, { look: Math.sin(P.T * 0.7) * 0.5 });
      snowfall(c, P.T, 0.8);
    } }, [
      ['frost', 'CRRRRACK. NO. ENTRY.'],
      ['ren', 'Uh... is that a giant ice monster?', 'shock'],
      ['tetra', 'Scanning... It is made of frozen water. Its temperature is minus 10 degrees.'],
      ['frost', 'FREEEEEZE!', null, { sfx: 'frost' }],
    ]),
    act({ ch: 'The Frozen Fountain', dur: 3.4, sfx: [[0.2, 'frost'], [0.9, 'whoosh']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.snowpark(c); c.restore();
      drawFrostbyte(c, 1250, 860, 0.6, P.T, { swing: -0.6 });
      const k = seg(t, 0.2, 1.4);
      c.save(); c.globalAlpha = 0.85; const g = c.createLinearGradient(1150, 0, 300, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, 'rgba(191,248,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(1150, 520); c.lineTo(lerp(1150, 200, k), 420); c.lineTo(lerp(1150, 200, k), 760); c.closePath(); c.fill(); c.restore();
      for (let i = 0; i < 6; i++) { const x = 1000 - i * 140; if (k * 950 > 1150 - x) { poly(c, [[x - 30, 860], [x, 860 - 90 - (i % 2) * 50], [x + 30, 860]]); fillStroke(c, '#e9f8ff', 4, '#4f8fb8'); } }
      const run = seg(t, 0.8, 3); drawFig(c, CH.ren, lerp(500, -200, run), 880, 0.7, F('ren', P, { pose: 'run', facing: -1, face: 'shock' }));
      drawFig(c, CH.jack, lerp(330, -360, run), 880, 0.68, F('jack', P, { pose: 'run', facing: -1, face: 'worried' }));
      drawFig(c, CH.mika, lerp(180, -500, run), 880, 0.68, F('mika', P, { pose: 'run', facing: -1, face: 'worried' }));
      caption(c, 'Retreat!', seg(t, 1, 1.3) - seg(t, 3, 3.4));
    }),
    // hiding behind the bench
    talk({ ch: 'Hide and think', music: 'mystery', bg: 'snowpark', cam: [1190, 600, 1.6], mode: 'two', cast: ['ren', 'mika'], at: 0.5, faces: { ren: 'angry', mika: 'neutral' }, over: snowy(0.4) }, [
      ['ren', 'My Prism Burst went straight through the ice! It didn\'t even melt it!'],
      ['mika', 'Ice is see-through, like glass. Most of the light passes right through, so it hardly warms it up.'],
      ['mika', 'We don\'t need more light. We need to turn that ice back into water.'],
      ['ren', 'Turn it BACK? Can you even do that?', 'surprised'],
    ]),
    talk({ ch: 'Hide and think', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      const show = P.li < 1 ? 0 : P.li < 2 ? 1 : P.li < 3 ? 2 : 3;
      statesPanel(c, 800, 360, 0.95, P.T, show);
      drawTetra(c, 1460, 150, 0.35, TET(P));
      if (show === 0) titleText(c, 'Science mode!', 800, 330, 110, '#38d9ff', { skew: -0.1 });
    } }, [
      ['tetra', 'Activating science mode! Water can be three different things.'],
      ['tetra', 'Ice is a SOLID. Its tiny particles are packed tightly together and can only wiggle. So it keeps its shape.'],
      ['tetra', 'Water is a LIQUID. Its particles slide past each other, so it flows and takes the shape of its container.'],
      ['tetra', 'And steam is a GAS. Its particles zoom about and spread out to fill all the space they can.'],
      { puzzle: { id: 'e3p2', title: 'Solid, liquid or gas?', q: 'Which of these is a GAS?', options: ['ice cube', 'orange juice', 'steam', 'butter'], answer: 'steam',
        hints: { 'ice cube': 'An ice cube keeps its shape, so it is a solid.', 'orange juice': 'Juice flows and fills the bottom of your cup. That makes it a liquid.', butter: 'Cold butter keeps its shape. It is a solid.' } } },
      ['tetra', 'Correct! Steam is a gas. Heat ice and it MELTS into water. Heat water a lot and it turns into steam.', 'happy'],
      ['tetra', 'And cool it down again, and it goes back the other way. Steam to water, water to ice.'],
    ]),
    talk({ ch: 'Hide and think', bg: 'snowpark', cam: [1190, 600, 1.6], mode: 'two', cast: ['mika', 'jack'], at: 0.4, faces: { mika: 'determined', jack: 'neutral' }, over: snowy(0.4) }, [
      ['jack', 'So Frostbyte is a solid. If we warm him up, he melts into a puddle.', 'sight'],
      ['mika', 'But we can\'t heat up a whole park. Unless...', 'neutral'],
      ['mika', 'SALT! Salt makes ice melt, even when it\'s colder than zero. That\'s why people sprinkle it on icy roads.', 'happy'],
      ['jack', 'And the Clockwork Market sells salt! Mr Tock owes us a favour.', 'grin'],
      ['tetra', 'Confirmed. Salty water has to get much colder than plain water before it can freeze. So salt turns ice back into water.'],
      ['ren', 'Then let\'s get salty!', 'determined'],
    ]),
    // Baron watches
    talk({ ch: 'Hide and think', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.5,
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); castDraw(c, 'baron', P, 'fig', 800, 900, 0.8); drawGlitchling(c, 1200, 820, 0.6, P.T, 61); } }, [
      ['baron', 'They ran away. Good. Keep drilling, my Glitchlings.'],
      ['glitch', 'Bzzt bzzt! Zzzt?'],
      ['baron', 'Why this gate? Because something precious is hidden beneath it. Something I lost long ago.'],
      ['baron', 'Once Gate three is open, it will be mine again. And then... the Zero Vault.', 'laugh'],
    ]),
    // Ren and Mika walk to the market
    talk({ ch: 'The Salt Blaster', music: 'snow', mode: 'two', cast: ['ren', 'mika'], at: 0.5, faces: { ren: 'sad', mika: 'neutral' },
      back: (c, t, P) => { c.save(); cam(c, 800 + t * 6, 450, 1.1); BG.street(c); c.restore(); c.fillStyle = 'rgba(235,245,255,.45)'; c.fillRect(0, 0, W, H); snowfall(c, P.T, 0.7); } }, [
      ['ren', 'Mika... can I ask you something?'],
      ['ren', 'Jack can see maths in everything. You can build anything. And my Prism Burst just bounced off the ice.'],
      ['ren', 'What if the team doesn\'t need me any more?'],
      ['mika', 'Ren Hoshino. You are the bravest person I know.', 'determined'],
      ['mika', 'Who ran at the Gear Golem? Who chased the Glitchlings across the rooftops? You did.'],
      ['mika', 'Being brave is a power too. Maybe the best one.', 'happy'],
      ['ren', '...Thanks, Mika.', 'grin'],
    ]),
    // ===================== THE SALT BLASTER
    talk({ ch: 'The Salt Blaster', music: 'day', bg: 'market', cam: [800, 450, 1], mode: 'wide', fade: 0.6, at: 0.8,
      cast: [['mika', 420, 880, 0.8], ['jack', 760, 880, 0.78], ['ren', 1100, 880, 0.8, { facing: -1 }]],
      over: (c, t, P) => { c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(0, 0, W, H); snowfall(c, P.T, 0.6); } }, [
      ['keeper', 'Salt? Of course! Help yourselves, Code Breakers. You saved my market!'],
      ['keeper', 'But I\'m afraid it only comes in these little bags. Each bag holds 250 grams.'],
      ['mika', 'My Salt Blaster needs exactly one kilogram of salt.'],
    ]),
    talk({ ch: 'The Salt Blaster', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.fillStyle = '#fff1d6'; c.fillRect(0, 0, W, H);
      const n = P.flags.bags ? 4 : 1;
      for (let i = 0; i < 4; i++) { const x = 380 + i * 280, on = i < n; c.globalAlpha = on ? 1 : 0.25; rrect(c, x - 90, 200, 180, 230, 30); fillStroke(c, '#f4f1e6', 6); titleText(c, 'SALT', x, 280, 50, '#2f6fe0'); titleText(c, '250 g', x, 360, 46, INK, { stroke: '#fff' }); c.globalAlpha = 1; if (P.flags.bags && on) titleText(c, (i + 1) * 250 + ' g', x, 500, 48, '#ff7a1a'); }
      titleText(c, '1 kg = 1000 g', 800, 110, 74, '#13a89e', { skew: -0.1 });
    } }, [
      ['mika', 'One kilogram is the same as 1000 grams.'],
      { puzzle: { id: 'e3p3', title: 'Salt Blaster', q: 'Mika needs 1 kilogram of salt. Each bag holds 250 grams. How many bags does she need?', show: '1 kg = 1000 g', options: [2, 4, 5, 10], answer: 4,
        hints: { 2: '2 bags is 500 grams. That is only half a kilogram.', 5: '5 bags would be 1250 grams. That is too much.', 10: '10 bags would be 2500 grams! Count up in 250s: 250, 500...' } } },
      ['mika', 'Four bags! 250, 500, 750, 1000. Exactly one kilogram.', 'happy', { act: P => P.flags.bags = 1 }],
      ['keeper', 'Four bags of salt, free of charge, for my favourite Code Breakers!'],
    ]),
    talk({ ch: 'The Salt Blaster', mode: 'none', at: 0.5, faces: { mika: 'happy' }, back: (c, t, P) => {
      c.save(); cam(c, 800, 600, 1.6); BG.market(c); c.restore();
      c.fillStyle = '#dff1fb'; rrect(c, 200, 470, 1200, 220, 40); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(300 + i * 180, 520); c.lineTo(380 + i * 180, 510); c.stroke(); }
      const k = P.flags.salt ? seg(P.t - P.flags.salt, 0, 4) : 0;
      if (k > 0) { c.save(); c.globalAlpha = k; c.fillStyle = '#4fb2ec'; c.beginPath(); c.ellipse(800, 590, 120 + k * 260, 40 + k * 50, 0, 0, TAU); c.fill(); c.restore(); const r = rng(3); c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect(800 + (r() - 0.5) * 500 * Math.min(1, k * 2), 590 + (r() - 0.5) * 120, 7, 7); }
      if (k > 0) titleText(c, 'salt + ice = water!', 800, 330, 72, '#13a89e', { skew: -0.1 });
    } }, [
      ['mika', 'Let\'s test it first. Here\'s a patch of ice on the path. Watch closely.'],
      ['mika', 'A little sprinkle of salt...', 'happy', { act: P => P.flags.salt = P.t, sfx: 'sparkle' }],
      ['jack', 'It\'s working! The ice is turning into a puddle!', 'surprised'],
      ['ren', 'Science is basically magic, but real.', 'grin'],
    ]),
    act({ ch: 'The Salt Blaster', dur: 5.5, music: 'theme', sfx: [[0.4, 'clank'], [1.2, 'clank'], [2, 'clank'], [3.4, 'powerup'], [4.2, 'sparkle']] }, (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#13a89e'); g.addColorStop(1, '#0b5f5a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.25)', 50, 260);
      if (t < 3.2) {
        drawBust(c, CH.mika, 520, 470, 1.2, F('mika', P, { face: 'determined' }));
        for (let i = 0; i < 6; i++) { const a = P.T * 9 + i; sparkle(c, 1050 + Math.cos(a) * 160, 420 + Math.sin(a * 1.3) * 120, 0.8); }
        c.save(); c.translate(1050, 450); c.rotate(Math.sin(P.T * 14) * 0.3); rrect(c, -14, -90, 28, 140, 8); fillStroke(c, '#c9c2d8', 4); rrect(c, -40, -120, 80, 40, 10); fillStroke(c, '#888', 4); c.restore();
      } else {
        const k = easeBack(seg(t, 3.2, 3.8));
        drawBlaster(c, 800, 460, 1.4 * k, P.T, { charge: seg(t, 3.6, 4.6) });
        titleText(c, 'SALT BLASTER!', 800, 160, 110 * k, '#ffd23f', { skew: -0.1 });
      }
      flash(c, t > 3.2 ? 0.9 - (t - 3.2) * 3 : 0);
    }),
    talk({ ch: 'The Salt Blaster', bg: 'market', cam: [800, 450, 1.05], mode: 'two', cast: ['ren', 'mika'], at: 0.4, faces: { ren: 'grin', mika: 'happy' },
      over: (c, t, P) => { c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(0, 0, W, H); } }, [
      ['ren', 'Okay. That is SO cool.'],
      ['mika', 'Thanks! But there\'s only enough salt for ONE shot. We have to hit Frostbyte right in his glowing core.', 'determined'],
      ['jack', 'Leave the aiming to me.'],
    ]),
    // ===================== BATTLE ON THE ICE
    act({ ch: 'Battle on the ice', music: 'battle', dur: 4, sfx: [[0.3, 'rumble'], [2, 'frost']] }, (c, t, P) => {
      c.save(); cam(c, 800, 420, lerp(1.25, 1, ease(t / 4))); BG.snowpark(c); parkFountain(c, P, { gate: 0.9 }); c.restore();
      drawFrostbyte(c, 520, 880, 0.6, P.T, { look: 1 });
      [[860, 700], [1240, 690], [1000, 790]].forEach((g, i) => drawGlitchling(c, g[0] + Math.sin(P.T * 30 + i) * 5, g[1], 0.45, P.T, 50 + i));
      c.save(); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5; for (let i = 0; i < 5; i++) { const a = i * 1.3 + t; c.beginPath(); c.moveTo(1050, 720); c.lineTo(1050 + Math.cos(a) * 180 * seg(t, 1, 4), 720 + Math.sin(a) * 50 * seg(t, 1, 4)); c.stroke(); } c.restore();
      snowfall(c, P.T, 0.9);
      caption(c, 'The ice is cracking...', seg(t, 1, 1.5) - seg(t, 3.5, 4));
    }),
    talk({ ch: 'Battle on the ice', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.3); BG.snowpark(c); c.restore(); c.fillStyle = 'rgba(30,10,60,.45)'; c.fillRect(0, 0, W, H);
      c.save(); c.globalAlpha = 0.85 + Math.sin(P.T * 20) * 0.08; castDraw(c, 'baron', P, 'bust', 800, 400, 0.9, { glitch: 0.25 }); c.restore();
      c.fillStyle = 'rgba(180,92,255,.12)'; for (let y = 0; y < H; y += 8) c.fillRect(0, y, W, 3);
      snowfall(c, P.T, 0.6);
    } }, [
      ['baron', 'Back again, Code Breakers? How... predictable.'],
      ['baron', 'My freezer is making the park colder every single minute.'],
      ['baron', 'Soon the ice will be so cold that NOTHING can melt it. Not even your silly salt!', 'laugh'],
    ]),
    talk({ ch: 'Battle on the ice', mode: 'none', at: 0.5, faces: { jack: 'sight' }, back: (c, t, P) => {
      c.fillStyle = '#0e2a4a'; c.fillRect(0, 0, W, H); sightOverlay(c, P.T, 0.6);
      castDraw(c, 'jack', P, 'bust', 400, 520, 0.85, { look: 0.6 });
      const vals = [-1, -4, -7], shown = P.flags.seq ? 4 : Math.min(3, P.li + 1);
      vals.forEach((v, i) => { if (i < shown) { titleText(c, neg(v) + '°', 860 + i * 190, 300, 90, '#bff8ff', { skew: -0.1 }); if (i) titleText(c, '−3', 765 + i * 190, 200, 44, '#ffd23f'); } });
      titleText(c, P.flags.seq ? '−10°' : '?', 1430, 300, 90, P.flags.seq ? '#ffd23f' : '#fff', { skew: -0.1 }); if (shown >= 3) titleText(c, '−3', 1335, 200, 44, '#ffd23f');
    } }, [
      ['jack', 'Number Sight... The temperature is falling in a pattern.'],
      ['jack', 'Minus 1... minus 4... minus 7... It gets 3 degrees colder every minute.'],
      { puzzle: { id: 'e3p4', title: 'Falling temperature', q: 'The temperature goes −1, −4, −7, ... What comes next?', show: 'It gets 3 degrees colder each minute.', options: ['−8', '−9', '−10', '−11'], answer: '−10',
        hints: { '−8': 'That is only 1 degree colder. It drops by 3 each time.', '−9': 'Close! Count 3 steps colder from −7: −8, −9, ...', '−11': 'That is 4 degrees colder. It drops by exactly 3.' } } },
      ['jack', 'Minus 10! In one minute it will be too cold for the salt. We have to go NOW!', 'determined', { act: P => P.flags.seq = 1 }],
    ]),
    talk({ ch: 'Battle on the ice', bg: 'snowpark', cam: [800, 450, 1], mode: 'none', at: 0.4, faces: { mika: 'worried', jack: 'sight' },
      over: (c, t, P) => {
        drawFig(c, CH.mika, 400, 720, 0.58, F('mika', P, { pose: 'hold' })); drawBlaster(c, 430, 610, 0.42, P.T, { charge: Math.min(1, P.T % 4 / 3) });
        for (let i = 0; i < 4; i++) { const a = P.T * 1.5 + i * TAU / 4; drawGlitchling(c, 400 + Math.cos(a) * 280, 430 + Math.sin(a) * 130, 0.42, P.T, 70 + i); }
        if (P.li >= 2) sightOverlay(c, P.T, 0.35);
        snowfall(c, P.T, 0.5);
      } }, [
      ['mika', 'Help! The Glitchlings are trying to grab my Salt Blaster!'],
      ['ren', 'Hands off, you fuzzy little pests!', 'angry'],
      ['jack', 'They fly in a circle, one every quarter turn. Ren, wait for the gap... three, two, one... NOW!', 'sight'],
    ]),
    act({ ch: 'Battle on the ice', dur: 3.6, sfx: [[0.4, 'swish'], [0.9, 'pop'], [1.3, 'pop'], [1.7, 'pop'], [2.1, 'pop']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.snowpark(c); c.restore();
      drawFig(c, CH.ren, lerp(1000, 600, ease(seg(t, 0.2, 1))), 880, 0.74, F('ren', P, { pose: 'blast', face: 'determined', facing: -1 }));
      for (let i = 0; i < 4; i++) { const k = seg(t, 0.9 + i * 0.4, 1.6 + i * 0.4); if (k >= 1) continue; drawGlitchling(c, 330 + Math.cos(i * TAU / 4) * 260 - k * 700, 560 + Math.sin(i * TAU / 4) * 120 - k * 400, 0.4 * (1 - k * 0.5), P.T, 70 + i, { hit: k > 0 }); }
      RAINBOW.forEach((col, i) => { if (t < 0.9 || t > 2.6) return; c.strokeStyle = col; c.lineWidth = 9; c.globalAlpha = 0.8; c.beginPath(); c.moveTo(560, 580 + i * 4); c.lineTo(80, 500 + i * 12); c.stroke(); });
      c.globalAlpha = 1;
      caption(c, 'Prism Burst works fine on Glitchlings!', seg(t, 1.6, 2) - seg(t, 3.2, 3.6));
      snowfall(c, P.T, 0.5);
    }),
    act({ ch: 'Battle on the ice', dur: 4.2, sfx: [[0.3, 'whoosh'], [1.4, 'frost'], [2.6, 'whoosh']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.snowpark(c); c.restore();
      const sw = Math.sin(t * 2.5) * 0.8; drawFrostbyte(c, 1150, 880, 0.62, P.T, { swing: sw, look: -1 });
      const dodge = Math.abs(Math.sin(t * 2.5)); drawFig(c, CH.ren, 650 - dodge * 120, 880 - dodge * 120, 0.72, F('ren', P, { pose: dodge > 0.5 ? 'catch' : 'fight', face: 'determined' }));
      speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.35)', 40, 380);
      if (t > 1.4 && t < 2.2) flash(c, 0.4, '#e0f8ff');
      caption(c, 'Ren keeps Frostbyte busy...', seg(t, 0.3, 0.7) - seg(t, 3.8, 4.2));
      snowfall(c, P.T, 0.6);
    }),
    talk({ ch: 'Battle on the ice', bg: 'snowpark', cam: [800, 450, 1], mode: 'none', at: 0.3, faces: { bananas: 'happy' },
      over: (c, t, P) => {
        drawFrostbyte(c, 1150, 880, 0.62, P.T, { look: P.li >= 1 ? -1 + Math.sin(P.T * 3) * 0.3 : 0 });
        const bx = 500 + Math.sin(P.T * 4) * 160; drawMonkey(c, bx, 860 - Math.abs(Math.sin(P.T * 8)) * 60, 0.5, { t: P.T, pose: 'wave', face: 'happy', banana: true, talk: P.talk('bananas') });
        snowfall(c, P.T, 0.5);
      } }, [
      ['bananas', 'Ook ook! Ooooook!'],
      ['jack', 'Bananas is waving a banana! Frostbyte can\'t take his eye off it!', 'laugh'],
      ['jack', 'Mika, his core is open. Aim a little up and to the left... NOW!', 'sight'],
    ]),
    act({ ch: 'Battle on the ice', dur: 6, sfx: [[0.4, 'boom'], [1, 'burst'], [2.4, 'powerdown'], [3.6, 'sparkle']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.snowpark(c); c.restore();
      const melt = seg(t, 1.6, 4.5);
      drawFrostbyte(c, 1150, 880, 0.62, P.T, { hit: t > 1 && t < 1.6, melt });
      drawBlaster(c, 330, 620, 0.6, P.T, { charge: t < 0.4 ? 1 : 0 });
      drawFig(c, CH.mika, 330, 880, 0.7, F('mika', P, { pose: 'hold', face: 'determined' }));
      const k = seg(t, 0.4, 1);
      if (t > 0.4 && t < 2.4) { const r = rng(9); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { const f = clamp(k - r() * 0.4, 0, 1); c.globalAlpha = 0.9; c.fillRect(lerp(480, 1150, f) + (r() - 0.5) * 60 * f, lerp(600, 670, f) + (r() - 0.5) * 80 * f, 8, 8); } c.globalAlpha = 1; }
      if (t > 1 && t < 1.3) flash(c, 0.7);
      if (melt > 0.2) steam(c, 1150, 700, P.T, 1.3, 4, 0.7 * melt);
      caption(c, 'Direct hit!', seg(t, 1.1, 1.4) - seg(t, 2.6, 3));
      caption(c, 'Frostbyte is melting!', seg(t, 3, 3.4) - seg(t, 5.4, 6));
    }),
    talk({ ch: 'Battle on the ice', music: 'day', bg: 'snowpark', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'happy', tetra: 'happy' },
      cast: [['ren', 360, 880, 0.72, { pose: 'cheer' }], ['mika', 580, 880, 0.7], ['jack', 800, 880, 0.7, { facing: -1 }], ['tetra', 600, 300, 0.45]],
      under: (c, t, P) => { c.fillStyle = '#6ec8ff'; c.beginPath(); c.ellipse(1150, 880, 230, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#ff4fd8'; c.beginPath(); c.arc(1150, 875, 16, 0, TAU); c.fill(); } }, [
      ['frost', 'Mmmmeeeelllting...'],
      ['tetra', 'Frostbyte has turned from a solid into a liquid. He is now... a puddle.'],
      ['ren', 'WOO! Nice shot, Mika!'],
      ['mika', 'Nice aiming, Jack! And nice banana, Bananas!', 'laugh'],
    ]),
    // ===================== GATE 3
    talk({ ch: 'Gate 3', music: 'mystery', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 1050, 600, 1.6); BG.snowpark(c); parkFountain(c, P, { gate: 1, hole: 1 }); c.restore();
      drawThermo(c, 1420, 560, 0.7, P.flags.gate ? 7 : -4);
    } }, [
      ['tetra', 'The Glitchlings drilled a hole down to the gate. Its lock is frozen at minus 4 degrees.'],
      ['jack', 'Look at the lock. It says: warm me up by 11 degrees. My lucky number!', 'sight'],
      { puzzle: { id: 'e3p5', title: 'Gate 3 code', q: 'The lock is at −4 °C. Warm it up by 11 degrees. What temperature does it reach?', show: 'Count up 4 steps to get to zero first.', options: ['7 °C', '11 °C', '15 °C', '−15 °C'], answer: '7 °C',
        hints: { '11 °C': 'That forgets the −4. Use 4 of the 11 degrees to get up to zero first.', '15 °C': 'That is 4 + 11, but the lock starts BELOW zero, not above it.', '−15 °C': 'Warming up means going UP the number line, towards the warm side.' } } },
      ['ren', 'Seven degrees! Code Breakers, together!', 'determined', { act: P => P.flags.gate = 1 }],
    ]),
    act({ ch: 'Gate 3', music: 'victory', dur: 6, sfx: [[0.3, 'powerup'], [1.4, 'door'], [2.4, 'sparkle'], [3.2, 'fireworks']] }, (c, t, P) => {
      const thaw = seg(t, 1.5, 4);
      c.save(); cam(c, 800, 450, 1); BG.park(c); bgAlpha = 1 - thaw; BG.snowpark(c); bgAlpha = 1; c.restore();
      drawFountain(c, 800, 820, 0.8, { t: P.T, frozen: thaw > 0.5 ? 0 : 1, gate: 1, sealed: t > 1.4 });
      if (thaw > 0) steam(c, 800, 600, P.T, 1.6, 5, 0.6 * (1 - Math.abs(thaw - 0.5) * 2));
      if (t > 1.4) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 420, 560 + Math.sin(a) * 140, 1 + Math.sin(t * 6 + i) * 0.5); }
      flash(c, t > 1.4 ? 0.9 - (t - 1.4) * 2 : 0);
      if (t > 3.4) drawTracker(c, 800, 120, 1.1, 3, P.T);
      caption(c, 'Gate 3: sealed!', seg(t, 3.6, 4) - seg(t, 5.5, 6));
    }),
    talk({ ch: 'Gate 3', bg: 'park', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'happy', tetra: 'happy' },
      cast: [['mika', 300, 880, 0.7], ['ren', 500, 880, 0.72, { pose: 'cheer' }], ['jack', 1350, 880, 0.7, { facing: -1 }], ['tetra', 400, 280, 0.45]],
      under: (c, t, P) => { drawFountain(c, 920, 790, 0.6, { t: P.T, frozen: 0, gate: 0.3, sealed: 1 }); steam(c, 400, 760, P.T, 0.8, 3, 0.35); steam(c, 1500, 770, P.T + 1, 0.8, 3, 0.35); } }, [
      ['tetra', 'Gate three: SEALED! Three gates down, four to go!'],
      ['mika', 'And look! The snow is melting. The sun is back!'],
      ['jack', 'The puddles are steaming in the sunshine. Liquid turning into gas!'],
      ['ren', 'Science AND maths. I could get used to this.', 'grin'],
      ['tetra', 'Fun fact. That steam will rise, cool down high in the sky, and turn back into tiny water drops. That makes clouds.', 'happy'],
      ['jack', 'And then it rains, and the water ends up back in the fountain. It goes round and round!'],
      ['mika', 'That\'s called the water cycle. Solid, liquid, gas, and back again.', 'happy'],
    ]),
    talk({ ch: 'Gate 3', music: 'mystery', mode: 'none', at: 0.6, faces: { tetra: 'ok' }, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.dome(c); c.restore(); c.fillStyle = 'rgba(10,8,40,.45)'; c.fillRect(0, 0, W, H);
      c.save(); c.fillStyle = 'rgba(127,240,255,.12)'; rrect(c, 260, 70, 1080, 560, 30); c.fill(); c.strokeStyle = 'rgba(127,240,255,.7)'; c.lineWidth = 4; c.stroke();
      const G = [[400, 470, 'Observatory'], [600, 300, 'Clockwork Market'], [820, 480, 'Fountain Park'], [1000, 250, '?'], [1150, 430, '?'], [1240, 220, '?'], [880, 160, '?']];
      c.setLineDash([12, 12]); c.beginPath(); G.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]);
      G.forEach(([x, y, name], i) => { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.beginPath(); c.rect(-26, -26, 52, 52); fillStroke(c, i < 3 ? '#7ff0ff' : i === 3 ? (Math.sin(P.T * 3) > 0 ? '#6a4a9a' : '#2a2050') : '#2a2050', 4, '#fff'); c.restore(); c.font = `600 28px ${FONT_BODY}`; c.textAlign = 'center'; c.fillStyle = '#e8fbff'; c.fillText(name, x, y + 64); });
      c.restore();
      drawTetra(c, 1440, 560, 0.45, TET(P));
    } }, [
      ['tetra', 'Updating the gate map. Three gates sealed. Four still open.'],
      ['jack', 'Where\'s Gate four?'],
      ['tetra', 'Unknown. The signal is very faint. It sounds almost like... music?'],
      ['ren', 'Music? Weird. Well, whatever it is, we\'ll be ready.', 'determined'],
    ]),
    // ===================== HOT CHOCOLATE
    talk({ ch: 'Hot chocolate', music: 'sunset', bg: 'cafe', cam: [800, 450, 1], mode: 'two', cast: ['ren', 'jack'], fade: 0.8, at: 1, faces: { ren: 'neutral', jack: 'happy' },
      over: (c, t, P) => { drawMug(c, 560, 870, 0.8, P.T, '#ff7a1a'); drawMug(c, 1040, 870, 0.8, P.T + 0.5, '#2f6fe0'); } }, [
      ['ren', 'Okay. I have to say it. Your Number Sight is pretty amazing.'],
      ['jack', 'And your Prism Burst is really cool. Even if ice is see-through.', 'laugh'],
      ['ren', 'Hey!', 'angry'],
      ['ren', '...Okay, that was a bit funny.', 'grin'],
      ['mika', 'And Ren, you kept Frostbyte busy AND saved my Salt Blaster from the Glitchlings.', 'happy'],
      ['jack', 'You\'re the bravest Code Breaker there is. Everyone knows that.'],
      ['ren', 'Really? I mean... yeah. Obviously. I knew that.', 'grin'],
    ]),
    talk({ ch: 'Hot chocolate', mode: 'none', at: 0.4, faces: { tetra: 'ok' }, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.2); BG.cafe(c); c.restore();
      drawMug(c, 560, 640, 1.3, P.T, '#ff7a1a');
      drawThermo(c, 1050, 580, 0.55, P.flags.cool ? 50 : 70, { lo: 0, hi: 80, label: false });
      titleText(c, (P.flags.cool ? 50 : 70) + ' °C', 1050, 660, 60, '#ff7a1a');
      drawTetra(c, 1380, 300, 0.45, TET(P));
    } }, [
      ['ren', 'Can I drink it yet? I\'m starving!'],
      ['tetra', 'Scanning... Your hot chocolate is 70 degrees. Too hot! The best drinking temperature is 50 degrees.'],
      ['tetra', 'It is cooling by 10 degrees every minute.'],
      { puzzle: { id: 'e3p6', title: 'Hot chocolate', q: 'The hot chocolate is 70 °C. It cools by 10 degrees every minute. How many minutes until it is 50 °C?', options: [1, 2, 5, 7], answer: 2,
        hints: { 1: 'After 1 minute it is 60 °C. Still a bit too hot!', 5: 'After 5 minutes it would be 20 °C. That is quite cold!', 7: 'After 7 minutes it would be 0 °C. That would be a hot chocolate ice cube!' } } },
      ['ren', 'Two minutes! I can count to 120. One... two... three...', 'grin', { act: P => P.flags.cool = 1 }],
      ['mika', 'Here we go again.', 'laugh'],
    ]),
    talk({ ch: 'Hot chocolate', bg: 'cafe', cam: [800, 420, 1.25], mode: 'one', cast: ['jack', 'mika'], at: 0.4, faces: { jack: 'worried' } }, [
      ['jack', 'Wait. Where\'s Bananas?'],
      ['mika', 'He was right here a minute ago. He was eating Ren\'s banana bread.', 'surprised'],
      ['jack', 'Uh oh. When Bananas goes quiet, it means he\'s found something shiny.', 'worried'],
    ]),
    // stinger: the Zero Crystal
    act({ ch: 'Hot chocolate', music: 'mystery', dur: 6.5, sfx: [[1.2, 'pop'], [1.6, 'sparkle'], [3, 'ook']] }, (c, t, P) => {
      c.save(); cam(c, 800, 500, 1.3); BG.park(c); c.restore();
      c.fillStyle = 'rgba(255,140,80,.25)'; c.fillRect(0, 0, W, H);
      drawFountain(c, 800, 900, 0.9, { t: P.T, frozen: 0, gate: 0.2, sealed: 1 });
      const up = seg(t, 1.2, 2.2), run = seg(t, 4, 6);
      if (t > 1.2) drawCrystal(c, lerp(780, 860, up) + run * 900, lerp(700, 560, up), 0.55, P.T);
      drawMonkey(c, 860 + run * 900, 760 - (t > 4 ? Math.abs(Math.sin(P.T * 10)) * 40 : 0), 0.8, { t: P.T, pose: t > 4 ? 'leap' : 'sit', face: t > 2.2 ? 'surprised' : 'cheeky' });
      caption(c, 'Something glowing in the fountain...', seg(t, 0.4, 0.9) - seg(t, 3.4, 3.9));
    }),
    talk({ ch: 'Hot chocolate', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'Three gates sealed. Those children are becoming a nuisance.'],
      ['baron', 'But wait... what is that on my screen? The ZERO CRYSTAL?'],
      ['baron', 'That ridiculous MONKEY has my Zero Crystal! Glitchlings... FIND THAT MONKEY!', 'laugh', { sfx: 'glitch' }],
    ]),
    nextTime(4, 'Monkey Business', (c, t, P) => { c.save(); c.globalAlpha = 0.95; drawMonkey(c, 1250, 820, 1.1, { t: P.T, pose: 'wave', face: 'cheeky' }); drawCrystal(c, 1430, 500, 0.5, P.T); c.restore(); }),
  ],
};
