'use strict';
// Prism Code, Episode 7: Tetra's Secret. Gate 6, at the top of the solar tower.
function topShot(c, P, camv = [800, 450, 1], dim = 0, fn = null) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG.towertop(c); if (fn) fn(); c.restore();
  if (dim) { c.fillStyle = `rgba(10,4,20,${dim})`; c.fillRect(0, 0, W, H); }
}
// a sunbeam from the top-right sun to a point
function sunBeam(c, x0, y0, x1, y1, a = 1, w = 30) {
  c.save(); c.globalAlpha = a; c.lineCap = 'round';
  c.strokeStyle = 'rgba(255,240,170,.5)'; c.lineWidth = w * 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
  c.strokeStyle = '#fff6c8'; c.lineWidth = w * 0.6; c.stroke();
  c.restore();
}
function memoryFrame(c, P, k = 1) { // a soft gold vignette with glitch flickers for Tetra's memories
  const g = c.createRadialGradient(800, 450, 300, 800, 450, 900); g.addColorStop(0, 'rgba(255,223,138,0)'); g.addColorStop(1, `rgba(255,200,120,${0.55 * k})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (Math.sin(P.T * 5) > 0.85) glitchBars(c, 0, 0, W, H, P.T, 0.25);
}

const EP7 = {
  id: 'ep7', num: 7, title: 'Tetra\'s Secret',
  blurb: 'Tetra has been stolen in the night, and Baron Zero wants what is hidden in Tetra\'s memory. The trail leads to the top of the solar tower, where Gate 6 opens with the light of the Sun.',
  next: { num: 8, title: 'The Code Breakers Split' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 470, 1.15); BG.harbour(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.55)'; c.fillRect(0, 0, W, H);
      drawTracker(c, 800, 380, 1.3, 5, P.T);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'Mika built a bridge of triangles and Gate five was sealed. Only two gates are left.'],
      ['narrator', 'And Tetra began to remember a library above the clouds, and a voice: keep the numbers safe.'],
    ]),
    // ===================== COLD OPEN
    act({ ch: 'Cold open', music: 'mystery', dur: 5.5, fade: 0.8, sfx: [[2.6, 'glitch'], [3.4, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, 800, 470, 1.15); BG.workshop(c); c.restore(); c.fillStyle = 'rgba(10,10,40,.6)'; c.fillRect(0, 0, W, H);
      drawTetra(c, 800, 540, 0.7, TET(P, { mood: 'off' }));
      c.font = `48px ${FONT_TITLE}`; c.fillStyle = 'rgba(160,200,255,.8)'; c.textAlign = 'center'; c.fillText('z z z', 900, 420 - (P.T * 20) % 40);
      for (let i = 0; i < 3; i++) { const k = seg(t, 2.4 + i * 0.3, 4.4 + i * 0.3); drawGlitchling(c, lerp(-150, 640 + i * 160, k), 360 + i * 60 + Math.sin(P.T * 6 + i) * 16, 0.5, P.T, 170 + i); }
      caption(c, 'Mika\'s workshop. Midnight.', seg(t, 0.4, 1) - seg(t, 4.8, 5.5));
    }),
    act({ ch: 'Cold open', music: 'tension', dur: 4.5, sfx: [[0.4, 'swish'], [1.2, 'beep'], [1.6, 'beep'], [2.6, 'whoosh']] }, (c, t, P) => {
      c.save(); cam(c, 800, 470, 1.15); BG.workshop(c); c.restore(); c.fillStyle = 'rgba(10,10,40,.6)'; c.fillRect(0, 0, W, H);
      const up = easeOut(seg(t, 2.4, 4)), nx = lerp(800, 1500, up), ny = lerp(540, 200, up);
      tetraNet(c, nx, ny, 1, P.T, P);
      for (let i = 0; i < 3; i++) drawGlitchling(c, nx - 140 + i * 140, ny - 200, 0.5, P.T, 170 + i);
      caption(c, 'Tetra is being stolen!', seg(t, 1, 1.4) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'Cold open', music: 'mystery', bg: 'lair', cam: [800, 420, 1.15], mode: 'none', at: 0.6,
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); castDraw(c, 'baron', P, 'bust', 560, 400, 0.75); tetraNet(c, 1150, 430, 1, P.T, P); } }, [
      ['tetra', 'Let me go! My friends will come for me!', 'alarm'],
      ['baron', 'Hello, little one. My, how you have grown.'],
      ['tetra', 'Grown? I have never met you before. Have I?', 'alarm'],
      ['baron', 'Somewhere inside your memory is the way into the Zero Vault. And I am going to find it.', 'laugh'],
      ['tetra', 'Why do you hate numbers so much?', 'alarm'],
      ['baron', 'Numbers keep people busy. Counting, adding, measuring. And busy people forget about the ones who are far away.'],
      ['baron', 'Now rest, little robot. Tomorrow we climb towards the Sun.'],
    ]),
    // ===================== OPENING
    ...opening(7, 'Tetra\'s Secret'),
    // ===================== MORNING
    act({ ch: 'Morning', music: 'day', dur: 4, fade: 0.6 }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(430, 470, t / 4), 1.1); BG.workshop(c); c.restore();
      caption(c, 'The next morning', seg(t, 0.4, 0.9) - seg(t, 3.5, 4));
    }),
    talk({ ch: 'Morning', bg: 'workshop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'shock', mika: 'worried', jack: 'worried' },
      cast: [['ren', 380, 900, 0.74], ['mika', 760, 900, 0.72, { facing: -1 }], ['jack', 1150, 900, 0.72, { facing: -1 }], ['bananas', 1150, 900 - 460 * 0.72 - 60, 0.32]] }, [
      ['ren', 'Tetra? Tetra! Where are you? This isn\'t funny!', 'shock'],
      ['mika', 'Tetra\'s charging pad is empty. And the window is open.', 'worried'],
      ['jack', 'Tetra never goes anywhere without telling us. Never.', 'worried'],
      ['ren', 'Tetra was my very first friend in the whole Code Breakers. Before any of you. We HAVE to find them.', 'sad'],
      ['bananas', 'Ook! Ook ook!', 'surprised'],
      ['mika', 'Bananas has found something on the windowsill!', 'surprised'],
    ]),
    talk({ ch: 'Morning', bg: 'workshop', cam: [800, 470, 1.25], mode: 'one', cast: ['ren'], at: 0.4, faces: { ren: 'sad' },
      over: (c, t, P) => { c.save(); c.globalAlpha = 0.5; drawTetra(c, 1320, 300, 0.4, TET(P, { mood: 'happy' })); c.restore(); } }, [
      ['ren', 'Do you remember the night the numbers fell? Tetra was the one who found me, hiding behind the observatory.'],
      ['ren', 'I was so scared. And Tetra said: do not worry, Ren. I will count with you. One, two, three...', 'sad'],
      ['ren', 'We counted to a hundred. By then I wasn\'t scared any more.', 'sad'],
      ['mika', 'Then let\'s go and find our friend. And this time, we\'ll do the counting for Tetra.', 'determined'],
    ]),
    talk({ ch: 'Morning', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#1d1450'; c.fillRect(0, 0, W, H);
      pixelCrumb(c, 360, 170, 1.2, P.T, '3 hundreds'); pixelCrumb(c, 800, 170, 1.2, P.T, '4 tens'); pixelCrumb(c, 1240, 170, 1.2, P.T, '7 ones');
      pvChart(c, 800, 340, [['hundreds', P.flags.crumb ? 3 : ''], ['tens', P.flags.crumb ? 4 : ''], ['ones', P.flags.crumb ? 7 : '']], { cw: 300 });
    } }, [
      ['jack', 'Glitchling crumbs! Little bits of pixel they leave behind. And each one has a number on it.', 'sight'],
      ['jack', 'Three hundreds. Four tens. Seven ones. It\'s a clue!', 'sight'],
      { puzzle: { id: 'e7p1', title: 'Pixel crumbs', q: '3 hundreds, 4 tens and 7 ones. What number is that?', show: '300 + 40 + 7', options: [347, 374, 437, 3047], answer: 347,
        hints: { 374: 'Careful! The 4 is in the tens and the 7 is in the ones.', 437: 'The hundreds digit is 3, not 4.', 3047: 'There are no thousands here. Just hundreds, tens and ones.' } } },
      ['jack', 'Three hundred and forty-seven!', 'grin', { act: P => P.flags.crumb = 1 }],
      ['mika', 'Three hundred and forty-seven... the solar tower! It\'s exactly 347 metres tall. It\'s written on the top!', 'determined'],
    ]),
    // ===================== THE SOLAR TOWER
    act({ ch: 'The solar tower', music: 'theme', dur: 5 }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(560, 420, ease(t / 5)), 1.1); BG.solar(c); c.restore();
      const run = lerp(-150, 600, seg(t, 0.5, 5));
      [['ren', 0], ['mika', -150], ['jack', -300]].forEach(([k, d]) => drawFig(c, CH[k], run + d, 890, 0.6, F(k, P, { pose: 'run', face: 'determined' })));
      caption(c, 'Aurora Bay Solar Tower', seg(t, 0.4, 0.9) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'The solar tower', bg: 'solar', cam: [800, 470, 1], mode: 'wide', at: 0.4, faces: { ren: 'determined', mika: 'neutral', jack: 'sight' },
      cast: [['ren', 330, 890, 0.72], ['mika', 560, 890, 0.7], ['jack', 1250, 890, 0.7, { facing: -1 }], ['bananas', 1250, 890 - 460 * 0.7 - 60, 0.3]] }, [
      ['mika', 'All those mirrors catch sunlight and bounce it up to the top of the tower. It turns sunlight into electricity for the whole city.'],
      ['jack', 'So Gate six must open with sunlight. And at midday the Sun is at its strongest.', 'sight'],
      ['ren', 'Then why is Baron waiting? Why not open it right now?', 'angry'],
      ['mika', 'Because it\'s still morning. Our side of the Earth hasn\'t finished turning towards the Sun yet.'],
      ['ren', 'Turning? Wait, the EARTH moves? I thought the Sun moved across the sky.', 'surprised'],
    ]),
    talk({ ch: 'The solar tower', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H);
      const r = rng(77); c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { c.globalAlpha = 0.3 + r() * 0.7; c.fillRect(r() * W, r() * H, 3, 3); } c.globalAlpha = 1;
      drawDayNight(c, 900, 360, 1, P.T, { labels: P.li >= 1 });
    } }, [
      ['mika', 'It looks like the Sun moves, but really the Earth is spinning, like a top. The Sun stays still.'],
      ['mika', 'The side facing the Sun has day. The side facing away has night. And as the Earth spins, we go from one to the other.'],
      { puzzle: { id: 'e7p2', title: 'Day and night', q: 'What causes day and night?', options: ['the Sun goes round the Earth', 'the Earth spins', 'the Moon covers the Sun', 'clouds block the light'], answer: 'the Earth spins',
        hints: { 'the Sun goes round the Earth': 'That is what people used to think! But really it is our planet that is turning.', 'the Moon covers the Sun': 'That only happens in an eclipse, and it is very rare.', 'clouds block the light': 'Clouds make it gloomy, but it is still day above them.' } } },
      ['jack', 'The Earth spins! And it takes a whole day to turn all the way round once.', 'sight'],
      { puzzle: { id: 'e7p3', title: 'One spin', q: 'How many hours does it take the Earth to spin round once?', options: [7, 12, 24, 365], answer: 24,
        hints: { 7: 'Seven is the number of days in a week.', 12: '12 hours is only half a day. Then it would be dark for just 6 hours!', 365: '365 is the number of DAYS it takes to go round the Sun. One spin is much quicker.' } } },
      ['mika', 'Twenty-four hours! One whole day and night.', 'happy'],
      ['ren', 'So right now, we\'re all spinning really fast? I feel sick.', 'worried'],
    ]),
    act({ ch: 'The solar tower', music: 'battle', dur: 4, sfx: [[0.3, 'glitch'], [1, 'glitch'], [1.8, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, 800, 540, 1.4); BG.solar(c); c.restore();
      for (let i = 0; i < 12; i++) { const k = seg(t, i * 0.12, 1 + i * 0.12); drawGlitchling(c, 380 + (i % 4) * 280, lerp(-100, 260 + Math.floor(i / 4) * 170, easeOut(k)) + Math.sin(P.T * 5 + i) * 10, 0.42, P.T, 180 + i); }
      caption(c, 'Glitchlings guard the door!', seg(t, 1.6, 2) - seg(t, 3.6, 4));
    }),
    talk({ ch: 'The solar tower', mode: 'none', at: 0.4, faces: { ren: 'determined' }, back: (c, t, P) => {
      c.save(); cam(c, 800, 540, 1.4); BG.solar(c); c.restore(); c.fillStyle = 'rgba(20,10,40,.35)'; c.fillRect(0, 0, W, H);
      const gone = P.flags.zap ? Math.floor(seg(P.T % 6, 0, 3) * 12) : 0;
      for (let i = gone; i < 12; i++) drawGlitchling(c, 380 + (i % 4) * 280, 260 + Math.floor(i / 4) * 170 + Math.sin(P.T * 5 + i) * 10, 0.42, P.T, 180 + i);
      if (P.li >= 1 && !P.flags.zap) titleText(c, '3 rows of 4', 800, 120, 60, '#ffd23f');
    } }, [
      ['ren', 'Twelve Glitchlings. Three rows of four. I counted them before they even landed.', 'determined'],
      ['jack', 'Three times four is twelve. Nice counting, Ren.', 'sight'],
      ['ren', 'Counting is my thing. And so is THIS. Prism Burst, rapid fire!', 'determined', { act: P => P.flags.zap = 1, sfx: 'burst' }],
      ['mika', 'Twelve... eight... four... zero Glitchlings! The door is open!', 'happy', { sfx: 'door' }],
    ]),
    // ===================== THE LIFT
    talk({ ch: 'The lift', music: 'tension', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#4a5068'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#5a6078'; c.fillRect(120, 60, 1360, 780);
      rrect(c, 980, 140, 380, 520, 20); fillStroke(c, '#2a3048', 8);
      rrect(c, 1010, 170, 320, 110, 12); fillStroke(c, '#102010', 5);
      titleText(c, P.flags.lift ? '350' : '---', 1170, 225, 80, '#3ddc5a');
      for (let i = 0; i < 4; i++) { const v = [340, 345, 350, 400][i]; rrect(c, 1030 + (i % 2) * 150, 320 + Math.floor(i / 2) * 150, 130, 120, 16); fillStroke(c, P.flags.lift && v === 350 ? '#ffd23f' : '#ddd', 5); titleText(c, String(v), 1095 + (i % 2) * 150, 380 + Math.floor(i / 2) * 150, 54, INK, { stroke: '#fff' }); }
      drawFig(c, CH.ren, 360, 880, 0.62, F('ren', P, { facing: 1 })); drawFig(c, CH.mika, 560, 880, 0.6, F('mika', P, { facing: 1 })); drawFig(c, CH.jack, 760, 880, 0.6, F('jack', P, { facing: 1, pose: 'point' }));
    } }, [
      ['mika', 'The lift only has buttons for round numbers. The top deck is at 347 metres.'],
      ['jack', 'Then we round 347 to the nearest ten. Look at the ones digit: it\'s a 7.', 'sight'],
      { puzzle: { id: 'e7p4', title: 'Round it', q: 'Round 347 to the nearest ten.', show: '5 or more: round up', options: [340, 345, 350, 400], answer: 350,
        hints: { 340: '7 is 5 or more, so we round UP, not down.', 345: 'Rounding to the nearest ten gives a number ending in 0.', 400: 'That is the nearest HUNDRED. We want the nearest ten.' } } },
      ['jack', 'Three hundred and fifty! Seven is more than five, so we round up.', 'grin', { act: P => P.flags.lift = 1, sfx: 'beep' }],
      ['ren', 'Going up! Hold on, Tetra. We\'re coming.', 'determined', { sfx: 'whoosh' }],
    ]),
    talk({ ch: 'The lift', music: 'day', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.fillStyle = '#4a5068'; c.fillRect(0, 0, W, H); c.fillStyle = '#5a6078'; c.fillRect(120, 60, 1360, 780);
      rrect(c, 1010, 170, 320, 110, 12); fillStroke(c, '#102010', 5);
      titleText(c, String(Math.min(350, Math.floor(P.T * 9) % 351)) + ' m', 1170, 225, 70, '#3ddc5a');
      c.fillStyle = '#9fd8ff'; c.fillRect(1000, 330, 340, 300); c.save(); c.beginPath(); c.rect(1000, 330, 340, 300); c.clip(); cloud(c, 1170, 640 - (P.T * 40) % 400, 0.5); c.restore(); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(1000, 330, 340, 300);
      drawFig(c, CH.ren, 360, 880, 0.62, F('ren', P, { facing: 1 })); drawFig(c, CH.mika, 560, 880, 0.6, F('mika', P, { facing: 1 })); drawFig(c, CH.jack, 760, 880, 0.6, F('jack', P, { facing: 1 }));
    } }, [
      ['jack', 'Did you know the Sun is about one hundred and fifty MILLION kilometres away?', 'sight'],
      ['ren', 'That\'s a lot of zeros.', 'surprised'],
      ['mika', 'And the light from the Sun takes about eight minutes to get here. Sunlight is the fastest thing there is.'],
      ['mika', 'Oh, and one important rule. Never, ever look straight at the Sun. Not even with sunglasses. It can hurt your eyes.', 'determined'],
      ['ren', 'Got it. No staring at the Sun. Staring at Baron is still allowed.', 'grin'],
    ]),
    // ===================== TETRA'S MEMORY
    talk({ ch: 'Tetra\'s memory', music: 'mystery', mode: 'none', at: 0.6, sfx: [[0.4, 'zap']], back: (c, t, P) => {
      topShot(c, P, [800, 450, 1], 0.2, () => {
        drawGateDoor(c, 1250, 380, 0.5, { t: P.T, num: 6 });
        drawBaron(c, 520, 900, 0.75, { t: P.T, glow: P.talk('baron') ? 1 : 0.5 });
        tetraNet(c, 880, 380, 0.9, P.T, P);
        c.strokeStyle = '#a23bff'; c.lineWidth = 6; c.setLineDash([12, 10]); c.lineDashOffset = -P.T * 40; c.beginPath(); c.moveTo(620, 420); c.lineTo(800, 380); c.stroke(); c.setLineDash([]);
      });
    } }, [
      ['baron', 'Show me, little robot. Show me where you were made.'],
      ['tetra', 'Stop! That tickles my memory files!', 'alarm'],
      ['baron', 'Open... OPEN!'],
      ['tetra', 'Memory file opening. I... I cannot stop it.', 'low'],
    ]),
    talk({ ch: 'Tetra\'s memory', music: 'sunset', mode: 'none', at: 0.8, fade: 0.8, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.05); BG.library(c); c.restore();
      drawKeeper(c, 640, 860, 0.95, P.T);
      const glow = P.li >= 1 ? 1 : 0.3;
      c.save(); c.globalAlpha = glow; drawTetra(c, 640, 520 - Math.sin(P.T * 2) * 8, 0.45, TET(P, { mood: P.li >= 1 ? 'happy' : 'off' })); c.restore();
      if (P.li < 1) { c.save(); c.translate(640, 520); poly(c, [[0, -60], [-52, 40], [52, 40]]); c.fillStyle = 'rgba(160,230,255,.8)'; c.fill(); c.restore(); }
      if (P.li >= 2) { c.save(); c.globalAlpha = 0.8; drawCrystal(c, 1050, 520, 0.5, P.T); c.restore(); }
      memoryFrame(c, P);
    } }, [
      ['narrator', 'Long ago. The Sky Library.'],
      ['numkeeper', 'There. A little piece of the library\'s own crystal, cut into four faces. Wake up, little one.'],
      ['tetra', 'Hello. Who are you?', 'happy'],
      ['numkeeper', 'I am the Number Keeper. I look after every number in the world. And now you will help me.'],
      ['numkeeper', 'Your name is Tetra, because you have four faces. Keep the numbers safe, Tetra. Promise me.'],
      ['tetra', 'I promise.', 'happy'],
    ]),
    talk({ ch: 'Tetra\'s memory', mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.05); BG.library(c); c.restore();
      drawKeeper(c, 500, 860, 0.85, P.T);
      drawTetra(c, 930, 420 + Math.sin(P.T * 2) * 8, 0.45, TET(P, { mood: 'happy' }));
      for (let i = 0; i <= Math.min(P.li + 1, 4); i++) titleText(c, String((i + 1) * 10), 1080 + (i % 3) * 120, 200 + Math.floor(i / 3) * 110, 64, '#ffdf8a');
      memoryFrame(c, P);
    } }, [
      ['numkeeper', 'Let us practise, Tetra. Count in tens with me. Ten, twenty, thirty...'],
      ['tetra', 'Forty, fifty! Numbers are fun!', 'happy'],
      ['tetra', 'Keeper, why do the people in the city never come up here?', 'ok'],
      ['numkeeper', 'They are very busy, little one. Too busy to look up.'],
    ]),
    talk({ ch: 'Tetra\'s memory', mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.05); BG.library(c); c.restore(); c.fillStyle = 'rgba(20,10,40,.5)'; c.fillRect(0, 0, W, H);
      drawKeeper(c, 800, 860, 0.95, P.T, { flip: 1 });
      if (P.li >= 1) noteSwirl(c, P.T, 8, 0.6, 61);
      memoryFrame(c, P, 1);
    } }, [
      ['numkeeper', 'Every evening I play a song for the numbers, so they don\'t feel lonely up here.'],
      ['numkeeper', 'But nobody ever visits. Nobody down there remembers the Keeper at all.'],
      ['numkeeper', 'Perhaps... it would be quieter if there were no numbers left to look after.'],
      ['tetra', 'Keeper? Keeper, where are you going?', 'low'],
    ]),
    talk({ ch: 'Tetra\'s memory', music: 'tension', mode: 'none', at: 0.4, sfx: [[0.2, 'glitch'], [0.5, 'powerdown']], back: (c, t, P) => {
      topShot(c, P, [800, 450, 1], 0.2, () => {
        drawGateDoor(c, 1250, 380, 0.5, { t: P.T, num: 6 });
        drawBaron(c, 520, 900, 0.75, { t: P.T, glow: P.talk('baron') ? 1 : 0.5 });
        tetraNet(c, 880, 380, 0.9, P.T, P);
      });
    } }, [
      ['baron', 'Enough! The memory is fading. I saw what I needed.'],
      ['tetra', 'That voice in my memory... it sounded just like you.', 'alarm'],
      ['baron', 'Many voices sound alike, little robot. Now be quiet. Midday is coming.'],
    ]),
    // ===================== THE TOP
    act({ ch: 'The top', music: 'battle', dur: 4.5, sfx: [[0.4, 'door'], [1.2, 'step'], [1.6, 'step']] }, (c, t, P) => {
      topShot(c, P, [800, 450, 1], 0, () => {
        drawGateDoor(c, 1250, 380, 0.5, { t: P.T, num: 6 });
        drawBaron(c, 900, 900, 0.7, { t: P.T });
        tetraNet(c, 1000, 380, 0.8, P.T, P);
        const run = easeOut(seg(t, 0.6, 2.4));
        [['ren', 0], ['mika', -140], ['jack', -280]].forEach(([k, d]) => drawFig(c, CH[k], lerp(-100, 480, run) + d, 880, 0.6, F(k, P, { pose: run < 1 ? 'run' : 'fight', face: 'angry' })));
      });
      caption(c, 'The top of the solar tower', seg(t, 0.4, 0.8) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The top', bg: 'towertop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'angry', mika: 'determined', jack: 'angry' },
      cast: [['ren', 480, 880, 0.62, { pose: 'fight' }], ['mika', 340, 880, 0.6], ['jack', 200, 880, 0.6], ['baron', 900, 900, 0.7]],
      over: (c, t, P) => { tetraNet(c, 1000, 380, 0.8, P.T, P); drawGateDoor(c, 1250, 380, 0.5, { t: P.T, num: 6 }); } }, [
      ['ren', 'Let Tetra go, Baron!', 'angry'],
      ['baron', 'Ah, the Code Breakers. Just in time to watch Gate six open.'],
      ['tetra', 'Ren! You came!', 'happy'],
      ['ren', 'Of course I came. You\'re my best friend, you floating triangle.', 'determined'],
      ['baron', 'How touching. But at midday, my mirrors will pour the Sun into this gate, and nothing can stop the light.', 'laugh'],
      ['jack', 'Ren... nothing except a prism.', 'sight'],
    ]),
    talk({ ch: 'The top', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H);
      drawPlanets(c, 120, 400, 1480, P.T, { names: true, hi: P.flags.merc ? 0 : -1, hide: P.flags.merc ? [] : [0] });
      titleText(c, 'the Sun is a star!', 300, 180, 50, '#ffd23f');
    } }, [
      ['baron', 'You want to stop the Sun, little boy? The Sun is a star, a giant ball of burning gas. It is far bigger than all the planets put together.'],
      ['baron', 'The mirror controls are locked with a question that no child could answer.'],
      ['baron', 'Which planet is the closest to the Sun?'],
      { puzzle: { id: 'e7p5', title: 'Closest planet', q: 'Which planet is the closest to the Sun?', options: ['Mercury', 'Venus', 'Earth', 'Mars'], answer: 'Mercury',
        hints: { Venus: 'Venus is second. There is one planet even closer!', Earth: 'We are the third planet from the Sun.', Mars: 'Mars is the fourth planet. Further out!' } } },
      ['mika', 'Mercury! The tiny one, closest to the Sun. Every child in Year Four knows that!', 'grin', { act: P => P.flags.merc = 1 }],
      ['baron', 'Hmph. Children are better educated than they used to be.'],
    ]),
    talk({ ch: 'The top', mode: 'none', at: 0.5, back: (c, t, P) => {
      topShot(c, P, [800, 450, 1], 0.3, () => { for (let i = 0; i < 4; i++) solarMirror(c, 260 + i * 360, 560, 0.9, -0.3 + i * 0.2, Math.sin(P.T * 3 + i) * 0.5 + 0.5); });
      const nums = ['1,099', '1,909', '1,990', '1,199'];
      nums.forEach((n, i) => { rrect(c, 180 + i * 330, 150, 280, 130, 20); fillStroke(c, P.flags.big && n === '1,990' ? '#ffd23f' : '#fff', 6); titleText(c, n, 320 + i * 330, 215, 72, INK, { stroke: '#fff' }); });
    } }, [
      ['mika', 'Now the mirrors! Each one has a number. To turn them away, we press the biggest number first.'],
      ['jack', 'They all start with one thousand. So look at the hundreds next, then the tens.', 'sight'],
      { puzzle: { id: 'e7p6', title: 'Biggest number', q: 'Which of these numbers is the biggest?', options: ['1,099', '1,909', '1,990', '1,199'], answer: '1,990',
        hints: { '1,099': '1,099 has 0 hundreds. That is the smallest!', '1,909': 'Same hundreds as 1,990. Now compare the tens: 0 tens or 9 tens?', '1,199': 'Only 1 hundred. Others have 9 hundreds.' } } },
      ['jack', 'One thousand, nine hundred and ninety! Nine hundreds AND nine tens.', 'grin', { act: P => P.flags.big = 1, sfx: 'beep' }],
      ['baron', 'What? My mirrors! They\'re turning away!', 'angry'],
    ]),
    act({ ch: 'The top', dur: 6, sfx: [[0.4, 'powerup'], [1.2, 'burst'], [2.6, 'sparkle'], [3.6, 'ook'], [4.4, 'pop']] }, (c, t, P) => {
      topShot(c, P, [800, 450, 1], 0, () => {
        drawGateDoor(c, 1250, 380, 0.5, { t: P.T, num: 6 });
        drawBaron(c, 900, 900, 0.7, { t: P.T, glitch: t > 1.2 && t < 2.6 ? 0.5 : 0 });
        const free = t > 4.4;
        if (!free) tetraNet(c, 1000, 380, 0.8, P.T, P);
        else drawTetra(c, lerp(1000, 640, seg(t, 4.4, 5.6)), lerp(380, 420, seg(t, 4.4, 5.6)), 0.5, TET(P, { mood: 'happy' }));
        const mx = t < 3.6 ? -100 : lerp(-100, 1000, seg(t, 3.6, 4.4)), my = t < 3.6 ? 300 : lerp(500, 380, seg(t, 3.6, 4.4)) - Math.sin(seg(t, 3.6, 4.4) * Math.PI) * 150;
        drawMonkey(c, mx, my, 0.35, { t: P.T, pose: 'leap', face: 'happy' });
        drawFig(c, CH.ren, 480, 880, 0.62, F('ren', P, { pose: 'blast', face: 'determined' }));
      });
      sunBeam(c, 1400, 60, 620, 560, seg(t, 0.4, 1) * (1 - seg(t, 3, 3.5)));
      if (t > 1 && t < 3.4) RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 12; c.globalAlpha = 0.8; c.beginPath(); c.moveTo(620, 560); c.lineTo(100 + i * 40, 40 + i * 30); c.stroke(); });
      c.globalAlpha = 1;
      if (t > 1 && t < 3.4) prismIcon(c, 620, 560, 0.8, 0, P.T);
      caption(c, 'Ren\'s prism splits the sunlight into a rainbow!', seg(t, 1.2, 1.6) - seg(t, 3.2, 3.5));
      caption(c, 'Bananas to the rescue!', seg(t, 3.8, 4.1) - seg(t, 5.6, 6));
    }),
    talk({ ch: 'The top', bg: 'towertop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'happy', mika: 'happy', jack: 'happy', tetra: 'happy' },
      cast: [['ren', 560, 880, 0.62, { pose: 'catch' }], ['mika', 380, 880, 0.6], ['jack', 220, 880, 0.6], ['tetra', 590, 420, 0.5], ['bananas', 760, 880, 0.4, { pose: 'wave' }], ['baron', 1150, 900, 0.65]] }, [
      ['tetra', 'Ren! Bananas bit right through the net!', 'happy'],
      ['ren', 'Good monkey. Best monkey. Extra bananas for a week!', 'laugh'],
      ['baron', 'No! The light is scattered! My beautiful beam!', 'angry'],
      ['baron', 'Keep your gate, Code Breakers. I already have what I came for.', 'laugh', { sfx: 'glitch' }],
    ]),
    act({ ch: 'The top', dur: 3.5, sfx: [[0.3, 'glitch'], [1.2, 'whoosh']] }, (c, t, P) => {
      topShot(c, P, [1050, 520, 1.3], 0, () => { drawBaron(c, 1150, 900, 0.65, { t: P.T, glitch: 0.4 + t * 0.2 }); });
      glitchBars(c, 950, 200, 480, 700, P.T, seg(t, 0.4, 2));
      if (t > 1.2) { flash(c, Math.max(0, 0.8 - (t - 1.2) * 2), '#a23bff'); }
      caption(c, 'Baron Zero vanishes!', seg(t, 1.2, 1.5) - seg(t, 3.2, 3.5));
    }),
    // ===================== GATE 6
    talk({ ch: 'Gate 6', music: 'mystery', mode: 'none', at: 0.6, sfx: [[0.3, 'rumble']], back: (c, t, P) => {
      topShot(c, P, [1050, 400, 1.4], 0.35);
      const g6 = P.flags.g6;
      drawGateDoor(c, g6 ? 800 : 480, 420, 0.72, { t: P.T, num: 6, sealed: g6 ? 1 : 0 });
      if (!g6) pvChart(c, 1100, 220, [['th', 6], ['h', 0], ['t', 6], ['o', 0]], { cw: 150 });
    } }, [
      ['tetra', 'Gate six. The lock has a place value chart. Six thousands, no hundreds, six tens, and no ones.'],
      ['jack', 'Careful. The zeros are important. They hold the places open.', 'sight'],
      { puzzle: { id: 'e7p7', title: 'Gate 6 code', q: '6 thousands, 0 hundreds, 6 tens and 0 ones. What number is that?', show: 'th | h | t | o', options: [66, 606, 6060, 6600], answer: 6060,
        hints: { 66: 'That is only 6 tens and 6 ones. Where are the thousands?', 606: 'That is 6 hundreds and 6 ones. The 6s are in the wrong places!', 6600: 'That would be 6 thousands and 6 HUNDREDS. Check the hundreds place again.' } } },
      ['tetra', 'Six thousand and sixty! I helped seal a gate. Just like the Keeper wanted.', 'happy', { act: P => P.flags.g6 = 1, sfx: 'powerup' }],
    ]),
    act({ ch: 'Gate 6', music: 'victory', dur: 5, sfx: [[0.2, 'door'], [0.8, 'sparkle'], [2, 'fireworks']] }, (c, t, P) => {
      topShot(c, P, [1050, 400, 1.4], 0.35 * (1 - t / 5));
      drawGateDoor(c, 800, 420, 0.8, { t: P.T, num: 6, sealed: 1, lit: 6 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 360, 420 + Math.sin(a) * 280, 1 + Math.sin(t * 6 + i) * 0.5); }
      flash(c, Math.max(0, 0.9 - t * 2));
      if (t > 2) drawTracker(c, 800, 830, 1.1, 6, P.T);
      caption(c, 'Gate 6: sealed!', seg(t, 1.4, 1.8) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'Gate 6', bg: 'towertop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { tetra: 'happy', ren: 'happy', mika: 'happy', jack: 'sight' },
      cast: [['ren', 420, 880, 0.62], ['mika', 260, 880, 0.6], ['jack', 1200, 880, 0.6, { facing: -1 }], ['tetra', 800, 360, 0.5]],
      over: (c, t, P) => { c.save(); c.globalAlpha = 0.6; RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 16; c.beginPath(); c.arc(800, 1000, 640 - i * 16, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }); c.restore(); } }, [
      ['tetra', 'Look down there. The people in the city have stopped what they are doing.', 'happy'],
      ['mika', 'They\'re looking at the rainbow from Ren\'s prism! The whole city is looking up!', 'happy'],
      ['tetra', 'The Keeper said nobody ever looks up. But today, everybody did.', 'happy'],
      ['jack', 'Maybe they just needed a reason.', 'sight'],
    ]),
    // ===================== SUNSET
    talk({ ch: 'Sunset', music: 'sunset', bg: 'roof', cam: [800, 480, 1.08], mode: 'wide', fade: 1, at: 1, faces: { ren: 'neutral', tetra: 'ok', mika: 'neutral', jack: 'neutral' },
      cast: [['ren', 520, 880, 0.75], ['mika', 760, 880, 0.72, { facing: -1 }], ['jack', 1000, 880, 0.72, { facing: -1 }], ['tetra', 560, 340, 0.45], ['bananas', 1000, 880 - 460 * 0.72 - 60, 0.32]] }, [
      ['tetra', 'I remember now. The Number Keeper made me from a piece of the Sky Library. To keep the numbers safe.'],
      ['mika', 'And the Keeper was lonely. Nobody ever visited.', 'sad'],
      ['jack', 'Tetra... Baron said "you\'ve grown". And you said the Keeper sounded just like him.', 'worried'],
      ['ren', 'You don\'t think... Baron Zero knew the Keeper?', 'surprised'],
      ['tetra', 'I do not know. But I promised to keep the numbers safe. And I keep my promises.', 'happy'],
      ['ren', 'Tetra, I\'m sorry they took you. I should have been there.', 'sad'],
      ['tetra', 'You came all the way up a 347 metre tower for me, Ren. That is a very big number of metres.', 'happy'],
      ['bananas', 'Ook!', 'happy'],
      ['jack', 'And Bananas bit through a net. That\'s a very big number of teeth.', 'laugh'],
      ['ren', 'Then we\'ll keep them safe together. Six gates down. One to go.', 'determined'],
    ]),
    // stinger
    talk({ ch: 'Sunset', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'The last gate lies in the Sky Library itself. And now I know the way there.'],
      ['baron', 'But those Code Breakers are strong when they stand together.'],
      ['baron', 'So first... I will break the team.', 'laugh'],
    ]),
    nextTime(8, 'The Code Breakers Split', (c, t, P) => { drawFig(c, CH.ren, 1150, 880, 0.6, F('ren', P, { face: 'angry', facing: 1 })); drawFig(c, CH.jack, 1400, 880, 0.6, F('jack', P, { face: 'angry', facing: -1 })); }),
  ],
};
