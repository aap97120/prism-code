'use strict';
// Prism Code, Episode 8: The Code Breakers Split. Two gate signals, one trap, and a lucky number.
function lampShot(c, P, camv = [800, 450, 1], dark = 0, fn = null) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG.lamproom(c); if (fn) fn(); c.restore();
  if (dark) { c.fillStyle = `rgba(5,3,12,${dark})`; c.fillRect(0, 0, W, H); }
}
function caveShot(c, P, camv = [800, 450, 1], dark = 0, fn = null) {
  c.save(); cam(c, camv[0], camv[1], camv[2]); BG.caves(c); if (fn) fn(); c.restore();
  if (dark) { c.fillStyle = `rgba(5,3,12,${dark})`; c.fillRect(0, 0, W, H); }
}
// the big lighthouse lamp, flashing k (0..1)
function bigLamp(c, x, y, s, k) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (k > 0) { const g = c.createRadialGradient(0, 0, 20, 0, 0, 420); g.addColorStop(0, `rgba(255,246,200,${0.9 * k})`); g.addColorStop(1, 'rgba(255,246,200,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 420, 0, TAU); c.fill(); }
  rrect(c, -90, -110, 180, 200, 30); fillStroke(c, k > 0 ? '#fff6c8' : '#8a8aa0', 7);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 4; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 30, -100); c.lineTo(i * 30, 80); c.stroke(); }
  c.restore();
}

const EP8 = {
  id: 'ep8', num: 8, title: 'The Code Breakers Split',
  blurb: 'Two gate signals, at opposite ends of Aurora Bay. Ren and Jack can\'t agree which one is real, and the team splits in two. That is exactly what Baron Zero wanted.',
  next: { num: 9, title: 'The Seventh Gate (part 1)' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.1); BG.towertop(c); c.restore(); c.fillStyle = 'rgba(16,10,46,.55)'; c.fillRect(0, 0, W, H);
      drawTracker(c, 800, 380, 1.3, 6, P.T);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'The Code Breakers rescued Tetra from the top of the solar tower and sealed Gate six.'],
      ['narrator', 'Tetra remembered the lonely Number Keeper. And Baron Zero made a new plan: break the team.'],
    ]),
    // ===================== COLD OPEN
    talk({ ch: 'Cold open', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', fade: 0.8, at: 0.8,
      back: (c, t, P) => {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H);
        castDraw(c, 'baron', P, 'fig', 520, 900, 0.8);
        fakeGate(c, 1150, 480, 0.55, P.T, P.li >= 2 ? 1 : 0);
        for (let i = 0; i < 2; i++) drawGlitchling(c, 950 + i * 400, 760, 0.5, P.T, 190 + i);
      } }, [
      ['baron', 'Six gates sealed. Those children are strong. But only when they are together.'],
      ['baron', 'So we will give them two gates to chase. One at the old lighthouse. One deep in the Echo Caves.'],
      ['baron', 'Both made of cardboard, of course. My Glitchlings are excellent at crafts.', 'laugh'],
      ['glitch', 'Bzzt! Bzzt!'],
      ['baron', 'And waiting in the lighthouse... my friend Shade. A creature made of pure shadow.'],
    ]),
    // ===================== OPENING
    ...opening(8, 'The Code Breakers Split'),
    // ===================== THE PARK
    talk({ ch: 'The park', music: 'day', bg: 'park', cam: [800, 470, 1], mode: 'wide', fade: 0.6, at: 0.8, faces: { ren: 'grin', jack: 'neutral', mika: 'happy' },
      cast: [['ren', 380, 880, 0.75, { pose: 'cheer' }], ['mika', 760, 880, 0.72], ['jack', 1150, 880, 0.72, { facing: -1 }], ['bananas', 1150, 880 - 460 * 0.72 - 60, 0.32], ['tetra', 980, 380, 0.42]] }, [
      ['ren', 'Six gates down! And who led the charge every single time? Me. Team leader Ren.', 'grin'],
      ['jack', 'Team leader? Who said you were the leader?', 'surprised'],
      ['ren', 'Well, I was here first. And I do the Prism Burst. That\'s the leader-y bit.', 'grin'],
      ['jack', 'And who solved the locks? Number Sight did. Most of them, anyway.', 'angry'],
      ['mika', 'Boys. We\'re a team. Nobody is the leader.', 'worried'],
      ['bananas', 'Ook.', 'neutral'],
    ]),
    talk({ ch: 'The park', music: 'tension', mode: 'none', at: 0.4, faces: { tetra: 'alarm' }, sfx: [[0.2, 'beep'], [0.6, 'beep'], [1, 'beep']], back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.4); BG.park(c); c.restore(); c.fillStyle = 'rgba(120,10,40,.3)'; c.fillRect(0, 0, W, H);
      drawTetra(c, 800, 330, 1.4, TET(P));
      if (P.li >= 1) { rrect(c, 120, 520, 520, 150, 20); fillStroke(c, '#fff', 6); titleText(c, 'Lighthouse: 21 beeps', 380, 595, 46, INK, { stroke: '#fff' }); rrect(c, 960, 520, 520, 150, 20); fillStroke(c, '#fff', 6); titleText(c, 'Echo Caves: 15 beeps', 1220, 595, 46, INK, { stroke: '#fff' }); }
    } }, [
      ['tetra', 'Alert! Gate seven signal! And... another Gate seven signal?', 'alarm'],
      ['tetra', 'One from the old lighthouse, beeping 21 times. One from the Echo Caves, beeping 15 times.'],
      ['mika', 'Real gate signals always beep an ODD number of times. Remember Gate one? It beeped 3 times.'],
      { puzzle: { id: 'e8p1', title: 'Two signals', q: 'Real gate signals beep an odd number of times. The lighthouse beeps 21 times. The caves beep 15 times. Which could be a real gate?', options: ['only the lighthouse', 'only the caves', 'both of them', 'neither of them'], answer: 'both of them',
        hints: { 'only the lighthouse': '21 is odd, yes! But check 15 too.', 'only the caves': '15 is odd, yes! But what about 21?', 'neither of them': 'Odd numbers end in 1, 3, 5, 7 or 9. Look at the last digits.' } } },
      ['jack', 'Both are odd. Both COULD be real. But there\'s only one Gate seven.', 'sight'],
    ]),
    // the argument
    talk({ ch: 'The argument', bg: 'park', cam: [800, 470, 1.3], mode: 'two', cast: ['ren', 'jack'], at: 0.4, faces: { ren: 'angry', jack: 'angry' } }, [
      ['ren', 'It\'s the lighthouse. Baron loves high places. The observatory, the clock tower, the solar tower!', 'determined'],
      ['jack', 'It\'s the caves. 15 is closer to Gate one\'s signal. And Baron\'s lair is underground. It\'s logical.', 'sight'],
      ['ren', 'You think you\'re SO clever with your Number Sight.', 'angry'],
      ['jack', 'And you just run at things without thinking!', 'angry'],
      ['mika', 'Stop it, both of you! This is exactly what Baron would want!', 'worried'],
      ['ren', 'Fine! I\'ll check the lighthouse. On my own.', 'angry'],
      ['jack', 'Fine! Bananas and I will check the caves.', 'angry'],
      ['tetra', 'I will go with Ren. Someone needs to count his steps.', 'ok'],
      ['mika', 'And I\'ll go with Jack. But this is a bad idea. A really bad idea.', 'sad'],
    ]),
    act({ ch: 'The argument', music: 'mystery', dur: 5, sfx: [[0.4, 'swish']] }, (c, t, P) => {
      c.save(); c.beginPath(); c.rect(0, 0, 790, H); c.clip(); c.save(); cam(c, 1000, 470, 1.2); BG.lighthouse(c); c.restore();
      drawFig(c, CH.ren, lerp(150, 520, t / 5), 880, 0.6, F('ren', P, { pose: 'walk', face: 'angry' })); drawTetra(c, lerp(80, 450, t / 5), 470, 0.35, TET(P, { mood: 'low' })); c.restore();
      c.save(); c.beginPath(); c.rect(810, 0, 790, H); c.clip(); c.save(); cam(c, 800, 450, 1); BG.caves(c); c.restore();
      [['jack', 0], ['mika', 140]].forEach(([k, d]) => drawFig(c, CH[k], lerp(1450, 1100, t / 5) + d, 880, 0.6, F(k, P, { pose: 'walk', facing: -1, face: k === 'jack' ? 'angry' : 'sad' })));
      drawMonkey(c, lerp(1450, 1100, t / 5), 880 - 460 * 0.6 - 50, 0.26, { t: P.T, pose: 'sit', face: 'sad' }); c.restore();
      c.fillStyle = '#fff'; c.fillRect(790, 0, 20, H);
      caption(c, 'The Code Breakers split up', seg(t, 0.4, 0.9) - seg(t, 4.5, 5));
    }),
    // ===================== THE LIGHTHOUSE
    talk({ ch: 'The lighthouse', music: 'sunset', bg: 'lighthouse', cam: [1000, 470, 1.15], mode: 'wide', at: 0.6, faces: { ren: 'angry', tetra: 'low' },
      cast: [['ren', 700, 880, 0.72], ['tetra', 900, 420, 0.42]] }, [
      ['ren', 'Number Sight this, logical that. I don\'t need him anyway.', 'angry'],
      ['tetra', 'Ren. Jack is your friend. Friends can disagree and still be friends.', 'ok'],
      ['ren', '...I know. But he didn\'t have to say I run at things without thinking.', 'sad'],
      ['tetra', 'You did run at a giant crab. And a robot made of ice. And a monster made of sound.', 'happy'],
      ['ren', 'Okay, okay. Maybe a little bit.', 'grin'],
    ]),
    act({ ch: 'The lighthouse', music: 'mystery', dur: 5, sfx: [[0.5, 'step'], [1, 'step'], [1.5, 'step'], [2, 'step'], [2.5, 'step'], [3, 'step']] }, (c, t, P) => {
      c.fillStyle = '#2a2438'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 14; i++) { const a = i * 0.5 - P.T * 0.6, sx = 800 + Math.cos(a) * 380, sy = 820 - i * 60; c.save(); c.globalAlpha = 0.4 + 0.6 * (Math.sin(a) * 0.5 + 0.5); rrect(c, sx - 90, sy, 180, 30, 6); fillStroke(c, '#8a7a6a', 4); c.restore(); }
      drawFig(c, CH.ren, 800, 780, 0.55, F('ren', P, { pose: 'walk', face: 'determined' })); drawTetra(c, 960, 460, 0.3, TET(P));
      titleText(c, String(Math.min(99, Math.floor(t * 20))), 1350, 200, 120, '#ffd23f');
      caption(c, 'Up the spiral stairs', seg(t, 0.3, 0.7) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'The lighthouse', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.fillStyle = '#2a2438'; c.fillRect(0, 0, W, H); titleText(c, '99', 1350, 200, 120, '#ffd23f');
      castDraw(c, 'ren', P, 'bust', 560, 520, 0.6); drawTetra(c, 1150, 420, 0.5, TET(P));
    } }, [
      ['ren', 'Ninety-nine steps! An odd number. Odd, like a gate signal.', 'grin'],
      ['tetra', 'And odd like someone who counts stairs while he is in a huff.', 'happy'],
      ['ren', 'I\'m not in a huff. I\'m in a... mild huff.', 'grin'],
    ]),
    talk({ ch: 'The lighthouse', music: 'mystery', mode: 'none', at: 0.5, back: (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0, () => { bigLamp(c, 800, 420, 1, 0); fakeGate(c, 1250, 360, 0.5, P.T, 0); });
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P, { pose: P.li === 0 ? 'cheer' : undefined }));
      drawTetra(c, 600, 430, 0.35, TET(P));
    } }, [
      ['ren', 'HA! There it is! Gate seven! I was RIGHT!', 'grin'],
      ['tetra', 'Ren... the gate is not humming. Real gates hum.', 'ok'],
      ['ren', 'Maybe it\'s a quiet one.', 'grin', { sfx: 'powerdown' }],
      ['tetra', 'And the lights just went out.', 'alarm'],
    ]),
    talk({ ch: 'The lighthouse', music: 'battle', mode: 'none', at: 0.4, sfx: [[0.3, 'glitch'], [1, 'whoosh']], back: (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0.55, () => { bigLamp(c, 800, 420, 1, 0); fakeGate(c, 1250, 360, 0.5, P.T, 0); });
      const up = easeOut(seg(t, 0, 1.5)); drawShade(c, 1000, 900, 0.9 * up + 0.1, P.T);
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P, { pose: 'fight' }));
      drawTetra(c, 600, 430, 0.35, TET(P));
    } }, [
      ['shade', 'Hehehehe...'],
      ['ren', 'Who\'s there? Show yourself!', 'determined'],
      ['tetra', 'It is Shade! Baron\'s shadow creature! The gate was a trap!', 'alarm'],
      ['ren', 'Shadow, schmadow. PRISM BURST!', 'determined', { sfx: 'burst' }],
      ['tetra', 'Ren, it went straight through! You cannot punch a shadow!', 'alarm'],
    ]),
    talk({ ch: 'The lighthouse', mode: 'none', at: 0.5, faces: { tetra: 'happy' }, back: (c, t, P) => {
      c.fillStyle = '#1b2f6b'; c.fillRect(0, 0, W, H); speedLines(c, 800, 450, P.T, 'rgba(56,217,255,.12)', 40, 300);
      const lx = P.li >= 2 ? 200 + Math.sin(P.T) * 60 : 200;
      shadowDemo(c, lx, 440, 640, 620, 200, 1300, {});
      drawTetra(c, 1460, 140, 0.35, TET(P));
    } }, [
      ['tetra', 'Science mode, quickly! Light travels in straight lines. It cannot bend round corners.'],
      ['tetra', 'So when something solid gets in the way, the light behind it is blocked. That dark patch is a shadow.'],
      { puzzle: { id: 'e8p2', title: 'Making shadows', q: 'A shadow is made when an object blocks the...', options: ['light', 'sound', 'air', 'water'], answer: 'light',
        hints: { sound: 'Sound can go round corners. Shadows are about something else!', air: 'Air goes everywhere. A shadow is a dark patch...', water: 'There is no water here. What makes things bright?' } } },
      ['tetra', 'Light! And Shade is a creature made of shadow. It lives wherever light is blocked.', 'happy'],
      ['ren', 'Then I just need more light!', 'determined'],
    ]),
    talk({ ch: 'The lighthouse', music: 'tension', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#2a1a3a'; c.fillRect(0, 0, W, H);
      for (const px of [40, 820]) { rrect(c, px, 120, 740, 560, 24); fillStroke(c, '#3a2a5a', 6, '#fff'); }
      c.save(); c.beginPath(); c.rect(40, 120, 740, 560); c.clip(); sunStick(c, 410, 560, 1.45, P.T, { label: 'midday' }); c.restore();
      c.save(); c.beginPath(); c.rect(820, 120, 740, 560); c.clip(); sunStick(c, 1000, 560, 0.3, P.T, { label: 'sunset' }); c.restore();
      drawShade(c, 1450, 880, 0.35, P.T);
    } }, [
      ['shade', 'Hehehe. The sun is setting, little hero.'],
      ['tetra', 'Oh no. When the Sun is low in the sky, shadows get much longer. And Shade gets stronger!'],
      ['tetra', 'At midday, the Sun is high above us. What are the shadows like then?'],
      { puzzle: { id: 'e8p3', title: 'Shadow length', q: 'At midday the Sun is high in the sky. What are the shadows like?', options: ['the longest of the day', 'the shortest of the day', 'they turn blue', 'there are none at all'], answer: 'the shortest of the day',
        hints: { 'the longest of the day': 'Long shadows happen when the Sun is LOW, in the morning and evening.', 'they turn blue': 'Shadows are just dark patches. Look at the stick at midday.', 'there are none at all': 'There is still a little shadow, right under the stick!' } } },
      ['ren', 'The shortest! So Shade is weakest at midday. But it\'s nearly night-time!', 'worried', { act: P => P.flags.mid = 1 }],
    ]),
    act({ ch: 'The lighthouse', dur: 5, sfx: [[0.6, 'whoosh'], [2, 'slam']] }, (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0.6, () => bigLamp(c, 800, 420, 1, 0));
      const grow = easeOut(seg(t, 0.4, 2.4));
      drawShade(c, lerp(1000, 640, grow), 900, 0.9 + grow * 0.5, P.T);
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P, { pose: t > 2 ? 'fall' : 'fight', face: 'shock' }));
      if (t > 2) { c.save(); c.globalAlpha = 0.7; c.fillStyle = '#0a0812'; c.beginPath(); c.ellipse(420, 720, 170, 230, 0, 0, TAU); c.fill(); c.restore(); }
      caption(c, 'Shade wraps around Ren!', seg(t, 2, 2.4) - seg(t, 4.6, 5));
    }),
    talk({ ch: 'The lighthouse', mode: 'none', at: 0.5, back: (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0.5, () => bigLamp(c, 800, 420, 1, P.li >= 2 ? (Math.sin(P.T * 8) > 0 ? 1 : 0) : 0));
      drawShade(c, 640, 900, 1.3, P.T);
      c.save(); c.globalAlpha = 0.7; c.fillStyle = '#0a0812'; c.beginPath(); c.ellipse(420, 720, 170, 230, 0, 0, TAU); c.fill(); c.restore();
      castDraw(c, 'ren', P, 'bust', 330, 560, 0.45); drawTetra(c, 1100, 300, 0.4, TET(P));
    } }, [
      ['ren', 'I can\'t move! Tetra, call the others!', 'shock'],
      ['tetra', 'Shade is blocking my signal! I cannot call anyone!', 'alarm'],
      ['ren', 'The lamp! Tetra, flash the big lighthouse lamp. In elevens. Eleven flashes, then twenty-two, then thirty-three.', 'determined'],
      ['tetra', 'Elevens? Why elevens?', 'ok'],
      ['ren', 'Because only one person in the whole city would understand it.', 'sad'],
    ]),
    talk({ ch: 'The lighthouse', music: 'tension', bg: 'lair', cam: [800, 420, 1.1], mode: 'none', at: 0.5, sfx: [[0.3, 'glitch']],
      back: (c, t, P) => {
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H);
        for (const [sx, nm] of [[980, 'lighthouse'], [1250, 'caves']]) { rrect(c, sx - 120, 160, 240, 180, 14); fillStroke(c, '#1a1420', 6, '#a23bff'); titleText(c, nm, sx, 250, 40, '#ff4fd8'); }
        castDraw(c, 'baron', P, 'fig', 520, 900, 0.8);
      } }, [
      ['baron', 'Look at them. One little team, split right down the middle.'],
      ['baron', 'Two halves of a team are not two teams. They are just two halves.', 'laugh'],
      ['glitch', 'Bzzt bzzt bzzt!'],
      ['baron', 'Yes, yes. Very clever of me. You may stop clapping.'],
    ]),
    // ===================== THE CAVES
    act({ ch: 'The caves', music: 'mystery', dur: 4.5, fade: 0.6, sfx: [[1, 'step'], [2, 'step']] }, (c, t, P) => {
      caveShot(c, P, [800, lerp(380, 450, ease(t / 4.5)), 1.15]);
      lightCone(c, 300, 600, -0.2 + Math.sin(P.T) * 0.2, 900, 0.3);
      caption(c, 'Meanwhile, in the Echo Caves', seg(t, 0.5, 1) - seg(t, 4, 4.5));
    }),
    talk({ ch: 'The caves', mode: 'none', at: 0.5, faces: { jack: 'sight' }, back: (c, t, P) => {
      caveShot(c, P, [800, 450, 1], 0.2);
      drawMonkey(c, 300, 780, 0.5, { t: P.T, pose: 'sit', face: P.li === 0 ? 'happy' : 'surprised' });
      const k = (P.T * 0.5) % 1, out = k < 0.5, d = out ? k * 2 : 2 - k * 2;
      c.save(); c.strokeStyle = out ? '#ffd23f' : '#38d9ff'; c.lineWidth = 8; c.globalAlpha = 0.8; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(360 + d * 1000, 600, 40 + i * 30, -0.6, 0.6); c.stroke(); } c.restore();
      c.fillStyle = '#4a3a58'; c.fillRect(1420, 200, 80, 600);
      if (P.li >= 1) titleText(c, 'sound bounces back: an echo!', 800, 180, 54, '#ffd23f');
    } }, [
      ['bananas', 'OOK!', 'happy'],
      ['jack', 'Ook... ook... ook... The cave is shouting back! That\'s an echo.', 'sight'],
      ['mika', 'Sound travels out, hits the hard rock wall, and bounces back to your ears. Like a ball bouncing off a wall.'],
      ['jack', 'The echo took two seconds. So the sound took one second to get there, and one second to come back.', 'sight'],
      ['bananas', 'Ook ook ook ook!', 'laugh'],
      ['mika', 'Bananas, please stop talking to yourself.', 'grin'],
    ]),
    talk({ ch: 'The caves', bg: 'caves', cam: [800, 520, 1.3], mode: 'two', cast: ['mika', 'jack'], at: 0.4, faces: { mika: 'neutral', jack: 'sad' } }, [
      ['mika', 'You know, you and Ren are more alike than you think.'],
      ['jack', 'Us? He runs at everything. I count everything first.', 'surprised'],
      ['mika', 'And you both care so much about getting it right that you forget to listen to each other.', 'happy'],
      ['jack', '...He really does count everything too. He counted the Glitchlings on the solar tower before they even landed.', 'sad'],
    ]),
    talk({ ch: 'The caves', mode: 'none', at: 0.5, back: (c, t, P) => {
      caveShot(c, P, [800, 450, 1], 0.2);
      rrect(c, 520, 120, 560, 460, 20); fillStroke(c, '#3a3048', 8, '#7affdc');
      [38, 46, 57, 64].forEach((n, i) => { rrect(c, 560 + (i % 2) * 260, 160 + Math.floor(i / 2) * 200, 220, 160, 16); fillStroke(c, P.flags.odd && n === 57 ? '#ffd23f' : '#fff', 6); titleText(c, String(n), 670 + (i % 2) * 260, 240 + Math.floor(i / 2) * 200, 80, INK, { stroke: '#fff' }); });
      drawFig(c, CH.jack, 300, 880, 0.6, F('jack', P, { pose: 'point' })); drawFig(c, CH.mika, 1300, 880, 0.6, F('mika', P, { facing: -1 }));
      drawMonkey(c, 1420, 700, 0.3, { t: P.T, pose: 'sit', face: 'neutral' });
    } }, [
      ['mika', 'A stone door. And four numbers carved into it. It says: press the only odd one.'],
      ['jack', 'Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9. Easy.', 'sight'],
      { puzzle: { id: 'e8p4', title: 'Odd one out', q: 'Which of these numbers is odd?', options: [38, 46, 57, 64], answer: 57,
        hints: { 38: '38 ends in 8. That is even.', 46: '46 ends in 6. That is even.', 64: '64 ends in 4. That is even.' } } },
      ['jack', 'Fifty-seven! It ends in a seven.', 'grin', { act: P => P.flags.odd = 1, sfx: 'door' }],
      ['mika', 'You\'d be quicker at this if Ren were here to argue with.', 'grin'],
      ['jack', '...Yeah. Maybe.', 'sad'],
    ]),
    talk({ ch: 'The caves', mode: 'none', at: 0.5, back: (c, t, P) => {
      caveShot(c, P, [800, 450, 1], 0.25, () => cavePaths(c, 350, 600, P.T, { pick: P.flags.path ? 3 : -1 }));
      rrect(c, 300, 40, 1000, 160, 20); fillStroke(c, 'rgba(20,16,30,.9)', 5, '#7affdc');
      c.font = `600 36px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textAlign = 'center';
      c.fillText('The true path is not red or blue,', 800, 105); c.fillText('and it is not next to the blue one.', 800, 155);
    } }, [
      ['mika', 'Four tunnels. And a riddle on the wall.'],
      ['jack', 'Logic time. Cross out the ones it can\'t be, and see what\'s left.', 'sight'],
      { puzzle: { id: 'e8p5', title: 'Tunnel riddle', q: 'The true path is not red or blue, and it is not next to the blue one. Which tunnel is it?', show: 'red | blue | green | yellow', options: ['red', 'blue', 'green', 'yellow'], answer: 'yellow',
        hints: { red: 'The riddle says it is NOT red.', blue: 'The riddle says it is NOT blue.', green: 'Green is right next to blue. Cross it out!' } } },
      ['jack', 'Yellow! Not red, not blue, and green is next to blue. Only yellow is left.', 'grin', { act: P => P.flags.path = 1 }],
      ['bananas', 'Ook!', 'happy'],
    ]),
    talk({ ch: 'The caves', mode: 'none', at: 0.5, back: (c, t, P) => {
      caveShot(c, P, [800, 450, 1.1], 0.2, () => fakeGate(c, 800, 380, 0.6, P.T, P.li >= 1 ? 1 : 0));
      drawFig(c, CH.jack, 300, 880, 0.6, F('jack', P)); drawFig(c, CH.mika, 1300, 880, 0.6, F('mika', P, { facing: -1 }));
      drawMonkey(c, 1050, 820, 0.35, { t: P.T, pose: 'sit', face: 'surprised' });
    } }, [
      ['jack', 'There! Gate seven!', 'happy'],
      ['bananas', 'Ook ook!', 'laugh', { sfx: 'swish' }],
      ['mika', 'Bananas just peeled the corner off. It\'s made of CARDBOARD.', 'shock'],
      ['jack', 'A fake. Which means the lighthouse is probably a fake too. Baron didn\'t want us to find a gate.', 'worried'],
      ['jack', 'He wanted us to split up. And Ren is on his own.', 'sad'],
    ]),
    talk({ ch: 'The caves', music: 'tension', mode: 'none', at: 0.5, back: (c, t, P) => {
      caveShot(c, P, [800, 450, 1], 0.4);
      c.fillStyle = '#2a2050'; poly(c, [[1060, 80], [1150, 130], [1110, 200], [1220, 260], [1170, 330], [1250, 420], [1120, 380], [1080, 290], [1010, 230], [1060, 160]]); c.fill(); c.strokeStyle = '#4a3a68'; c.lineWidth = 6; c.stroke();
      const fl = Math.sin(P.T * 6) > 0; if (fl) { const g = c.createRadialGradient(1150, 260, 6, 1150, 260, 160); g.addColorStop(0, 'rgba(255,246,200,.9)'); g.addColorStop(1, 'rgba(255,246,200,0)'); c.fillStyle = g; c.beginPath(); c.arc(1150, 260, 160, 0, TAU); c.fill(); }
      const seq = ['11', '22', '33', P.flags.sos ? '44' : '?'];
      seq.forEach((n, i) => { rrect(c, 150 + i * 190, 520, 160, 120, 16); fillStroke(c, i === 3 ? '#ffd23f' : '#fff', 6); titleText(c, n, 230 + i * 190, 580, 70, INK, { stroke: '#fff' }); });
    } }, [
      ['mika', 'Look, through the crack in the cave! The lighthouse lamp is flashing!'],
      ['jack', 'Eleven flashes. Then twenty-two. Then thirty-three...', 'sight'],
      { puzzle: { id: 'e8p6', title: 'Flash code', q: 'The lighthouse flashes 11, then 22, then 33 times. How many flashes come next?', show: '11, 22, 33, ?', options: [34, 39, 43, 44], answer: 44,
        hints: { 34: 'It is not going up by 1. How much is the jump from 11 to 22?', 39: 'The jump each time is 11.', 43: 'So close! 33 + 11 = ?' } } },
      ['jack', 'Forty-four! It\'s the eleven times table. MY lucky number. It\'s a message, from Ren!', 'determined', { act: P => P.flags.sos = 1 }],
      ['mika', 'He\'s in trouble. And he knew you\'d understand.', 'worried'],
      ['jack', 'Come on. We\'re going to the lighthouse. NOW.', 'determined'],
    ]),
    act({ ch: 'To the rescue', music: 'theme', dur: 5 }, (c, t, P) => {
      c.save(); cam(c, lerp(800, 1000, t / 5), 470, 1.1); BG.lighthouse(c); c.restore();
      const run = lerp(-200, 700, seg(t, 0, 5));
      [['jack', 0], ['mika', -150]].forEach(([k, d]) => drawFig(c, CH[k], run + d, 890, 0.62, F(k, P, { pose: 'run', face: 'determined' })));
      drawMonkey(c, run + 160, 860 + Math.sin(P.T * 12) * 10, 0.32, { t: P.T, pose: 'leap', face: 'determined' });
      caption(c, 'Jack runs to the lighthouse', seg(t, 0.4, 0.9) - seg(t, 4.5, 5));
    }),
    // ===================== TOGETHER
    talk({ ch: 'Together', music: 'battle', mode: 'none', at: 0.5, back: (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0.5, () => bigLamp(c, 800, 420, 1, 0));
      drawShade(c, 760, 900, 1.3, P.T);
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P, { pose: 'fall' }));
      c.save(); c.globalAlpha = 0.55; c.fillStyle = '#0a0812'; c.beginPath(); c.ellipse(420, 720, 170, 230, 0, 0, TAU); c.fill(); c.restore();
      drawFig(c, CH.jack, 1250, 880, 0.6, F('jack', P, { facing: -1, pose: 'point' })); drawFig(c, CH.mika, 1420, 880, 0.6, F('mika', P, { facing: -1 }));
      drawTetra(c, 1100, 300, 0.4, TET(P));
    } }, [
      ['jack', 'Ren! Let him go, you big smudge!', 'angry'],
      ['ren', 'Jack! You came! You got my message!', 'shock'],
      ['jack', 'Eleven, twenty-two, thirty-three. Of course I got it.', 'determined'],
      ['shade', 'Hehehe. More children for my collection.'],
      ['jack', 'Shade can only live where light is blocked. So how do we get rid of a shadow completely?', 'sight'],
      { puzzle: { id: 'e8p7', title: 'No more shadow', q: 'How can you make a shadow disappear completely?', options: ['shine light from every side', 'turn off all the lights', 'stand very still', 'shout at it'], answer: 'shine light from every side',
        hints: { 'turn off all the lights': 'In the dark, EVERYTHING is shadow. Shade would love that!', 'stand very still': 'Shadows stay put when you stand still. They don\'t go away.', 'shout at it': 'Shade isn\'t scared of noise. What are shadows made by?' } } },
      ['jack', 'Light from every side! Then there\'s nowhere for a shadow to hide. Everybody, light up!', 'determined'],
    ]),
    act({ ch: 'Together', dur: 6.5, sfx: [[0.4, 'powerup'], [1.2, 'zap'], [2, 'burst'], [3, 'sparkle'], [4.4, 'powerdown']] }, (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0.5 * (1 - seg(t, 2.6, 3.6)), () => bigLamp(c, 800, 420, 1, seg(t, 2.6, 3)));
      const k1 = seg(t, 0.4, 1), k2 = seg(t, 1.2, 1.8), k3 = seg(t, 2, 2.6);
      lightCone(c, 1420, 700, Math.PI + 0.1, 800, 0.25, 'rgba(255,240,170,', k1);
      lightCone(c, 1100, 300, Math.PI * 0.75, 700, 0.25, 'rgba(56,217,255,', k2);
      lightCone(c, 420, 640, -0.1, 700, 0.3, 'rgba(255,120,220,', k3);
      const fade = 1 - seg(t, 3, 4.6);
      drawShade(c, 760, 900, 1.3 * (0.4 + 0.6 * fade), P.T, { fade, scared: t > 2.6 });
      if (fade > 0.2) { c.save(); c.globalAlpha = 0.7 * fade; c.fillStyle = '#0a0812'; c.beginPath(); c.ellipse(420, 720, 170, 230, 0, 0, TAU); c.fill(); c.restore(); }
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P, { pose: t > 2 ? 'blast' : 'fight', face: 'determined' }));
      drawFig(c, CH.mika, 1420, 880, 0.6, F('mika', P, { facing: -1, pose: 'point', face: 'determined' }));
      drawFig(c, CH.jack, 1250, 880, 0.6, F('jack', P, { facing: -1, pose: 'cheer', face: 'determined' }));
      drawTorch(c, 1360, 700, 0.8, Math.PI);
      drawTetra(c, 1100, 300, 0.4, TET(P, { mood: 'alarm' }));
      if (t > 4.6) flash(c, Math.max(0, 0.7 - (t - 4.6)));
      caption(c, 'Light from every side!', seg(t, 2.6, 3) - seg(t, 4.2, 4.6));
      caption(c, 'Shade disappears!', seg(t, 4.8, 5.1) - seg(t, 6.2, 6.5));
    }),
    talk({ ch: 'Together', music: 'day', mode: 'none', at: 0.4, back: (c, t, P) => {
      lampShot(c, P, [800, 450, 1], 0, () => bigLamp(c, 800, 420, 1, 1));
      const hop = Math.abs(Math.sin(P.T * 4)) * 40, bx = 900 + ((P.T * 60) % 500);
      c.fillStyle = '#0a0812'; c.beginPath(); c.ellipse(bx, 840 - hop, 40, 30, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(bx - 10, 790 - hop, 10, 34, -0.2, 0, TAU); c.ellipse(bx + 14, 790 - hop, 10, 34, 0.2, 0, TAU); c.fill();
      drawFig(c, CH.ren, 420, 880, 0.62, F('ren', P)); drawFig(c, CH.jack, 620, 880, 0.6, F('jack', P, { facing: -1 })); drawFig(c, CH.mika, 260, 880, 0.6, F('mika', P));
    } }, [
      ['mika', 'Look! All that\'s left of Shade is a teeny tiny shadow bunny!', 'laugh'],
      ['ren', 'Aww. It\'s actually quite cute when it\'s not trying to eat me.', 'grin'],
      ['tetra', 'It is hopping out of the window. Goodbye, small shadow.', 'happy'],
    ]),
    talk({ ch: 'Together', music: 'sunset', bg: 'lighthouse', cam: [900, 520, 1.35], mode: 'two', cast: ['ren', 'jack'], at: 0.6, faces: { ren: 'sad', jack: 'sad' } }, [
      ['ren', 'Jack... I\'m sorry. You were right. I did run at it without thinking.', 'sad'],
      ['jack', 'And I\'m sorry too. I wasn\'t right either. The caves were a trap as well.', 'sad'],
      ['ren', 'So we were BOTH wrong?', 'surprised'],
      ['jack', 'Both wrong. Both odd. Odd plus odd makes even. So now we\'re even.', 'grin'],
      ['ren', 'That is the nerdiest way to say sorry I have ever heard.', 'laugh'],
      ['ren', 'No more team leader. Just a team.', 'happy'],
      ['jack', 'Just a team. And you can still do the leader-y Prism Burst bit.', 'happy'],
      ['mika', 'New Code Breaker rule number one: we NEVER split up again.', 'determined'],
      ['ren', 'Never!', 'determined'],
      ['jack', 'Never ever. Not even an odd number of times.', 'grin'],
    ]),
    talk({ ch: 'Together', music: 'mystery', bg: 'lighthouse', cam: [900, 470, 1], mode: 'wide', at: 0.6, faces: { ren: 'surprised', mika: 'surprised', jack: 'sight' },
      cast: [['ren', 560, 880, 0.7], ['jack', 760, 880, 0.7], ['mika', 360, 880, 0.68], ['bananas', 760, 880 - 460 * 0.7 - 60, 0.3], ['tetra', 420, 380, 0.4]],
      under: (c, t, P) => { c.save(); c.globalAlpha = 0.45 + Math.sin(P.T * 2) * 0.15; skyIsland(c, 420, 240, 0.55); c.restore(); } }, [
      ['tetra', 'Look up! Above the clouds. Can you see it?'],
      ['mika', 'It\'s the Sky Library! It\'s glowing! It was never there before!', 'surprised'],
      ['tetra', 'The real Gate seven is up there. My memory says the Library comes down to the sea once every hundred years.'],
      ['jack', 'And let me guess. That\'s tomorrow night.', 'sight'],
      ['tetra', 'Tomorrow night.', 'ok'],
    ]),
    // stinger
    talk({ ch: 'Together', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.4, 'glitch']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.9; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'Together again. How sweet. It doesn\'t matter.'],
      ['baron', 'Tomorrow night, the Sky Library comes down to meet me. And once I take the Zero Crystal, the Vault will open.'],
      ['baron', 'And then the world will finally be quiet.'],
    ]),
    nextTime(9, 'The Seventh Gate (part 1)', (c, t, P) => { c.save(); c.globalAlpha = 0.9; skyIsland(c, 1250, 480, 0.6); c.restore(); }),
  ],
};
