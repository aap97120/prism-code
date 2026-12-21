'use strict';
// Prism Code, Episode 5: The Silent Orchestra. Gate 4, under the concert hall stage.
function hallShot(c, P, camv = [800, 450, 1], dim = 0) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG.hall(c); c.restore();
  if (dim) { c.fillStyle = `rgba(10,4,20,${dim})`; c.fillRect(0, 0, W, H); }
}
function musicians(c, P, silent, k = 1) {
  for (let i = 0; i < 6; i++) {
    const x = 320 + i * 190, bob = silent ? 0 : Math.sin(P.T * 4 + i) * 6;
    c.save(); c.globalAlpha = k;
    c.beginPath(); c.arc(x, 470 + bob, 30, 0, TAU); fillStroke(c, ['#ffdcc0', '#8d5a3b', '#ffe6d6', '#c98e64'][i % 4], 4);
    rrect(c, x - 40, 500 + bob, 80, 70, 20); fillStroke(c, '#1d1a2e', 4);
    if (silent) { c.font = `40px ${FONT_TITLE}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('?', x + 40, 430); }
    c.restore();
  }
}

const EP5 = {
  id: 'ep5', num: 5, title: 'The Silent Orchestra',
  blurb: 'The night before the big concert, every instrument in Aurora Bay\'s concert hall falls silent. Gate 4 is hidden under the stage, and only a perfect rhythm can stop Hushbot, the machine that swallows sound.',
  next: { num: 6, title: 'Mika\'s Big Build' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.2); BG.museum(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.7)'; c.fillRect(0, 0, W, H);
      drawHoloMap(c, 800, 330, 0.8, P.T, { sealed: 3, keeper: 1 });
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'Bananas became an official Code Breaker, and the Zero Crystal showed the team a map of the Zero Vault.'],
      ['narrator', 'Now Tetra keeps the crystal safe. But Baron Zero has already chosen his next target.'],
    ]),
    // ===================== COLD OPEN
    act({ ch: 'Cold open', music: 'theme', dur: 5, fade: 0.8 }, (c, t, P) => {
      hallShot(c, P, [800, 430, 1.05]); musicians(c, P, false); noteSwirl(c, P.T, 12, 1);
      c.save(); c.translate(800, 640); drawFig(c, CH.maestro, 0, 240, 0.7, F('maestro', P, { pose: 'cheer', facing: -1 })); c.restore();
      caption(c, 'Aurora Bay Concert Hall, the night before the big concert', seg(t, 0.4, 1) - seg(t, 4.4, 5));
    }),
    talk({ ch: 'Cold open', bg: 'hall', cam: [800, 400, 1.2], mode: 'none', at: 0.5, faces: { maestro: 'happy' },
      over: (c, t, P) => { musicians(c, P, false); noteSwirl(c, P.T, 8, 0.8); castDraw(c, 'maestro', P, 'bust', 800, 560, 0.7, { flip: 1 }); baton(c, 980, 560, P.T); } }, [
      ['maestro', 'Bravo, everyone! Bravissimo! Tomorrow\'s concert will be the best this city has ever heard!'],
      ['maestro', 'Once more from the top. One, two, three, four...'],
    ]),
    act({ ch: 'Cold open', music: 'tension', dur: 6, sfx: [[0.3, 'rumble'], [1.4, 'glitch'], [2.4, 'whoosh'], [4.6, 'powerdown']] }, (c, t, P) => {
      hallShot(c, P, [800, 450, 1], seg(t, 1, 4) * 0.4); musicians(c, P, t > 4.6);
      const up = easeOut(seg(t, 0.3, 1.6));
      drawHushbot(c, 800, 700 + (1 - up) * 500, 0.75, P.T, { suck: 1 });
      if (t > 2) for (let i = 0; i < 14; i++) { const k = ((P.T * 0.6 + i / 14) % 1), sx = 320 + (i % 6) * 190; drawNote(c, lerp(sx, 760, k), lerp(450, 270, k), 0.4 * (1 - k), ['quarter', 'eighth', 'half'][i % 3], RAINBOW[i % 7]); }
      if (t > 4.6) caption(c, '...silence.', seg(t, 4.7, 5));
    }),
    talk({ ch: 'Cold open', music: 'mystery', mode: 'none', at: 0.6, back: (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.45); musicians(c, P, true);
      c.save(); c.globalAlpha = 0.85 + Math.sin(P.T * 20) * 0.08; castDraw(c, 'baron', P, 'bust', 800, 330, 0.75, { glitch: 0.2 }); c.restore();
    } }, [
      ['maestro', 'What... what has happened? Play, everyone! PLAY!'],
      ['baron', 'They are playing, Maestro. You just can\'t hear them. My Hushbot is swallowing every sound.'],
      ['baron', 'Gate four sleeps beneath this stage. And it only opens in perfect silence.', 'laugh'],
      ['hush', 'Shhhhhhhhhh.'],
    ]),
    // ===================== OPENING
    ...opening(5, 'The Silent Orchestra'),
    // ===================== MUSIC LESSON
    talk({ ch: 'Music lesson', music: 'day', bg: 'class', cam: [800, 420, 1.05], mode: 'none', fade: 0.6, at: 0.8,
      under: c => boardText(c, ['MUSIC'], 970, 240, 70),
      over: (c, t, P) => { drawKeys(c, 560, 600, 520, 150, P.li >= 1 ? (Math.floor(P.T * 3) % 7) : -1); castDraw(c, 'jack', P, 'bust', 1350, 560, 0.55, { flip: 1, look: -0.6 }); if (P.li >= 1) noteSwirl(c, P.T, 6, 0.8, 9); } }, [
      ['teacher', 'Music lesson, everyone! Jack, I hear you\'ve been learning the piano.'],
      ['jack', 'Every day! My teacher says practice is like a times table. The more you do it, the easier it gets.', 'happy'],
      ['ren', 'Show-off. Can you play something with drums in it?', 'grin'],
      ['teacher', 'Before we play, let\'s learn how long each note lasts. Every note is a fraction of a whole note.'],
    ]),
    talk({ ch: 'Music lesson', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#1d1450'; c.fillRect(0, 0, W, H);
      const rows = [['whole', '4 beats', 'a whole'], ['half', '2 beats', 'one half'], ['quarter', '1 beat', 'one quarter'], ['eighth', 'half a beat', 'one eighth']];
      rows.forEach(([n, b, f], i) => { if (i > P.li) return; const y = 130 + i * 150; drawNote(c, 330, y + 25, 0.6, n, '#ffd23f'); titleText(c, b, 700, y, 64, '#fff', { align: 'left' }); titleText(c, f, 1100, y, 56, '#38d9ff', { align: 'left' }); });
    } }, [
      ['teacher', 'A whole note is a hollow circle. It lasts for four beats. One, two, three, four.'],
      ['teacher', 'A half note has a stem. It lasts half as long: two beats.'],
      ['teacher', 'A quarter note is filled in. It lasts a quarter as long as a whole note: just one beat.'],
      ['teacher', 'And an eighth note has a little flag. It is so quick, it lasts only half a beat.'],
      { puzzle: { id: 'e5p1', title: 'Note maths', q: 'How many quarter notes last as long as one half note?', show: 'half note = 2 beats, quarter note = 1 beat', options: [1, 2, 3, 4], answer: 2,
        hints: { 1: 'One quarter note is only 1 beat. A half note lasts 2 beats.', 3: 'Three quarter notes would be 3 beats. Too many!', 4: 'Four quarter notes fill a WHOLE note. We want a half note.' } } },
      ['jack', 'Two! Two quarters make a half. Just like two quarters of a pizza make half a pizza.', 'grin'],
      ['ren', 'Now I\'m hungry.', 'neutral'],
    ]),
    talk({ ch: 'Music lesson', bg: 'class', cam: [800, 470, 1.2], mode: 'two', cast: ['jack', 'ren'], at: 0.4, faces: { jack: 'happy', ren: 'grin' } }, [
      ['teacher', 'One more thing. Maestro Lark needs a young pianist for tomorrow\'s big concert at the hall.'],
      ['teacher', 'And he has chosen... Jack!'],
      ['jack', 'Me? On the big stage? In front of the whole city?', 'shock', { sfx: 'chime' }],
      ['ren', 'Whoa! You\'re going to be famous!', 'grin'],
      ['jack', 'Or famous for messing up in front of everyone.', 'worried'],
      ['mika', 'You won\'t mess up. You practise every single day!', 'happy'],
    ]),
    talk({ ch: 'Music lesson', music: 'tension', mode: 'none', at: 0.4, faces: { tetra: 'alarm' }, sfx: [[0.2, 'beep'], [0.9, 'beep']],
      back: (c, t, P) => { c.save(); cam(c, 800, 450, 1.4); BG.class(c); c.restore(); c.fillStyle = 'rgba(120,10,40,.3)'; c.fillRect(0, 0, W, H); drawTetra(c, 800, 400, 2, TET(P)); } }, [
      ['tetra', 'Alert! The concert hall has gone completely silent. Not a single sound for twelve hours.'],
      ['tetra', 'And I am detecting a Number Gate signal under the stage. It sounds like... nothing at all.'],
      ['mika', 'Gate four! The music signal we picked up on the map!', 'determined'],
      ['jack', 'Tonight is the big concert. If there\'s no sound, there\'s no concert!', 'worried'],
    ]),
    talk({ ch: 'Music lesson', music: 'sunset', bg: 'street', cam: [800, 470, 1.05], mode: 'wide', fade: 0.6, at: 0.6, faces: { ren: 'neutral', jack: 'worried', mika: 'neutral' },
      cast: [['mika', 420, 880, 0.72], ['ren', 760, 880, 0.74], ['jack', 1080, 880, 0.72, { facing: -1 }], ['bananas', 1080, 880 - 460 * 0.72 - 60, 0.32], ['tetra', 1330, 380, 0.42]] }, [
      ['ren', 'Jack, you\'ve gone quiet. You\'re never quiet.'],
      ['jack', 'I keep thinking about the concert. What if the hall stays silent? And what if it doesn\'t, and I mess up?', 'worried'],
      ['ren', 'Want to know a secret? Before every battle, my knees wobble like jelly.'],
      ['jack', 'Really? But you\'re always so brave.', 'surprised'],
      ['ren', 'Brave isn\'t not being scared. It\'s being scared and doing it anyway. Mika taught me that.', 'grin'],
      ['mika', 'I did! Write it down, Ren.', 'happy'],
      ['bananas', 'Ook!', 'happy'],
    ]),
    // ===================== THE SILENT HALL
    act({ ch: 'The silent hall', music: 'mystery', dur: 4.5, fade: 0.6 }, (c, t, P) => {
      hallShot(c, P, [800, lerp(380, 450, ease(t / 4.5)), 1.15], 0.35); musicians(c, P, true);
      caption(c, 'The concert hall. Not a sound.', seg(t, 0.5, 1) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The silent hall', bg: 'hall', cam: [800, 450, 1], mode: 'wide', at: 0.5, faces: { maestro: 'sad', mika: 'worried', ren: 'surprised', jack: 'worried' },
      cast: [['maestro', 300, 880, 0.78], ['mika', 760, 880, 0.72, { facing: -1 }], ['ren', 980, 880, 0.74, { facing: -1 }], ['jack', 1200, 880, 0.72, { facing: -1 }]],
      under: (c, t, P) => musicians(c, P, true) }, [
      ['maestro', 'Code Breakers! Thank goodness. Listen. Listen to my orchestra!'],
      ['ren', 'I can\'t hear anything.', 'surprised'],
      ['maestro', 'EXACTLY! They\'re playing as hard as they can, and nothing comes out!', 'shock'],
      ['jack', 'Even talking sounds quieter in here. Like the whole room is wrapped in cotton wool.'],
    ]),
    talk({ ch: 'The silent hall', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      const hit = P.li >= 1 ? Math.max(0, 1 - ((P.T * 1.5) % 1) * 2) : 0;
      drawDrum(c, 560, 420, 1.1, P.T, { hit, rice: P.li >= 2 });
      if (hit > 0) soundWaves(c, 560, 380, P.T, 1, '#ffd23f', 1, -Math.PI / 2);
      if (P.li >= 3) { soundWaves(c, 1150, 400, P.T, 0.8, '#38d9ff', 1, Math.PI); c.beginPath(); c.arc(1250, 400, 70, 0, TAU); fillStroke(c, '#ffdcc0', 5); titleText(c, 'ear', 1250, 400, 40, INK, { stroke: '#fff' }); }
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! How is sound made? Let\'s find out with a drum.'],
      ['tetra', 'When you hit a drum, its skin moves up and down very, very fast. That is called vibrating.'],
      ['tetra', 'Put rice on the drum, and you can SEE the vibrations make it jump.'],
      ['tetra', 'The vibrations travel through the air, all the way into your ears. That is sound!'],
      { puzzle: { id: 'e5p2', title: 'Making sound', q: 'All sounds are made when something...', options: ['glows', 'vibrates', 'freezes', 'melts'], answer: 'vibrates',
        hints: { glows: 'Glowing makes light, not sound.', freezes: 'Freezing turns water into ice. It doesn\'t make a sound by itself.', melts: 'Melting is ice turning into water. Think about the drum and the rice.' } } },
      ['mika', 'Vibrates! So Hushbot must be soaking up the vibrations before they reach our ears.', 'determined'],
    ]),
    // the strings
    talk({ ch: 'The silent hall', bg: 'hall', cam: [800, 450, 1.1], mode: 'two', cast: ['mika', 'maestro'], at: 0.4, faces: { mika: 'neutral', maestro: 'neutral' } }, [
      ['mika', 'Maestro, does your harp still make ANY sound at all?'],
      ['maestro', 'A tiny bit, if you pluck hard. Why?'],
      ['mika', 'If we know which notes Hushbot swallows first, we can find its weak spot.', 'determined'],
    ]),
    talk({ ch: 'The silent hall', mode: 'none', at: 0.5, back: (c, t, P) => {
      hallShot(c, P, [800, 450, 1.2], 0.6);
      drawStrings(c, 480, 200, 1, P.T, [420, 300, 200, 120], { pluck: Math.floor(P.T * 1.2) % 4, labels: ['long', '', '', 'short'] });
      titleText(c, 'low', 480, 150, 50, '#38d9ff'); titleText(c, 'high', 830, 150, 50, '#ff924c');
    } }, [
      ['maestro', 'Long strings vibrate slowly and make LOW notes. Short strings vibrate quickly and make HIGH notes.'],
      ['maestro', 'And thin strings are higher than thick ones. That\'s called the pitch: how high or low a sound is.'],
      { puzzle: { id: 'e5p3', title: 'Highest note', q: 'Which string will make the HIGHEST note?', options: ['long and thick', 'long and thin', 'short and thick', 'short and thin'], answer: 'short and thin',
        hints: { 'long and thick': 'Long and thick strings vibrate slowly. That makes the LOWEST notes.', 'long and thin': 'Thin helps, but long strings still vibrate slowly.', 'short and thick': 'Short helps, but thick strings vibrate more slowly than thin ones.' } } },
      ['maestro', 'Short and thin! Bravo! Like the tiniest string on my harp. Ting!', 'happy'],
      ['jack', 'And Hushbot let that one through a little bit! It\'s worst at swallowing high notes!', 'sight'],
    ]),
    talk({ ch: 'The silent hall', bg: 'hall', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'determined', ren: 'neutral', jack: 'worried' },
      cast: [['mika', 420, 880, 0.72], ['ren', 760, 880, 0.74, { facing: -1 }], ['jack', 1080, 880, 0.72, { facing: -1 }]],
      under: (c, t, P) => musicians(c, P, true) }, [
      ['jack', 'Mika, it\'s getting harder to hear each other. Even our voices are being swallowed.', 'worried'],
      ['mika', 'Then we need a way to talk that doesn\'t use the air. Good thing I always carry these!', 'grin', { sfx: 'pop' }],
      ['ren', 'Two yoghurt pots and a bit of string? That\'s your big invention?', 'surprised'],
      ['mika', 'Trust me. Hold this end and walk backwards until the string is tight.'],
    ]),
    talk({ ch: 'The silent hall', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      castDraw(c, 'mika', P, 'bust', 260, 470, 0.5); castDraw(c, 'ren', P, 'bust', 1340, 470, 0.5, { flip: 1 });
      const pot = (x, d) => { c.save(); c.translate(x, 250); c.scale(d, 1); c.beginPath(); c.moveTo(-60, -70); c.lineTo(40, -45); c.lineTo(40, 45); c.lineTo(-60, 70); c.closePath(); fillStroke(c, '#ffd23f', 6); c.restore(); };
      c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(440, 250); c.lineTo(1160, 250); c.stroke();
      pot(400, 1); pot(1200, -1);
      if (P.li >= 1) for (let i = 0; i < 6; i++) { const k = ((P.T * 0.6 + i / 6) % 1), x = lerp(450, 1150, k); c.beginPath(); c.arc(x, 250 + Math.sin(P.T * 30 + i) * 8, 12, 0, TAU); fillStroke(c, '#38d9ff', 3, '#fff'); }
      if (P.li >= 1) titleText(c, 'vibrations', 800, 320, 50, '#38d9ff');
      if (P.li >= 2) { titleText(c, 'through air: slow', 800, 420, 44, 'rgba(255,255,255,.6)'); titleText(c, 'through solids: FAST', 800, 490, 54, '#ffd23f'); }
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! Sound does not only travel through air. It can travel through solids too.'],
      ['tetra', 'When Mika talks into her pot, the bottom vibrates. The vibrations run along the tight string to the other pot.'],
      ['tetra', 'Sound even travels faster through solids than through air. And Hushbot can only swallow sound in the air!'],
      ['ren', 'Whoa! I can hear you perfectly! Say something else!', 'shock'],
      ['mika', 'Ren. Please. Stop. Shouting. Into. The. Pot.', 'worried'],
    ]),
    // ===================== HUSHBOT
    talk({ ch: 'Hushbot', music: 'battle', mode: 'none', at: 0.6, sfx: [[0.2, 'rumble'], [0.8, 'glitch']], back: (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.3);
      const up = easeOut(seg(t, 0, 1)); drawHushbot(c, 800, 720 + (1 - up) * 400, 0.85, P.T, { suck: 1.5 });
      for (let i = 0; i < 8; i++) { const k = ((P.T * 0.8 + i / 8) % 1); drawNote(c, lerp(i % 2 ? 100 : 1500, 760, k), lerp(300 + i * 40, 220, k), 0.4 * (1 - k), 'quarter', RAINBOW[i % 7]); }
    } }, [
      ['hush', 'SHHHHHHHH!'],
      ['ren', 'Is that a giant... record player?', 'shock'],
      ['tetra', 'Hushbot! Its horn swallows sound vibrations. The more sound we make, the more it eats.'],
      ['ren', 'Then I\'ll just zap it! PRISM BURST!', 'determined', { sfx: 'powerup' }],
    ]),
    act({ ch: 'Hushbot', dur: 4.5, sfx: [[0.3, 'burst'], [1.6, 'whoosh'], [2.6, 'boom']] }, (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.3);
      drawHushbot(c, 1050, 720, 0.75, P.T, { suck: 2 });
      drawFig(c, CH.ren, t < 2.6 ? 380 : lerp(380, 120, seg(t, 2.6, 3.4)), 880, 0.72, F('ren', P, { pose: t < 2.6 ? 'blast' : 'fall', face: t < 2.6 ? 'determined' : 'shock' }));
      const k = seg(t, 0.3, 1.2);
      if (t > 0.3 && t < 2.6) RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 10; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(470, 560 + i * 4); c.lineTo(lerp(470, 1010, k), lerp(560, 330, k) + i * 4); c.stroke(); });
      c.globalAlpha = 1;
      if (t > 1.2 && t < 2.6) caption(c, 'Hushbot swallows the light too!', 1);
      if (t > 2.6 && t < 2.9) flash(c, 0.6, '#ff4fd8');
    }),
    act({ ch: 'Hushbot', dur: 5, sfx: [[0.4, 'whoosh'], [1.2, 'ook'], [3.2, 'swish'], [4.2, 'pop']] }, (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.3);
      drawHushbot(c, 1050, 720, 0.75, P.T, { suck: 2.5 });
      const go = seg(t, 0.4, 2.8) ** 2, back = easeOut(seg(t, 3.2, 4.2));
      const bx = lerp(lerp(470, 930, go), 470, back), by = lerp(lerp(560, 380, go), 560, back);
      drawFig(c, CH.jack, 380, 880, 0.72, F('jack', P, { pose: t > 2.6 && t < 4.2 ? 'fight' : 'cheer', face: t < 4.2 ? 'shock' : 'happy' }));
      drawMonkey(c, bx, by + Math.sin(P.T * 20) * (t < 3.2 ? 10 : 0), 0.45, { t: P.T, pose: t < 4.2 ? 'leap' : 'hang', face: t < 4.2 ? 'surprised' : 'happy' });
      caption(c, 'Hushbot is sucking Bananas in!', seg(t, 0.8, 1.2) - seg(t, 2.8, 3));
      caption(c, 'Got you!', seg(t, 3.2, 3.5) - seg(t, 4.7, 5));
    }),
    talk({ ch: 'Hushbot', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.6, sfx: [[0.3, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); castDraw(c, 'baron', P, 'fig', 800, 900, 0.8); [[300, 820], [1300, 820]].forEach((g, i) => drawGlitchling(c, g[0], g[1], 0.6, P.T, 150 + i)); } }, [
      ['baron', 'Music. Bah. Do you know what music really is, my Glitchlings?'],
      ['glitch', 'Bzzt?'],
      ['baron', 'Counting! Beats and bars, halves and quarters. It is just numbers dressed up in a fancy coat.'],
      ['baron', 'Once, long ago, someone played me a song every evening. In a library, high above the clouds...'],
      ['baron', 'ENOUGH. When Gate four opens, this city will never hear another number. Not one single beat.'],
    ]),
    talk({ ch: 'Hushbot', bg: 'hall', cam: [800, 500, 1.3], mode: 'two', cast: ['ren', 'jack'], at: 0.4, faces: { ren: 'angry', jack: 'sight' } }, [
      ['ren', 'Ow. It ate my Prism Burst like a sandwich.'],
      ['jack', 'Wait. Number Sight is showing me something. Its horn is spinning in a rhythm. Four beats, over and over.', 'sight'],
      ['mika', 'Every machine has a limit. If we play a perfect rhythm, exactly in time with its beat, maybe it swallows too much!'],
      ['ren', 'Like eating too many bananas at once.', 'grin'],
      ['bananas', 'Ook?', 'surprised'],
      ['jack', 'Sorry, Bananas. Not you.', 'laugh'],
    ]),
    // ===================== THE PERFECT RHYTHM
    talk({ ch: 'The perfect rhythm', music: 'mystery', mode: 'none', at: 0.5, faces: { maestro: 'determined' }, back: (c, t, P) => {
      c.fillStyle = '#2a0f1c'; c.fillRect(0, 0, W, H);
      musicBar(c, 260, 330, 1080, P.li >= 2 ? ['quarter', 'quarter', 'half'] : ['half', 'half'], { lit: 99, count: true });
      if (P.flags.bar) titleText(c, '1 + 1 + 2 = 4 beats', 800, 640, 70, '#ffd23f', { skew: -0.1 });
      castDraw(c, 'maestro', P, 'bust', 1420, 700, 0.42, { flip: 1, look: -0.6 });
    } }, [
      ['maestro', 'A rhythm! Now you\'re speaking my language. Hushbot\'s beat has four beats in every bar.'],
      ['maestro', 'So each bar of our rhythm must add up to exactly four beats. Two half notes make four. Perfect.'],
      ['maestro', 'Now this bar: a quarter note, another quarter note, and a half note.'],
      { puzzle: { id: 'e5p4', title: 'Count the bar', q: 'Quarter note + quarter note + half note. How many beats is that?', show: 'quarter = 1 beat, half = 2 beats', options: [2, 3, 4, 5], answer: 4,
        hints: { 2: 'The two quarter notes make 2 beats. Don\'t forget the half note!', 3: 'Close! A half note is 2 beats, not 1.', 5: 'Too many. 1 + 1 + 2 = ?' } } },
      ['maestro', 'Four beats! A perfect bar!', 'happy', { act: P => P.flags.bar = 1 }],
    ]),
    talk({ ch: 'The perfect rhythm', mode: 'none', at: 0.5, back: (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.5);
      for (let i = 0; i < 12; i++) { const x = 260 + (i % 6) * 220, y = 300 + Math.floor(i / 6) * 220, on = P.flags.players ? i < 3 : false; c.beginPath(); c.arc(x, y, 60, 0, TAU); fillStroke(c, on ? '#ffd23f' : '#4a3a6a', 5, '#fff'); c.font = `40px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = on ? INK : '#fff'; c.fillText(on ? 'ready' : 'shh', x, y); }
      titleText(c, '12 players', 800, 120, 64, '#fff');
    } }, [
      ['maestro', 'I have twelve players. But Hushbot has frightened three quarters of them. They\'re too scared to play!'],
      ['jack', 'Three quarters of twelve... Split twelve into four equal groups. That\'s three in each group.', 'sight'],
      { puzzle: { id: 'e5p5', title: 'Scared players', q: 'Three quarters of the 12 players are too scared to play. How many players is that?', show: '¼ of 12 = 3', options: [3, 4, 8, 9], answer: 9,
        hints: { 3: 'That is ONE quarter. We need three quarters: three groups of 3.', 4: 'Split 12 into 4 equal groups. How many are in each group? Then take 3 groups.', 8: 'Nearly! 3 groups of 3 is...' } } },
      ['jack', 'Nine scared players. So only three can play.', 'worried', { act: P => P.flags.players = 1 }],
      ['ren', 'Then WE\'LL play! Three players plus four Code Breakers. Seven! Jack\'s favourite number, minus four.', 'grin'],
      ['jack', 'That\'s... not how favourite numbers work. But okay!', 'laugh'],
    ]),
    talk({ ch: 'The perfect rhythm', bg: 'hall', cam: [800, 450, 1], mode: 'wide', at: 0.5, faces: { mika: 'determined', ren: 'grin', jack: 'determined' },
      cast: [['mika', 360, 880, 0.72], ['ren', 620, 880, 0.74], ['jack', 1180, 880, 0.72, { facing: -1 }], ['tetra', 900, 360, 0.45]],
      under: (c, t, P) => { drawDrum(c, 420, 640, 0.6, P.T, {}); drawKeys(c, 1000, 700, 360, 90, -1); } }, [
      ['mika', 'Ren, you take the big drum. Jack, the piano. I\'ll play the triangle.'],
      ['tetra', 'And I will count the beats. I am very good at counting to four.', 'happy'],
      ['ren', 'How do I make the drum LOUD enough to get through Hushbot\'s horn?'],
      { puzzle: { id: 'e5p6', title: 'Louder!', q: 'How can Ren make the drum sound LOUDER?', options: ['hit it harder', 'hit it more gently', 'cover it with a blanket', 'stand further away'], answer: 'hit it harder',
        hints: { 'hit it more gently': 'Gentle hits make small vibrations, which are quiet.', 'cover it with a blanket': 'A blanket would soak up the vibrations, just like Hushbot!', 'stand further away': 'Sounds get quieter the further away you are.' } } },
      ['mika', 'Hit it harder! Bigger vibrations make louder sounds. That\'s called volume.', 'happy'],
      ['ren', 'Hitting things harder? Finally, a science lesson made for ME.', 'grin'],
    ]),
    // the concert battle
    act({ ch: 'The perfect rhythm', music: 'theme', dur: 7, sfx: [[0.5, 'slam'], [1.0, 'slam'], [1.5, 'slam'], [2.0, 'slam'], [3, 'chime'], [3.5, 'chime'], [4.6, 'boom'], [5.4, 'fireworks']] }, (c, t, P) => {
      hallShot(c, P, [800, 450, 1], 0.2 * (1 - seg(t, 4.6, 5.5)));
      const burst = seg(t, 4.2, 4.8);
      if (t < 4.8) drawHushbot(c, 800, 720, 0.75, P.T, { suck: 2 + t, hit: t > 3.4 && t < 4.6, burst });
      const beat = Math.max(0, 1 - ((P.T * 2) % 1) * 3);
      drawDrum(c, 280, 640, 0.55, P.T, { hit: beat });
      drawFig(c, CH.ren, 280, 880, 0.6, F('ren', P, { pose: beat > 0.5 ? 'cheer' : 'fight', face: 'determined' }));
      drawKeys(c, 1180, 700, 300, 80, Math.floor(P.T * 4) % 14);
      drawFig(c, CH.jack, 1330, 880, 0.6, F('jack', P, { face: 'sight', facing: -1 }));
      for (let i = 0; i < 4; i++) { titleText(c, String(i + 1), 620 + i * 120, 120, 70, i === Math.floor(P.T * 2) % 4 ? '#ffd23f' : 'rgba(255,255,255,.3)'); }
      for (let i = 0; i < 16; i++) { const k = ((P.T * 0.7 + i / 16) % 1); drawNote(c, lerp(i % 2 ? 300 : 1300, 790, k * (t < 4.6 ? 1 : 0) + (t >= 4.6 ? 0.5 : 0)), lerp(600, 300, k), 0.4, ['quarter', 'half', 'eighth'][i % 3], RAINBOW[i % 7]); }
      if (t > 4.6) { flash(c, Math.max(0, 1 - (t - 4.6) * 2)); noteSwirl(c, P.T, 18, 1, 21); }
      caption(c, 'One, two, three, four!', seg(t, 0.4, 0.8) - seg(t, 3.6, 4));
      caption(c, 'Hushbot is overloading!', seg(t, 3.8, 4.1) - seg(t, 4.5, 4.6));
    }),
    talk({ ch: 'The perfect rhythm', music: 'day', bg: 'hall', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'happy', maestro: 'happy' },
      cast: [['maestro', 300, 880, 0.78, { pose: 'cheer' }], ['mika', 700, 880, 0.72], ['ren', 920, 880, 0.74, { pose: 'cheer' }], ['jack', 1180, 880, 0.72, { facing: -1 }]],
      under: (c, t, P) => { musicians(c, P, false); noteSwirl(c, P.T, 10, 0.9, 4); c.save(); c.translate(1380, 860); c.fillStyle = '#5a2a6a'; c.fillRect(-60, -30, 120, 30); c.restore(); } }, [
      ['maestro', 'Listen! LISTEN! My orchestra is back! I can hear every note!'],
      ['tetra', 'Hushbot swallowed so much sound that it burst. Now it is just a very small, very confused box.'],
      ['hush', 'Shh...? Hic!'],
      ['ren', 'Ha! Too much rhythm for you!', 'laugh'],
      ['mika', 'Can I keep it? I could turn it into a volume knob for Ren. He really needs one.', 'grin'],
      ['ren', 'HEY! I am NOT loud!', 'angry'],
      ['bananas', 'Ook!', 'laugh'],
      ['jack', 'Bananas says you are a little bit loud.', 'laugh'],
    ]),
    // ===================== GATE 4
    talk({ ch: 'Gate 4', music: 'mystery', mode: 'none', at: 0.6, sfx: [[0.3, 'rumble']], back: (c, t, P) => {
      hallShot(c, P, [800, 600, 1.4], 0.45);
      const g4 = P.flags.g4;
      drawGateDoor(c, g4 ? 800 : 480, 520, 0.7, { t: P.T, num: 4, sealed: g4 ? 1 : 0 });
      if (!g4) musicBar(c, 760, 470, 560, ['quarter', 'quarter', 'half', 'whole'], { count: false, even: true });
    } }, [
      ['tetra', 'The stage is opening. Gate four is underneath!'],
      ['jack', 'There\'s a rhythm carved into the lock. To seal it, we tap out the right number of beats.', 'sight'],
      { puzzle: { id: 'e5p7', title: 'Gate 4 code', q: 'Quarter + quarter + half + whole. How many beats altogether?', show: 'quarter = 1, half = 2, whole = 4', options: [4, 6, 7, 8], answer: 8,
        hints: { 4: 'The whole note alone is 4 beats. Add the others too!', 6: 'Count again: 1 + 1 + 2 is 4, then add the whole note.', 7: 'Nearly! 1 + 1 + 2 + 4 = ?' } } },
      ['mika', 'Eight beats! Everyone together: one, two, three, four, five, six, seven, EIGHT!', 'determined', { act: P => P.flags.g4 = 1, sfx: 'powerup' }],
    ]),
    act({ ch: 'Gate 4', music: 'victory', dur: 5, sfx: [[0.2, 'door'], [0.8, 'sparkle'], [2, 'fireworks']] }, (c, t, P) => {
      hallShot(c, P, [800, 600, 1.4], 0.35 * (1 - t / 5));
      drawGateDoor(c, 800, 420, 0.8, { t: P.T, num: 4, sealed: 1, lit: 4 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 360, 420 + Math.sin(a) * 280, 1 + Math.sin(t * 6 + i) * 0.5); }
      flash(c, Math.max(0, 0.9 - t * 2));
      if (t > 2) drawTracker(c, 800, 830, 1.1, 4, P.T);
      caption(c, 'Gate 4: sealed!', seg(t, 1.4, 1.8) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'Gate 4', music: 'mystery', mode: 'none', at: 0.8, sfx: [[0.3, 'powerup']], back: (c, t, P) => {
      hallShot(c, P, [800, 450, 1.1], 0.75);
      drawHoloMap(c, 800, 330, 0.85 * easeOut(seg(t, 0, 1)), P.T, { sealed: 4, keeper: 1 });
      drawCrystal(c, 800, 780, 0.3, P.T);
    } }, [
      ['tetra', 'The Zero Crystal is glowing again. Look, four gates are lit up on the map.'],
      ['jack', 'Four out of seven. That\'s more than half! Four sevenths, to be exact.', 'sight'],
      ['mika', 'And look at the Number Keeper. It\'s flickering. Like it\'s trying to tell us something.'],
      ['tetra', 'Strange. When I look at the Sky Library, my memory files feel... warm. As if I have been there before.'],
      ['ren', 'Tetra, you\'ve never been to the Sky Library. Have you?', 'surprised'],
      ['tetra', 'I... do not know.'],
    ]),
    talk({ ch: 'The concert', music: 'sunset', bg: 'hall', cam: [800, 470, 1.25], mode: 'two', cast: ['jack', 'maestro'], fade: 0.6, at: 0.5, faces: { jack: 'worried', maestro: 'happy' } }, [
      ['maestro', 'Nervous, Jack?'],
      ['jack', 'Very. Is that bad?', 'worried'],
      ['maestro', 'I have conducted for forty years, and I am nervous before every single concert.'],
      ['maestro', 'Nerves just mean you care. Take a breath, count yourself in, and let the music do the rest.'],
      ['jack', 'One, two, three, four. Okay. I\'m ready.', 'determined'],
    ]),
    // ===================== THE CONCERT
    act({ ch: 'The concert', music: 'theme', dur: 5, fade: 0.8 }, (c, t, P) => {
      hallShot(c, P, [800, lerp(420, 470, t / 5), 1.05]); musicians(c, P, false); noteSwirl(c, P.T, 14, 1, 31);
      caption(c, 'That evening: the big concert', seg(t, 0.4, 0.9) - seg(t, 4.4, 5));
    }),
    talk({ ch: 'The concert', bg: 'hall', cam: [800, 400, 1.15], mode: 'none', at: 0.5, faces: { maestro: 'happy', jack: 'happy' },
      over: (c, t, P) => { musicians(c, P, false); castDraw(c, 'maestro', P, 'bust', 470, 560, 0.62, { look: 0.6 }); castDraw(c, 'jack', P, 'bust', 1150, 560, 0.62, { flip: 1, look: -0.6 }); noteSwirl(c, P.T, 6, 0.7, 12); } }, [
      ['maestro', 'Ladies and gentlemen! Tonight\'s concert has a special guest on piano...'],
      ['maestro', '...a young pianist who also helped save the music. Please welcome... Jack!'],
      ['mika', 'Go on, Jack! You\'ve got this!', 'happy'],
      ['ren', 'And if your knees wobble, just count the beats. One, two, three, four.', 'grin'],
      ['jack', 'Here goes...', 'determined'],
    ]),
    act({ ch: 'The concert', dur: 6, sfx: [[0.6, 'chime'], [1.4, 'chime'], [2.2, 'chime'], [4.6, 'fireworks']] }, (c, t, P) => {
      c.fillStyle = '#100616'; c.fillRect(0, 0, W, H);
      const g = c.createRadialGradient(800, 380, 30, 800, 500, 520); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      drawKeys(c, 520, 640, 560, 130, Math.floor(P.T * 5) % 14);
      drawBust(c, CH.jack, 800, 420, 1, F('jack', P, { face: t < 1.5 ? 'worried' : 'happy' }));
      if (t > 1.5) noteSwirl(c, P.T, 16, seg(t, 1.5, 2.5), 44);
      if (t > 4.6) caption(c, 'The whole hall stands up and cheers!', 1);
    }),
    talk({ ch: 'The concert', bg: 'hall', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'laugh' },
      cast: [['mika', 520, 880, 0.72], ['ren', 760, 880, 0.74, { pose: 'cheer' }], ['jack', 1040, 880, 0.72, { facing: -1, pose: 'wave' }], ['bananas', 1040, 880 - 460 * 0.72 - 60, 0.32]],
      under: (c, t, P) => noteSwirl(c, P.T, 8, 0.7, 8) }, [
      ['jack', 'I did it! I didn\'t miss a single note! Well... maybe one.', 'laugh'],
      ['ren', 'I didn\'t hear any mistakes. And trust me, I was listening really hard.', 'grin'],
      ['bananas', 'Ook ook ook!', 'happy'],
      ['mika', 'Four gates sealed! More than halfway there!', 'happy'],
    ]),
    // stinger
    talk({ ch: 'The concert', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'Four gates gone. Only three remain. It is time I stopped playing nicely.'],
      ['baron', 'Gate five lies in the harbour tunnel... and the tide is coming in.'],
      ['baron', 'Let us see if the little inventor can build her way out of THIS.', 'laugh'],
    ]),
    nextTime(6, 'Mika\'s Big Build', (c, t, P) => { c.save(); c.globalAlpha = 0.95; drawFig(c, CH.mika, 1250, 880, 0.8, F('mika', P, { pose: 'cheer', face: 'determined' })); c.restore(); }),
  ],
};
