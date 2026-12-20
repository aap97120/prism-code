'use strict';
// Prism Code, Episode 4: Monkey Business. No gate this week, but a big clue about the Zero Vault.
const TILES = ['#ff5f6a', '#2f8cff', '#2f8cff'];
function tileRow(c, x0, y, n, size, lit, t) {
  for (let i = 0; i < n; i++) {
    const col = TILES[i % 3], x = x0 + i * (size + 10);
    c.globalAlpha = i < lit ? 1 : 0.25; rrect(c, x, y, size, size, 12); fillStroke(c, col, 5); c.globalAlpha = 1;
    titleText(c, String(i + 1), x + size / 2, y + size + 34, 40, '#fff');
  }
}

const EP4 = {
  id: 'ep4', num: 4, title: 'Monkey Business',
  blurb: 'Bananas has found Baron Zero\'s glowing crystal, and he will not let go of it. A school trip to the museum turns into a wild chase past dinosaurs, butterflies and a mirror maze, and the crystal shows the team a big secret.',
  next: { num: 5, title: 'The Silent Orchestra' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, lerp(1.1, 1, Math.min(1, t / 10))); BG.snowpark(c); c.restore();
      drawFrostbyte(c, 800, 880, 0.6, P.T, { melt: Math.min(1, t / 6) });
      snowfall(c, P.T, 0.6);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'The Code Breakers melted Frostbyte, the ice giant, and sealed Gate 3 under the park fountain.'],
    ]),
    talk({ ch: 'Previously', mode: 'none', at: 0.3, back: (c, t, P) => {
      c.save(); cam(c, 800, 500, 1.3); BG.park(c); c.restore(); c.fillStyle = 'rgba(255,140,80,.25)'; c.fillRect(0, 0, W, H);
      drawCrystal(c, 860, 560, 0.55, P.T); drawMonkey(c, 860, 760, 0.8, { t: P.T, pose: 'sit', face: 'surprised' });
    } }, [
      ['narrator', 'But Bananas found something glowing in the water: Baron Zero\'s Zero Crystal.'],
      ['narrator', 'And Baron Zero wants it back. Very, VERY badly.'],
    ]),
    // ===================== COLD OPEN
    talk({ ch: 'Cold open', music: 'tension', bg: 'lair', cam: [800, 420, 1.15], mode: 'none', fade: 0.8, at: 1,
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); castDraw(c, 'baron', P, 'bust', 800, 400, 0.9, { glitch: 0.15 }); } }, [
      ['baron', 'My crystal. My beautiful Zero Crystal. Stolen... by a MONKEY.'],
      ['baron', 'Do you know how long I searched for that crystal? A hundred years!'],
      ['glitch', 'Bzzt? Zzzt?'],
      ['baron', 'Never mind how old I am! Find the monkey. Bring me the crystal. Tonight!', 'laugh', { sfx: 'glitch' }],
    ]),
    act({ ch: 'Cold open', dur: 6.5, sfx: [[0.6, 'glitch'], [2.4, 'whoosh'], [4.2, 'ook'], [5, 'pop']] }, (c, t, P) => {
      c.save(); cam(c, 800, -300, 1.1); BG.night(c); BG.nightLights(c, 1); c.restore();
      // a little house window with a glowing crystal inside
      c.fillStyle = '#2a2050'; c.fillRect(980, 380, 360, 520); poly(c, [[950, 380], [1160, 240], [1370, 380]]); fillStroke(c, '#3a2c66', 6);
      rrect(c, 1060, 480, 200, 160, 10); c.fillStyle = '#ffe9a8'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#5a4030'; c.stroke();
      c.save(); c.beginPath(); rrect(c, 1060, 480, 200, 160, 10); c.clip(); drawCrystal(c, 1160, 590, 0.35, P.T); drawMonkey(c, 1200, 650, 0.38, { t: P.T, pose: 'sit', face: t > 4.2 ? 'surprised' : 'cheeky' }); c.restore();
      for (let i = 0; i < 3; i++) { const k = seg(t, 1 + i * 0.4, 3.8 + i * 0.4); drawGlitchling(c, lerp(-100, 900 + i * 60, k), lerp(200 + i * 80, 520 + i * 40, k) + Math.sin(P.T * 6 + i) * 20, 0.5, P.T, 90 + i); }
      if (t > 4.2) { flash(c, t < 4.5 ? 0.6 : 0, '#ffd23f'); caption(c, 'Ook!', seg(t, 4.3, 4.5) - seg(t, 6, 6.5)); }
      if (t > 4.8) { c.save(); c.globalAlpha = seg(t, 4.8, 5.4); c.fillStyle = '#ffd23f'; c.font = `80px ${FONT_TITLE}`; c.textAlign = 'center'; c.fillText('BONK!', 900, 420); c.restore(); }
    }),
    talk({ ch: 'Cold open', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.save(); cam(c, 800, -300, 1.1); BG.night(c); c.restore();
      for (let i = 0; i < 3; i++) drawGlitchling(c, 500 + i * 300 - t * 160, 600 - t * 90 + i * 30, 0.6, P.T, 90 + i, {});
      c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(600 - t * 160, 520 - t * 90, 60, 20, 0.5, 0, TAU); c.fill();
    } }, [
      ['glitch', 'Bzzzt! Zzt zzt zzzzt!'],
      ['narrator', 'Bananas defended the crystal with the only weapon he had... a banana.'],
    ]),
    // ===================== OPENING
    ...opening(4, 'Monkey Business'),
    // ===================== SCHOOL TRIP
    act({ ch: 'School trip', music: 'day', dur: 4.5, fade: 0.8 }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(360, 450, ease(t / 4.5)), 1.15); BG.museum(c); drawDino(c, 1150, 640, 0.75, { t: P.T }); c.restore();
      caption(c, 'Aurora Bay Museum: school trip day', seg(t, 0.6, 1.2) - seg(t, 3.8, 4.4));
    }),
    talk({ ch: 'School trip', bg: 'museum', cam: [800, 450, 1], mode: 'wide', at: 0.6, faces: { curator: 'happy', ren: 'grin', mika: 'happy', jack: 'worried' },
      cast: [['curator', 300, 880, 0.78, { facing: 1 }], ['mika', 760, 880, 0.72, { facing: -1 }], ['ren', 980, 880, 0.74, { facing: -1 }], ['jack', 1220, 880, 0.72, { facing: -1 }]],
      under: (c, t, P) => drawDino(c, 1150, 640, 0.6, { t: P.T }) }, [
      ['teacher', 'Class, this is Dr Fern. She looks after everything in this museum.'],
      ['curator', 'Welcome, Code Break... I mean, welcome, children! Today we\'ll see fossils, animals and my favourite: the mirror maze.'],
      ['ren', 'A mirror maze? Cool!'],
      ['mika', 'Jack, why is your backpack glowing?', 'surprised'],
    ]),
    talk({ ch: 'School trip', bg: 'museum', cam: [1000, 380, 1.4], mode: 'two', cast: ['jack', 'ren'], at: 0.4, faces: { jack: 'worried', ren: 'surprised' },
      over: (c, t, P) => { backpack(c, 800, 640, 0.7, P.T, true); c.save(); c.globalAlpha = 0.5 + Math.sin(P.T * 4) * 0.3; const g = c.createRadialGradient(800, 620, 5, 800, 620, 140); g.addColorStop(0, 'rgba(255,79,216,.8)'); g.addColorStop(1, 'rgba(255,79,216,0)'); c.fillStyle = g; c.fillRect(600, 420, 400, 400); c.restore(); } }, [
      ['jack', 'Promise not to tell? Bananas is in there. With the crystal.'],
      ['ren', 'You brought a MONKEY on a SCHOOL TRIP? Again?', 'shock'],
      ['jack', 'I had to! He won\'t let go of it. Not even to eat breakfast. And he ALWAYS eats breakfast.', 'sad'],
      ['tetra', 'Scanning the crystal... It is full of zero energy. Very strange. Very powerful.'],
      ['mika', 'Then we have to keep it away from Baron Zero, no matter what.', 'determined'],
    ]),
    // ===================== THE DINOSAUR
    talk({ ch: 'The dinosaur', bg: 'museum', cam: [930, 420, 1.2], mode: 'none', at: 0.4, faces: { curator: 'happy' },
      under: (c, t, P) => drawDino(c, 1150, 640, 0.75, { t: P.T }),
      over: (c, t, P) => castDraw(c, 'curator', P, 'bust', 330, 520, 0.75, { look: 0.6 }) }, [
      ['curator', 'This is our Tyrannosaurus rex. She lived about 66 million years ago.'],
      ['curator', 'Her skull is as long as Jack is tall. And look at those teeth!'],
      ['ren', 'Why are its arms so tiny?'],
      ['curator', 'Nobody knows for sure! Scientists are still arguing about that one.', 'laugh'],
      ['mika', 'How do bones last for 66 million years? My sandwich doesn\'t last until lunch.', 'surprised'],
      ['curator', 'When an animal is buried in mud, very slowly the mud turns to rock, and the bones turn to rock too. That\'s a fossil.'],
      ['jack', 'So this dinosaur is actually... a dinosaur-shaped rock?', 'sight'],
      ['curator', 'Exactly! A rock that tells us a story.', 'happy'],
    ]),
    act({ ch: 'The dinosaur', dur: 5.5, sfx: [[0.3, 'ook'], [0.8, 'whoosh'], [2.2, 'clank'], [3.4, 'rumble']] }, (c, t, P) => {
      c.save(); cam(c, 930, 380, 1.2); BG.museum(c); drawDino(c, 1150, 640, 0.75, { t: P.T, wobble: t > 2.2 ? 1 : 0 }); c.restore();
      const k = seg(t, 0.6, 2.2);
      const path = [[700, 780], [900, 520], [880, 300], [720, 180]], seg3 = Math.min(2.999, k * 3), si = Math.floor(seg3), f = seg3 - si;
      const px = lerp(path[si][0], path[si + 1][0], f), py = lerp(path[si][1], path[si + 1][1], f) - Math.sin(f * Math.PI) * 80;
      drawMonkey(c, px, py, 0.5, { t: P.T, pose: t > 2.2 ? 'hang' : 'leap', face: 'happy' });
      drawCrystal(c, px + 30, py - 100, 0.2, P.T);
      caption(c, 'Bananas climbs the T. rex!', seg(t, 2.2, 2.6) - seg(t, 5, 5.5));
    }),
    talk({ ch: 'The dinosaur', bg: 'museum', cam: [800, 450, 1], mode: 'wide', at: 0.3, faces: { curator: 'shock', jack: 'worried', ren: 'shock', mika: 'worried' },
      cast: [['curator', 260, 880, 0.75, { pose: 'point' }], ['jack', 500, 880, 0.72, { pose: 'wave' }], ['ren', 700, 880, 0.72], ['mika', 880, 880, 0.7]],
      under: (c, t, P) => { drawDino(c, 1150, 640, 0.6, { t: P.T, wobble: 1 }); drawMonkey(c, 1010, 340, 0.4, { t: P.T, pose: 'hang', face: 'happy' }); } }, [
      ['curator', 'Oh my goodness! There is a MONKEY on my dinosaur!'],
      ['jack', 'Bananas! Come down! You\'re going to break a 66-million-year-old fossil!'],
      ['bananas', 'Ook ook!', 'happy'],
      ['mika', 'He\'s jumping down... he\'s running into the next hall! After him!'],
    ]),
    // tile pattern puzzle
    talk({ ch: 'The dinosaur', mode: 'none', at: 0.5, faces: { jack: 'sight' }, back: (c, t, P) => {
      c.fillStyle = '#2a1d5c'; c.fillRect(0, 0, W, H); sightOverlay(c, P.T, 0.3);
      tileRow(c, 140, 220, 10, 110, P.flags.tiles ? 10 : 9, P.T);
      if (!P.flags.tiles) titleText(c, '?', 140 + 9 * 120 + 55, 275, 80, '#fff');
      const hop = Math.floor(P.T * 2) % 3; drawMonkey(c, 140 + (hop * 3) * 120 + 55, 210, 0.3, { t: P.T, pose: 'leap', face: 'happy' });
      castDraw(c, 'jack', P, 'bust', 1350, 640, 0.5, { flip: 1, look: -0.6 });
    } }, [
      ['jack', 'Wait! Look at the floor. The tiles go red, blue, blue, red, blue, blue...', 'sight'],
      ['jack', 'And Bananas only jumps on the red ones. He thinks the blue ones are water!'],
      ['ren', 'So if we know which tiles are red, we know where he\'ll land!'],
      { puzzle: { id: 'e4p1', title: 'Tile pattern', q: 'The tiles go red, blue, blue, red, blue, blue... What colour is tile number 10?', show: 'Red tiles: 1, 4, 7, ...', options: ['red', 'blue'], answer: 'red',
        hints: { blue: 'Count on in threes from 1: 1, 4, 7, 10... Is 10 in that list?' } } },
      ['jack', 'Red! Tiles 1, 4, 7 and 10 are red. Ren, stand on tile 10!', 'grin', { act: P => P.flags.tiles = 1 }],
      ['ren', 'Got him! I... nope. Didn\'t get him.', 'shock', { sfx: 'whoosh' }],
    ]),
    talk({ ch: 'The dinosaur', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.5,
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); castDraw(c, 'baron', P, 'fig', 800, 900, 0.8); [[300, 820], [1300, 820]].forEach((g, i) => drawGlitchling(c, g[0], g[1], 0.6, P.T, 140 + i)); } }, [
      ['baron', 'The monkey is running around the museum? Excellent. A museum is full of places to get trapped.'],
      ['baron', 'Glitchlings! Go to the museum. Chase that monkey until he drops my crystal.'],
      ['glitch', 'Bzzt! Bzzt bzzt!'],
    ]),
    talk({ ch: 'The dinosaur', music: 'day', bg: 'museum', cam: [500, 430, 1.3], mode: 'one', cast: ['ren'], at: 0.4, faces: { ren: 'worried' } }, [
      ['teacher', 'Ren? Mika? Jack? Where have you three got to?'],
      ['ren', 'Ummm... we\'re looking at... the exhibits! Very closely! Very quickly!'],
      ['teacher', 'Well, meet us at the gift shop by two o\'clock. And no running!'],
      ['ren', 'No running. Got it!', 'grin', { sfx: 'whoosh' }],
    ]),
    // ===================== BUTTERFLY HOUSE
    act({ ch: 'Butterfly house', music: 'snow', dur: 4.5, fade: 0.5 }, (c, t, P) => {
      c.save(); cam(c, 800, lerp(400, 450, ease(t / 4.5)), 1.1); BG.butterfly(c); c.restore();
      const cols = [['#ff924c', '#2b3a67'], ['#38d9ff', '#1b2f6b'], ['#ffd23f', '#7a4a2a'], ['#ff6fae', '#4a0f6b'], ['#b45cff', '#2a1046']];
      for (let i = 0; i < 9; i++) drawButterfly(c, (i * 197 + P.T * 40 * (i % 2 ? 1 : -1) + 2000) % 1700 - 50, 180 + (i * 83) % 360 + Math.sin(P.T * 2 + i) * 30, 0.22, { t: P.T + i, cols: cols[i % 5] });
      caption(c, 'The Butterfly House', seg(t, 0.4, 1) - seg(t, 3.8, 4.4));
    }),
    talk({ ch: 'Butterfly house', bg: 'butterfly', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'happy', ren: 'neutral', jack: 'worried' },
      cast: [['mika', 360, 880, 0.72], ['ren', 620, 880, 0.74, { facing: -1 }], ['jack', 1260, 880, 0.72, { facing: -1 }]],
      over: (c, t, P) => { const cols = [['#ff924c', '#2b3a67'], ['#38d9ff', '#1b2f6b'], ['#ffd23f', '#7a4a2a']]; for (let i = 0; i < 6; i++) drawButterfly(c, 200 + i * 240 + Math.sin(P.T + i) * 40, 160 + (i % 3) * 90, 0.18, { t: P.T + i, cols: cols[i % 3] }); drawMonkey(c, 960, 640, 0.4, { t: P.T, pose: 'sit', face: 'cheeky' }); } }, [
      ['mika', 'Oh, wow. Look at them all! Every single butterfly is symmetrical.'],
      ['ren', 'Symmetri-what-al?'],
      ['mika', 'Symmetrical. If you draw a line down the middle, one side is a mirror image of the other.', 'happy'],
      ['jack', 'Shh! Bananas is hiding in the flowers. Don\'t scare him.'],
    ]),
    talk({ ch: 'Butterfly house', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.2); BG.butterfly(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.55)'; c.fillRect(0, 0, W, H);
      drawButterfly(c, 800, 380, 1.3, { t: P.T, cols: ['#38d9ff', '#1b2f6b'], half: P.li < 2, flap: 0 });
      if (P.li >= 2) titleText(c, 'line of symmetry', 800, 120, 56, '#ffd23f', { skew: -0.1 });
    } }, [
      ['mika', 'Here\'s half a butterfly. The red dashed line is the mirror line.'],
      ['mika', 'If I fold it along the line... the other half matches exactly!'],
      ['jack', 'And look at the door to the next hall. The lock is a symmetry puzzle!'],
      { puzzle: { id: 'e4p2', title: 'Mirror letters', q: 'Which capital letter has a line of symmetry?', show: 'A   F   G   J', options: ['A', 'F', 'G', 'J'], answer: 'A',
        hints: { F: 'Fold F down the middle. Do the two halves match?', G: 'G is curly on one side only. The halves don\'t match.', J: 'J hooks one way, so its halves don\'t match.' } } },
      ['mika', 'A! Draw a line straight down the middle of an A, and both sides match.', 'happy'],
    ]),
    talk({ ch: 'Butterfly house', bg: 'butterfly', cam: [700, 380, 1.45], mode: 'one', cast: ['ren', 'jack'], at: 0.4, faces: { ren: 'surprised' },
      over: (c, t, P) => { if (P.speaker() === 'ren' || P.li < 2) drawButterfly(c, 800, 330, 0.14, { t: P.T, cols: ['#ffd23f', '#7a4a2a'] }); } }, [
      ['ren', 'Um. A butterfly just landed on my nose. Nobody move.'],
      ['jack', 'Did you know every butterfly used to be a caterpillar?'],
      ['ren', 'No way. A wiggly caterpillar turned into THIS?', 'surprised'],
      ['jack', 'Egg, then caterpillar, then chrysalis, then butterfly. It\'s called a life cycle. Four stages.', 'sight'],
      ['ren', 'Four stages. Like four faces on Tetra. Everything is maths with you, isn\'t it?', 'grin'],
    ]),
    talk({ ch: 'Butterfly house', music: 'tension', bg: 'butterfly', cam: [800, 450, 1], mode: 'none', at: 0.4, sfx: [[0.2, 'glitch']],
      over: (c, t, P) => {
        for (let i = 0; i < 4; i++) drawGlitchling(c, 300 + i * 320 + Math.sin(P.T * 3 + i) * 60, 260 + Math.cos(P.T * 2 + i) * 60, 0.5, P.T, 100 + i);
        drawMonkey(c, 800 + Math.sin(P.T * 5) * 300, 760, 0.45, { t: P.T, pose: 'leap', face: 'surprised' }); drawCrystal(c, 830 + Math.sin(P.T * 5) * 300, 660, 0.18, P.T);
      } }, [
      ['glitch', 'Bzzzt! Bzzt bzzt!'],
      ['ren', 'Glitchlings! They\'re after the crystal!', 'angry'],
      ['jack', 'Bananas, RUN!', 'shock'],
      ['bananas', 'OOOOK!', 'surprised'],
    ]),
    // ===================== ANIMAL HALL
    act({ ch: 'Animal hall', dur: 3.8, sfx: [[0.2, 'whoosh'], [1.2, 'ook'], [2.2, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.animalhall(c); c.restore();
      const k = seg(t, 0, 3.8);
      drawMonkey(c, lerp(-100, 1700, k), 820 - Math.abs(Math.sin(P.T * 10)) * 60, 0.5, { t: P.T, pose: 'leap', face: 'surprised' });
      for (let i = 0; i < 3; i++) drawGlitchling(c, lerp(-400 - i * 150, 1400, k), 560 + i * 60, 0.45, P.T, 110 + i);
      drawFig(c, CH.ren, lerp(-800, 1100, k), 880, 0.7, F('ren', P, { pose: 'run', face: 'determined' }));
      speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.25)', 40, 420);
    }),
    talk({ ch: 'Animal hall', music: 'day', bg: 'animalhall', cam: [800, 450, 1], mode: 'none', at: 0.5, faces: { curator: 'happy' },
      over: (c, t, P) => {
        const groups = [['bat', 'Bat', ['MAMMAL', '#ff7a1a']], ['owl', 'Owl', ['BIRD', '#2f8cff']], ['fish', 'Salmon', ['FISH', '#13a89e']], ['frog', 'Frog', ['AMPHIBIAN', '#58b86a']], ['beetle', 'Beetle', ['INSECT', '#b45cff']]];
        groups.forEach(([k, l, tag], i) => { if (i <= P.li + 1) critterCard(c, k, l, 230 + i * 285, 330, 0.95, P.T, '#fffaf0', P.li >= 2 ? tag : null); });
        castDraw(c, 'curator', P, 'bust', 1420, 640, 0.42, { flip: 1, look: -0.6 });
      } }, [
      ['curator', 'Puff, puff... Children! Since we\'re running through the Animal Hall anyway...'],
      ['curator', 'Scientists sort animals into groups, by what they have in common.'],
      ['curator', 'Mammals have hair or fur and feed their babies milk. Birds have feathers. Fish have gills and fins.'],
      ['curator', 'Amphibians, like frogs, start life in water. And insects have six legs and three body parts.'],
      { puzzle: { id: 'e4p3', title: 'Animal groups', q: 'A bat has fur and feeds its babies milk. Which group does it belong to?', show: 'It can fly, but that is not the clue!', options: ['mammal', 'bird', 'fish', 'insect'], answer: 'mammal',
        hints: { bird: 'Bats can fly, but birds have feathers. Bats have fur.', fish: 'Fish live in water and breathe with gills. Bats breathe air.', insect: 'Insects have six legs. A bat has two legs and two wings.' } } },
      ['curator', 'A mammal! Bats are the only mammals that can truly fly.', 'happy'],
      ['jack', 'And monkeys are mammals too. Just like us!'],
    ]),
    talk({ ch: 'Animal hall', bg: 'animalhall', cam: [800, 450, 1], mode: 'none', at: 0.4,
      over: (c, t, P) => {
        critterCard(c, 'beetle', 'Beetle', 520, 330, 1.1, P.T); critterCard(c, 'spider', 'Spider', 1080, 330, 1.1, P.T);
        if (P.flags.legs) { titleText(c, '6 legs: insect', 520, 610, 56, '#b45cff'); titleText(c, '8 legs: not an insect', 1080, 610, 56, '#ff924c'); }
        drawMonkey(c, 800, 640, 0.35, { t: P.T, pose: 'sit', face: 'cheeky' });
      } }, [
      ['ren', 'Bananas is hiding behind the bug case! Quick, Mika, what\'s the lock code this time?'],
      ['mika', 'It says: type the number of legs on an insect.'],
      { puzzle: { id: 'e4p4', title: 'Insect legs', q: 'How many legs does an insect have?', options: [4, 6, 8, 10], answer: 6,
        hints: { 4: 'Count the beetle\'s legs: three on each side.', 8: 'That is a spider! Spiders have 8 legs, so they are not insects.', 10: 'Too many! Count three legs on each side.' } } },
      ['mika', 'Six! Three on each side. Spiders have eight, so a spider isn\'t an insect at all.', 'happy', { act: P => P.flags.legs = 1 }],
      ['bananas', 'Ook!', 'cheeky'],
      ['jack', 'And... he\'s gone again.', 'sad'],
    ]),
    act({ ch: 'Animal hall', dur: 4.5, sfx: [[0.4, 'whoosh'], [2, 'ook'], [3.2, 'beep']] }, (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e4a7a'); g.addColorStop(1, '#06223f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 7; i++) drawCritter(c, 'fish', (i * 260 + P.T * (60 + i * 10)) % 1900 - 150, 150 + (i * 97) % 450, 0.7 + (i % 3) * 0.2, P.T);
      c.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 20; i++) { const y = (900 - (P.T * 80 + i * 61) % 900); c.beginPath(); c.arc((i * 173) % W, y, 6 + (i % 4), 0, TAU); c.fill(); }
      drawFig(c, CH.ren, lerp(1700, 400, seg(t, 0, 2.2)), 880, 0.7, F('ren', P, { pose: t < 2.2 ? 'run' : 'stand', facing: -1, face: t < 2.2 ? 'determined' : 'surprised' }));
      caption(c, 'The Ocean Hall... and Ren is lost.', seg(t, 2.2, 2.6) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'Animal hall', mode: 'none', at: 0.4, faces: { ren: 'worried' }, back: (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e4a7a'); g.addColorStop(1, '#06223f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 5; i++) drawCritter(c, 'fish', (i * 340 + P.T * 50) % 1900 - 150, 160 + (i * 113) % 300, 0.8, P.T);
      castDraw(c, 'ren', P, 'bust', 800, 470, 1);
    } }, [
      ['ren', 'Tetra? Jack? Mika? Anyone? This room is just... fish.'],
      ['tetra', 'Ren. Follow my beeps. Turn left at the shark. Then right at the octopus.'],
      ['ren', 'Left at the shark, right at the octopus. Totally normal sentence.', 'grin'],
    ]),
    // ===================== WHO EATS WHO
    talk({ ch: 'Who eats who', music: 'tension', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.1); BG.animalhall(c); c.restore(); c.fillStyle = 'rgba(10,8,40,.5)'; c.fillRect(0, 0, W, H);
      titleText(c, 'WHO EATS WHO?', 800, 100, 72, '#ffd23f', { skew: -0.1 });
      const chain = [['leaf', 'Leaf'], ['caterpillar', 'Caterpillar'], ['bird', 'Robin'], ['fox', 'Fox']];
      const n = Math.min(4, P.li + 1);
      chain.forEach(([k, l], i) => { if (i < n) critterCard(c, k, l, 230 + i * 380, 380, 0.85, P.T); if (i && i < n) arrow(c, 230 + (i - 1) * 380 + 105, 380, 230 + i * 380 - 105, 380); });
      drawTetra(c, 1470, 680, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! This is a food chain. It shows what eats what.'],
      ['tetra', 'The leaf makes its own food from sunlight. So it is called a producer.'],
      ['tetra', 'The caterpillar eats the leaf. The robin eats the caterpillar.'],
      ['tetra', 'And the fox hunts the robin. The fox is a predator. The robin is its prey.'],
      { puzzle: { id: 'e4p5', title: 'Food chain', q: 'Which of these is a PRODUCER: a living thing that makes its own food from sunlight?', options: ['fox', 'oak tree', 'owl', 'mouse'], answer: 'oak tree',
        hints: { fox: 'Foxes hunt for their food. They are predators.', owl: 'Owls catch mice, so they eat other animals.', mouse: 'Mice eat seeds. They can\'t make their own food.' } } },
      ['tetra', 'Correct! Plants are producers. Every food chain starts with a plant.', 'happy'],
      ['jack', 'And right now, the Glitchlings are the predators... and Bananas is their prey!', 'worried'],
    ]),
    // ===================== MIRROR MAZE
    act({ ch: 'Mirror maze', music: 'battle', dur: 4.5, sfx: [[0.4, 'door'], [1.4, 'ook'], [2.6, 'glitch']] }, (c, t, P) => {
      BG.mirrors(c, P.T);
      for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = i === 2 ? 1 : 0.45; drawMonkey(c, 200 + i * 300, 760, 0.55, { t: P.T + i * 0.1, pose: 'sit', face: 'surprised', flip: i % 2 }); drawCrystal(c, 200 + i * 300, 610, 0.16, P.T); c.restore(); }
      caption(c, 'The mirror maze', seg(t, 0.3, 0.8) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'Mirror maze', mode: 'none', at: 0.4, faces: { ren: 'surprised', jack: 'worried' }, back: (c, t, P) => {
      BG.mirrors(c, P.T);
      for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = i === 1 ? 1 : 0.4; drawFig(c, i % 2 ? CH.jack : CH.ren, 260 + i * 360, 880, 0.72, F(i % 2 ? 'jack' : 'ren', P, { facing: i % 2 ? -1 : 1 })); c.restore(); }
    } }, [
      ['ren', 'Whoa. There are a hundred of me! That\'s too many Rens.', 'surprised'],
      ['jack', 'Which Bananas is the real one? They all look the same!'],
      ['mika', 'Mirrors reflect light, so they make copies of everything. Only one of them is real.'],
      ['jack', 'Then I\'ll use Number Sight... The real one is the only one whose tail curls the right way.', 'sight'],
    ]),
    talk({ ch: 'Mirror maze', mode: 'none', at: 0.4, back: (c, t, P) => {
      BG.mirrors(c, P.T); c.fillStyle = 'rgba(16,10,46,.6)'; c.fillRect(0, 0, W, H);
      c.save(); c.translate(800, 340); c.rotate(P.flags.sq ? P.T * 0.4 : 0);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-180, -180, 360, 360); c.lineWidth = 10; c.strokeStyle = '#fff'; c.strokeRect(-180, -180, 360, 360);
      if (P.flags.sq) { c.setLineDash([16, 12]); c.strokeStyle = '#ffd23f'; c.lineWidth = 6; for (const [a, b, d, e] of [[-240, 0, 240, 0], [0, -240, 0, 240], [-230, -230, 230, 230], [-230, 230, 230, -230]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } c.setLineDash([]); }
      c.restore();
      titleText(c, 'EXIT LOCK', 800, 70, 60, '#ffd23f', { skew: -0.1 });
    } }, [
      ['mika', 'The maze exit has a lock! It\'s a square made of mirrors.'],
      ['mika', 'It asks: how many lines of symmetry does a square have?'],
      { puzzle: { id: 'e4p6', title: 'Square symmetry', q: 'How many lines of symmetry does a square have?', show: 'Think about folding it: across, down, and corner to corner.', options: [1, 2, 4, 8], answer: 4,
        hints: { 1: 'There are more! Try folding it across AND down.', 2: 'Across and down make 2. Now try corner to corner.', 8: 'Too many. Across, down, and the two diagonals.' } } },
      ['mika', 'Four! Across, down, and both diagonals. The lock is opening!', 'happy', { act: P => P.flags.sq = 1, sfx: 'door' }],
    ]),
    talk({ ch: 'Mirror maze', mode: 'none', at: 0.4, sfx: [[0.2, 'glitch']], faces: { bananas: 'surprised', ren: 'determined' }, back: (c, t, P) => {
      BG.mirrors(c, P.T);
      drawMonkey(c, 800, 780, 0.6, { t: P.T, pose: 'sit', face: 'surprised' }); drawCrystal(c, 800, 600, 0.2, P.T);
      for (let i = 0; i < 6; i++) { const a = P.T * 0.8 + i * TAU / 6; drawGlitchling(c, 800 + Math.cos(a) * 520, 460 + Math.sin(a) * 200, 0.45, P.T, 120 + i); }
    } }, [
      ['glitch', 'Bzzzzt! Bzzt bzzt bzzt!'],
      ['jack', 'They\'ve surrounded him! There are too many to catch one by one!', 'shock'],
      ['ren', 'Then I won\'t catch them one by one. Mika, light bounces off mirrors, right?', 'determined'],
      ['mika', 'Right! It\'s called reflection. Light hits a mirror and bounces away.', 'surprised'],
      ['ren', 'Then this is the PERFECT place for a Prism Burst!', 'grin'],
    ]),
    act({ ch: 'Mirror maze', dur: 5.5, sfx: [[0.3, 'powerup'], [0.9, 'burst'], [1.6, 'zap'], [2.2, 'zap'], [2.8, 'zap'], [3.4, 'boom']] }, (c, t, P) => {
      BG.mirrors(c, P.T);
      drawFig(c, CH.ren, 200, 880, 0.72, F('ren', P, { pose: 'blast', face: 'determined' }));
      const pts = [[290, 580], [700, 100], [1100, 620], [1500, 120], [1250, 760], [500, 360], [900, 800]];
      const k = seg(t, 0.9, 3.4) * (pts.length - 1);
      RAINBOW.forEach((col, ci) => { c.strokeStyle = col; c.lineWidth = 9; c.globalAlpha = 0.85; c.beginPath(); for (let i = 0; i <= Math.floor(k) && i < pts.length; i++) { const [a, b] = pts[i]; i ? c.lineTo(a, b + ci * 5) : c.moveTo(a, b + ci * 5); } if (k < pts.length - 1) { const i = Math.floor(k), f = k - i; c.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f) + ci * 5); } c.stroke(); });
      c.globalAlpha = 1;
      for (let i = 1; i < pts.length; i++) if (k >= i) sparkle(c, pts[i][0], pts[i][1], 1.2);
      for (let i = 0; i < 6; i++) { if (k > i + 0.5) continue; const a = 1.2 + i * TAU / 6; drawGlitchling(c, 800 + Math.cos(a) * 520, 460 + Math.sin(a) * 200, 0.45, P.T, 120 + i); }
      drawMonkey(c, 800, 780, 0.6, { t: P.T, pose: 'sit', face: t > 3.6 ? 'happy' : 'surprised' });
      if (t > 3.4 && t < 3.8) flash(c, 0.6);
      caption(c, 'Bounce! Bounce! Bounce!', seg(t, 1.5, 1.9) - seg(t, 4.8, 5.4));
    }),
    talk({ ch: 'Mirror maze', music: 'victory', mode: 'none', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'happy' }, back: (c, t, P) => {
      BG.mirrors(c, P.T);
      drawFig(c, CH.mika, 360, 880, 0.72, F('mika', P, { pose: 'cheer' })); drawFig(c, CH.ren, 640, 880, 0.74, F('ren', P, { pose: 'cheer' }));
      drawFig(c, CH.jack, 1100, 880, 0.72, F('jack', P, { facing: -1 })); drawMonkey(c, 1300, 820, 0.45, { t: P.T, pose: 'wave', face: 'happy' });
    } }, [
      ['ren', 'Ha! Every single Glitchling, zapped. My Prism Burst LOVES mirrors.'],
      ['mika', 'That was amazing, Ren! Using reflection like that.', 'happy'],
      ['tetra', 'Ren\'s bravery rating: still very high. Ren\'s science rating: now ALSO very high.', 'happy'],
    ]),
    // ===================== THE SECRET
    talk({ ch: 'The secret', music: 'sunset', bg: 'museum', cam: [800, 420, 1.3], mode: 'none', at: 0.6, faces: { jack: 'sad', bananas: 'sad' },
      over: (c, t, P) => { castDraw(c, 'jack', P, 'bust', 620, 460, 0.95, { look: 0.6 }); drawMonkey(c, 1050, 760, 0.7, { t: P.T, pose: 'sit', face: P.li >= 3 ? 'happy' : 'sad' }); drawCrystal(c, 1080, 600, P.li >= 3 ? 0.25 : 0.2, P.T); } }, [
      ['jack', 'Bananas... why did you run away? You could have got hurt.'],
      ['bananas', 'Ook... ook ook.', 'sad'],
      ['jack', 'Wait. You weren\'t stealing it. You saw the Glitchlings coming, and you were keeping the crystal safe?'],
      ['bananas', 'Ook!', 'happy'],
      ['jack', 'You were protecting it. The whole time. You silly, brave monkey.', 'happy'],
    ]),
    talk({ ch: 'The secret', bg: 'museum', cam: [800, 450, 1], mode: 'wide', at: 0.5, faces: { curator: 'surprised' }, sfx: [[1, 'sparkle']],
      cast: [['curator', 300, 880, 0.75], ['jack', 560, 880, 0.72], ['ren', 760, 880, 0.72], ['mika', 940, 880, 0.7]],
      under: (c, t, P) => { rrect(c, 1080, 220, 380, 300, 16); fillStroke(c, '#3a2a1e', 8, '#c9b48a'); c.save(); c.beginPath(); c.rect(1090, 230, 360, 280); c.clip(); c.fillStyle = '#8fc3e8'; c.fillRect(1090, 230, 360, 280); skyIsland(c, 1270, 380, 0.35); c.restore(); c.fillStyle = INK; c.font = `600 26px ${FONT_BODY}`; c.textAlign = 'center'; c.fillText('The Sky Library, painted 1925', 1270, 560); c.save(); c.globalAlpha = 0.5 + Math.sin(P.T * 4) * 0.4; drawCrystal(c, 1270, 380, 0.3, P.T); c.restore(); } }, [
      ['curator', 'Children... that crystal. May I see it?'],
      ['curator', 'Look! It\'s glowing brighter next to this old painting of the Sky Library.'],
      ['curator', 'Legend says the Sky Library once had a Number Keeper, who looked after every number in the world.'],
      ['curator', 'And the Keeper had a crystal... a crystal made of pure zero.'],
    ]),
    talk({ ch: 'The secret', music: 'mystery', mode: 'none', at: 0.8, sfx: [[0.3, 'powerup']], back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.2); BG.museum(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.75)'; c.fillRect(0, 0, W, H);
      drawHoloMap(c, 800, 330, 0.85 * easeOut(seg(t, 0, 1)), P.T, { sealed: 3, keeper: P.flags.map });
      drawCrystal(c, 800, 780, 0.3, P.T);
    } }, [
      ['tetra', 'The crystal is projecting a hologram! It\'s a map!'],
      ['mika', 'It\'s the Sky Library. And underneath it... a vault with a zero on the door.', 'surprised'],
      ['jack', 'The Zero Vault! And seven lines leading to seven gates. There\'s a lock on the map.', 'sight'],
      { puzzle: { id: 'e4p7', title: 'The map lock', q: 'The map lock wants a palindrome: a number that reads the same forwards and backwards. Which is it?', options: [112, 121, 123, 211], answer: 121,
        hints: { 112: 'Backwards, 112 is 211. Not the same!', 123: 'Backwards, 123 is 321. Not the same!', 211: 'Backwards, 211 is 112. Not the same!' } } },
      ['jack', '121! Forwards: one, two, one. Backwards: one, two, one. And it\'s 11 times 11!', 'grin', { act: P => P.flags.map = 1, sfx: 'sparkle' }],
      ['mika', 'Look, there\'s a person on the map now. Holding the crystal.'],
      ['curator', 'The Number Keeper. Nobody knows what happened to them.'],
    ]),
    talk({ ch: 'The secret', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.2); BG.museum(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.75)'; c.fillRect(0, 0, W, H);
      drawHoloMap(c, 800, 330, 0.85, P.T, { sealed: 3, keeper: 1 });
    } }, [
      ['ren', 'Three of the gate lights are blue. Those must be the three we sealed!'],
      ['jack', 'So four are still pink. Four gates left. 3 plus 4 makes 7.', 'sight'],
      ['mika', 'And every line runs to the vault. The gates are like locks on a giant door.'],
      ['curator', 'Children... are you by any chance the Code Breakers I keep reading about in the newspaper?', 'surprised'],
      ['ren', 'Ummmm. No?', 'shock'],
      ['curator', 'Your secret is safe with me. I have kept far stranger secrets in this museum.', 'happy'],
    ]),
    talk({ ch: 'The secret', bg: 'museum', cam: [800, 420, 1.2], mode: 'two', cast: ['ren', 'mika'], at: 0.4, faces: { ren: 'determined', mika: 'worried' } }, [
      ['tetra', 'Calculating... The crystal is a KEY. It can open the Zero Vault, once the gates are open.'],
      ['mika', 'So THAT\'S why Baron Zero wants it so badly.', 'worried'],
      ['ren', 'Then he\'s never getting it. Tetra, can you keep it safe?'],
      ['tetra', 'Opening my secret compartment. Crystal stored. Nobody gets past these four faces.', 'happy', { sfx: 'door' }],
    ]),
    // ===================== A NEW CODE BREAKER
    talk({ ch: 'A new Code Breaker', music: 'sunset', bg: 'roof', cam: [800, 480, 1.05], mode: 'wide', fade: 1, at: 1, faces: { mika: 'happy', jack: 'happy', ren: 'grin' },
      cast: [['mika', 420, 880, 0.75], ['ren', 640, 880, 0.76], ['jack', 1100, 880, 0.75, { facing: -1 }], ['bananas', 860, 880, 0.45, { pose: 'sit' }]] }, [
      ['mika', 'Bananas, I made something for you. To say thank you.'],
      ['mika', 'An official Code Breaker badge. You protected the crystal all by yourself.', 'happy'],
      ['ren', 'Welcome to the team, Bananas. Officially. Even if you DID throw a snowball at me.', 'grin'],
    ]),
    act({ ch: 'A new Code Breaker', dur: 5, sfx: [[0.6, 'slam'], [1, 'sparkle'], [2, 'ook']] }, (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffd23f'); g.addColorStop(1, '#ff924c'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      speedLines(c, 800, 450, P.T, 'rgba(255,255,255,.5)', 60, 300);
      drawMonkey(c, 800, 860, 1.6, { t: P.T, pose: 'wave', face: 'happy' });
      drawBadge(c, 800, 700, 0.55 * easeBack(seg(t, 0.5, 1)), P.T);
      titleText(c, 'CODE BREAKER BANANAS!', 800, 130, 96 * easeBack(seg(t, 0.8, 1.3)), '#fff', { skew: -0.1 });
    }),
    talk({ ch: 'A new Code Breaker', bg: 'roof', cam: [800, 420, 1.3], mode: 'one', cast: ['jack', 'bananas'], at: 0.4, faces: { jack: 'happy', bananas: 'happy' } }, [
      ['jack', 'Thanks, everyone. When I moved here, Bananas was my only friend.'],
      ['jack', 'Now he\'s got a badge. And I\'ve got... a whole team.', 'happy'],
      ['bananas', 'Ook ook!', 'happy'],
      ['jack', 'He says the team needs more bananas. I think he means the fruit.', 'laugh'],
      ['ren', 'Hey, Jack. Next time Bananas runs off with something, can it be something small? Like a pencil?', 'grin'],
      ['jack', 'No promises.', 'laugh'],
      ['mika', 'Okay, Code Breakers. Four gates left. Whatever Baron Zero tries next, we\'re ready.', 'determined'],
    ]),
    // stinger
    talk({ ch: 'A new Code Breaker', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'So the robot has my crystal now. Let them keep it... for now.'],
      ['baron', 'When the last gate opens, the crystal will come back to me. It always does.'],
      ['baron', 'Now. Gate four. I hear the orchestra is rehearsing tonight. Let\'s make them... SILENT.', 'laugh'],
    ]),
    nextTime(5, 'The Silent Orchestra', (c, t, P) => { c.save(); c.globalAlpha = 0.9; drawFig(c, CH.ren, 1250, 880, 0.75, F('ren', P, { pose: 'point', facing: -1 })); for (let i = 0; i < 4; i++) { c.save(); c.translate(1100 + i * 110, 260 + Math.sin(P.T * 3 + i) * 30); c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(0, 0, 22, 16, -0.4, 0, TAU); c.fill(); c.fillRect(16, -80, 7, 80); c.restore(); } c.restore(); }),
  ],
};
