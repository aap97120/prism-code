'use strict';
// Prism Code, Episode 6: Mika's Big Build. Gate 5, at the end of the old harbour tunnel.
// draws the tunnel through a camera. fn (optional) draws in tunnel space before the water goes on top
function tunnelShot(c, P, camv = [800, 450, 1], water = 760, dim = 0, fn = null) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG.tunnel(c); if (fn) fn(); drawWater(c, water, P.T); c.restore();
  if (dim) { c.fillStyle = `rgba(10,4,20,${dim})`; c.fillRect(0, 0, W, H); }
}
function bgShot(c, name, camv = [800, 450, 1], dim = 0) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG[name](c); c.restore();
  if (dim) { c.fillStyle = `rgba(10,4,20,${dim})`; c.fillRect(0, 0, W, H); }
}
// the bridge across the tunnel gap (560 to 1040), deck at y 640
const BRIDGE = { x: 560, y: 640, w: 480, h: 110 };
function tunnelBridge(c, prog, o = {}) { drawTruss(c, BRIDGE.x, BRIDGE.y, BRIDGE.w, BRIDGE.h, prog, o); }
function brokenModel(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
  const sticks = [[-160, 0, -40, -10], [-30, 10, 120, -30], [-140, -10, -120, -110], [-60, -5, -20, -90], [40, 0, 110, -70], [-110, -100, 30, -140]];
  for (const [a, b, cc, d] of sticks) { c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); c.strokeStyle = '#e0b070'; c.lineWidth = 9; c.stroke(); }
  c.restore();
}

const EP6 = {
  id: 'ep6', num: 6, title: 'Mika\'s Big Build',
  blurb: 'Baron Zero\'s robot crab has cut the old harbour tunnel in two, and the tide is rising. To reach Gate 5, Mika has to build a bridge, even though her last one fell down in front of everyone.',
  next: { num: 7, title: 'Tetra\'s Secret' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      bgShot(c, 'hall', [800, 450, 1.1], 0.75);
      drawHoloMap(c, 800, 330, 0.8, P.T, { sealed: 4, keeper: 1 });
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'The Code Breakers beat Hushbot with a perfect rhythm, and Jack played piano at the big concert.'],
      ['narrator', 'Four gates are sealed. But Baron Zero has his eye on Gate five, deep in the old harbour tunnel.'],
    ]),
    // ===================== COLD OPEN
    act({ ch: 'Cold open', music: 'tension', dur: 6, fade: 0.8, sfx: [[1.6, 'whoosh'], [3, 'clank'], [4.2, 'clank']] }, (c, t, P) => {
      bgShot(c, 'harbour', [800, 520, 1.15], 0.55);
      const up = easeOut(seg(t, 1.4, 3));
      drawCrab(c, 1060, 860 - up * 200, 0.7, P.T, { snap: t > 3 ? 0.5 + 0.5 * Math.sin(P.T * 8) : 0.2 });
      drawWater(c, 820, P.T, -50, 1650, 'rgba(30,60,120,.8)');
      caption(c, 'Aurora Bay Harbour. High tide in one hour.', seg(t, 0.4, 1) - seg(t, 5.4, 6));
    }),
    talk({ ch: 'Cold open', mode: 'none', at: 0.6, back: (c, t, P) => {
      tunnelShot(c, P, [800, 450, 1], 780, 0.35);
      c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 420, 360, 0.6); c.restore();
      drawCrab(c, 1150, 760, 0.55, P.T, { snap: P.speaker() === 'snapper' ? 0.5 + 0.5 * Math.sin(P.T * 14) : 0.3 });
    } }, [
      ['baron', 'Gate five sleeps at the far end of this old tunnel.'],
      ['baron', 'My Snapper has cut the walkway in two. And when the tide comes in, the tunnel will flood.'],
      ['snapper', 'Snip snip! Snip snip snip!'],
      ['baron', 'Under the water, the gate will open, and no one will be able to reach it. Let them try to cross. Without a bridge, they will only get their feet wet.', 'laugh'],
    ]),
    // ===================== OPENING
    ...opening(6, 'Mika\'s Big Build'),
    // ===================== THE WORKSHOP
    act({ ch: 'The workshop', music: 'day', dur: 4.5, fade: 0.6 }, (c, t, P) => {
      bgShot(c, 'workshop', [800, lerp(420, 470, ease(t / 4.5)), 1.1]);
      brokenModel(c, 1150, 560, 1);
      drawFig(c, CH.mika, 760, 900, 0.72, F('mika', P, { pose: 'think', face: 'sad' }));
      caption(c, 'Mika\'s workshop, Saturday morning', seg(t, 0.4, 1) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The workshop', bg: 'workshop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'sad', ren: 'surprised', jack: 'neutral' },
      cast: [['ren', 330, 900, 0.74], ['mika', 700, 900, 0.72, { facing: -1 }], ['jack', 1400, 900, 0.72, { facing: -1 }], ['bananas', 1400, 900 - 460 * 0.72 - 60, 0.32]],
      under: c => brokenModel(c, 1080, 560, 1) }, [
      ['ren', 'Whoa. What happened to THAT?', 'surprised'],
      ['mika', 'My bridge model. It fell down at the science fair. In front of everyone.', 'sad'],
      ['jack', 'But you build amazing things! The Salt Blaster, the string telephone...'],
      ['mika', 'Those are small. A bridge has to hold real weight. What if I\'m just not good at big builds?', 'worried'],
      ['ren', 'Mika, you\'re the best inventor in Aurora Bay.'],
      ['mika', 'Says the boy who once tried to fix a toaster with a hammer.', 'grin'],
      ['ren', 'It made toast! Eventually.', 'grin'],
      ['bananas', 'Ook ook!', 'laugh'],
    ]),
    talk({ ch: 'The workshop', mode: 'none', at: 0.5, back: (c, t, P) => {
      bgShot(c, 'workshop', [800, 450, 1.2], 0.6);
      const push = P.li >= 1 ? 0.5 + 0.5 * Math.sin(P.T * 2.4) : 0;
      drawFrame(c, 480, 380, 1, 'square', push, { hand: P.li >= 1 });
      drawFrame(c, 1120, 380, 1, 'triangle', 0, { hand: P.li >= 1, col: '#38d9ff' });
      if (P.li >= 1) { titleText(c, 'wobbles!', 500, 140, 56, '#ff7a1a'); }
      if (P.flags.tri) titleText(c, 'STRONG!', 1120, 140, 64, '#3ddc5a');
    } }, [
      ['mika', 'Look. I made two frames out of straws: a square and a triangle.'],
      ['mika', 'Now watch what happens when I push on the corners.'],
      { puzzle: { id: 'e6p1', title: 'Strong shapes', q: 'Mika pushes on the corners of each frame. Which shape keeps its shape?', options: ['square', 'triangle', 'both', 'neither'], answer: 'triangle',
        hints: { square: 'Look again. The square squashes into a wonky diamond.', both: 'The square squashes over. Only one of them stays firm.', neither: 'One of them doesn\'t move at all. Which one?' } } },
      ['mika', 'The triangle! A square can squash into a wonky diamond, but a triangle can\'t change shape unless a side breaks.', 'happy', { act: P => P.flags.tri = 1 }],
      ['jack', 'That\'s why cranes and roofs and bridges are full of triangles!', 'sight'],
      ['mika', 'And my model bridge was full of squares. Oh. OH!', 'surprised'],
    ]),
    act({ ch: 'The workshop', dur: 5, sfx: [[0.6, 'clank'], [1.4, 'clank'], [2.6, 'pop'], [3.2, 'pop'], [3.8, 'pop']] }, (c, t, P) => {
      bgShot(c, 'workshop', [800, 480, 1.25]);
      drawTruss(c, 560, 600, 480, 90, seg(t, 0.3, 2.2), { col: '#e0b070', n: 6 });
      const books = Math.floor(seg(t, 2.4, 4.2) * 5 + 0.001);
      for (let i = 0; i < books; i++) { rrect(c, 680 + (i % 2) * 14, 470 - i * 36, 220, 34, 4); fillStroke(c, ['#2f8cff', '#e64980', '#3ddc5a', '#ffd23f', '#a23bff'][i], 4); }
      caption(c, 'Bridge model, version 2', seg(t, 0.3, 0.7) - seg(t, 4.6, 5));
    }),
    talk({ ch: 'The workshop', bg: 'workshop', cam: [800, 450, 1], mode: 'wide', at: 0.4, faces: { mika: 'happy', ren: 'grin', jack: 'happy' },
      cast: [['ren', 330, 900, 0.74], ['mika', 1300, 900, 0.72, { facing: -1 }], ['jack', 1480, 900, 0.72, { facing: -1 }]],
      under: c => { drawTruss(c, 560, 600, 480, 90, 1, { col: '#e0b070', n: 6 }); for (let i = 0; i < 5; i++) { rrect(c, 680 + (i % 2) * 14, 470 - i * 36, 220, 34, 4); fillStroke(c, ['#2f8cff', '#e64980', '#3ddc5a', '#ffd23f', '#a23bff'][i], 4); } } }, [
      ['ren', 'One book... two books... FIVE books! And it\'s not even bending!', 'surprised'],
      ['jack', 'Five big books is about five kilograms. That\'s like a bag of potatoes!', 'sight'],
      ['mika', 'It works! Each triangle shares the push between all three of its sides.', 'happy'],
      ['ren', 'Can I stand on it?', 'grin'],
      ['mika', 'NO.', 'angry'],
    ]),
    talk({ ch: 'The workshop', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      // crane
      c.save(); c.translate(330, 640); c.rotate(-Math.PI / 2); drawTruss(c, 0, 0, 440, 70, 1, { col: '#ffd23f', n: 6 }); c.restore();
      c.save(); c.translate(260, 200); drawTruss(c, 0, 0, 300, 50, 1, { col: '#ffd23f', n: 5 }); c.restore();
      titleText(c, 'crane', 330, 700, 44, '#fff');
      if (P.li >= 1) { // roof
        poly(c, [[620, 560], [980, 560], [800, 330]]); c.strokeStyle = INK; c.lineWidth = 20; c.stroke(); c.strokeStyle = '#ff924c'; c.lineWidth = 11; c.stroke();
        c.beginPath(); c.moveTo(800, 330); c.lineTo(800, 560); c.moveTo(800, 560); c.lineTo(710, 445); c.moveTo(800, 560); c.lineTo(890, 445); c.strokeStyle = INK; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#ff924c'; c.lineWidth = 8; c.stroke();
        titleText(c, 'roof', 800, 640, 44, '#fff');
        // bicycle
        for (const wx of [1130, 1400]) { c.beginPath(); c.arc(wx, 520, 80, 0, TAU); c.strokeStyle = INK; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#ddd'; c.lineWidth = 7; c.stroke(); }
        poly(c, [[1130, 520], [1250, 520], [1210, 400]]); c.strokeStyle = INK; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#3ddc5a'; c.lineWidth = 9; c.stroke();
        poly(c, [[1250, 520], [1210, 400], [1360, 400]]); c.strokeStyle = INK; c.lineWidth = 16; c.stroke(); c.strokeStyle = '#3ddc5a'; c.lineWidth = 9; c.stroke();
        c.beginPath(); c.moveTo(1360, 400); c.lineTo(1400, 520); c.strokeStyle = INK; c.lineWidth = 12; c.stroke();
        titleText(c, 'bicycle', 1265, 640, 44, '#fff');
      }
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! Look for triangles, and you will find them everywhere.'],
      ['tetra', 'In cranes, in roof beams, even in a bicycle frame. Triangles spread out the push, so nothing bends.'],
      ['jack', 'Great. Now I\'m going to see triangles everywhere. Thanks a lot, Tetra.', 'laugh'],
      ['tetra', 'You are welcome. That is three sides of a joke.', 'happy'],
    ]),
    talk({ ch: 'The workshop', music: 'tension', mode: 'none', at: 0.4, faces: { tetra: 'alarm' }, sfx: [[0.2, 'beep'], [0.9, 'beep']],
      back: (c, t, P) => { bgShot(c, 'workshop', [800, 450, 1.4]); c.fillStyle = 'rgba(120,10,40,.3)'; c.fillRect(0, 0, W, H); drawTetra(c, 800, 400, 2, TET(P)); } }, [
      ['tetra', 'Alert! Gate five signal from the old harbour tunnel. And the tunnel is flooding!'],
      ['tetra', 'Someone has cut the walkway. There is a huge gap in the middle.'],
      ['mika', 'A gap? Then somebody needs to build a bridge.', 'determined'],
      ['ren', 'And we know somebody who builds things.', 'grin'],
      ['mika', '...Me?', 'worried'],
    ]),
    // ===================== THE HARBOUR
    act({ ch: 'The harbour', music: 'theme', dur: 4.5 }, (c, t, P) => {
      bgShot(c, 'harbour', [lerp(700, 900, t / 4.5), 470, 1.05]);
      const run = lerp(-200, 700, seg(t, 0, 4.5));
      [['mika', 0], ['ren', 150], ['jack', 300]].forEach(([k, d]) => drawFig(c, CH[k], run + d, 890, 0.62, F(k, P, { pose: 'run', face: 'determined' })));
      drawMonkey(c, run + 300, 890 - 460 * 0.62 - 50, 0.28, { t: P.T, pose: 'sit', face: 'happy' });
      drawTetra(c, run + 450, 520, 0.35, TET(P));
      caption(c, 'The harbour', seg(t, 0.4, 0.9) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The harbour', bg: 'harbour', cam: [800, 470, 1], mode: 'wide', at: 0.4, faces: { ren: 'surprised', jack: 'neutral', mika: 'determined' },
      cast: [['mika', 330, 890, 0.7], ['ren', 560, 890, 0.72], ['jack', 780, 890, 0.7], ['tetra', 300, 420, 0.4]] }, [
      ['tetra', 'The tide is coming in. Twice a day the sea rises up the harbour wall, and twice a day it goes back out again.'],
      ['ren', 'Why? Does the sea get bored?', 'surprised'],
      ['tetra', 'Ha. No. It is all because of the Moon.', 'happy'],
    ]),
    talk({ ch: 'The harbour', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#0e1430'; c.fillRect(0, 0, W, H);
      const r = rng(66); c.fillStyle = '#fff'; for (let i = 0; i < 80; i++) { c.globalAlpha = 0.3 + r() * 0.7; c.fillRect(r() * W, r() * H, 3, 3); } c.globalAlpha = 1;
      drawTides(c, 700, 380, 1, P.T, { moonA: P.li >= 1 ? P.T * 0.4 : -0.3 });
      if (P.li >= 1) titleText(c, 'high tide', 700, 140, 50, '#38d9ff');
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode! The Moon pulls on the Earth with gravity. It pulls on the oceans too, so the water bulges towards it.'],
      ['tetra', 'As the Earth spins round, each beach moves in and out of the bulge. That makes high tide and low tide.'],
      ['jack', 'So the Moon moves the whole sea? That\'s the strongest pull ever!', 'sight'],
      ['ren', 'Note to self: never play tug of war with the Moon.', 'grin'],
    ]),
    talk({ ch: 'The harbour', mode: 'none', at: 0.5, back: (c, t, P) => {
      bgShot(c, 'harbour', [1060, 560, 1.6], 0.35);
      drawGauge(c, 640, 110, 470, 0, { marks: 3, labels: ['60 cm: path', '40 cm', '20 cm', '0 cm'] });
      drawWater(c, 470 - (P.flags.tide ? 360 : 0) * seg(P.T % 4, 0, 3), P.T, 400, 900, 'rgba(40,110,190,.85)');
      titleText(c, '+20 cm every 10 minutes', 1100, 220, 54, '#ffd23f');
    } }, [
      ['tetra', 'Inside the tunnel, the water is 60 centimetres below the path. And it is rising 20 centimetres every 10 minutes.'],
      ['mika', 'How long until the path is under water?', 'worried'],
      { puzzle: { id: 'e6p2', title: 'Rising tide', q: 'The water is 60 cm below the path. It rises 20 cm every 10 minutes. How many minutes until the path floods?', show: '20 cm → 10 minutes', options: [20, 30, 40, 60], answer: 30,
        hints: { 20: '20 minutes would only raise it 40 cm. Not quite there!', 40: 'Too long! Count in twenties: 20, 40, 60. How many lots of 10 minutes is that?', 60: '60 is the number of centimetres. How many lots of 10 minutes does it take?' } } },
      ['jack', 'Thirty minutes! Three lots of 20 centimetres is 60, and three lots of 10 minutes is 30.', 'sight', { act: P => P.flags.tide = 1 }],
      ['mika', 'Thirty minutes to build a whole bridge. Okay. Okay okay okay.', 'determined'],
    ]),
    talk({ ch: 'The harbour', bg: 'harbour', cam: [900, 520, 1.3], mode: 'two', cast: ['ren', 'mika'], at: 0.4, faces: { ren: 'worried', mika: 'surprised' } }, [
      ['ren', 'Mika... can I tell you something? I\'m not a very good swimmer.', 'worried'],
      ['mika', 'Ren! You fought a fire-breathing... well, an ice golem. And you\'re scared of water?', 'surprised'],
      ['ren', 'The golem didn\'t try to get up my nose.', 'worried'],
      ['mika', 'Then I\'ll make you a promise. My bridge will get you across, and your feet won\'t even get wet.', 'determined'],
      ['ren', 'Deal. And if they do get wet, you owe me a hot chocolate.', 'grin'],
      ['bananas', 'Ook ook!', 'happy'],
      ['jack', 'Bananas says he wants a hot chocolate too. With eleven marshmallows.', 'laugh'],
    ]),
    // ===================== THE TUNNEL
    act({ ch: 'The tunnel', music: 'mystery', dur: 4.5, fade: 0.6, sfx: [[1, 'step'], [2, 'step']] }, (c, t, P) => {
      tunnelShot(c, P, [800, lerp(380, 450, ease(t / 4.5)), 1.15], 780);
      caption(c, 'Inside the old harbour tunnel', seg(t, 0.5, 1) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The tunnel', mode: 'none', at: 0.4, faces: { ren: 'surprised', mika: 'worried', jack: 'sight' },
      back: (c, t, P) => {
        tunnelShot(c, P, [800, 450, 1], 780);
        drawFig(c, CH.mika, 300, 650, 0.5, F('mika', P, { facing: 1 })); drawFig(c, CH.ren, 420, 650, 0.52, F('ren', P, { facing: 1 })); drawFig(c, CH.jack, 180, 650, 0.5, F('jack', P, { facing: 1 }));
        beamPile(c, 1280, 640, 0.8);
        if (P.li >= 1) { c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(560, 600); c.lineTo(1040, 600); c.stroke(); c.setLineDash([]); titleText(c, '12 metres', 800, 560, 56, '#ffd23f'); }
      } }, [
      ['ren', 'Whoa. That\'s a long way across.', 'surprised'],
      ['jack', 'Twelve metres exactly. Number Sight never lies.', 'sight'],
      ['mika', 'And look, there\'s a pile of old steel beams on the other side. Tetra, can you fly them over?'],
      ['tetra', 'I can carry one beam at a time. I am small, but I am mighty.', 'happy'],
      ['bananas', 'Ook!', 'happy'],
    ]),
    talk({ ch: 'The tunnel', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#1f5fb0'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); c.moveTo(i * 40, 0); c.lineTo(i * 40, H); c.stroke(); } for (let j = 0; j < 23; j++) { c.beginPath(); c.moveTo(0, j * 40); c.lineTo(W, j * 40); c.stroke(); }
      drawTruss(c, 260, 470, 1080, 220, 1, { col: '#fff', count: P.flags.six ? 6 : 0 });
      c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.moveTo(260, 540); c.lineTo(440, 540); c.stroke(); titleText(c, '2 m', 350, 580, 44, '#ffd23f');
      titleText(c, 'gap: 12 m', 800, 150, 60, '#fff');
    } }, [
      ['mika', 'Here\'s my plan. A bridge made of triangles. Each triangle is two metres wide along the bottom.'],
      ['ren', 'How many triangles will we need to get all the way across?'],
      { puzzle: { id: 'e6p3', title: 'Bridge plan', q: 'The gap is 12 metres. Each triangle is 2 metres wide along the bottom. How many triangles fit along the bottom?', show: '12 ÷ 2 = ?', options: [4, 5, 6, 8], answer: 6,
        hints: { 4: 'Four triangles would only cover 8 metres.', 5: 'Five triangles cover 10 metres. Two metres short!', 8: 'Eight triangles would be 16 metres. Too long!' } } },
      ['mika', 'Six triangles! Six times two is twelve. A perfect fit.', 'happy', { act: P => P.flags.six = 1 }],
    ]),
    talk({ ch: 'The tunnel', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#1f5fb0'; c.fillRect(0, 0, W, H);
      drawAngle(c, 420, 620, 220, 0, 90, P.flags.rt ? '90°' : '?', '#ffd23f');
      if (P.li >= 1) { c.save(); c.translate(1100, 450); const turn = (P.T * 0.8) % 1 * Math.PI * 0.5; c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 200, 0, TAU); c.stroke(); c.strokeStyle = '#ffd23f'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -200); c.stroke(); c.strokeStyle = '#38d9ff'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(turn) * 200, -Math.cos(turn) * 200); c.stroke(); c.restore(); titleText(c, 'a quarter turn', 1100, 160, 50, '#38d9ff'); }
    } }, [
      ['mika', 'Where the bridge meets the walls, every corner has to be a perfect right angle. Otherwise it will tip over.'],
      ['jack', 'A right angle is a quarter of a full turn, like the corner of a page.', 'sight'],
      { puzzle: { id: 'e6p4', title: 'Right angle', q: 'A full turn is 360 degrees. How many degrees is a right angle (a quarter turn)?', show: '360 ÷ 4 = ?', options: [45, 90, 180, 360], answer: 90,
        hints: { 45: 'That is only an eighth of a turn. A right angle is bigger!', 180: '180 degrees is a half turn, like a straight line.', 360: '360 degrees is a whole turn, all the way round.' } } },
      ['jack', 'Ninety degrees! A full turn is 360, and 360 split into four quarters is 90.', 'grin', { act: P => P.flags.rt = 1 }],
      ['mika', 'Right. Everybody grab a spanner. Let\'s build!', 'determined'],
    ]),
    // build montage
    act({ ch: 'The build', music: 'day', dur: 6.5, sfx: [[0.6, 'clank'], [1.8, 'clank'], [3, 'clank'], [4.2, 'zap'], [5.4, 'clank']] }, (c, t, P) => {
      tunnelShot(c, P, [800, 500, 1.1], lerp(780, 750, t / 6.5), 0, () => {
        tunnelBridge(c, lerp(0, 0.55, t / 6.5), { deck: 0 });
        const tx = lerp(1300, 820, (t * 0.4) % 1); drawTetra(c, tx, 420, 0.35, TET(P, { mood: 'happy' }));
        c.save(); c.translate(tx, 470); c.rotate(0.05); rrect(c, -110, -10, 220, 20, 4); fillStroke(c, '#c0392b', 4); c.restore();
        drawFig(c, CH.mika, 470, 650, 0.5, F('mika', P, { pose: 'hold', face: 'determined' }));
        drawFig(c, CH.ren, 330, 650, 0.52, F('ren', P, { pose: 'hold', face: 'grin' }));
        drawFig(c, CH.jack, 190, 650, 0.5, F('jack', P, { pose: 'point', face: 'sight' }));
        drawMonkey(c, 600, 560 + Math.sin(P.T * 5) * 10, 0.3, { t: P.T, pose: 'hang', face: 'happy' });
        if (t > 4 && t < 4.6) sparkle(c, 700, 560, 1.4, '#ffd23f');
      });
      caption(c, 'Building the bridge', seg(t, 0.3, 0.8) - seg(t, 6, 6.5));
    }),
    talk({ ch: 'The build', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.6, sfx: [[0.3, 'glitch']],
      back: (c, t, P) => {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H);
        rrect(c, 980, 140, 480, 300, 16); fillStroke(c, '#1a1420', 8, '#a23bff'); c.save(); c.beginPath(); c.rect(990, 150, 460, 280); c.clip(); c.fillStyle = '#2a2030'; c.fillRect(990, 150, 460, 280); drawTruss(c, 1060, 360, 320, 70, 0.55, { col: '#c0392b' }); glitchBars(c, 990, 150, 460, 280, P.T, 0.2); c.restore();
        castDraw(c, 'baron', P, 'fig', 560, 900, 0.8); drawGlitchling(c, 1200, 820, 0.6, P.T, 161);
      } }, [
      ['baron', 'A bridge? Made of triangles? What a clever little inventor.'],
      ['glitch', 'Bzzt bzzt!'],
      ['baron', 'Snapper. Wake up. Dinner is served, and tonight\'s dinner is made of steel.'],
      ['baron', 'And while they are busy, keep one eye on that little floating robot. I have plans for it.', 'laugh'],
    ]),
    // ===================== SNAPPER
    talk({ ch: 'Snapper', music: 'battle', mode: 'none', at: 0.6, sfx: [[0.2, 'whoosh'], [0.9, 'clank']], back: (c, t, P) => {
      tunnelShot(c, P, [800, 520, 1.1], 750, 0, () => {
        tunnelBridge(c, 0.55);
        const up = easeOut(seg(t, 0, 1.2)); drawCrab(c, 1000, 1000 - up * 220, 0.7, P.T, { snap: 0.5 + 0.5 * Math.sin(P.T * 8) });
      });
    } }, [
      ['snapper', 'SNIP SNIP!'],
      ['ren', 'A giant robot CRAB?', 'shock'],
      ['tetra', 'That is Baron\'s Snapper! Its claws can cut through steel!', 'alarm'],
      ['mika', 'It\'s going to cut the bridge! We\'re only halfway done!', 'worried'],
      ['ren', 'Then I\'ll keep it busy. Hey, Crabby! Over here!', 'determined'],
    ]),
    act({ ch: 'Snapper', dur: 5, sfx: [[0.6, 'step'], [1.2, 'step'], [1.9, 'swish'], [2.4, 'slam'], [3.4, 'clank']] }, (c, t, P) => {
      const slip = seg(t, 1.9, 2.4), rx = t < 1.9 ? lerp(120, 420, t / 1.9) : lerp(420, 300, slip);
      tunnelShot(c, P, [600, 500, 1.2], 750, 0, () => {
        tunnelBridge(c, 0.55);
        drawCrab(c, 820, 800, 0.7, P.T, { snap: 0.5 + 0.5 * Math.sin(P.T * 10) });
        drawFig(c, CH.ren, rx, 650, 0.55, F('ren', P, { pose: t < 1.9 ? 'run' : 'fall', face: t < 1.9 ? 'determined' : 'shock' }));
        if (t > 1.9 && t < 3) { c.fillStyle = 'rgba(200,240,255,.8)'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(rx - 40 + i * 20, 640 - (t - 1.9) * 80 * (i % 2 + 1), 8, 0, TAU); c.fill(); } }
      });
      caption(c, 'Splosh! The floor is soaking wet.', seg(t, 2.4, 2.8) - seg(t, 4.6, 5));
    }),
    talk({ ch: 'Snapper', bg: 'tunnel', cam: [600, 520, 1.3], mode: 'two', cast: ['ren', 'mika'], at: 0.4, faces: { ren: 'angry', mika: 'determined' },
      over: (c, t, P) => { if (P.li >= 2) { rrect(c, 690, 700, 220, 150, 20); fillStroke(c, '#e8d8a0', 6); titleText(c, 'SAND', 800, 770, 48, INK, { stroke: '#fff' }); } } }, [
      ['ren', 'Ow! This floor is like an ice rink!'],
      ['mika', 'Wet stone is slippery. Your shoes can\'t grip it.'],
      ['mika', 'Good thing the builders left a bucket of sand. I\'ll throw it on the floor!', 'grin', { sfx: 'swish' }],
      { puzzle: { id: 'e6p5', title: 'Grip!', q: 'Mika throws rough sand on the slippery floor. Which force will help everyone grip?', options: ['gravity', 'friction', 'magnetism', 'floating'], answer: 'friction',
        hints: { gravity: 'Gravity pulls you down, but it doesn\'t stop you sliding.', magnetism: 'Magnets only pull on some metals. Sand isn\'t magnetic!', floating: 'Floating is what happens in water. Think about rough surfaces rubbing together.' } } },
      ['mika', 'Friction! Rough sand rubs against your shoes and stops you sliding.', 'happy'],
      ['ren', 'Grip mode: ON!', 'grin'],
    ]),
    talk({ ch: 'Snapper', mode: 'none', at: 0.5, faces: { jack: 'sight' }, back: (c, t, P) => {
      tunnelShot(c, P, [760, 560, 1.4], 750, 0.5);
      drawCrab(c, 760, 800, 0.8, P.T, { snap: (P.T % 4) < 0.4 ? 0.05 : 0.8 });
      for (let i = 1; i <= 4; i++) { const v = i * 4, on = i <= 2 || P.flags.snap; c.save(); c.globalAlpha = on ? 1 : 0.35; rrect(c, 160 + (i - 1) * 330, 130, 260, 120, 20); fillStroke(c, i === 3 ? '#ffd23f' : '#fff', 6); titleText(c, i === 3 && !P.flags.snap ? '? s' : `${v} s`, 290 + (i - 1) * 330, 190, 60, INK, { stroke: '#fff' }); c.restore(); }
      titleText(c, 'SNAP!', 760, 330, 60, '#ff3b5c');
    } }, [
      ['jack', 'Wait. Number Sight is showing me something. Its claws snap in a pattern.', 'sight'],
      ['jack', 'Snap at 4 seconds. Snap at 8 seconds...', 'sight'],
      { puzzle: { id: 'e6p6', title: 'Snap pattern', q: 'Snapper snaps at 4 seconds, then 8 seconds. When will it snap next?', show: '4, 8, ?', options: [10, 12, 14, 16], answer: 12,
        hints: { 10: 'From 4 to 8 is a jump of 4. What is 8 + 4?', 14: 'Too far! The jump is 4 each time.', 16: '16 comes after the next snap. Count up in fours: 4, 8...' } } },
      ['jack', 'Twelve! It snaps every four seconds, like the four times table.', 'grin', { act: P => P.flags.snap = 1 }],
      ['jack', 'Bananas! Right after the next snap, run under its legs and grab that bolt on its back!', 'determined'],
      ['bananas', 'Ook!', 'determined'],
    ]),
    act({ ch: 'Snapper', dur: 6, sfx: [[0.6, 'slam'], [1, 'ook'], [2.6, 'pop'], [3.4, 'clank'], [4.4, 'slam']] }, (c, t, P) => {
      const climb = seg(t, 3.2, 4.4);
      const cx = lerp(820, 780, climb), cy = lerp(800, 660, climb);
      const bx = t < 1 ? 440 : t < 2.6 ? lerp(440, 860, seg(t, 1, 2.2)) : lerp(860, 320, seg(t, 2.6, 3.6));
      const by = t < 1 ? 630 : t < 2.6 ? lerp(630, 600, seg(t, 1, 2.2)) - Math.sin(seg(t, 1, 2.2) * Math.PI) * 160 : 630;
      tunnelShot(c, P, [800, 520, 1.1], 750, 0, () => {
        tunnelBridge(c, 0.55);
        drawCrab(c, cx, cy, 0.7, P.T, { snap: t < 0.6 ? 0.8 : 0.1, stuck: t > 4.4, hit: t > 2.6 && t < 3 ? 1 : 0 });
        drawMonkey(c, bx, by, 0.4, { t: P.T, pose: t < 2.6 ? 'leap' : 'wave', face: 'happy' });
        if (t > 2.6) { c.beginPath(); c.arc(bx + 40, by - 100, 16, 0, TAU); fillStroke(c, '#ffd23f', 4); }
      });
      if (t > 4.4) { flash(c, Math.max(0, 0.6 - (t - 4.4) * 2)); }
      caption(c, 'Bananas grabs the bolt!', seg(t, 2.6, 3) - seg(t, 3.8, 4));
      caption(c, 'Snapper climbs onto the bridge!', seg(t, 4.2, 4.5) - seg(t, 5.7, 6));
    }),
    talk({ ch: 'Snapper', mode: 'none', at: 0.4, faces: { mika: 'shock' }, back: (c, t, P) => {
      tunnelShot(c, P, [800, 560, 1.3], 750, 0, () => {
        tunnelBridge(c, 0.55);
        drawCrab(c, 780, 660, 0.7, P.T, { snap: 0.1, stuck: 1, hit: P.li >= 2 ? (Math.sin(P.T * 12) > 0 ? 1 : 0) : 0 });
      });
      castDraw(c, 'mika', P, 'bust', 260, 560, 0.5); castDraw(c, 'ren', P, 'bust', 1340, 560, 0.5, { flip: 1 });
    } }, [
      ['mika', 'It\'s standing on my bridge... and the bridge isn\'t even wobbling!', 'shock'],
      ['jack', 'Triangles! They\'re holding up the weight! And look, its claw is stuck in one!', 'sight'],
      ['ren', 'My turn. Grip mode on, and... PRISM BURST!', 'determined', { sfx: 'powerup' }],
    ]),
    act({ ch: 'Snapper', dur: 5, sfx: [[0.3, 'burst'], [1.4, 'zap'], [2.4, 'boom'], [3.2, 'powerdown']] }, (c, t, P) => {
      const fall = easeOut(seg(t, 2.4, 3.4));
      tunnelShot(c, P, [800, 520, 1.1], 750, 0, () => {
        tunnelBridge(c, fall > 0 ? 0.55 : 0.55);
        drawCrab(c, 780 + fall * 60, 660 + fall * 200, 0.7, P.T, { snap: 0.1, stuck: fall === 0, hit: t > 1.2 && t < 2.4 ? 1 : 0, off: t > 3.2 });
        drawFig(c, CH.ren, 330, 650, 0.55, F('ren', P, { pose: 'blast', face: 'determined' }));
        const k = seg(t, 0.3, 1.2);
        if (t > 0.3 && t < 2.4) RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 9; c.globalAlpha = 0.85; c.beginPath(); c.moveTo(400, 530 + i * 4); c.lineTo(lerp(400, 760, k), lerp(530, 590, k) + i * 4); c.stroke(); });
        c.globalAlpha = 1;
      });
      if (t > 2.4 && t < 2.7) flash(c, 0.7);
      caption(c, 'Splash! Snapper short-circuits!', seg(t, 3, 3.3) - seg(t, 4.7, 5));
    }),
    talk({ ch: 'Snapper', bg: 'tunnel', cam: [800, 470, 1], mode: 'wide', at: 0.4, faces: { mika: 'determined', ren: 'grin', jack: 'happy' },
      under: (c, t, P) => { drawWater(c, 735, P.T); tunnelBridge(c, 0.55); },
      cast: [['jack', 140, 660, 0.5], ['ren', 290, 660, 0.52, { pose: 'cheer' }], ['mika', 440, 660, 0.5, { facing: -1 }], ['bananas', 140, 660 - 460 * 0.5 - 40, 0.24], ['tetra', 700, 380, 0.35]] }, [
      ['ren', 'Ha! Snip THAT, Crabby!', 'grin'],
      ['mika', 'We still have to finish the bridge! Tetra, how long have we got?', 'worried'],
      ['tetra', 'The water is still rising. Eight minutes!', 'alarm'],
      ['mika', 'Then everybody grab a beam. Ren, the left side. Jack, count the bolts. Bananas... please don\'t eat the bolts.', 'determined'],
      ['bananas', 'Ook...', 'sad'],
    ]),
    talk({ ch: 'The build', mode: 'none', at: 0.4, faces: { mika: 'worried', jack: 'sight' }, back: (c, t, P) => {
      const fixed = P.flags.fix, wob = fixed ? 0 : Math.sin(P.T * 6) * 0.06;
      tunnelShot(c, P, [900, 520, 1.3], 730, 0, () => {
        c.save(); c.translate(560, 640); c.rotate(fixed ? 0 : 0.05 + wob * 0.5); c.translate(-560, -640); tunnelBridge(c, 0.75); c.restore();
        drawFig(c, CH.mika, 460, 650, 0.5, F('mika', P, { pose: fixed ? 'cheer' : 'hold' }));
        drawFig(c, CH.jack, 320, 650, 0.5, F('jack', P, { pose: 'point' }));
      });
      rrect(c, 1100, 90, 400, 330, 24); fillStroke(c, 'rgba(20,30,60,.9)', 6, '#fff');
      drawAngle(c, 1200, 370, 110, 0, fixed ? 90 : 84, fixed ? '90°' : '84°', fixed ? '#3ddc5a' : '#ff3b5c', { arc: !fixed });
    } }, [
      ['mika', 'Wait. This end is wobbling! It\'s going to fall down, just like last time!', 'worried'],
      ['jack', 'Number Sight says this corner isn\'t a right angle. It\'s leaning. Only 84 degrees.', 'sight'],
      ['mika', 'Then I\'ll fix it. A little push... a new bolt... there. Ninety degrees exactly.', 'determined', { act: P => P.flags.fix = 1, sfx: 'clank' }],
      ['ren', 'See? You didn\'t panic.', 'grin'],
      ['mika', 'I panicked a LITTLE bit.', 'laugh'],
    ]),
    act({ ch: 'The build', music: 'theme', dur: 6, sfx: [[0.6, 'clank'], [1.6, 'clank'], [2.6, 'clank'], [3.6, 'clank'], [4.6, 'sparkle']] }, (c, t, P) => {
      const walk = seg(t, 4.6, 6);
      tunnelShot(c, P, [800, 480, 1.05], lerp(735, 715, t / 6), 0, () => {
        tunnelBridge(c, lerp(0.55, 1, seg(t, 0, 4.4)));
        [['mika', 0], ['ren', -140], ['jack', -280]].forEach(([k, d]) => drawFig(c, CH[k], lerp(450, 900, walk) + d, 640, 0.5, F(k, P, { pose: walk > 0 ? 'walk' : 'hold', face: 'happy' })));
      });
      if (t > 4.4 && t < 5) flash(c, (5 - t) * 0.8, '#ffd23f');
      caption(c, 'The bridge is finished!', seg(t, 4.5, 4.9) - seg(t, 5.7, 6));
    }),
    // ===================== GATE 5
    talk({ ch: 'Gate 5', music: 'mystery', mode: 'none', at: 0.6, sfx: [[0.3, 'rumble']], back: (c, t, P) => {
      tunnelShot(c, P, [800, 400, 1.5], 900, 0.5);
      const g5 = P.flags.g5;
      drawGateDoor(c, g5 ? 800 : 530, 400, 0.72, { t: P.T, num: 5, sealed: g5 ? 1 : 0 });
      if (!g5) triLock(c, 1090, 410, 0.95, P.T, {});
    } }, [
      ['tetra', 'Gate five! And the lock is shaped like a triangle.'],
      ['jack', 'There\'s one angle missing. Ninety degrees, thirty degrees, and a question mark.', 'sight'],
      ['mika', 'I know this one! The three angles inside ANY triangle always add up to 180 degrees.', 'determined'],
      { puzzle: { id: 'e6p7', title: 'Gate 5 code', q: 'The three angles in a triangle add up to 180°. This one has 90° and 30°. What is the missing angle?', show: '90 + 30 + ? = 180', options: [30, 50, 60, 90], answer: 60,
        hints: { 30: '90 + 30 + 30 is only 150. You need 180!', 50: 'Close. 90 + 30 is 120. What do you add to 120 to make 180?', 90: '90 + 30 + 90 is 210. Too much!' } } },
      ['mika', 'Sixty degrees! I knew triangles would save the day!', 'happy', { act: P => P.flags.g5 = 1, sfx: 'powerup' }],
    ]),
    act({ ch: 'Gate 5', music: 'victory', dur: 5, sfx: [[0.2, 'door'], [0.8, 'sparkle'], [2, 'fireworks']] }, (c, t, P) => {
      tunnelShot(c, P, [800, 400, 1.5], 900, 0.35 * (1 - t / 5));
      drawGateDoor(c, 800, 400, 0.8, { t: P.T, num: 5, sealed: 1, lit: 5 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t; sparkle(c, 800 + Math.cos(a) * 360, 400 + Math.sin(a) * 280, 1 + Math.sin(t * 6 + i) * 0.5); }
      flash(c, Math.max(0, 0.9 - t * 2));
      if (t > 2) drawTracker(c, 800, 830, 1.1, 5, P.T);
      caption(c, 'Gate 5: sealed!', seg(t, 1.4, 1.8) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'Gate 5', music: 'tension', mode: 'none', at: 0.3, sfx: [[0.2, 'rumble']], back: (c, t, P) => {
      tunnelShot(c, P, [800, 470, 1], 700 - seg(t, 0, 20) * 30);
      tunnelBridge(c, 1);
      const run = seg(P.T % 5, 0, 5);
      [['mika', 0], ['ren', 120], ['jack', 240]].forEach(([k, d]) => drawFig(c, CH[k], lerp(1350, 100, run) + d, 630, 0.48, F(k, P, { pose: 'run', facing: -1, face: 'determined' })));
    } }, [
      ['tetra', 'The tide! The water is nearly at the path. Everybody back across the bridge!', 'alarm'],
      ['ren', 'Go go go!', 'determined'],
      ['jack', 'I\'m counting the steps so I don\'t fall in! Forty-one, forty-two...', 'worried'],
      ['mika', 'Ren! Are your feet dry?', 'worried'],
      ['ren', 'Totally dry! Looks like I owe YOU a hot chocolate!', 'grin'],
    ]),
    // ===================== SUNSET
    talk({ ch: 'Sunset', music: 'sunset', bg: 'harbour', cam: [800, 470, 1], mode: 'wide', fade: 1, at: 1, faces: { mika: 'happy', ren: 'grin', jack: 'happy' },
      cast: [['mika', 600, 890, 0.72], ['ren', 360, 890, 0.74], ['jack', 860, 890, 0.72, { facing: -1 }], ['bananas', 860, 890 - 460 * 0.72 - 60, 0.32], ['tetra', 1120, 430, 0.4]] }, [
      ['mika', 'My bridge held. It actually held. Even with a giant crab on it.', 'happy'],
      ['ren', 'Of course it did. You\'re Mika.', 'grin'],
      ['jack', 'And when your model fell down, it taught you about triangles. So it wasn\'t really a failure. It was a first try.'],
      ['mika', 'First Attempt In Learning. F, A, I, L. I like that.', 'happy'],
      ['bananas', 'Ook ook!', 'happy'],
      ['ren', 'Bananas wants to know if the next bridge can be made of bananas.', 'laugh'],
      ['tetra', 'My calculations say that Mika is one hundred percent a builder.', 'happy'],
      ['mika', 'Thanks, Tetra. And thanks, everyone. I couldn\'t have built it on my own.', 'happy'],
    ]),
    talk({ ch: 'Sunset', music: 'mystery', mode: 'none', at: 0.6, faces: { tetra: 'low' }, sfx: [[0.3, 'glitch'], [2.5, 'glitch']], back: (c, t, P) => {
      bgShot(c, 'harbour', [800, 470, 1.2], 0.55);
      const flick = P.li >= 1 && Math.sin(P.T * 7) > -0.2;
      if (flick) { c.save(); c.globalAlpha = 0.55; c.fillStyle = '#9fd8ff'; c.fillRect(250, 120, 1100, 480); skyIsland(c, 800, 360, 0.6); c.fillStyle = '#ffdcc0'; c.beginPath(); c.ellipse(1100, 480, 80, 50, -0.3, 0, TAU); c.fill(); c.restore(); glitchBars(c, 250, 120, 1100, 480, P.T, 0.6); }
      drawTetra(c, 800, 420, 1.6, TET(P, { mood: P.li >= 3 ? 'ok' : 'low' }));
    } }, [
      ['tetra', 'Error... error... a memory file is opening...'],
      ['tetra', 'I can see a library, high above the clouds. And a hand, holding me very carefully.'],
      ['tetra', 'And a voice. It is saying: Tetra. Keep the numbers safe.'],
      ['ren', 'Tetra? Are you okay?', 'worried'],
      ['tetra', 'I... I think I remember where I was made.'],
    ]),
    // stinger
    talk({ ch: 'Sunset', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'The little inventor beat my Snapper. With triangles. How annoying.'],
      ['baron', 'No matter. Gate six waits at the top of the solar tower.'],
      ['baron', 'And this time, I will take the one thing they cannot manage without. Their little robot.', 'laugh'],
    ]),
    nextTime(7, 'Tetra\'s Secret', (c, t, P) => { drawTetra(c, 1250, 520, 1.1, TET(P, { mood: 'alarm' })); }),
  ],
};
