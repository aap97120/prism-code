'use strict';
// Prism Code, Episode 2: The New Code Breaker.
const G2 = [[1000, 600], [1150, 480], [1300, 640], [1120, 760], [1420, 470]];
function boardText(c, lines, x = 970, y = 250, size = 64, col = '#2a3d82') {
  c.save(); c.font = `${size}px ${FONT_TITLE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col;
  lines.forEach((l, i) => c.fillText(l, x, y + i * size * 1.25)); c.restore();
}
function backpack(c, x, y, s, t, wiggle) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(wiggle ? Math.sin(t * 18) * 0.08 : 0);
  rrect(c, -70, -90, 140, 180, 30); fillStroke(c, '#ff924c', 5);
  rrect(c, -50, 10, 100, 60, 14); fillStroke(c, '#e0762f', 4);
  c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-60, -60); c.lineTo(60, -60); c.stroke();
  c.restore();
}

const EP2 = {
  id: 'ep2', num: 2, title: 'The New Code Breaker',
  blurb: 'A new kid called Jack arrives at school with a cheeky monkey and a secret power: Number Sight. When the Clockwork Market loses all its prices, can Ren learn to work with him?',
  next: { num: 3, title: 'The Frozen Fountain' },
  shots: [
    // ===================== PREVIOUSLY
    Object.assign(talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6 }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'One night, every number in Aurora Bay vanished.'],
    ]), { draw(c, t, P) { c.save(); cam(c, 640, -420, 1.2); BG.night(c); towerClock(c, 430, -660, 40, t, true); digits(c, P.T, 9, 50, (i, ph, sp) => { const d = (P.T * 0.15 * sp + ph) % 1; return { x: 430 + Math.cos(ph * TAU) * d * 600, y: -660 + Math.sin(ph * TAU) * d * 300 + d * 200, a: 1 - d }; }); c.restore(); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 0, W, H); } }),
    talk({ ch: 'Previously', at: 0.3, mode: 'none', back: (c, t, P) => {
      c.save(); cam(c, 800, 450, lerp(1.1, 1, Math.min(1, t / 10))); BG.dome(c); c.restore();
      c.save(); c.globalAlpha = 0.35; RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 26; c.beginPath(); c.arc(800, 900, 760 - i * 26, Math.PI, TAU); c.stroke(); }); c.restore();
      drawGateDoor(c, 800, 430, 0.8, { t: P.T, num: 1, sealed: true });
      c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, 0, W, H);
    } }, [
      ['narrator', 'Ren, Mika and Tetra cracked the codes, beat the Glitchlings with a burst of rainbow light...'],
      ['narrator', '...and sealed the first Number Gate. But Baron Zero said that was only the beginning.'],
    ]),
    // ===================== COLD OPEN: THE LAIR
    talk({ ch: 'Cold open', music: 'tension', bg: 'lair', cam: t => [800, 470, lerp(1, 1.08, t / 20)], mode: 'wide', fade: 0.8, at: 1,
      cast: [['baron', 800, 860, 0.75]],
      over: (c, t, P) => { [[330, 760], [520, 800], [1080, 800], [1270, 760]].forEach((g, i) => drawGlitchling(c, g[0], g[1], 0.6, P.T, 20 + i)); } }, [
      ['baron', 'Those meddling children sealed my first gate.'],
      ['baron', 'No matter. The Zero Vault is locked by SEVEN Number Gates.'],
      ['baron', 'Open them all, and every number in the world will be mine. Forever.'],
      ['glitch', 'Bzzzt! Zzzt zzzt?'],
      ['baron', 'Yes, yes. Gate number two. It is hidden under the Clockwork Market.'],
    ]),
    talk({ ch: 'Cold open', mode: 'none', at: 0.3, back: (c, t, P) => { c.fillStyle = '#0a0518'; c.fillRect(0, 0, W, H); speedLines(c, 800, 400, P.T, 'rgba(180,92,255,.3)', 50, 300); castDraw(c, 'baron', P, 'bust', 800, 400, 1, { glitch: 0.1 }); } }, [
      ['baron', 'And this time, there is nobody clever enough to stop me.'],
      ['baron', 'Nobody at ALL. Ha ha ha ha!', 'laugh', { sfx: 'glitch' }],
    ]),
    act({ ch: 'Cold open', dur: 4.5, sfx: [[0.3, 'rumble']] }, (c, t, P) => {
      c.save(); cam(c, 800, 420, lerp(1.25, 1, ease(t / 4.5))); BG.tower(c, P.T); c.restore();
      drawGateDoor(c, 800, 420, 0.9, { t: P.T, num: 2 });
      caption(c, 'Gate 2: under the Clockwork Market', seg(t, 0.8, 1.4) - seg(t, 3.8, 4.4));
      flash(c, seg(t, 3.9, 4.5), '#000');
    }),
    // ===================== OPENING
    ...opening(2, 'The New Code Breaker'),
    // ===================== THE NEW KID
    talk({ ch: 'The new kid', music: 'day', bg: 'class', cam: [800, 420, 1.1], mode: 'two', cast: ['ren', 'mika'], fade: 0.6, at: 0.8,
      under: c => boardText(c, ['Good morning!', 'Warm-up after register'], 970, 260, 56) }, [
      ['teacher', 'Good morning, class! Today we have a new student joining us.'],
      ['ren', 'A new kid? In the middle of term?', 'surprised'],
      ['mika', 'Shh, Ren! Be nice. Remember how scary your first day was?', 'worried'],
      ['ren', 'I wasn\'t scared. I was... counting the ceiling tiles. There are 144, by the way.', 'grin'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', mode: 'none', at: 1.8, faces: { jack: 'happy' },
      under: c => boardText(c, ['Good morning!', 'Warm-up after register'], 970, 260, 56),
      over: (c, t, P) => {
        const k = easeOut(Math.min(1, t / 1.8)), x = lerp(1700, 760, k);
        backpack(c, x + 90, 640, 0.55, P.T, t > 3);
        castDraw(c, 'jack', P, 'fig', x, 880, 0.9, { pose: t < 1.8 ? 'walk' : P.li === 0 ? 'wave' : 'stand', facing: -1 });
      } }, [
      ['jack', 'Hi everyone! I\'m Jack. I just moved to Aurora Bay.'],
      ['jack', 'I like maths, puzzles, and the number 11. It\'s my lucky number.'],
      ['teacher', 'Lovely to meet you, Jack. Why is 11 your lucky number?'],
      ['jack', 'I was born on the 11th. I live at number 11. And it looks like two friends standing side by side.'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', cam: [1000, 380, 1.35], mode: 'one', cast: ['ren', 'mika'], at: 0.3 }, [
      ['ren', 'Two friends standing side by side. Very funny.', 'neutral'],
      ['mika', 'I think he seems nice. And his backpack is... wiggling?', 'surprised'],
    ]),
    // whiteboard puzzle
    talk({ ch: 'The new kid', bg: 'class', cam: [970, 330, 1.6], mode: 'none', at: 0.5, faces: { jack: 'happy' },
      under: (c, t, P) => boardText(c, P.flags.p1 ? ['11 × 32 = 352'] : ['11 × 32 = ?'], 970, 300, 84),
      over: (c, t, P) => { const k = lastOnscreen(P, ['jack']); castDraw(c, 'jack', P, 'bust', 1320, 560, 0.75, { flip: 1, look: -0.7 }); } }, [
      ['teacher', 'Jack, would you like to try today\'s warm-up on the board?'],
      ['jack', 'Sure! Watch this. It\'s my eleven trick.', 'sight'],
      ['jack', 'To times a two-digit number by 11, you split its two digits apart...'],
      ['jack', '...then you add the two digits together, and put the answer in the middle.'],
      { puzzle: { id: 'e2p1', title: 'The eleven trick', q: 'Use Jack\'s trick. What is 11 × 32?', show: 'Split 3 _ 2, then put 3 + 2 in the middle', options: [332, 342, 352, 362], answer: 352,
        hints: { 332: 'Close! The middle digit is 3 + 2, not 3.', 342: 'Nearly. What is 3 + 2?', 362: 'Hmm, 3 + 2 makes 5, not 6.' } } },
      ['jack', '352! Three, then three plus two makes five, then two.', 'grin', { act: P => P.flags.p1 = 1 }],
      ['teacher', 'Wonderful, Jack! Class, that trick works every time... as long as the two digits add up to less than ten.'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', cam: [700, 420, 1.3], mode: 'one', cast: ['ren'], at: 0.3, faces: { ren: 'surprised' },
      under: c => boardText(c, ['11 × 32 = 352'], 970, 300, 84) }, [
      ['ren', 'Okay... that was actually pretty cool.'],
      ['ren', 'Not that I\'m impressed or anything.', 'neutral'],
    ]),
    // monkey escapes
    act({ ch: 'The new kid', dur: 3.2, sfx: [[0.3, 'pop'], [0.8, 'ook'], [1.4, 'whoosh']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.1); BG.class(c); c.restore();
      const out = seg(t, 0.6, 2.4);
      backpack(c, 1050, 700, 1.1, P.T, t < 0.6);
      if (t > 0.6) drawMonkey(c, lerp(1050, 350, out), lerp(650, 700, out) - Math.sin(out * Math.PI) * 420, 0.9, { t: P.T, pose: 'leap', face: 'happy', flip: 1 });
    }),
    talk({ ch: 'The new kid', bg: 'class', mode: 'wide', at: 0.3, faces: { mika: 'shock', jack: 'worried', bananas: 'happy' },
      cast: [['mika', 420, 900, 0.85], ['jack', 1180, 900, 0.85, { facing: -1 }], ['bananas', 800, 640, 0.8, t => ({ pose: 'wave' })]] }, [
      ['bananas', 'Ook ook! Eee eee!'],
      ['mika', 'Is that... a MONKEY?'],
      ['jack', 'Bananas! I told you to stay in the bag!'],
      ['bananas', 'Eee!', 'cheeky'],
    ]),
    act({ ch: 'The new kid', dur: 6.5, sfx: [[0.2, 'ook'], [1.4, 'whoosh'], [2.6, 'ook'], [3.6, 'clank'], [4.8, 'whoosh']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.05); BG.class(c); c.restore();
      const r = rng(77);
      for (let i = 0; i < 14; i++) { const ph = (t * 0.4 + r()) % 1; c.save(); c.translate(r() * W, lerp(-60, 900, ph)); c.rotate(t * (r() - 0.5) * 6); c.fillStyle = '#fff'; c.fillRect(-30, -40, 60, 80); c.strokeStyle = '#9cb6e0'; c.lineWidth = 2; for (let k = -20; k < 40; k += 12) { c.beginPath(); c.moveTo(-22, k); c.lineTo(22, k); c.stroke(); } c.restore(); }
      const hops = [[300, 760], [700, 300], [1150, 600], [1450, 250], [900, 720], [400, 350]];
      const k = Math.min(hops.length - 2, Math.floor(t / 1.1)), u = (t / 1.1) - k, a = hops[k], b = hops[k + 1];
      drawMonkey(c, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 220, 0.7, { t: P.T, pose: 'leap', face: 'happy', flip: b[0] < a[0] });
      drawFig(c, CH.ren, lerp(1500, 200, t / 6.5), 900, 0.75, F('ren', P, { pose: 'run', face: 'determined', facing: -1 }));
      caption(c, 'Chaos!', seg(t, 0.2, 0.6));
    }),
    talk({ ch: 'The new kid', bg: 'class', mode: 'two', cast: ['ren', 'jack'], at: 0.2, faces: { ren: 'worried', jack: 'worried' } }, [
      ['teacher', 'Somebody please catch that monkey!'],
      ['ren', 'I\'ve got him! I\'ve got... nope. I have not got him.'],
      ['jack', 'He\'s too fast! Bananas, come down!'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', mode: 'wide', at: 0.5, faces: { tetra: 'alarm', bananas: 'happy' }, sfx: [[0.2, 'beep']],
      cast: [['ren', 380, 900, 0.8], ['jack', 1220, 900, 0.8, { facing: -1 }], ['tetra', 800, 430, 0.7], ['bananas', 800, 300, 0.55]] }, [
      ['tetra', 'Beep! Warning! Unknown furry creature detected... on my head.'],
      ['bananas', 'Ook!'],
      ['jack', 'He likes you! Bananas only sits on people he trusts.', 'happy'],
      ['tetra', 'I am not a people. I am a tetrahedron. But... thank you, furry creature.', 'happy'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', mode: 'two', cast: ['mika', 'jack'], at: 0.3, faces: { mika: 'neutral', jack: 'grin' } }, [
      ['mika', 'So you\'re the new kid, with a pet monkey, who knows number tricks.'],
      ['jack', 'Yep. And I can do one more thing.'],
      ['ren', 'What thing?', 'neutral'],
      ['jack', 'I call it Number Sight. I can see the maths hidden in everything.', 'sight'],
    ]),
    talk({ ch: 'The new kid', bg: 'class', mode: 'one', cast: ['ren', 'jack'], cam: [900, 400, 1.2], at: 0.3, faces: { ren: 'neutral' },
      back: (c, t, P) => { if (P.speaker() === 'jack' && P.li >= 1) sightOverlay(c, P.T, 0.5); } }, [
      ['ren', 'Number Sight? Prove it.'],
      ['jack', 'The bell will ring in three... two... one...', 'sight'],
      ['ren', 'How did you DO that?', 'shock', { sfx: 'bell' }],
      ['jack', 'The clock said 10:29 and 57 seconds. I just counted!', 'laugh'],
    ]),
    // break time: why 11 is special
    talk({ ch: 'Break time', bg: 'class', cam: [800, 430, 1.05], mode: 'two', cast: ['jack', 'mika'], fade: 0.5, at: 0.5, faces: { jack: 'happy', mika: 'happy' } }, [
      ['mika', 'Okay, Jack. Tell me more about 11. What makes it so special?'],
      ['jack', 'Lots of things! 11 is a prime number. Only 1 and 11 go into it.'],
      ['jack', 'And it\'s a palindrome. It reads the same forwards and backwards.'],
      ['mika', 'Like the word "level"! Or "racecar"!'],
      ['jack', 'Exactly! And a football team has 11 players. And Apollo 11 landed on the Moon!'],
      ['mika', 'Okay, okay! 11 is pretty great.', 'laugh'],
    ]),
    talk({ ch: 'Break time', bg: 'class', mode: 'one', cast: ['ren', 'tetra'], cam: [600, 400, 1.2], at: 0.3, faces: { ren: 'neutral' } }, [
      ['ren', 'Tetra, do you think the new kid is... better than me at maths?'],
      ['tetra', 'Calculating... Ren is excellent at counting. Jack is excellent at tricks.'],
      ['tetra', 'My conclusion: you are both excellent. Different kinds of excellent.', 'happy'],
      ['ren', 'Hmm. Different kinds of excellent.', 'grin'],
    ]),
    // ceiling tile contest
    talk({ ch: 'Break time', bg: 'class', mode: 'two', cast: ['ren', 'jack'], cam: [800, 420, 1.05], at: 0.4, faces: { ren: 'determined', jack: 'happy' } }, [
      ['ren', 'Okay, new kid. Counting contest. How many ceiling tiles are there?', 'determined'],
      ['jack', 'You already told everyone. 144.'],
      ['ren', 'Yes, but it took me all of last term to count them one by one.', 'grin'],
      ['jack', 'I didn\'t count them one by one. I counted one row, and then the number of rows.', 'sight'],
    ]),
    talk({ ch: 'Break time', mode: 'none', at: 0.5, faces: { jack: 'happy' },
      back: (c, t, P) => {
        c.fillStyle = '#f7f1e2'; c.fillRect(0, 0, W, H);
        const n = 12, sz = 46, x0 = 820 - n * sz / 2, y0 = 110, lit = P.flags.tiles ? 144 : Math.min(144, Math.floor(t * 30));
        for (let r = 0; r < n; r++) for (let q = 0; q < n; q++) {
          const k = r * n + q; c.fillStyle = k < lit ? (r % 2 ? '#bfe6ff' : '#d8f1ff') : '#fffdf6';
          c.fillRect(x0 + q * sz, y0 + r * sz, sz - 4, sz - 4);
        }
        c.strokeStyle = '#c9bfa6'; c.lineWidth = 3; c.strokeRect(x0 - 4, y0 - 4, n * sz + 4, n * sz + 4);
        titleText(c, '12 rows', x0 - 150, y0 + 270, 64, '#2f6fe0');
        titleText(c, '12 in a row', 820, y0 - 50, 64, '#2f6fe0');
        if (P.flags.tiles) titleText(c, '12 × 12 = 144', 1340, 380, 72, '#ff7a1a', { skew: -0.1 });
      } }, [
      ['jack', 'There are 12 tiles in a row. And there are 12 rows.'],
      { puzzle: { id: 'e2p6', title: 'The ceiling tiles', q: 'The ceiling has 12 rows with 12 tiles in each row. How many tiles is that?', show: '12 × 12 = ?', options: [124, 132, 144, 154], answer: 144,
        hints: { 124: 'Try 10 × 12 = 120, then add 2 more rows of 12.', 132: 'That is 11 rows. There is one more row of 12.', 154: 'A bit too many. 10 × 12 = 120, and 2 × 12 = 24.' } } },
      ['jack', '12 times 12 is 144. A square number! Ren was right.', 'grin', { act: P => P.flags.tiles = 1 }],
    ]),
    talk({ ch: 'Break time', bg: 'class', mode: 'two', cast: ['ren', 'jack'], cam: [800, 420, 1.05], at: 0.3, faces: { ren: 'surprised', jack: 'happy' } }, [
      ['ren', 'You did in ten seconds what took me a whole term?', 'surprised'],
      ['jack', 'But you KNEW the answer was right. That\'s why I could check it so fast.'],
      ['ren', 'Hmph. I suppose counting carefully is useful too.', 'grin'],
    ]),
    // lunch in the park: Bananas' story
    talk({ ch: 'Lunch in the park', music: 'day', bg: 'park', cam: [800, 450, 1.05], mode: 'two', cast: ['mika', 'jack'], fade: 0.6, at: 1, faces: { jack: 'happy', mika: 'happy' },
      over: (c, t, P) => castDraw(c, 'bananas', P, 'fig', 800, 650, 0.55, { pose: 'sit', banana: true }) }, [
      ['mika', 'So, Jack. Where did Bananas come from? You don\'t see many monkeys in Aurora Bay.'],
      ['jack', 'I found him at the harbour, the day we moved here. He was hiding in a crate of fruit.', 'neutral'],
      ['jack', 'He was cold and lost. The ship that brought him had already sailed away.', 'sad'],
      ['mika', 'Oh no! Poor little thing.', 'sad'],
      ['jack', 'The animal rescue said he needed a friend. So now he\'s mine. Well... I\'m his.', 'happy'],
      ['bananas', 'Ook!', 'happy'],
    ]),
    talk({ ch: 'Lunch in the park', bg: 'park', cam: [800, 470, 1.4], mode: 'one', cast: ['mika', 'jack', 'bananas', 'tetra'], at: 0.3, faces: { jack: 'grin', mika: 'happy', bananas: 'happy' } }, [
      ['mika', 'Why is he called Bananas?'],
      ['jack', 'Because he eats eleven bananas a day. My lucky number!', 'grin'],
      ['mika', 'ELEVEN? Doesn\'t he get a tummy ache?', 'surprised'],
      ['bananas', 'Ook ook!', 'happy'],
      ['jack', 'Never. He\'s got a stomach made of steel. Like a robot.', 'laugh'],
      ['tetra', 'Objection! Robots do not eat bananas.'],
    ]),
    // ===================== NUMBER LEAK
    talk({ ch: 'Number leak', music: 'tension', mode: 'none', at: 0.4, faces: { tetra: 'alarm' }, sfx: [[0.2, 'beep'], [0.9, 'beep']],
      back: (c, t, P) => { c.save(); cam(c, 800, 450, 1.5); BG.park(c); c.restore(); c.fillStyle = 'rgba(120,10,40,.35)'; c.fillRect(0, 0, W, H); if (Math.sin(P.T * 8) > 0) { c.fillStyle = 'rgba(255,59,92,.15)'; c.fillRect(0, 0, W, H); } drawTetra(c, 800, 400, 2, TET(P)); } }, [
      ['tetra', 'Alert! Alert! Number leak detected!'],
      ['tetra', 'Location: the Clockwork Market. All the price tags are going blank!'],
      ['mika', 'Baron Zero! It must be another Number Gate.', 'worried'],
    ]),
    talk({ ch: 'Number leak', bg: 'park', mode: 'two', cast: ['ren', 'jack'], at: 0.3, faces: { jack: 'surprised', ren: 'determined' } }, [
      ['jack', 'Number Gate? Who\'s Baron Zero?'],
      ['ren', 'Long story. Bad guy. Wears a mask. Hates numbers.'],
      ['jack', 'Hates numbers? Then he\'s MY bad guy too. I\'m coming with you.', 'determined'],
      ['ren', 'No way. This is a job for Code Breakers. You\'re new.', 'angry'],
      ['mika', 'Ren... we could really use someone who can see maths.', 'worried'],
      ['ren', 'Fine. But stay behind me, new kid.', 'angry'],
    ]),
    talk({ ch: 'Number leak', mode: 'none', at: 0.6, faces: { jack: 'neutral', mika: 'grin', ren: 'angry' },
      back: (c, t, P) => {
        const off = (P.T * 900) % W; c.save(); c.translate(-off, 0); BG.street(c); c.translate(W, 0); BG.street(c); c.restore();
        streaks(c, P.T, 'rgba(255,255,255,.3)', 'rgba(0,0,0,0)', -1);
        drawFig(c, CH.ren, 1050, 880, 0.8, F('ren', P, { pose: 'run' }));
        drawFig(c, CH.mika, 760, 880, 0.78, F('mika', P, { pose: 'run' }));
        drawFig(c, CH.jack, 470, 880, 0.78, F('jack', P, { pose: 'run' }));
        drawMonkey(c, 500, 430 - Math.abs(Math.sin(P.T * 11)) * 16, 0.4, { t: P.T, face: 'happy' });
        drawTetra(c, 1300, 300, 0.5, TET(P));
      } }, [
      ['jack', 'Is he always this bossy?'],
      ['mika', 'Only on Mondays. And Tuesdays. And Wednesdays...'],
      ['ren', 'I can HEAR you!'],
    ]),
    // ===================== THE CLOCKWORK MARKET
    talk({ ch: 'The Clockwork Market', music: 'day', bg: 'market', cam: t => [800, lerp(330, 450, ease(t / 6)), 1.15], mode: 'none', fade: 0.6, at: 2.2,
      under: (c, t, P) => digits(c, P.T, 202, 30, (i, ph, sp) => { const d = (P.T * 0.2 * sp + ph) % 1; return { x: lerp(100 + ph * 1400, 800, d), y: lerp(620, 190, d), a: 1 - d, s: 0.8 }; }),
      over: (c, t) => caption(c, 'The Clockwork Market', seg(t, 0.4, 1) - seg(t, 4, 4.6)) }, [
      ['keeper', 'Help! Help! My prices have vanished! How will anyone know what anything costs?'],
      ['mika', 'Don\'t worry, Mr Tock! We\'re here to help.'],
    ]),
    talk({ ch: 'The Clockwork Market', bg: 'market', cam: [800, 450, 1], mode: 'wide', at: 0.3, faces: { mika: 'neutral', jack: 'grin' },
      cast: [['mika', 520, 880, 0.8], ['jack', 900, 880, 0.78, { facing: -1 }], ['ren', 1200, 880, 0.8, { facing: -1 }]] }, [
      ['keeper', 'Without numbers on my till, I can\'t even give anyone their change!'],
      ['mika', 'I\'ll buy some gears for my next gadget. Three gears at 25p each. Here\'s a pound coin.'],
      ['keeper', 'Then how much change do I give you? My head goes all spinny without numbers!'],
      ['jack', 'Number Sight says... hang on. Let\'s see if our friend at home can work it out!', 'happy'],
      { puzzle: { id: 'e2p2', title: 'Mr Tock\'s change', q: 'Mika buys 3 gears at 25p each and pays with £1. How much change does she get?', show: '£1 = 100p', options: ['15p', '25p', '35p', '75p'], answer: '25p',
        hints: { '75p': '75p is what the gears cost (3 × 25p). What\'s left from 100p?', '15p': 'Try counting up from 75p to 100p.', '35p': 'Close! 75 + 25 = 100, so the change is...?' } } },
      ['mika', '25p! Because three gears cost 75p, and 75 plus 25 makes 100.', 'happy'],
      ['keeper', 'Thank you, young lady! You\'ve saved my business!'],
    ]),
    talk({ ch: 'The Clockwork Market', bg: 'market', cam: [400, 600, 1.4], mode: 'wide', at: 0.6, faces: { bananas: 'happy' }, sfx: [[0.3, 'ook']],
      cast: [['bananas', 330, 690, 0.7, t => ({ banana: true, pose: 'sit' })]] }, [
      ['keeper', 'Oi! That monkey has taken a banana! That will be... um... I don\'t know how much!'],
      ['jack', 'Sorry, Mr Tock! I\'ll pay for it. Bananas, what have I told you?', 'worried'],
      ['bananas', 'Ook...', 'sad'],
    ]),
    // glitchling attack
    talk({ ch: 'The Clockwork Market', music: 'battle', bg: 'market', mode: 'wide', at: 1.2, faces: { tetra: 'alarm', ren: 'determined' }, sfx: [[0.2, 'pop'], [0.4, 'pop'], [0.6, 'glitch'], [0.8, 'pop']],
      cast: [['ren', 380, 880, 0.75], ['mika', 200, 880, 0.72], ['tetra', 560, 380, 0.4]],
      over: (c, t, P) => G2.forEach((g, i) => { const k = easeBack(seg(t, 0.2 + i * 0.15, 0.5 + i * 0.15)); if (k > 0) { drawGlitchling(c, g[0], g[1], 0.7 * k, P.T, 30 + i); c.beginPath(); c.arc(g[0] + 40, g[1] + 30, 16, 0, TAU); fillStroke(c, '#ffd23f', 3); } }) }, [
      ['tetra', 'Glitchlings! They\'re stealing all the coins!'],
      ['ren', 'Not on my watch! Prism...'],
      ['mika', 'Ren, wait! There\'s no sunlight under the market roof!', 'worried'],
      ['ren', 'Huh? Then how do I...', 'shock'],
    ]),
    // falling crate, Jack's Number Sight
    act({ ch: 'The Clockwork Market', dur: 2.4, sfx: [[0.1, 'slam']], faces: { jack: 'sight' } }, (c, t, P) => {
      streaks(c, P.T, 'rgba(255,255,255,.35)', '#2b3a67', 1);
      c.save(); poly(c, [[0, 250], [W, 150], [W, 650], [0, 750]]); c.clip(); c.fillStyle = '#0d1530'; c.fillRect(0, 0, W, H);
      drawBust(c, CH.jack, 800, 360, 3.6, F('jack', P, { face: 'sight' })); c.restore();
      c.strokeStyle = '#fff'; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 250); c.lineTo(W, 150); c.moveTo(0, 750); c.lineTo(W, 650); c.stroke();
      titleText(c, 'NUMBER SIGHT!', 800, 820, 90, '#bff8ff', { skew: -0.12 });
    }),
    talk({ ch: 'The Clockwork Market', bg: 'market', mode: 'none', at: 0.3, faces: { jack: 'sight', ren: 'shock' }, sfx: [],
      over: (c, t, P) => {
        sightOverlay(c, P.T, 0.6);
        const pushed = P.flags.push != null, u = pushed ? seg(t - P.flags.push, 0, 0.7) : 0;
        // crate path
        c.save(); c.setLineDash([20, 16]); c.strokeStyle = '#bff8ff'; c.lineWidth = 6; c.beginPath(); c.moveTo(1300, -40); c.quadraticCurveTo(1000, 100, 820, 760); c.stroke(); c.restore();
        titleText(c, 'LANDS HERE', 820, 820, 50, '#bff8ff');
        const cr = pushed ? easeOut(u) : 0; const cx = lerp(1300, 820, cr), cy = lerp(-40, 700, cr * cr);
        c.save(); c.translate(cx, cy); c.rotate(cr * 3); rrect(c, -70, -70, 140, 140, 8); fillStroke(c, '#b5814a', 6); c.strokeStyle = '#7a5230'; c.lineWidth = 6; c.beginPath(); c.moveTo(-70, -70); c.lineTo(70, 70); c.moveTo(70, -70); c.lineTo(-70, 70); c.stroke(); c.restore();
        drawFig(c, CH.ren, pushed ? lerp(820, 420, easeOut(seg(t - P.flags.push, 0.1, 0.5))) : 820, 880, 0.75, F('ren', P, { pose: pushed ? 'fall' : 'stand' }));
        drawFig(c, CH.jack, pushed ? lerp(1300, 560, easeOut(seg(t - P.flags.push, 0, 0.4))) : 1300, 880, 0.75, F('jack', P, { pose: pushed ? 'run' : 'point', facing: -1 }));
      } }, [
      ['jack', 'That crate is falling off the roof. It\'ll land right... THERE!'],
      ['jack', 'Ren, MOVE!', 'determined', { sfx: 'whoosh', act: P => P.flags.push = P.t }],
      ['ren', 'Whoa!', 'shock', { sfx: 'boom', delay: 0.6 }],
    ]),
    talk({ ch: 'The Clockwork Market', bg: 'market', mode: 'two', cast: ['ren', 'jack'], at: 0.3, faces: { ren: 'surprised', jack: 'grin' } }, [
      ['ren', 'You... you just saved me.'],
      ['jack', 'I told you. I can see the maths. Gravity, angles, speed. It all adds up.'],
      ['ren', 'Thanks, Jack.', 'shy'],
    ]),
    // magnet puzzle
    talk({ ch: 'The Clockwork Market', bg: 'market', mode: 'one', cast: ['mika', 'tetra'], cam: [1000, 420, 1.25], at: 0.3, faces: { mika: 'determined' } }, [
      ['mika', 'The Glitchlings are carrying iron coins. I\'ve got an idea. A giant magnet!'],
      ['mika', 'But a magnet only pulls things made of iron or steel. Let me test my magnet first.'],
      { puzzle: { id: 'e2p3', title: 'Mika\'s magnet', q: 'Which of these will Mika\'s magnet pick up?', show: 'Magnets pull things made of iron or steel.', options: ['plastic button', 'paper clip', 'wooden spoon', 'rubber duck'], answer: 'paper clip',
        hints: { 'plastic button': 'Plastic isn\'t magnetic. Which one is made of metal?', 'wooden spoon': 'Wood isn\'t magnetic. Look for something made of steel.', 'rubber duck': 'Rubber isn\'t magnetic, even if it\'s a duck!' } } },
      ['mika', 'A paper clip! Paper clips are made of steel, so magnets pull them.', 'happy'],
      ['mika', 'Giant magnet... ON!', 'grin', { sfx: 'zap' }],
    ]),
    act({ ch: 'The Clockwork Market', dur: 3.6, sfx: [[0.2, 'zap'], [0.8, 'clank'], [1.2, 'clank'], [1.5, 'clank']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.market(c); c.restore();
      // magnet
      c.save(); c.translate(260, 420); c.rotate(-0.2); c.lineWidth = 60; c.lineCap = 'butt'; c.strokeStyle = INK; c.beginPath(); c.arc(0, 0, 90, -Math.PI / 2, Math.PI / 2, true); c.stroke(); c.lineWidth = 48; c.strokeStyle = '#ff3b3b'; c.stroke(); c.fillStyle = '#d8dde8'; c.fillRect(-12, -114, 60, 48); c.fillRect(-12, 66, 60, 48); c.restore();
      c.strokeStyle = 'rgba(120,200,255,.6)'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { const r = ((P.T * 300 + k * 120) % 480) + 60; c.beginPath(); c.arc(300, 420, r, -0.7, 0.7); c.stroke(); }
      G2.forEach((g, i) => { const u = easeOut(seg(t, 0.3 + i * 0.15, 1.4 + i * 0.15)); c.beginPath(); c.arc(lerp(g[0] + 40, 330 + (i % 3) * 20, u), lerp(g[1] + 30, 400 + i * 12, u), 16, 0, TAU); fillStroke(c, '#ffd23f', 3); drawGlitchling(c, g[0] + u * 200, g[1] - u * 100, 0.7, P.T, 30 + i, { pop: seg(t, 2.4, 3.4) }); });
      drawFig(c, CH.mika, 520, 900, 0.75, F('mika', P, { pose: 'blast', face: 'grin', facing: -1 }));
    }),
    talk({ ch: 'The Clockwork Market', bg: 'market', mode: 'wide', at: 0.3, faces: { tetra: 'happy', jack: 'determined', ren: 'determined' },
      cast: [['ren', 420, 880, 0.75, { pose: 'point' }], ['jack', 700, 880, 0.75], ['mika', 980, 880, 0.75], ['tetra', 1250, 380, 0.45]] }, [
      ['tetra', 'Coins recovered! Glitchlings: very confused!'],
      ['jack', 'Look! The last ones are running into the clock tower!'],
      ['ren', 'Then that\'s where the gate is. Code Breakers, let\'s go!'],
      ['jack', 'Does that include me?', 'surprised'],
      ['ren', '...Just come on, new kid.', 'grin'],
    ]),
    // ===================== THE CLOCK TOWER
    talk({ ch: 'The clock tower', music: 'tension', bg: 'tower', mode: 'wide', fade: 0.6, at: 1.2, faces: { mika: 'surprised' },
      under: (c, t, P) => drawGateDoor(c, 800, 380, 0.55, { t: P.T, num: 2 }),
      cast: [['mika', 300, 900, 0.7], ['ren', 520, 900, 0.72], ['jack', 1100, 900, 0.7, { facing: -1 }], ['tetra', 1300, 420, 0.4], ['bananas', 1180, 470, 0.4]] }, [
      ['mika', 'Look at all these gears! It\'s like being inside a giant watch.'],
      ['tetra', 'And there! Number Gate two. It is nearly open!', 'alarm'],
      ['ren', 'We have to seal it before Baron Zero gets through.', 'determined'],
    ]),
    talk({ ch: 'The clock tower', music: 'battle', mode: 'none', at: 2.4, sfx: [[0.2, 'rumble'], [1.4, 'glitch'], [2.0, 'clank']], faces: { ren: 'shock', jack: 'surprised' },
      back: (c, t, P) => { const sh = t < 2 ? 8 : 0; c.save(); c.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh); c.save(); cam(c, 800, 450, 1.05); BG.tower(c, P.T); c.restore(); drawGolem(c, 800, lerp(1500, 860, easeOut(seg(t, 0.3, 2.2))), 1, P.T); c.restore(); } }, [
      ['golem', 'GRRRRZZZT!'],
      ['jack', 'That is a LOT of gears.'],
      ['ren', 'And there\'s still no sunlight in here. Prism Burst won\'t work!', 'worried'],
    ]),
    talk({ ch: 'The clock tower', mode: 'none', at: 0.3, faces: { jack: 'sight', mika: 'determined' },
      back: (c, t, P) => {
        c.save(); cam(c, 800, 450, 1.05); BG.tower(c, P.T); c.restore();
        drawGolem(c, 1150, 900, 0.8, P.T);
        sightOverlay(c, P.T, 0.35);
        c.save(); c.strokeStyle = '#bff8ff'; c.lineWidth = 5; c.setLineDash([12, 10]);
        c.beginPath(); c.arc(1150, 900 - 300 * 0.8, 150 * 0.8 * 1.2, 0, TAU); c.stroke(); c.beginPath(); c.arc(1150, 900 - 520 * 0.8, 70 * 0.8 * 1.3, 0, TAU); c.stroke(); c.restore();
        titleText(c, '30 TEETH', 1150, 900 - 300 * 0.8 + 160, 44, '#bff8ff'); titleText(c, '10 TEETH', 1150, 900 - 520 * 0.8 - 90, 44, '#bff8ff');
        castDraw(c, lastOnscreen(P, ['jack', 'mika']), P, 'bust', 420, 470, 0.95, { look: 0.6 });
      } }, [
      ['jack', 'Wait. Look at its gears. The big gear on its chest has 30 teeth.'],
      ['jack', 'The little gear in its head has 10 teeth. The two gears are linked.'],
      ['jack', 'If I work out how fast its head spins, I\'ll know when its eye looks away from us.'],
      ['mika', 'Then we can sneak past it to the gate!', 'grin'],
      { puzzle: { id: 'e2p4', title: 'The Gear Golem', q: 'The big gear has 30 teeth. The small gear has 10. When the big gear turns once, how many times does the small gear turn?', options: [1, 2, 3, 10], answer: 3,
        hints: { 1: 'The small gear has fewer teeth, so it must spin more times to keep up.', 2: 'Count in tens up to 30: 10, 20, 30. How many tens?', 10: '10 is how many teeth the small gear has. How many 10s fit into 30?' } } },
      ['jack', 'Three times! Every third spin, its eye points the other way. Wait for it...', 'sight'],
      ['jack', 'NOW!', 'determined'],
    ]),
    act({ ch: 'The clock tower', dur: 6, sfx: [[0.1, 'whoosh'], [1.3, 'clank'], [2.4, 'ook'], [3.1, 'clank'], [3.3, 'clank'], [3.8, 'powerdown']] }, (c, t, P) => {
      c.save(); cam(c, 800, 450, 1.05); BG.tower(c, P.T); c.restore();
      const jam = t > 3.1;
      drawGolem(c, 1000, 900, 0.75, jam ? 3.1 : P.T, { hit: jam && t < 4, swing: t > 1 && t < 1.6 ? Math.sin((t - 1) * 10) : 0 });
      const run = easeOut(seg(t, 0, 2.2));
      drawFig(c, CH.ren, lerp(150, 560, run), 900, 0.6, F('ren', P, { pose: run < 1 ? 'run' : 'stand', face: 'determined' }));
      drawFig(c, CH.mika, lerp(40, 420, run), 900, 0.58, F('mika', P, { pose: run < 1 ? 'run' : 'stand', face: 'determined' }));
      drawFig(c, CH.jack, lerp(-80, 290, run), 900, 0.58, F('jack', P, { pose: run < 1 ? 'run' : 'stand', face: 'determined' }));
      const m = seg(t, 2.2, 3.1);
      if (t > 2.2) drawMonkey(c, lerp(290, 1000, m), lerp(560, 900 - 520 * 0.75 - 40, m) - Math.sin(m * Math.PI) * 300, 0.5, { t: P.T, pose: m < 1 ? 'leap' : 'sit', face: 'happy', banana: m < 1 });
      if (jam) { c.save(); c.translate(1000, 900 - 520 * 0.75 + 30); c.rotate(0.4); c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(0, 36, 44, -6); c.quadraticCurveTo(0, 16, -40, 0); fillStroke(c, '#ffd23f', 4); c.restore(); }
      if (t > 3.1 && t < 3.5) flash(c, 0.5, '#fff');
    }),
    talk({ ch: 'The clock tower', bg: 'tower', mode: 'wide', at: 0.3, faces: { jack: 'happy', tetra: 'happy', bananas: 'happy' },
      under: (c, t, P) => drawGolem(c, 1250, 920, 0.6, 3.1),
      cast: [['jack', 420, 900, 0.75, { pose: 'cheer' }], ['tetra', 700, 380, 0.45], ['bananas', 1250, 920 - 520 * 0.6 - 30, 0.4, { pose: 'wave' }]] }, [
      ['jack', 'Bananas! You jammed its gears with a BANANA!'],
      ['bananas', 'Ook ook!'],
      ['tetra', 'Score update. Bananas: one. Gear Golem: zero.'],
    ]),
    // baron hologram
    talk({ ch: 'The clock tower', music: 'tension', mode: 'none', at: 1.2, sfx: [[0.2, 'glitch']], faces: { jack: 'angry', ren: 'angry' },
      back: (c, t, P) => {
        c.save(); cam(c, 800, 420, 1.1); BG.tower(c, P.T); c.restore();
        drawGateDoor(c, 800, 380, 0.75, { t: P.T, num: 2 });
        c.save(); c.globalAlpha = 0.75 * seg(t, 0, 1) * (P.flags.gone ? 1 - seg(t - P.flags.gone, 0, 1) : 1); drawBaron(c, 800, 380 + 525 * 1.2, 1.2, { t: P.T, glitch: 0.35, glow: P.talk('baron') ? 1 : 0.5 }); c.restore();
        c.fillStyle = 'rgba(180,92,255,.08)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
      } }, [
      ['baron', 'Well, well. The Code Breakers have a new member.'],
      ['baron', 'A boy who likes the number eleven. How very... odd.'],
      ['jack', 'Actually, 11 IS odd. It\'s an odd number. And a prime number. So there!'],
      ['baron', 'SILENCE! The gate is almost open. You will never crack its code in time!', null, { sfx: 'zap' }],
      ['baron', 'Farewell, Code Breakers. Ha ha ha!', 'laugh', { act: P => P.flags.gone = P.t, sfx: 'glitch' }],
    ]),
    talk({ ch: 'The clock tower', bg: 'tower', mode: 'two', cast: ['ren', 'jack'], at: 0.3, faces: { ren: 'angry', jack: 'angry' },
      back: (c, t, P) => { c.fillStyle = 'rgba(10,6,30,.35)'; c.fillRect(0, 0, W, H); drawGateDoor(c, 800, 300, 0.42, { t: P.T, num: '?' }); titleText(c, '11 × 11 = ?', 800, 610, 70, '#ffd6f7', { stroke: '#3a0a50' }); } }, [
      ['ren', 'The gate code is 11 times 11. Stand back, I\'ll do it. I\'m the leader!'],
      ['jack', 'But 11 is MY number!'],
      ['ren', 'I was here first!'],
      ['jack', 'Well, I\'m better at elevens!'],
      ['mika', 'STOP! Both of you! You\'re a team. Do it TOGETHER!', 'angry'],
    ]),
    talk({ ch: 'The clock tower', bg: 'tower', mode: 'two', cast: ['ren', 'jack'], at: 0.3, faces: { ren: 'neutral', jack: 'neutral' },
      back: (c, t, P) => { c.fillStyle = 'rgba(10,6,30,.35)'; c.fillRect(0, 0, W, H); drawGateDoor(c, 800, 300, 0.42, { t: P.T, num: P.flags.p5 ? 121 : '?', sealed: P.flags.p5 ? 1 : 0 }); titleText(c, P.flags.p5 ? '11 × 11 = 121' : '11 × 11 = ?', 800, 610, 70, '#ffd6f7', { stroke: '#3a0a50' }); } }, [
      ['ren', '...Okay. Sorry, Jack. What\'s the trick for 11 times 11?'],
      ['jack', 'Sorry too. It\'s the same trick! Split the one and the one apart...', 'happy'],
      ['jack', '...and put one plus one in the middle.'],
      ['ren', 'Got it. Our friend at home can help us too!', 'grin'],
      { puzzle: { id: 'e2p5', title: 'Gate 2 code', q: 'Crack the gate code together. What is 11 × 11?', show: 'Split 1 _ 1, then put 1 + 1 in the middle', options: [111, 112, 121, 122], answer: 121,
        hints: { 111: 'Remember the trick: the middle digit is 1 + 1.', 112: 'The trick goes: first digit, then 1 + 1, then the last digit.', 122: 'So close! The last digit is just 1.' } } },
      ['kids', '121!', 'grin', { act: P => P.flags.p5 = P.t }],
    ]),
    act({ ch: 'The clock tower', music: 'victory', dur: 5, sfx: [[0.2, 'powerup'], [1.2, 'sparkle'], [2.0, 'chime']] }, (c, t, P) => {
      c.save(); cam(c, 800, 420, 1.1); BG.tower(c, P.T); c.restore();
      const k = seg(t, 0.2, 1.6);
      drawGateDoor(c, 800, 400, 0.75, { t: P.T, num: 2, sealed: k, lit: 2 });
      for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + P.T; sparkle(c, 800 + Math.cos(a) * 330, 400 + Math.sin(a) * 300, 1.4 + Math.sin(P.T * 6 + i) * 0.5); }
      c.globalAlpha = seg(t, 1.6, 2.2); drawTracker(c, 800, 820, 1, 2, P.T); titleText(c, 'GATE 2 SEALED!', 800, 720, 90, '#7ff0ff'); c.globalAlpha = 1;
      flash(c, t > 0.2 ? 0.8 - (t - 0.2) * 1.5 : 0);
    }),
    talk({ ch: 'The clock tower', mode: 'none', at: 0.6, faces: { tetra: 'happy', mika: 'happy' }, sfx: [[0.3, 'fireworks']],
      back: (c, t, P) => {
        c.save(); cam(c, 800, 450, 1); BG.market(c); c.restore();
        digits(c, P.T, 211, 60, (i, ph, sp) => { const d = (P.T * 0.25 * sp + ph) % 1; return { x: lerp(800, 100 + ph * 1400, d), y: lerp(190, 620, d) - Math.sin(d * Math.PI) * 120, a: 1 - d * 0.5, col: RAINBOW[i % 7] }; });
        drawTetra(c, 1250, 380, 0.7, TET(P));
      } }, [
      ['tetra', 'Gate two: SEALED! All prices restored to the Clockwork Market!'],
      ['keeper', 'My prices! My lovely prices are back! Thank you, Code Breakers!'],
      ['mika', 'Two gates down. Five to go!'],
    ]),
    // ===================== THE GATE MAP
    talk({ ch: 'The gate map', music: 'mystery', mode: 'none', fade: 0.6, at: 1, faces: { tetra: 'happy' },
      back: (c, t, P) => {
        c.save(); cam(c, 800, 450, 1); BG.dome(c); c.restore();
        c.fillStyle = 'rgba(10,8,40,.45)'; c.fillRect(0, 0, W, H);
        // holo map
        c.save(); c.globalAlpha = 0.9; c.fillStyle = 'rgba(127,240,255,.12)'; rrect(c, 260, 70, 1080, 560, 30); c.fill();
        c.strokeStyle = 'rgba(127,240,255,.7)'; c.lineWidth = 4; c.stroke();
        const G = [[400, 470, 'Observatory'], [600, 300, 'Clockwork Market'], [820, 480, 'Fountain Park'], [1000, 250, '?'], [1150, 430, '?'], [1240, 220, '?'], [880, 160, '?']];
        c.setLineDash([12, 12]); c.beginPath(); G.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]);
        G.forEach(([x, y, name], i) => {
          const sealed = i < 2, next = i === 2;
          c.save(); c.translate(x, y); c.rotate(Math.PI / 4); c.beginPath(); c.rect(-26, -26, 52, 52);
          fillStroke(c, sealed ? '#7ff0ff' : next ? (Math.sin(P.T * 6) > 0 ? '#ff4fd8' : '#6a2a8a') : '#2a2050', 4, '#fff'); c.restore();
          c.font = `600 28px ${FONT_BODY}`; c.textAlign = 'center'; c.fillStyle = '#e8fbff'; c.fillText(name, x, y + 64);
        });
        c.restore();
        drawTetra(c, 1440, 560, 0.45, TET(P));
      } }, [
      ['tetra', 'Projecting the Number Gate map.'],
      ['tetra', 'Seven gates guard the Zero Vault. Two are now sealed. Five are still open.'],
      ['jack', 'Whoa. And that flashing one?', 'surprised'],
      ['tetra', 'Gate three. Fountain Park. My sensors say it is getting... colder.'],
      ['mika', 'Colder? How cold?', 'worried'],
      ['tetra', 'Very. The fountain water is close to its freezing point.'],
    ]),
    talk({ ch: 'The gate map', bg: 'dome', cam: [800, 450, 1.05], mode: 'two', cast: ['mika', 'jack'], at: 0.3, faces: { mika: 'determined', jack: 'neutral' } }, [
      ['mika', 'Quick science check, Code Breakers. Before we go anywhere near that fountain.'],
      { puzzle: { id: 'e2p7', title: 'Freezing point', q: 'Pure water turns into ice at what temperature?', show: 'Think of a thermometer in Celsius.', options: ['0 °C', '10 °C', '50 °C', '100 °C'], answer: '0 °C',
        hints: { '10 °C': 'At 10 °C water is cold, but still liquid.', '50 °C': 'That is hot bath water!', '100 °C': 'That is where water BOILS, not freezes.' } } },
      ['mika', 'Zero degrees Celsius! Below that, water freezes into solid ice.', 'happy'],
      ['jack', 'Zero degrees. Baron ZERO. I bet that\'s not a coincidence.', 'determined'],
      ['ren', 'Then we\'d better pack our scarves.', 'grin'],
    ]),
    // ===================== FRIENDS
    talk({ ch: 'Friends', music: 'sunset', bg: 'roof', cam: [800, 480, 1.08], mode: 'wide', fade: 1, at: 1, faces: { ren: 'neutral', jack: 'neutral' },
      cast: [['ren', 560, 880, 0.75], ['jack', 1040, 880, 0.75, { facing: -1 }], ['bananas', 1040, 880 - 460 * 0.75 - 70, 0.35]] }, [
      ['ren', 'Jack... I\'m sorry I was so bossy today.'],
      ['jack', 'That\'s okay. You were really brave, running at that golem.', 'happy'],
      ['ren', 'And you were really smart. Maybe a team needs both.', 'grin'],
      ['mika', 'That\'s exactly what a team is!', 'happy'],
      ['tetra', 'Calculating team strength... It has gone up by... a LOT.', 'happy'],
    ]),
    talk({ ch: 'Friends', bg: 'roof', cam: [800, 420, 1.3], mode: 'one', cast: ['ren', 'jack', 'bananas'], at: 0.3, faces: { ren: 'grin', jack: 'happy', bananas: 'happy' } }, [
      ['ren', 'So, Jack. Do you want to be a Code Breaker?'],
      ['jack', 'Do I? YES!', 'laugh'],
      ['bananas', 'Ook ook ook!'],
      ['jack', 'Bananas says yes too. He\'s a Code Breaker monkey now.', 'happy'],
    ]),
    act({ ch: 'Friends', dur: 4.5, sfx: [[1.2, 'slam'], [1.5, 'sparkle']], faces: { ren: 'grin', mika: 'happy', jack: 'happy' } }, (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ff7aa2'); g.addColorStop(1, '#ffd36b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      speedLines(c, 800, 400, P.T, 'rgba(255,255,255,.45)', 60, 300);
      drawFig(c, CH.mika, 420, 900, 0.85, F('mika', P, { pose: 'cheer' }));
      drawFig(c, CH.ren, 800, 900, 0.9, F('ren', P, { pose: 'cheer' }));
      drawFig(c, CH.jack, 1180, 900, 0.85, F('jack', P, { pose: 'cheer', facing: -1 }));
      drawMonkey(c, 1180, 330, 0.45, { t: P.T, pose: 'wave', face: 'happy' });
      drawTetra(c, 600, 230, 0.5, TET(P, { mood: 'happy' }));
      const k = easeBack(seg(t, 1.1, 1.6));
      if (k > 0) { titleText(c, 'CODE BREAKERS!', 800, 140, 70 + k * 50, '#fff', { skew: -0.1 }); }
    }),
    talk({ ch: 'Friends', bg: 'roof', mode: 'wide', at: 0.4, faces: { ren: 'shock', jack: 'laugh', bananas: 'happy' }, sfx: [[0.2, 'ook']],
      cast: [['ren', 560, 880, 0.75, { pose: 'point' }], ['jack', 1000, 880, 0.75, { facing: -1 }]],
      over: (c, t, P) => { const x = lerp(700, 1500, (P.T * 0.25) % 1); const my = 690 - Math.abs(Math.sin(P.T * 5)) * 70; drawMonkey(c, x, my, 0.45, { t: P.T, pose: 'leap', face: 'happy' }); c.save(); c.translate(x - 10, my - 80); c.fillStyle = '#ff7a1a'; c.beginPath(); c.ellipse(0, 0, 40, 14, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-90, 20 + Math.sin(P.T * 9) * 10, -130, 0); c.lineTo(-120, 18); c.quadraticCurveTo(-80, 34, -30, 12); c.fill(); c.restore(); } }, [
      ['ren', 'Hey! That monkey has got my scarf!'],
      ['jack', 'Yeah, he does that. You\'ll get used to it!'],
      ['ren', 'BANANAS! Come back here!', 'angry'],
    ]),
    // stinger
    talk({ ch: 'Friends', music: 'mystery', bg: 'lair', cam: [800, 420, 1.2], mode: 'none', at: 0.6, sfx: [[1.6, 'frost']],
      back: (c, t, P) => { c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = 0.85; castDraw(c, 'baron', P, 'bust', 800, 380, 0.9); c.restore(); } }, [
      ['baron', 'Two gates sealed. Enjoy it while you can, Code Breakers.'],
      ['baron', 'Because Gate three... is frozen solid.'],
    ]),
    nextTime(3, 'The Frozen Fountain', (c, t, P) => { c.save(); c.globalAlpha = 0.9; drawFig(c, CH.jack, 1200, 880, 0.8, F('jack', P, { pose: 'point', facing: -1 })); drawMonkey(c, 1380, 880, 0.5, { t: P.T, pose: 'wave', face: 'happy' }); c.restore(); }),
  ],
};
