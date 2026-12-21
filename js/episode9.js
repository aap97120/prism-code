'use strict';
// Prism Code, Episode 9: The Seventh Gate (part 1). The Sky Library comes down, and Baron reaches the Zero Vault.
// the city at night, with its numbers (k = how much of them is left)
function cityShot(c, P, k = 1, grey = 0) {
  c.save(); cam(c, 800, 450, 1.05); BG.market(c); c.restore();
  c.fillStyle = 'rgba(10,14,50,.55)'; c.fillRect(0, 0, W, H);
  const signs = [[230, 260, 'BUS 37'], [640, 210, '£2.50'], [1060, 300, 'No. 11'], [1380, 230, '9:45']];
  for (const [x, y, txt] of signs) { rrect(c, x - 130, y - 55, 260, 110, 16); fillStroke(c, '#fff', 6); c.save(); c.globalAlpha = clamp(k, 0, 1); titleText(c, txt, x, y, 64, INK, { stroke: '#fff' }); c.restore(); if (k < 1) { c.save(); c.globalAlpha = 1 - k; titleText(c, '?', x, y, 64, '#bbb'); c.restore(); } }
  if (grey) { c.fillStyle = `rgba(120,120,140,${grey})`; c.fillRect(0, 0, W, H); }
}
function skyShot(c, P, camv = [800, 450, 1], fn = null, name = 'skyroute') {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG[name](c); if (fn) fn(); c.restore();
}
// a glowing Sky Library seen from far away
function farLibrary(c, x, y, s, t) {
  const g = c.createRadialGradient(x, y - 100 * s, 10, x, y - 100 * s, 500 * s); g.addColorStop(0, 'rgba(255,223,138,.45)'); g.addColorStop(1, 'rgba(255,223,138,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y - 100 * s, 500 * s, 0, TAU); c.fill();
  skyIsland(c, x, y + Math.sin(t * 0.8) * 10, s);
}

const EP9 = {
  id: 'ep9', num: 9, title: 'The Seventh Gate (part 1)',
  blurb: 'Once every hundred years, the Sky Library comes down to the sea. Tonight is the night. The Code Breakers fly up in Mika\'s balloon to guard the last gate, but Baron Zero is waiting for them.',
  next: { num: 10, title: 'Zero Hour' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 900, 470, 1); BG.lighthouse(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.55)'; c.fillRect(0, 0, W, H);
      farLibrary(c, 450, 300, 0.45, P.T); drawTracker(c, 1050, 620, 1.1, 6, P.T);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'Ren and Jack fell out, made up, and beat a creature made of shadow. Six gates are sealed.'],
      ['narrator', 'And above the clouds, the Sky Library has begun to glow. Gate seven is waiting.'],
    ]),
    // ===================== COLD OPEN
    act({ ch: 'Cold open', music: 'mystery', dur: 6, fade: 0.8, sfx: [[1, 'rumble'], [3.5, 'chime']] }, (c, t, P) => {
      skyShot(c, P, [800, 450, 1]);
      const down = easeOut(seg(t, 0.5, 5.5));
      farLibrary(c, 800, lerp(-200, 420, down), 0.9, P.T);
      caption(c, 'Once every hundred years, the Sky Library comes down to the sea.', seg(t, 0.6, 1.2) - seg(t, 5.4, 6));
    }),
    talk({ ch: 'Cold open', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.6,
      back: (c, t, P) => {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H);
        rrect(c, 960, 140, 520, 320, 16); fillStroke(c, '#1a1420', 8, '#a23bff'); c.save(); c.beginPath(); c.rect(970, 150, 500, 300); c.clip(); c.fillStyle = '#0a0e3a'; c.fillRect(970, 150, 500, 300); farLibrary(c, 1220, 380, 0.4, P.T); c.restore();
        castDraw(c, 'baron', P, 'fig', 520, 900, 0.8);
        for (let i = 0; i < 3; i++) drawGlitchling(c, 900 + i * 220, 800, 0.5, P.T, 200 + i);
      } }, [
      ['baron', 'There it is. My... the Sky Library. After all these years.'],
      ['baron', 'Glitchlings. Tonight we finish this. Bring me the Zero Crystal, and bring it to the Vault.'],
      ['glitch', 'Bzzt! Bzzt bzzt!'],
      ['baron', 'And if those Code Breakers come... let them. I want them to see.'],
    ]),
    // ===================== OPENING
    ...opening(9, 'The Seventh Gate'),
    // ===================== THE BALLOON
    act({ ch: 'The Sky Bubble', music: 'day', dur: 5, fade: 0.6, sfx: [[1.5, 'clank'], [3, 'clank']] }, (c, t, P) => {
      c.save(); cam(c, 800, 470, 1.05); BG.workshop(c); c.restore();
      drawBalloon(c, 1150, 600, 0.75 * easeOut(seg(t, 0.4, 2.5)) + 0.05, P.T);
      drawFig(c, CH.mika, 520, 900, 0.72, F('mika', P, { pose: 'cheer', face: 'happy' }));
      caption(c, 'Mika\'s workshop. The night of the Sky Library.', seg(t, 0.4, 0.9) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'The Sky Bubble', bg: 'workshop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'happy', ren: 'surprised', jack: 'happy' },
      cast: [['mika', 360, 900, 0.72], ['ren', 560, 900, 0.74], ['jack', 760, 900, 0.72], ['bananas', 760, 900 - 460 * 0.72 - 60, 0.32], ['tetra', 220, 420, 0.4]],
      under: (c, t, P) => drawBalloon(c, 1200, 600, 0.75, P.T) }, [
      ['mika', 'Ta-da! The Sky Bubble! A hot air balloon, big enough for all five of us.', 'happy'],
      ['ren', 'We\'re going up in THAT? How high is the Sky Library tonight?', 'surprised'],
      ['tetra', 'One thousand metres above the sea. Higher than three solar towers.'],
      ['ren', 'Great. First water, now heights. This team really likes to test me.', 'worried'],
      ['jack', 'You\'ll be fine. I\'ll count the metres for you.', 'happy'],
      ['bananas', 'Ook ook!', 'happy'],
    ]),
    talk({ ch: 'The Sky Bubble', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      const fall = (P.T * 0.35) % 1;
      if (P.li >= 2) { paperDrop(c, 520, lerp(150, 640, Math.min(1, fall * 2.2)), P.T, true); paperDrop(c, 1080, lerp(150, 640, fall), P.T, false); titleText(c, 'crumpled', 520, 720, 44, '#fff'); titleText(c, 'flat', 1080, 720, 44, '#fff'); }
      else { c.save(); c.translate(800, 400); for (let i = 0; i < 3; i++) { c.strokeStyle = '#ffd23f'; c.lineWidth = 10; c.beginPath(); c.moveTo(-200 + i * 200, -140); c.lineTo(-200 + i * 200, 140); c.stroke(); c.fillStyle = '#ffd23f'; poly(c, [[-226 + i * 200, 120], [-174 + i * 200, 120], [-200 + i * 200, 170]]); c.fill(); } c.restore(); titleText(c, 'gravity pulls down', 800, 140, 56, '#ffd23f'); }
      c.fillStyle = '#7cc47f'; c.fillRect(200, 660, 1200, 14);
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! Before we fly, we must understand gravity. Gravity is a pull.'],
      { puzzle: { id: 'e9p1', title: 'Gravity', q: 'Which way does gravity pull things on Earth?', options: ['up into the sky', 'down towards the ground', 'sideways', 'only on heavy things'], answer: 'down towards the ground',
        hints: { 'up into the sky': 'If gravity pulled up, everything would float away!', sideways: 'Drop a ball. Which way does it go?', 'only on heavy things': 'Gravity pulls on everything, even a feather. Light things just get slowed by the air.' } } },
      ['tetra', 'Now, two pieces of paper. Exactly the same weight. One crumpled into a ball, one left flat. Drop them together.'],
      { puzzle: { id: 'e9p2', title: 'Paper drop', q: 'Both papers weigh the same. Which one lands LAST?', options: ['the crumpled ball', 'the flat sheet', 'they land together', 'neither one falls'], answer: 'the flat sheet',
        hints: { 'the crumpled ball': 'Watch again! The ball cuts through the air and falls quickly.', 'they land together': 'They weigh the same, but one of them has to push much more air out of the way.', 'neither one falls': 'Gravity pulls on both of them!' } } },
      ['tetra', 'The flat sheet! It has to push lots of air out of the way. That push back from the air is called air resistance.', 'happy'],
      ['mika', 'And hot air is lighter than cold air, so the hot air in my balloon rises and carries us up with it!', 'happy'],
    ]),
    act({ ch: 'The Sky Bubble', music: 'mystery', dur: 4.5, sfx: [[1.2, 'glitch'], [2.6, 'ook']] }, (c, t, P) => {
      c.save(); cam(c, 1100, 560, 1.6); BG.workshop(c); drawBalloon(c, 1200, 600, 0.75, P.T); c.restore();
      const peek = Math.sin(seg(t, 0.8, 2.2) * Math.PI);
      for (let i = 0; i < 2; i++) { c.save(); c.beginPath(); c.rect(0, 0, W, 760); c.clip(); drawGlitchling(c, 860 + i * 220, 790 - peek * 120, 0.45, P.T, 220 + i); c.restore(); }
      drawMonkey(c, 1350, 880, 0.5, { t: P.T, pose: 'sit', face: t > 2.4 ? 'surprised' : 'cheeky' });
      caption(c, 'Something is hiding in the basket...', seg(t, 1, 1.4) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The Sky Bubble', bg: 'workshop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'neutral', ren: 'neutral', bananas: 'surprised' },
      cast: [['mika', 360, 900, 0.72], ['ren', 560, 900, 0.74], ['bananas', 1000, 900, 0.5]], under: (c, t, P) => drawBalloon(c, 1200, 600, 0.75, P.T) }, [
      ['bananas', 'Ook! Ook ook ook!', 'surprised'],
      ['ren', 'What is it, Bananas? Is there something in the basket?'],
      ['mika', 'It\'s just the sandbags. Come on, Bananas, in you get. We have to go!'],
      ['bananas', 'Ook...', 'sad'],
    ]),
    talk({ ch: 'The Sky Bubble', bg: 'workshop', cam: [800, 470, 1.2], mode: 'wide', at: 0.4, faces: { ren: 'determined', mika: 'determined', jack: 'determined' },
      cast: [['mika', 420, 900, 0.8, { pose: 'point' }], ['ren', 800, 900, 0.82, { pose: 'point', facing: -1 }], ['jack', 1180, 900, 0.8, { pose: 'point', facing: -1 }], ['tetra', 800, 330, 0.45]] }, [
      ['ren', 'Before we go. Hands in, everyone.', 'determined'],
      ['jack', 'Rule number one?', 'grin'],
      ['mika', 'We never split up again!', 'determined'],
      ['tetra', 'Code Breakers... together!', 'happy', { sfx: 'chime' }],
    ]),
    // ===================== THE FLIGHT
    act({ ch: 'The flight', music: 'theme', dur: 6, sfx: [[0.5, 'whoosh'], [2, 'powerup']] }, (c, t, P) => {
      skyShot(c, P, [800, lerp(490, 450, t / 6), 1.1]);
      const up = easeOut(seg(t, 0.3, 5.5));
      const by = lerp(1100, 520, up) + Math.sin(P.T * 1.5) * 8;
      [['ren', -55], ['mika', 0], ['jack', 55]].forEach(([k, d]) => { c.save(); c.translate(700 + d, by + 40); c.scale(0.42, 0.42); drawHead(c, CH[k], F(k, P, { face: k === 'ren' ? 'worried' : 'happy' })); c.restore(); });
      drawBalloon(c, 700, by, 0.7, P.T, { flame: true });
      caption(c, 'Up, up and away!', seg(t, 1, 1.4) - seg(t, 5.5, 6));
    }),
    talk({ ch: 'The flight', mode: 'none', at: 0.5, back: (c, t, P) => {
      skyShot(c, P, [800, 450, 1]);
      drawBalloon(c, 1100, 560, 0.7, P.T, { flame: true });
      titleText(c, P.flags.mins ? '1,000 m in 10 minutes' : '+100 m every minute', 480, 200, 58, '#ffd23f');
      drawTetra(c, 820, 420, 0.4, TET(P));
    } }, [
      ['jack', 'Counting the metres, like I promised. The Sky Bubble rises 100 metres every minute.', 'sight'],
      ['ren', 'And the Library is 1,000 metres up. How long until we get there?', 'worried'],
      { puzzle: { id: 'e9p3', title: 'Going up', q: 'The balloon rises 100 metres every minute. How many minutes to reach 1,000 metres?', show: '1,000 ÷ 100 = ?', options: [1, 10, 100, 1000], answer: 10,
        hints: { 1: 'One minute only gets us 100 metres up.', 100: '100 minutes would take us 10,000 metres up! Too high.', 1000: 'That is how many METRES. How many lots of 100 make 1,000?' } } },
      ['jack', 'Ten minutes! Ten lots of a hundred make a thousand.', 'grin', { act: P => P.flags.mins = 1 }],
      ['ren', 'Ten minutes of not looking down. I can do this. I can do this.', 'worried'],
      ['bananas', 'Ook!', 'happy'],
      ['jack', 'Bananas is looking down. Bananas LOVES looking down.', 'laugh'],
    ]),
    act({ ch: 'The flight', music: 'tension', dur: 4, sfx: [[0.3, 'whoosh'], [1.4, 'whoosh']] }, (c, t, P) => {
      skyShot(c, P, [800, 450, 1]);
      for (let i = 0; i < 10; i++) { const k = (P.T * 0.8 + i / 10) % 1; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(k * 1800 - 200, 150 + i * 60); c.lineTo(k * 1800 - 50, 150 + i * 60); c.stroke(); }
      drawBalloon(c, 800 + Math.sin(t * 3) * 120, 560, 0.7, P.T, { flame: true });
      caption(c, 'A gust of wind!', seg(t, 0.4, 0.8) - seg(t, 3.6, 4));
    }),
    talk({ ch: 'The flight', mode: 'none', at: 0.4, back: (c, t, P) => {
      skyShot(c, P, [800, 450, 1]);
      drawBalloon(c, 1100, 560, 0.7, P.T, { flame: P.li >= 2 });
      castDraw(c, 'mika', P, 'bust', 430, 560, 0.55, { look: 0.6 });
    } }, [
      ['ren', 'We\'re being blown sideways! We\'ll miss the Library!', 'shock'],
      ['mika', 'Don\'t panic! The wind blows in different directions at different heights. Like layers in a cake.', 'determined'],
      ['mika', 'More fire makes the air hotter, so we go up into the next layer... and that wind blows the right way!', 'determined', { sfx: 'powerup' }],
      ['jack', 'Mika, you\'re steering a balloon using cake science.', 'laugh'],
      ['mika', 'All science is cake science if you think about it hard enough.', 'grin'],
    ]),
    talk({ ch: 'The flight', music: 'sunset', mode: 'none', at: 0.6, back: (c, t, P) => {
      skyShot(c, P, [800, 450, 1]);
      farLibrary(c, 1250, 360, 0.5, P.T);
      castDraw(c, 'ren', P, 'bust', 430, 540, 0.62, { look: 0.6 }); castDraw(c, 'mika', P, 'bust', 830, 560, 0.58, { look: -0.4, flip: 1 });
    } }, [
      ['mika', 'Ren. You came up here even though you hate heights. That\'s really brave.', 'happy'],
      ['ren', 'Being scared and doing it anyway. Someone smart told me that once.', 'grin'],
      ['mika', 'Look. Over there. We\'re nearly there.', 'surprised'],
      ['ren', 'Whoa. It\'s beautiful. It looks like it\'s made of starlight.', 'surprised'],
    ]),
    // ===================== THE SKY LIBRARY
    act({ ch: 'The Sky Library', music: 'mystery', dur: 5, fade: 0.6, sfx: [[1.6, 'step'], [2.2, 'step']] }, (c, t, P) => {
      skyShot(c, P, [800, lerp(380, 450, ease(t / 5)), 1.1], null, 'libout');
      caption(c, 'The Sky Library', seg(t, 0.5, 1) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'The Sky Library', bg: 'libout', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { tetra: 'happy', ren: 'surprised', mika: 'surprised', jack: 'sight' },
      cast: [['mika', 360, 890, 0.7], ['ren', 560, 890, 0.72], ['jack', 1040, 890, 0.7, { facing: -1 }], ['bananas', 1040, 890 - 460 * 0.7 - 60, 0.3], ['tetra', 800, 560, 0.42]] }, [
      ['tetra', 'I remember this place. I remember the doors, and the garden, and the stars.', 'happy'],
      ['tetra', 'I am home.', 'happy'],
      ['jack', 'It\'s so quiet. Where is everyone?', 'worried'],
      ['tetra', 'There was only ever one person here. The Keeper.', 'ok'],
      ['mika', 'Tetra, which way to Gate seven?', 'determined'],
      ['tetra', 'I will show you the map. My memory is clear now.', 'happy'],
    ]),
    talk({ ch: 'The Sky Library', mode: 'none', at: 0.5, back: (c, t, P) => {
      skyShot(c, P, [800, 450, 1.2], null, 'libout'); c.fillStyle = 'rgba(10,10,40,.6)'; c.fillRect(0, 0, W, H);
      const icons = [[4, 3, 'gate'], [1, 4, 'tree'], [2, 1, 'fountain'], [5, 5, 'tower'], [3, 2, 'star']];
      if (P.li >= 3) icons.push([P.flags.bxy ? 4 : 1, P.flags.bxy ? 4 : 2, 'monkey']);
      coordGrid(c, 560, 640, 100, 5, icons, { path: P.li >= 3 && P.flags.bxy ? [[1, 2], [4, 2], [4, 4]] : null });
      drawTetra(c, 1380, 180, 0.4, TET(P));
    } }, [
      ['tetra', 'Here is a map of the Library garden, on a grid. To find a place, we use coordinates: two numbers.'],
      ['jack', 'The first number tells you how far ACROSS to go. The second tells you how far UP. Along the corridor, then up the stairs!', 'sight'],
      { puzzle: { id: 'e9p4', title: 'Map grid', q: 'What is at the coordinates (4, 3)? Go 4 across, then 3 up.', show: '(across, up)', options: ['the gate', 'the tree', 'the fountain', 'the tower'], answer: 'the gate',
        hints: { 'the tree': 'The tree is at (1, 4). Start at 0 and go ACROSS 4 first.', 'the fountain': 'The fountain is at (2, 1). Go 4 across, then 3 up.', 'the tower': 'The tower is at (5, 5). A little too far!' } } },
      ['tetra', 'The gate! But first, someone must check the path is safe. Bananas, you are at (1, 2).'],
      { puzzle: { id: 'e9p5', title: 'Monkey moves', q: 'Bananas is at (1, 2). He moves 3 squares right, then 2 squares up. Where is he now?', show: 'start (1, 2)', options: ['(3, 2)', '(4, 4)', '(3, 4)', '(4, 2)'], answer: '(4, 4)',
        hints: { '(3, 2)': 'Right 3 from 1 is 4, not 3. And don\'t forget to go up!', '(3, 4)': 'Up 2 from 2 is 4, yes! But across: 1 + 3 = ?', '(4, 2)': 'Across is right, 4! But he also went 2 squares up.' } } },
      ['jack', '(4, 4)! Four across, four up. Right next to the gate.', 'grin', { act: P => P.flags.bxy = 1 }],
      ['bananas', 'Ook ook!', 'happy'],
      ['tetra', 'Bananas says the path is clear. But he also says there is something strange about the garden. The flowers are all shaped like zeros.', 'ok'],
      ['ren', 'Creepy. Let\'s keep moving.', 'worried'],
    ]),
    act({ ch: 'The Sky Library', music: 'battle', dur: 5.5, sfx: [[0.4, 'glitch'], [1.6, 'burst'], [2.6, 'zap'], [3.6, 'ook'], [4.4, 'pop']] }, (c, t, P) => {
      skyShot(c, P, [800, 450, 1], null, 'libout');
      for (let i = 0; i < 5; i++) { const gone = t > 1.6 + i * 0.6; if (!gone) drawGlitchling(c, 600 + i * 120, 600 + Math.sin(P.T * 5 + i) * 20, 0.45, P.T, 230 + i); else if (t < 1.9 + i * 0.6) sparkle(c, 600 + i * 120, 600, 1.4, '#ff4fd8'); }
      drawFig(c, CH.ren, 260, 890, 0.62, F('ren', P, { pose: 'blast', face: 'determined' }));
      drawFig(c, CH.mika, 1340, 890, 0.6, F('mika', P, { pose: 'point', facing: -1, face: 'determined' }));
      drawMonkey(c, lerp(1500, 500, seg(t, 3.4, 4.6)), 820 - Math.sin(seg(t, 3.4, 4.6) * Math.PI) * 140, 0.35, { t: P.T, pose: 'leap', face: 'determined' });
      caption(c, 'Glitchlings guard the doors!', seg(t, 0.3, 0.7) - seg(t, 1.6, 2));
      caption(c, 'Teamwork!', seg(t, 4.4, 4.7) - seg(t, 5.2, 5.5));
    }),
    // ===================== INSIDE
    talk({ ch: 'Inside', music: 'sunset', bg: 'library', cam: [800, 450, 1], mode: 'wide', fade: 0.6, at: 0.6, faces: { tetra: 'ok', ren: 'surprised', mika: 'happy', jack: 'happy' },
      cast: [['ren', 480, 880, 0.7], ['mika', 700, 880, 0.68], ['jack', 1120, 880, 0.68, { facing: -1 }], ['tetra', 900, 420, 0.42]],
      under: (c, t, P) => musicBox(c, 900, 760, 0.6, P.T, P.li >= 2 ? 1 : 0) }, [
      ['ren', 'So many books! Every single one is about numbers.', 'surprised'],
      ['mika', 'Look, on the table. An old music box.', 'happy'],
      ['tetra', 'That is the Keeper\'s music box. Can I... can I open it?', 'ok', { sfx: 'chime' }],
      ['tetra', 'This is the song. The song the Keeper played every evening, so the numbers would not feel lonely.', 'happy', { sfx: 'bell' }],
      ['jack', 'Tetra, in your memory the Keeper sounded just like Baron. And Baron said you\'d grown...', 'sight'],
      ['mika', 'Jack... that means...', 'surprised'],
    ]),
    talk({ ch: 'Inside', music: 'sunset', mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.15); BG.library(c); c.restore(); c.fillStyle = 'rgba(10,10,40,.45)'; c.fillRect(0, 0, W, H);
      rrect(c, 340, 110, 920, 520, 20); fillStroke(c, '#f4ead0', 8, '#8a5a30');
      c.strokeStyle = '#c8b890'; c.lineWidth = 3; c.beginPath(); c.moveTo(800, 120); c.lineTo(800, 620); c.stroke();
      c.font = `italic 600 32px ${FONT_BODY}`; c.fillStyle = '#5a3a20'; c.textAlign = 'left';
      const lines = [['Day 36,500.', 'Nobody came today.'], ['Day 36,501.', 'Nobody came again.'], ['Last page.', 'If there were no numbers,', 'nobody would need', 'a Keeper. And I could', 'finally rest.']];
      [[0, 380, 190], [1, 380, 360], [2, 840, 190]].forEach(([i, x, y]) => { if (P.li + 1 < i) return; lines[i].forEach((ln, j) => c.fillText(ln, x, y + j * 46)); });
    } }, [
      ['tetra', 'This is the Keeper\'s diary. The last pages.'],
      ['tetra', 'Day thirty-six thousand five hundred. Nobody came today. Day thirty-six thousand five hundred and one. Nobody came again.', 'low'],
      ['mika', 'Thirty-six thousand days... that\'s a hundred years of being lonely.', 'sad'],
      ['tetra', 'Last page. If there were no numbers, nobody would need a Keeper. And I could finally rest.', 'low'],
      ['ren', 'That\'s the saddest thing I\'ve ever heard.', 'sad'],
    ]),
    talk({ ch: 'Inside', music: 'sunset', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.15); BG.library(c); c.restore(); c.fillStyle = 'rgba(10,10,40,.45)'; c.fillRect(0, 0, W, H);
      rrect(c, 340, 110, 920, 520, 20); fillStroke(c, '#f4ead0', 8, '#8a5a30');
      c.strokeStyle = '#c8b890'; c.lineWidth = 3; c.beginPath(); c.moveTo(800, 120); c.lineTo(800, 620); c.stroke();
      c.font = `italic 600 32px ${FONT_BODY}`; c.fillStyle = '#5a3a20'; c.textAlign = 'left';
      ['Day 1.', 'Made a small friend', 'from a crystal shard.', 'Four faces.', 'One big heart.'].forEach((ln, j) => c.fillText(ln, 380, 190 + j * 46));
      if (P.li >= 2) drawTetra(c, 1030, 380, 0.7, TET(P, { mood: P.li >= 3 ? 'happy' : 'ok' }));
    } }, [
      ['jack', 'Wait. Let me turn back to the very first page.', 'neutral'],
      ['jack', 'Day one. Made a small friend from a crystal shard. Four faces. One big heart.', 'surprised'],
      ['tetra', 'Four faces... one big heart. That is me. The Keeper wrote about me on the very first day.', 'happy'],
      ['mika', 'So the Keeper wasn\'t always lonely. They had you, Tetra.', 'happy'],
      ['ren', 'Then whoever the Keeper is now... we find them. And this time, somebody comes.', 'determined'],
      ['bananas', 'Ook!', 'happy'],
    ]),
    talk({ ch: 'Inside', music: 'mystery', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.15); BG.library(c); c.restore(); c.fillStyle = 'rgba(10,10,40,.55)'; c.fillRect(0, 0, W, H);
      rrect(c, 420, 140, 760, 420, 30); fillStroke(c, '#3a2a6a', 10, '#d4af37');
      c.font = `600 40px ${FONT_BODY}`; c.fillStyle = '#ffdf8a'; c.textAlign = 'center';
      c.fillText('To reach the Vault, name me:', 800, 240); c.fillText('times me by 7 and you get 49.', 800, 300);
      titleText(c, P.flags.seven ? '7 × 7 = 49' : '? × 7 = 49', 800, 430, 90, '#fff');
    } }, [
      ['tetra', 'The stairs to the Vault are behind this door. And it has a riddle.'],
      { puzzle: { id: 'e9p6', title: 'The Keeper\'s riddle', q: 'Times me by 7 and you get 49. What number am I?', show: '? × 7 = 49', options: [6, 7, 8, 9], answer: 7,
        hints: { 6: '6 × 7 = 42. Close, but not 49!', 8: '8 × 7 = 56. Too big!', 9: '9 × 7 = 63. Much too big!' } } },
      ['jack', 'Seven! Seven times seven is forty-nine. Gate seven, behind a door that says seven.', 'grin', { act: P => P.flags.seven = 1, sfx: 'door' }],
      ['ren', 'The Keeper really, REALLY liked the number seven.', 'grin'],
    ]),
    // ===================== THE VAULT
    act({ ch: 'The Vault', music: 'tension', dur: 5, fade: 0.6, sfx: [[0.5, 'rumble'], [2.5, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(380, 450, ease(t / 5)), 1.1); BG.vault(c); c.restore();
      drawVault(c, 800, 420, 0.9, P.T, {});
      if (t > 2.5) castDraw(c, 'baron', P, 'fig', 1300, 900, 0.7 * easeOut(seg(t, 2.5, 3.5)));
      caption(c, 'The Zero Vault', seg(t, 0.4, 0.9) - seg(t, 2.2, 2.6));
    }),
    talk({ ch: 'The Vault', music: 'battle', bg: 'vault', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { ren: 'angry', mika: 'determined', jack: 'angry', tetra: 'alarm' },
      cast: [['ren', 300, 880, 0.62, { pose: 'fight' }], ['mika', 160, 880, 0.6], ['jack', 440, 880, 0.6], ['tetra', 360, 430, 0.4], ['baron', 1300, 900, 0.7]],
      under: (c, t, P) => drawVault(c, 800, 420, 0.9, P.T, {}) }, [
      ['baron', 'Welcome, Code Breakers. Welcome to the end of numbers.'],
      ['ren', 'You need the Zero Crystal to open that door. And we\'ve got it. Tetra keeps it safe.', 'determined'],
      ['baron', 'Do you? Tetra, little one. Check your secret compartment.'],
      ['tetra', 'It is... empty. Where is the crystal? It was here when we left the workshop!', 'alarm'],
      ['baron', 'My Glitchlings are very small. And your balloon basket had a lot of places to hide.', 'laugh'],
      ['bananas', 'Ook!', 'angry'],
      ['mika', 'Bananas TRIED to tell us. Sorry, Bananas.', 'sad'],
      ['tetra', 'Please stop. Yesterday the whole city looked up at Ren\'s rainbow. People DO look up!', 'alarm'],
      ['baron', 'For one afternoon. And then they went back to counting their coins and their clocks, and forgot again.'],
    ]),
    act({ ch: 'The Vault', dur: 6, sfx: [[0.6, 'glitch'], [1.6, 'powerup'], [3, 'door'], [3.6, 'rumble'], [4.6, 'powerdown']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore();
      const gx = lerp(1300, 800, seg(t, 0.4, 1.6)), gy = lerp(700, 420, seg(t, 0.4, 1.6));
      drawVault(c, 800, 420, 0.9, P.T, { crystal: t > 1.6, open: 0.5 * easeOut(seg(t, 3, 4.6)) });
      if (t < 1.6) { drawGlitchling(c, gx, gy, 0.5, P.T, 210); drawCrystal(c, gx, gy - 60, 0.3, P.T); }
      castDraw(c, 'baron', P, 'fig', 1300, 900, 0.7);
      if (t > 3) { c.save(); c.globalAlpha = 0.5; digits(c, t, 91, 40, (i, ph, sp) => { const d = (t - 3) * sp * 0.4 - ph * 0.3; if (d < 0) return null; return { x: 800 + Math.cos(ph * TAU) * d * 500, y: 420 + Math.sin(ph * TAU) * d * 300 }; }); c.restore(); }
      if (t > 3 && t < 3.4) flash(c, 0.6, '#ff4fd8');
      caption(c, 'The Zero Vault opens... halfway!', seg(t, 3.4, 3.8) - seg(t, 5.6, 6));
    }),
    talk({ ch: 'The Vault', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore();
      drawVault(c, 800, 420, 0.9, P.T, { open: 0.5 });
      coordGrid(c, 1060, 580, 70, 5, [[1, 1, 'dot'], [5, 1, 'dot'], [3, 4, 'dot']], { shape: P.flags.tri9 ? [[1, 1], [5, 1], [3, 4]] : null });
      castDraw(c, 'jack', P, 'bust', 330, 560, 0.5, { look: 0.6 });
    } }, [
      ['jack', 'There\'s a lock on the inside of the door! Three glowing points on a grid. If we join them, maybe it closes again!', 'sight'],
      ['jack', 'The points are at (1, 1), (5, 1) and (3, 4).', 'sight'],
      { puzzle: { id: 'e9p7', title: 'Join the points', q: 'Join the points (1, 1), (5, 1) and (3, 4). What shape do they make?', options: ['a triangle', 'a square', 'a straight line', 'a circle'], answer: 'a triangle',
        hints: { 'a square': 'A square needs 4 corners. How many points are there?', 'a straight line': 'The point (3, 4) is higher up than the others, so they are not in a line.', 'a circle': 'You join points with straight lines. Count the corners.' } } },
      ['jack', 'A triangle! The strongest shape, Mika!', 'grin', { act: P => P.flags.tri9 = 1, sfx: 'chime' }],
      ['baron', 'Too late. The lock needs the crystal to close, and the crystal is MINE.', 'laugh'],
    ]),
    // ===================== THE FADING
    act({ ch: 'Zero hour', music: 'tension', dur: 6, sfx: [[0.5, 'powerdown'], [2.5, 'glitch'], [4, 'powerdown']] }, (c, t, P) => {
      const k = seg(t, 0.5, 5);
      cityShot(c, P, 1 - k, k * 0.3);
      digits(c, t, 92, 50, (i, ph, sp) => ({ x: (ph * 1600 + t * 40) % 1600, y: 900 - ((t * sp * 80 + ph * 900) % 900), a: 0.7 * (1 - k) }));
      caption(c, 'Down in Aurora Bay, the numbers begin to fade...', seg(t, 0.6, 1) - seg(t, 5.5, 6));
    }),
    talk({ ch: 'Zero hour', music: 'mystery', mode: 'none', at: 0.5, back: (c, t, P) => {
      cityShot(c, P, 0, 0.3);
    } }, [
      ['narrator', 'All over the city, numbers are disappearing. Bus numbers. Prices. Clocks. Even the page numbers in books.'],
      ['narrator', 'And nobody can remember what was there before.'],
    ]),
    talk({ ch: 'Zero hour', music: 'tension', bg: 'vault', cam: [800, 470, 1.3], mode: 'two', cast: ['jack', 'ren'], at: 0.4, faces: { jack: 'shock', ren: 'worried' },
      over: (c, t, P) => { if (P.li >= 1) { c.save(); c.globalAlpha = 0.4; c.fillStyle = '#556'; c.beginPath(); c.ellipse(430, 380, 120, 30, 0, 0, TAU); c.fill(); c.restore(); } } }, [
      ['jack', 'Ren... something\'s wrong. My Number Sight. It\'s going dark.', 'shock'],
      ['ren', 'Jack? JACK!', 'shock'],
      ['jack', 'I can\'t see the numbers any more. I can\'t... count...', 'sad'],
      ['ren', 'Don\'t worry. If you can\'t count, I\'ll count for you. One, two, three...', 'determined'],
      ['ren', 'One, two... two... what comes after two?', 'shock', { sfx: 'powerdown' }],
      ['mika', 'Ren! It\'s happening to all of us. We\'re forgetting how to count!', 'shock'],
      ['tetra', 'I can still count. I am made from the Library itself. I will not let the numbers go. Three. Four. Five.', 'determined'],
    ]),
    talk({ ch: 'Zero hour', music: 'mystery', bg: 'vault', cam: [800, 420, 1.2], mode: 'none', at: 0.6,
      back: (c, t, P) => { drawVault(c, 800, 420, 0.9, P.T, { open: 0.5 }); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.95; castDraw(c, 'baron', P, 'bust', 800, 380, 0.85); c.restore(); } }, [
      ['baron', 'Shh. It is all right, children. Soon it will be quiet. No counting. No adding. No numbers at all.'],
      ['baron', 'When the Vault is fully open, Zero hour will begin. And the world will finally be still.'],
      ['tetra', 'Keeper. Is that you?', 'low'],
      ['baron', '...', '', { sfx: 'glitch' }],
    ]),
    act({ ch: 'Zero hour', music: 'mystery', dur: 5, sfx: [[0.5, 'rumble']] }, (c, t, P) => {
      c.fillStyle = '#05030f'; c.fillRect(0, 0, W, H);
      titleText(c, 'TO BE CONTINUED...', 800, 450, 110 + Math.sin(P.T * 2) * 4, '#ff4fd8', { skew: -0.1 });
    }),
    nextTime(10, 'Zero Hour', (c, t, P) => { drawVault(c, 1250, 480, 0.55, P.T, { open: 0.5 }); }),
  ],
};
