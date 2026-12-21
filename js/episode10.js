'use strict';
// Prism Code, Episode 10: Zero Hour. The season 1 finale: the Vault, the mask, the Keeper, and a hint of season 2.

// the vault room with the door half open and numbers being pulled into it
function vaultRoom(c, P, t, open = 0.5, pull = 1) {
  c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore();
  drawVault(c, 800, 420, 0.9, P.T, { open });
  if (pull > 0) { c.save(); c.globalAlpha = 0.55 * pull; digits(c, P.T, 101, 36, (i, ph, sp) => { const d = 1 - ((P.T * sp * 0.25 + ph) % 1); return { x: 800 + Math.cos(ph * TAU + d * 2) * d * 900, y: 420 + Math.sin(ph * TAU + d * 2) * d * 520 }; }); c.restore(); }
}
// numbers flowing OUT of the vault
function numbersOut(c, P, k) {
  c.save(); c.globalAlpha = 0.8 * k; digits(c, P.T, 102, 50, (i, ph, sp) => { const d = (P.T * sp * 0.3 + ph) % 1; return { x: 800 + Math.cos(ph * TAU) * d * 1000, y: 420 + Math.sin(ph * TAU) * d * 600 }; }); c.restore();
}
const castVault = [['mika', 170, 880, 0.6], ['ren', 330, 880, 0.62, { pose: 'fight' }], ['jack', 480, 880, 0.6], ['tetra', 380, 430, 0.4], ['bananas', 600, 880, 0.4]];

const EP10 = {
  id: 'ep10', num: 10, title: 'Zero Hour',
  blurb: 'The season finale! The Zero Vault is open, the numbers are vanishing, and only Tetra can still count. Can the Code Breakers close the Vault, and find out who Baron Zero really is?',
  next: { season: 2, title: 'Infinity Island' },
  shots: [
    // ===================== PREVIOUSLY
    talk({ ch: 'Previously', music: 'mystery', fade: 1, mode: 'none', at: 0.6, back: (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 1); castDraw(c, 'baron', P, 'fig', 1300, 900, 0.7);
    } }, [
      ['narrator', 'Previously, on Prism Code...'],
      ['narrator', 'The Glitchlings stole the Zero Crystal, and Baron Zero opened the Vault. Numbers began to vanish from the whole world.'],
      ['narrator', 'Jack\'s Number Sight went dark. Ren forgot what comes after two. Only Tetra could still count.'],
    ]),
    ...opening(10, 'Zero Hour'),
    // ===================== ZERO HOUR
    act({ ch: 'Zero hour', music: 'tension', dur: 5, fade: 0.6, sfx: [[0.5, 'rumble'], [2.5, 'powerdown']] }, (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 1); castDraw(c, 'baron', P, 'fig', 1300, 900, 0.7, { arm: 'up' });
      caption(c, 'Zero hour. The Vault is drinking every number in the world.', seg(t, 0.5, 1) - seg(t, 4.5, 5));
    }),
    talk({ ch: 'Zero hour', music: 'tension', bg: 'vault', mode: 'wide', at: 0.4, faces: { ren: 'worried', mika: 'worried', jack: 'sad', tetra: 'ok', bananas: 'sad' },
      cast: castVault.concat([['baron', 1300, 900, 0.7]]), under: (c, t, P) => { drawVault(c, 800, 420, 0.9, P.T, { open: 0.5 }); } }, [
      ['baron', 'Every number in the world is flowing into the Vault. When it is full, the door will close, and the numbers will sleep forever.'],
      ['ren', 'One... two... two... I can\'t get past two!', 'worried'],
      ['jack', 'And I can\'t see anything. My Number Sight is gone.', 'sad'],
      ['mika', 'I can\'t even remember how many buns I have on my head!', 'worried'],
      ['bananas', 'Ook?', 'sad'],
      ['tetra', 'Listen to me, Code Breakers. I am made from the Library\'s own crystal. The numbers are still inside me.', 'determined'],
      ['tetra', 'I can give them back to you. Not all at once. One step at a time.', 'happy'],
    ]),
    talk({ ch: 'Zero hour', music: 'sunset', bg: 'vault', cam: [800, 470, 1.3], mode: 'two', cast: ['ren', 'mika'], at: 0.4, faces: { ren: 'worried', mika: 'determined' } }, [
      ['ren', 'Mika... what if it doesn\'t work? What if I never get the numbers back?', 'worried'],
      ['mika', 'Then we\'ll learn them again. Together. That\'s how we learned them the first time, remember?', 'determined'],
      ['mika', 'Nobody is born knowing their times tables, Ren. Not even Jack.', 'grin'],
      ['jack', 'Hey! ...Okay, that\'s true.', 'laugh'],
    ]),
    talk({ ch: 'Zero hour', music: 'mystery', mode: 'none', at: 0.5, back: (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 0.4); c.fillStyle = 'rgba(5,3,20,.5)'; c.fillRect(0, 0, W, H);
      const n = P.flags.ten ? 5 : 4;
      for (let g = 0; g < 5; g++) {
        const x = 290 + g * 250, y = 330, on = g < n;
        rrect(c, x - 100, y - 110, 200, 220, 24); fillStroke(c, on ? 'rgba(56,217,255,.2)' : 'rgba(255,255,255,.06)', 5, on ? '#38d9ff' : '#556');
        for (let i = 0; i < (g + 1) * 2 && on; i++) { c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x - 60 + (i % 4) * 40, y - 60 + Math.floor(i / 4) * 40, 14, 0, TAU); c.fill(); }
        titleText(c, on ? String((g + 1) * 2) : '?', x, y + 150, 64, on ? '#fff' : '#bbb');
      }
      drawTetra(c, 1380, 640, 0.6, TET(P));
    } }, [
      ['tetra', 'Ren. Count with me. Not one at a time. In twos, like pairs of socks.'],
      ['tetra', 'Two. Four. Six. Eight...', 'happy'],
      { puzzle: { id: 'e10p1', title: 'Counting in twos', q: 'Help Tetra count in twos: 2, 4, 6, 8... What comes next?', show: '2, 4, 6, 8, ?', options: [9, 10, 12, 16], answer: 10,
        hints: { 9: 'That is counting in ones. We are jumping in twos!', 12: 'That jumps 4. Jump just 2 more from 8.', 16: 'That is double 8. Just add 2!' } } },
      ['ren', 'TEN! Ten! And after ten comes eleven, and twelve, and thirteen... I can count again!', 'laugh', { act: P => P.flags.ten = 1, sfx: 'powerup' }],
      ['jack', 'Eleven. You said eleven, Ren. I felt something when you said it.', 'surprised'],
    ]),
    // ===================== THE SWARM
    act({ ch: 'The swarm', music: 'battle', dur: 5, sfx: [[0.4, 'glitch'], [1.4, 'powerdown'], [2.4, 'glitch']] }, (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 1);
      castDraw(c, 'baron', P, 'fig', 1300, 900, 0.7, { arm: 'up', glitch: 0.5 });
      const dk = seg(t, 1.2, 2); c.fillStyle = `rgba(2,0,10,${0.85 * dk})`; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 14; i++) { const r = rng(300 + i), x = 150 + r() * 1300, y = 150 + r() * 600; if (t > 2 + i * 0.15) { c.fillStyle = '#ff4fd8'; c.beginPath(); c.arc(x - 12, y, 7, 0, TAU); c.arc(x + 12, y, 7, 0, TAU); c.fill(); } }
      caption(c, 'The lights go out. Glitchlings everywhere!', seg(t, 2.2, 2.6) - seg(t, 4.6, 5));
    }),
    talk({ ch: 'The swarm', music: 'tension', mode: 'none', at: 0.5, back: (c, t, P) => {
      c.fillStyle = '#05030f'; c.fillRect(0, 0, W, H);
      if (!P.flags.torch) for (let i = 0; i < 14; i++) { const r = rng(300 + i), x = 150 + r() * 1300, y = 120 + r() * 300; c.fillStyle = '#ff4fd8'; c.beginPath(); c.arc(x - 12, y, 7, 0, TAU); c.arc(x + 12, y, 7, 0, TAU); c.fill(); }
      const items = [['the mirror', 360], ['the torch', 640], ['the moon', 920], ['shiny Tetra', 1200]];
      for (const [name, x] of items) {
        const y = 480, hi = P.flags.torch && name === 'the torch';
        rrect(c, x - 120, y - 110, 240, 220, 22); fillStroke(c, hi ? 'rgba(255,210,63,.3)' : 'rgba(255,255,255,.08)', 5, hi ? '#ffd23f' : '#667');
        if (name === 'the mirror') { c.beginPath(); c.ellipse(x, y - 10, 50, 70, 0, 0, TAU); fillStroke(c, '#bfe6ff', 6, '#8a5a30'); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 20, y - 40); c.lineTo(x + 5, y - 60); c.stroke(); }
        if (name === 'the torch') { if (hi) lightCone(c, x + 40, y - 10, -0.5, 700, 0.4); drawTorch(c, x, y - 10, 1.2, -0.5); }
        if (name === 'the moon') { c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(x, y - 10, 60, 0, TAU); c.fill(); c.fillStyle = '#e8e0c8'; c.beginPath(); c.arc(x - 18, y - 20, 12, 0, TAU); c.arc(x + 20, y + 10, 9, 0, TAU); c.fill(); }
        if (name === 'shiny Tetra') drawTetra(c, x, y - 10, 0.45, TET(P, { mood: 'happy' }));
        c.font = `600 34px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(name, x, y + 90);
      }
    } }, [
      ['mika', 'They put the lights out! Glitchlings love the dark. We need light, and fast!', 'worried'],
      ['mika', 'In my bag I\'ve got a mirror, a torch, and a picture of the Moon. Why did I pack a picture of the Moon?', 'surprised'],
      { puzzle: { id: 'e10p2', title: 'Make some light', q: 'Which one of these MAKES its own light?', options: ['the mirror', 'the torch', 'the moon', 'shiny Tetra'], answer: 'the torch',
        hints: { 'the mirror': 'A mirror only bounces light that comes from somewhere else.', 'the moon': 'Surprise! The Moon has no light of its own. It reflects light from the Sun.', 'shiny Tetra': 'Shiny things reflect light. They do not make it.' } } },
      ['mika', 'The torch! The Moon and the mirror only bounce light. A torch is a light source. It makes its own light!', 'grin', { act: P => P.flags.torch = 1, sfx: 'powerup' }],
      ['tetra', 'And the Moon only shines because the Sun lights it up. I love science.', 'happy'],
    ]),
    talk({ ch: 'The swarm', music: 'battle', mode: 'none', at: 0.4, back: (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 0.5); c.fillStyle = 'rgba(5,3,20,.55)'; c.fillRect(0, 0, W, H);
      lightCone(c, 120, 820, -0.35, 1500, 0.55);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const x = 560 + i * 120, y = 240 + r * 140; drawGlitchling(c, x, y, 0.4, P.T, 400 + r * 8 + i); if (P.flags.swarm && i === 0) titleText(c, String((r + 1) * 8), 420, y, 54, '#ffd23f'); }
      drawTorch(c, 120, 820, 1.3, -0.35);
    } }, [
      ['ren', 'Whoa. That\'s a LOT of Glitchlings. Rows and rows of them.', 'shock'],
      ['ren', 'Don\'t count them one at a time, Ren. Count them in groups. Rows of eight.', 'determined'],
      { puzzle: { id: 'e10p3', title: 'Count the swarm', q: 'There are 3 rows of Glitchlings, with 8 in each row. How many Glitchlings?', show: '3 × 8 = ?', options: [11, 24, 32, 38], answer: 24,
        hints: { 11: 'That is 3 + 8. We need 3 LOTS of 8.', 32: 'That would be 4 rows of 8. Count the rows again!', 38: 'Too many! Try 8 + 8 + 8.' } } },
      ['ren', 'Twenty-four! Eight, sixteen, twenty-four. Groups are SO much faster.', 'grin', { act: P => P.flags.swarm = 1 }],
      ['ren', 'Mika! Shine the torch at my prism!', 'determined'],
      ['mika', 'One torch beam, coming right up!', 'grin'],
    ]),
    act({ ch: 'The swarm', music: 'battle', dur: 6, sfx: [[0.5, 'zap'], [1.2, 'burst'], [2, 'pop'], [2.4, 'pop'], [2.8, 'pop'], [3.2, 'sparkle']] }, (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 0.5); c.fillStyle = `rgba(5,3,20,${0.55 * (1 - seg(t, 3, 5))})`; c.fillRect(0, 0, W, H);
      drawTorch(c, 140, 620, 1.2, 0);
      const k = seg(t, 0.5, 1.2);
      c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(210, 612, 300 * k, 16);
      prismIcon(c, 560, 620, 1.4, 0, P.T);
      if (t > 1.2) {
        const f = seg(t, 1.2, 2);
        RAINBOW.forEach((col, i) => { c.save(); c.globalAlpha = 0.85; c.fillStyle = col; poly(c, [[600, 616], [600 + 1100 * f, 100 + i * 90], [600 + 1100 * f, 190 + i * 90], [600, 624]]); c.fill(); c.restore(); });
      }
      for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) {
        const gone = t > 1.8 + i * 0.12 + r * 0.05; const x = 760 + i * 100, y = 240 + r * 160;
        if (!gone) drawGlitchling(c, x, y, 0.35, P.T, 400 + r * 8 + i); else if (t < 2.2 + i * 0.12 + r * 0.05 + 0.5) sparkle(c, x, y, 1.5, RAINBOW[(i + r) % 7]);
      }
      castDraw(c, 'ren', P, 'fig', 470, 900, 0.55, { pose: 'blast', face: 'determined' });
      caption(c, 'PRISM BURST!', seg(t, 1.2, 1.5) - seg(t, 5.4, 6));
    }),
    talk({ ch: 'The swarm', music: 'tension', bg: 'vault', mode: 'wide', at: 0.4, faces: { ren: 'grin', mika: 'happy', jack: 'sad', bananas: 'happy', tetra: 'happy' },
      cast: castVault.concat([['baron', 1300, 900, 0.7]]), under: (c, t, P) => { drawVault(c, 800, 420, 0.9, P.T, { open: 0.5 }); } }, [
      ['mika', 'All twenty-four Glitchlings, gone in a flash of rainbow!', 'laugh'],
      ['bananas', 'Ook ook!', 'happy'],
      ['baron', 'Clever children. But the Vault is still drinking the numbers. And your friend Jack is still in the dark.'],
      ['jack', 'He\'s right. What use is a Code Breaker who can\'t see any numbers?', 'sad'],
    ]),
    // ===================== JACK
    talk({ ch: 'Jack', music: 'sunset', bg: 'vault', cam: [800, 470, 1.3], mode: 'two', cast: ['jack', 'ren'], at: 0.4, faces: { jack: 'sad', ren: 'determined' } }, [
      ['ren', 'Jack. Do you remember when you first came to our class? You said numbers aren\'t just something you see.', 'determined'],
      ['jack', 'They\'re something you know. Yeah. I said that.', 'sad'],
      ['ren', 'So what do you KNOW? What\'s your lucky number?', 'grin'],
      ['jack', 'Eleven. It\'s always been eleven.', 'neutral'],
      ['ren', 'Then start there. One eleven at a time.', 'determined'],
      { puzzle: { id: 'e10p4', title: 'Jack\'s lucky number', q: 'Help Jack find his power again! What is 11 × 3?', show: '11 × 3 = ?', options: [14, 30, 33, 113], answer: 33,
        hints: { 14: 'That is 11 + 3. We need THREE elevens.', 30: 'Close! 10 × 3 is 30. Now add one more 3.', 113: 'That is just writing 11 and 3 next to each other!' } } },
      ['jack', 'Thirty-three! Eleven, twenty-two, thirty-three... Ren. I can SEE them again!', 'sight', { act: P => P.flags.sight = 1 }],
    ]),
    act({ ch: 'Jack', music: 'theme', dur: 4.5, sfx: [[0.3, 'powerup'], [1.2, 'sparkle'], [2.4, 'sparkle']] }, (c, t, P) => {
      c.fillStyle = '#0a1030'; c.fillRect(0, 0, W, H);
      speedLines(c, 800, 450, P.T, 'rgba(120,220,255,.35)', 60, 260);
      castDraw(c, 'jack', P, 'bust', 800, 470, 1.05, { face: 'sight' });
      sightOverlay(c, t, easeOut(seg(t, 0.3, 1.4)));
      digits(c, t, 103, 30, (i, ph, sp) => ({ x: 800 + Math.cos(ph * TAU + t) * (300 + ph * 300), y: 450 + Math.sin(ph * TAU + t) * (200 + ph * 150), a: seg(t, 0.5, 1.5) }));
      caption(c, 'Number Sight: back online!', seg(t, 1.2, 1.6) - seg(t, 4, 4.5));
    }),
    // ===================== THE CLOSING CODE
    talk({ ch: 'The closing code', music: 'tension', mode: 'none', at: 0.5, back: (c, t, P) => {
      vaultRoom(c, P, t, 0.5, 0.6); sightOverlay(c, P.T, 0.4);
      rrect(c, 330, 90, 940, 420, 30); fillStroke(c, 'rgba(10,20,50,.92)', 8, '#38d9ff');
      titleText(c, 'TO CLOSE THE VAULT', 800, 150, 48, '#38d9ff');
      const parts = [[500, 'rainbow', 7], [800, 'tetra', 4], [1100, 'eleven', 11]];
      for (const [x, kind, v] of parts) {
        if (kind === 'rainbow') RAINBOW.forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 10; c.beginPath(); c.arc(x, 330, 100 - i * 10, Math.PI, 0); c.stroke(); });
        if (kind === 'tetra') drawTetra(c, x, 280, 0.45, TET(P, { mood: 'happy' }));
        if (kind === 'eleven') jackBadge(c, x, 280, 2.2);
        if (P.li >= 2) titleText(c, String(v), x, 400, 60, '#ffd23f');
      }
      titleText(c, '×', 650, 300, 70, '#fff'); titleText(c, '+', 950, 300, 70, '#fff');
      titleText(c, P.flags.code39 ? '7 × 4 + 11 = 39' : '7 × 4 + 11 = ?', 800, 470, 56, '#fff');
    } }, [
      ['jack', 'Wait. With Number Sight I can see something on the Vault door. A way to CLOSE it! But it needs a code.', 'sight'],
      ['jack', 'Rainbow, times, a tetrahedron, plus, my badge. The code is made of US.', 'surprised'],
      ['tetra', 'Ren\'s rainbow has seven colours. I have four faces. And Jack\'s lucky number is eleven.', 'happy'],
      { puzzle: { id: 'e10p5', title: 'The closing code', q: 'Rainbow colours × Tetra\'s faces + Jack\'s lucky number. Do the times part first! What is the code?', show: '7 × 4 + 11 = ?', options: [22, 39, 77, 105], answer: 39,
        hints: { 22: 'That is 7 + 4 + 11. Do the times part first: 7 × 4.', 77: 'That is 7 × 11. Start with 7 × 4!', 105: 'That is 7 × 15. Do 7 × 4 FIRST, and then add the 11.' } } },
      ['mika', 'Thirty-nine! Seven fours are twenty-eight, and twenty-eight plus eleven is thirty-nine!', 'laugh', { act: P => P.flags.code39 = 1, sfx: 'chime' }],
      ['ren', 'Everybody together. Three... nine... ENTER!', 'determined'],
    ]),
    act({ ch: 'The closing code', music: 'battle', dur: 6, sfx: [[0.3, 'beep'], [0.7, 'beep'], [1.2, 'door'], [2.4, 'zap'], [3, 'rumble']] }, (c, t, P) => {
      const close = 0.5 - 0.25 * easeOut(seg(t, 1.2, 2.4));
      vaultRoom(c, P, t, close, 0); numbersOut(c, P, seg(t, 1.2, 2.4));
      castDraw(c, 'baron', P, 'fig', lerp(1300, 1050, easeOut(seg(t, 2, 2.6))), 900, 0.7, { arm: 'up', glitch: 0.4 });
      if (t > 2.4) { const g = c.createLinearGradient(1050, 400, 800, 420); g.addColorStop(0, 'rgba(224,123,255,.9)'); g.addColorStop(1, 'rgba(224,123,255,.2)'); c.strokeStyle = g; c.lineWidth = 30 + Math.sin(P.T * 30) * 6; c.beginPath(); c.moveTo(1080, 260); c.lineTo(820, 420); c.stroke(); }
      caption(c, t < 2.4 ? 'The Vault begins to close...' : 'Baron Zero holds the door open!', seg(t, 0.8, 1.2) - seg(t, 5.6, 6));
    }),
    act({ ch: 'The mask', music: 'battle', dur: 4.5, sfx: [[0.4, 'ook'], [1.4, 'zap'], [1.7, 'boom'], [3, 'ook']] }, (c, t, P) => {
      vaultRoom(c, P, t, 0.25, 0);
      castDraw(c, 'baron', P, 'fig', 1050, 900, 0.7, { arm: 'up' });
      const k = seg(t, 0.3, 1.4), back = seg(t, 1.5, 2.6);
      const mx = back > 0 ? lerp(1000, 450, back) : lerp(250, 1000, k), my = back > 0 ? 820 - Math.sin(back * Math.PI) * 250 : 820 - Math.sin(k * Math.PI) * 350;
      drawMonkey(c, mx, my, 0.5, { t: P.T, pose: back > 0 ? 'hang' : 'leap', face: back > 0 ? 'surprised' : 'angry' });
      if (t > 1.4 && t < 1.8) { flash(c, 0.4, '#e07bff'); sparkle(c, 1000, 600, 2, '#e07bff'); }
      caption(c, 'Bananas to the rescue... nearly.', seg(t, 2.4, 2.8) - seg(t, 4.1, 4.5));
    }),
    // ===================== THE MASK
    talk({ ch: 'The mask', music: 'tension', bg: 'vault', mode: 'wide', at: 0.4, faces: { ren: 'angry', mika: 'worried', jack: 'sight', tetra: 'low' },
      cast: castVault.concat([['baron', 1050, 900, 0.7, { arm: 'up' }]]), under: (c, t, P) => { drawVault(c, 800, 420, 0.9, P.T, { open: 0.25 }); } }, [
      ['baron', 'No! If the door closes, the numbers come back. And everyone goes back to being too busy to look up!'],
      ['ren', 'Why do you even care if people look up?!', 'angry'],
      ['tetra', 'Because nobody ever came. Did they, Keeper?', 'low'],
      ['baron', '...'],
      ['tetra', 'You used to play me songs. In the Library, every evening. Do you remember this one?', 'ok', { sfx: 'bell' }],
    ]),
    talk({ ch: 'The mask', music: 'sunset', mode: 'none', at: 0.4, back: (c, t, P) => {
      vaultRoom(c, P, t, 0.25, 0); c.fillStyle = 'rgba(20,10,40,.45)'; c.fillRect(0, 0, W, H);
      noteSwirl(c, P.T, 10, 0.8, 7);
      castDraw(c, 'baron', P, 'bust', 1100, 430, 0.9, { glow: 0.3 });
      drawTetra(c, 420, 380, 0.8, TET(P, { mood: P.li >= 3 ? 'low' : 'happy' }));
    } }, [
      ['baron', 'That song... I wrote that song. For a little four-faced friend.'],
      ['tetra', 'For me. You made me from a crystal shard, and you taught me to count in tens.', 'happy'],
      ['baron', 'And then I sent you away, so you would not be as lonely as I was.'],
      ['tetra', 'I was not lonely. I found friends. Real friends who look up.', 'low'],
      ['baron', 'Friends...'],
    ]),
    act({ ch: 'The mask', music: 'mystery', dur: 7, sfx: [[0.8, 'glitch'], [2, 'zap'], [3.2, 'slam'], [4.2, 'clank'], [4.5, 'clank'], [5.4, 'sparkle']] }, (c, t, P) => {
      c.fillStyle = '#0a0518'; c.fillRect(0, 0, W, H);
      const rev = seg(t, 3.2, 5);
      if (rev > 0) { c.save(); c.globalAlpha = rev; const g = c.createRadialGradient(800, 380, 20, 800, 380, 600); g.addColorStop(0, 'rgba(255,223,138,.6)'); g.addColorStop(1, 'rgba(255,223,138,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); drawBust(c, CH.oldkeeper, 800, 430, 1.2, { t: P.T, face: 'sad', blink: (P.T % 3) < 0.12 }); c.restore(); }
      if (rev < 1) { c.save(); c.globalAlpha = 1 - rev; drawBaron(c, 800, 430 + 525 * 1.7, 1.7, { t: P.T, glow: 0.3, glitch: seg(t, 0.8, 3) * 0.6 }); c.restore(); }
      const mx = 800, my = 430 + 525 * 1.7 - 500 * 1.7;
      if (t < 3.2) drawMask(c, mx, my, 1.7, P.T, { crack: seg(t, 1.6, 3), glow: 0.4 });
      else drawMask(c, mx, my, 1.7, P.T, { split: seg(t, 3.2, 4.4), glow: 0.2 });
      if (t > 3.1 && t < 3.5) flash(c, 0.8 - (t - 3.1) * 2, '#fff');
      caption(c, 'The mask cracks...', seg(t, 1.6, 2) - seg(t, 3, 3.2));
    }),
    talk({ ch: 'The Keeper', music: 'sunset', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore(); c.fillStyle = 'rgba(10,5,30,.4)'; c.fillRect(0, 0, W, H);
      const g = c.createRadialGradient(800, 380, 20, 800, 380, 600); g.addColorStop(0, 'rgba(255,223,138,.45)'); g.addColorStop(1, 'rgba(255,223,138,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      castDraw(c, 'oldkeeper', P, 'bust', 800, 430, 0.92);
    } }, [
      ['oldkeeper', 'Hello, Tetra. Hello, Code Breakers. I am... I was... the Number Keeper.', 'sad'],
      ['ren', 'YOU\'RE the Keeper? The one who looks after all the numbers in the world?', 'shock'],
      ['oldkeeper', 'For a very long time. Every sum, every clock, every bus. And nobody ever came to say thank you. Nobody ever looked up.', 'sad'],
      ['oldkeeper', 'So I put on a mask, so I would not feel lonely any more. And I thought, with no numbers, nobody would need a Keeper. I could finally rest.', 'worried'],
    ]),
    talk({ ch: 'The Keeper', music: 'sunset', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore(); c.fillStyle = 'rgba(10,5,30,.4)'; c.fillRect(0, 0, W, H);
      castDraw(c, 'oldkeeper', P, 'bust', 1150, 470, 0.7, { flip: 1, look: -0.5 });
      if (P.li >= 2) {
        rrect(c, 180, 130, 640, 380, 26); fillStroke(c, 'rgba(255,255,255,.95)', 6);
        titleText(c, P.li >= 3 ? '10' : '1 ', 500, 280, 160, INK, { stroke: '#fff' });
        if (P.li >= 3) { c.strokeStyle = '#ff4fd8'; c.lineWidth = 8; c.beginPath(); c.ellipse(560, 280, 60, 85, 0, 0, TAU); c.stroke(); }
        c.font = `700 34px ${FONT_BODY}`; c.fillStyle = INK; c.textAlign = 'center'; c.fillText(P.li >= 3 ? 'one ten, zero ones' : 'just a one?', 500, 440);
      }
    } }, [
      ['jack', 'But why call yourself Baron ZERO?', 'surprised'],
      ['oldkeeper', 'Zero is the number for nothing. And nothing is how I felt.', 'sad'],
      ['mika', 'But zero isn\'t nothing! Zero holds a place. Without it, ten would just be... one.', 'determined'],
      ['mika', 'See? The zero in ten says, there are no ones here, but there IS a ten. Zero is what makes the other numbers count.', 'happy'],
      ['oldkeeper', 'Zero holds a place for the others... I never thought of it like that.', 'surprised'],
      ['ren', 'And you\'ve got a place too. With us.', 'happy'],
    ]),
    talk({ ch: 'The Keeper', music: 'sunset', bg: 'vault', mode: 'wide', at: 0.4, faces: { ren: 'determined', mika: 'happy', jack: 'happy', tetra: 'happy', bananas: 'happy', oldkeeper: 'surprised' },
      cast: castVault.concat([['oldkeeper', 1150, 900, 0.75]]), under: (c, t, P) => { drawVault(c, 800, 420, 0.9, P.T, { open: 0.25 }); drawMask(c, 980, 690, 0.5, P.T, { split: 1, rest: 1, glow: 0 }); } }, [
      ['mika', 'But we DID come. We flew all the way up here in a balloon!', 'happy'],
      ['jack', 'And you don\'t have to keep every number on your own. We can help.', 'happy'],
      ['ren', 'That\'s what Code Breakers do. We share the hard stuff.', 'determined'],
      ['bananas', 'Ook!', 'happy', { sfx: 'ook' }],
      ['mika', 'Oh! Bananas wants to share his bananas. That\'s HUGE. He never shares his bananas.', 'surprised'],
    ]),
    talk({ ch: 'The Keeper', music: 'day', mode: 'none', at: 0.4, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore(); c.fillStyle = 'rgba(255,223,138,.12)'; c.fillRect(0, 0, W, H);
      const names = ['Ren', 'Mika', 'Jack', 'Bananas', 'Tetra', 'Keeper'];
      if (!P.flags.share) { for (let i = 0; i < 12; i++) drawBanana(c, 520 + (i % 6) * 110, 200 + Math.floor(i / 6) * 70, 0.9, (i % 3 - 1) * 0.2); }
      names.forEach((nm, i) => {
        const x = 230 + i * 228, y = 560;
        c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(x, y, 95, 38, 0, 0, TAU); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
        if (P.flags.share) { drawBanana(c, x - 30, y - 8, 0.8, -0.2); drawBanana(c, x + 30, y - 8, 0.8, 0.2); }
        c.font = `700 32px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(nm, x, y + 80);
      });
      drawMonkey(c, 1450, 330, 0.55, { t: P.T, pose: 'wave', face: P.flags.share ? 'happy' : 'cheeky' });
    } }, [
      ['tetra', 'Bananas has twelve bananas. And there are six of us, if we count the Keeper. Which we do.', 'happy'],
      { puzzle: { id: 'e10p6', title: 'Share fairly', q: 'Bananas shares 12 bananas fairly between 6 friends. How many bananas does each friend get?', show: '12 ÷ 6 = ?', options: [2, 3, 6, 72], answer: 2,
        hints: { 3: '3 each would need 18 bananas. Too many!', 6: '6 each? Then only 2 friends would get any!', 72: 'That is 12 × 6. We are sharing, so we divide!' } } },
      ['jack', 'Two each! Twelve shared between six is two.', 'grin', { act: P => P.flags.share = 1, sfx: 'pop' }],
      ['bananas', 'Ook... ook.', 'sad'],
      ['ren', 'He looks like it hurts a bit. But he\'s doing it anyway.', 'laugh'],
      ['oldkeeper', 'I cannot remember the last time anyone shared anything with me. Thank you, Bananas.', 'happy'],
    ]),
    act({ ch: 'The Keeper', music: 'victory', dur: 6.5, sfx: [[0.4, 'powerup'], [1.8, 'door'], [2.8, 'chime'], [3.4, 'sparkle']] }, (c, t, P) => {
      const close = 0.25 * (1 - easeOut(seg(t, 1.2, 2.8)));
      c.save(); cam(c, 800, 450, 1); BG.vault(c); c.restore();
      drawVault(c, 800, 420, 0.9, P.T, { open: close, crystal: t > 2.8 });
      numbersOut(c, P, seg(t, 0.5, 2) * (1 - seg(t, 5, 6.5) * 0.5));
      drawFig(c, CH.oldkeeper, 1200, 900, 0.75, { t: P.T, pose: 'cheer', face: 'happy', facing: -1 });
      if (t > 2.8) { const g = c.createRadialGradient(800, 420, 10, 800, 420, 500); g.addColorStop(0, `rgba(255,255,255,${0.6 * (1 - seg(t, 2.8, 4.5))})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
      caption(c, 'The Zero Vault is sealed. The numbers are free!', seg(t, 3, 3.4) - seg(t, 6, 6.5));
    }),
    // ===================== HOME
    act({ ch: 'Home', music: 'victory', dur: 6, fade: 0.6, sfx: [[1, 'sparkle'], [2, 'chime'], [3, 'sparkle'], [4, 'chime']] }, (c, t, P) => {
      cityDay(c, P, seg(t, 0.8, 4.8), 1 - seg(t, 0.3, 2.5));
      digits(c, t, 104, 40, (i, ph, sp) => ({ x: (ph * 1600 + t * 60) % 1600, y: (t * sp * 90 + ph * 900) % 900, a: 0.7 * (1 - seg(t, 4.5, 6)) }));
      caption(c, 'In Aurora Bay, the numbers come home.', seg(t, 0.6, 1) - seg(t, 5.5, 6));
    }),
    talk({ ch: 'Home', music: 'day', mode: 'none', at: 0.5, back: (c, t, P) => {
      cityDay(c, P, 1, 0);
      for (let i = 0; i < 5; i++) drawFolk(c, i, 200 + i * 300, 940, 0.55, P, { pose: P.li >= 1 ? 'point' : 'walk', facing: i % 2 ? -1 : 1 });
    } }, [
      ['narrator', 'Bus thirty-seven. Two pounds fifty. Number eleven. Nine forty-five. Every number came home.'],
      ['narrator', 'And then the people of Aurora Bay did something they had not done for a very long time. They looked up.'],
    ]),
    talk({ ch: 'Home', music: 'day', bg: 'market', mode: 'two', cast: ['ren', 'jack'], at: 0.4, faces: { ren: 'laugh', jack: 'grin' } }, [
      ['ren', 'One bus! Two bikes! Three seagulls! FOUR market stalls! I can count EVERYTHING again!', 'laugh'],
      ['jack', 'You\'ve counted everything since episode one... I mean, since the day I met you.', 'grin'],
      ['ren', 'And I\'m never, ever going to stop.', 'laugh'],
    ]),
    act({ ch: 'Home', music: 'sunset', dur: 6, sfx: [[0.6, 'sparkle'], [2.2, 'chime']] }, (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5ab0ff'); g.addColorStop(1, '#ffe2b8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      const k = easeOut(seg(t, 0.8, 3.5));
      RAINBOW.forEach((col, i) => { c.save(); c.globalAlpha = 0.7; c.strokeStyle = col; c.lineWidth = 26; c.beginPath(); c.arc(800, 760, 640 - i * 26, Math.PI, Math.PI + Math.PI * k); c.stroke(); c.restore(); });
      skyIsland(c, 800, 470, 0.55);
      c.fillStyle = '#2f6a9a'; c.fillRect(0, 760, W, 140);
      for (let i = 0; i < 5; i++) drawFolk(c, i, 180 + i * 320, 990, 0.55, P, { pose: 'point', face: 'surprised' });
      caption(c, 'A rainbow, all the way round the Sky Library.', seg(t, 2.6, 3) - seg(t, 5.5, 6));
    }),
    talk({ ch: 'Home', music: 'sunset', mode: 'none', at: 0.5, back: (c, t, P) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5ab0ff'); g.addColorStop(1, '#ffe2b8'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      RAINBOW.forEach((col, i) => { c.save(); c.globalAlpha = 0.7; c.strokeStyle = col; c.lineWidth = 26; c.beginPath(); c.arc(800, 760, 640 - i * 26, Math.PI, TAU); c.stroke(); c.restore(); });
      skyIsland(c, 800, 470, 0.55);
      c.fillStyle = '#2f6a9a'; c.fillRect(0, 760, W, 140);
      prismIcon(c, 1350, 260, 0.9, P.flags.white ? 1 : 0, P.T);
    } }, [
      ['ren', 'Look at that! A rainbow round the whole Library!', 'laugh'],
      ['mika', 'Sunlight shining through the Library\'s crystal. Just like your prism, Ren.', 'happy'],
      { puzzle: { id: 'e10p7', title: 'Rainbow science', q: 'A prism splits white sunlight into a rainbow. So what is white light really made of?', options: ['only white', 'all the colours mixed', 'just yellow', 'darkness'], answer: 'all the colours mixed',
        hints: { 'only white': 'If it were only white, the prism would have nothing to split!', 'just yellow': 'Sunlight can look yellow, but a prism finds red, orange, green, blue and more inside it.', 'darkness': 'Darkness is when there is no light at all.' } } },
      ['tetra', 'All the colours, mixed together! Red, orange, yellow, green, blue, indigo, violet. Seven colours.', 'happy', { act: P => P.flags.white = 1, sfx: 'chime' }],
      ['jack', 'Seven colours. Seven gates. Seven code locks every episode. I knew it was all connected.', 'sight'],
    ]),
    talk({ ch: 'The Library', music: 'day', bg: 'libday', mode: 'wide', fade: 0.6, at: 0.5, faces: { ren: 'happy', mika: 'happy', jack: 'grin', oldkeeper: 'happy', tetra: 'happy', bananas: 'happy' },
      cast: [['ren', 330, 880, 0.55], ['mika', 200, 880, 0.53], ['jack', 470, 880, 0.53], ['tetra', 340, 520, 0.35], ['bananas', 580, 880, 0.35], ['oldkeeper', 800, 860, 0.6]],
      over: (c, t, P) => { for (let i = 0; i < 5; i++) drawFolk(c, i, 1000 + i * 120, 900 + (i % 2) * 20, 0.45, P, { pose: i % 2 ? 'wave' : 'walk', facing: -1 }); } }, [
      ['oldkeeper', 'They came. Look at them all. They actually came.', 'happy'],
      ['ren', 'We never asked your name. Your real name, not Keeper.', 'happy'],
      ['oldkeeper', 'My name... I had almost forgotten it. My name is Orin.', 'happy', { sfx: 'chime' }],
      ['mika', 'Nice to meet you, Orin!', 'laugh'],
      ['oldkeeper', 'From now on, the Library will come down to the sea every year, not every hundred years. So everyone can visit.', 'happy'],
      ['jack', 'Every year instead of every hundred? That\'s a hundred visits instead of one!', 'grin'],
    ]),
    talk({ ch: 'The Library', music: 'sunset', bg: 'libday', cam: [800, 560, 1.4], mode: 'two', cast: ['tetra', 'oldkeeper'], at: 0.4, faces: { tetra: 'ok', oldkeeper: 'happy' } }, [
      ['tetra', 'Orin... do I have to stay here with you now? I would. If you need me.', 'low'],
      ['oldkeeper', 'You have friends down there, little one. Stay with them. Keep the numbers safe, together.', 'happy'],
      ['oldkeeper', 'Just... come and visit.', 'shy'],
      ['tetra', 'Every week. I promise. I will even count the days.', 'happy'],
      ['bananas', 'Ook!', 'happy'],
    ]),
    act({ ch: 'The Library', music: 'victory', dur: 6, sfx: [[0.8, 'fireworks'], [2, 'fireworks'], [3.2, 'fireworks'], [4.4, 'fireworks']] }, (c, t, P) => {
      c.fillStyle = '#1a1450'; c.fillRect(0, 0, W, H);
      for (let k = 0; k < 10; k++) {
        const t0 = 0.2 + k * 0.55, f = seg(t, t0, t0 + 1.6); if (f <= 0 || f >= 1) continue;
        const r = rng(600 + k), x = 200 + r() * 1200, y = 130 + r() * 300, col = RAINBOW[k % 7];
        for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, rr = easeOut(f) * 230; c.globalAlpha = 1 - f * f; c.fillStyle = i % 2 ? col : '#fff'; c.beginPath(); c.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr + f * f * 60, 9, 0, TAU); c.fill(); }
        c.globalAlpha = 1;
      }
      c.fillStyle = '#0e0a30'; c.fillRect(0, 700, W, 200);
      drawFig(c, CH.mika, 380, 880, 0.6, F('mika', P, { pose: 'cheer', face: 'laugh' }));
      drawFig(c, CH.ren, 600, 880, 0.62, F('ren', P, { pose: 'cheer', face: 'laugh' }));
      drawFig(c, CH.jack, 820, 880, 0.6, F('jack', P, { pose: 'cheer', face: 'laugh' }));
      drawFig(c, CH.oldkeeper, 1100, 880, 0.62, { t: P.T, pose: 'wave', face: 'happy', facing: -1 });
      drawMonkey(c, 960, 880, 0.4, { t: P.T, pose: 'wave', face: 'happy' });
      drawTetra(c, 700, 420, 0.45, TET(P, { mood: 'happy' }));
    }),
    act({ ch: 'The Library', music: 'day', dur: 10, sfx: [[0.2, 'swish'], [2.6, 'swish'], [5.1, 'swish'], [7.6, 'swish']] }, (c, t, P) => {
      const panels = [['park', 'Fountain Park sparkles again.'], ['hall', 'The orchestra plays every number.'], ['harbour', 'The harbour tunnel is safe and dry.'], ['workshop', 'And Mika starts a new invention...']];
      const i = Math.min(3, Math.floor(t / 2.5)), lt = t - i * 2.5;
      c.save(); cam(c, 800 + lt * 20, 450, 1.08); BG[panels[i][0]](c, P.T); c.restore();
      if (i === 0) { c.fillStyle = '#9aa4b8'; c.beginPath(); c.ellipse(800, 720, 260, 60, 0, 0, TAU); c.fill(); c.fillStyle = '#5ec8ff'; c.beginPath(); c.ellipse(800, 712, 230, 44, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(150,220,255,.9)'; c.lineWidth = 10; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(800, 700); c.quadraticCurveTo(800 + j * 60, 420 + Math.sin(P.T * 6 + j) * 10, 800 + j * 110, 700); c.stroke(); } }
      if (i === 1) noteSwirl(c, P.T, 10, 0.8, 5);
      if (i === 3) { drawFig(c, CH.mika, 800, 900, 0.7, { t: P.T, pose: 'think', face: 'grin' }); drawMonkey(c, 1050, 880, 0.4, { t: P.T, pose: 'sit', face: 'cheeky' }); }
      caption(c, panels[i][1], seg(lt, 0.2, 0.5) - seg(lt, 2.2, 2.5));
      flash(c, 1 - seg(lt, 0, 0.3), '#fff');
    }),
    talk({ ch: 'The Library', music: 'sunset', bg: 'harbour', mode: 'wide', at: 0.5, faces: { ren: 'happy', mika: 'happy', jack: 'happy', tetra: 'happy', bananas: 'happy' },
      cast: [['mika', 420, 880, 0.62], ['ren', 640, 880, 0.64, { pose: 'point' }], ['jack', 860, 880, 0.62, { facing: -1 }], ['tetra', 640, 400, 0.42], ['bananas', 1040, 880, 0.4]] }, [
      ['ren', 'Seven gates. Ten adventures. And we did it all together.', 'happy'],
      ['jack', 'Rule number one?', 'grin'],
      ['mika', 'Never split up!', 'laugh'],
      ['tetra', 'Code Breakers... together!', 'happy', { sfx: 'chime' }],
    ]),
    // ===================== CREDITS
    act({ ch: 'Credits', music: 'theme', dur: 22, fade: 0.8 }, (c, t, P) => {
      c.fillStyle = '#100a2e'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) sparkle(c, (i * 293 + t * 40) % 1600, 100 + (i * 157) % 700, 0.8 + Math.sin(t * 3 + i) * 0.4, RAINBOW[i]);
      const eps = [typeof EP1 !== 'undefined' && EP1, EP2, EP3, EP4, EP5, EP6, EP7, EP8, EP9, EP10].filter(Boolean);
      const rows = [['title', 'PRISM CODE'], ['big', 'Season 1'], ['gap'], ['head', 'Starring'], ['row', 'Ren Hoshino, who counts everything'], ['row', 'Mika Aoyama, who can build anything'], ['row', 'Jack, who sees the maths in everything'], ['row', 'Bananas, who is very cheeky'], ['row', 'Tetra, 4 faces and 1 big heart'], ['row', 'Orin, the Number Keeper'], ['gap'], ['head', 'Jack and Bananas were designed by'], ['row', 'our very own Code Breaker'], ['gap'], ['head', 'Episodes']]
        .concat(eps.map(e => ['row', e.num + '. ' + e.title])).concat([['gap'], ['head', 'And starring YOU'], ['row', 'for cracking every code lock'], ['gap'], ['big', 'Thank you for watching!']]);
      let y = 950 - t * 95;
      for (const [k, txt] of rows) {
        if (k === 'gap') { y += 60; continue; }
        if (y > -80 && y < 980) {
          if (k === 'title') logo(c, 800, y, 0.7, t);
          else if (k === 'big') titleText(c, txt, 800, y, 72, '#ffd23f');
          else if (k === 'head') titleText(c, txt, 800, y, 44, '#38d9ff');
          else { c.font = `600 38px ${FONT_BODY}`; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 800, y); }
        }
        y += k === 'title' ? 170 : k === 'big' ? 110 : 64;
      }
      flash(c, seg(t, 21, 22), '#000');
    }),
    // ===================== AFTER THE CREDITS
    talk({ ch: 'After the credits', music: 'mystery', mode: 'none', fade: 1, at: 0.8, back: (c, t, P) => {
      c.save(); cam(c, 800, 450, 1); BG.skyroute(c); c.restore(); c.fillStyle = 'rgba(0,0,20,.35)'; c.fillRect(0, 0, W, H);
      const k = easeOut(seg(t, 0.5, 4));
      c.save(); c.strokeStyle = `rgba(127,255,212,${k})`; c.lineWidth = 6; c.shadowColor = '#7fffd4'; c.shadowBlur = 30; c.beginPath(); c.moveTo(1180, 0); c.lineTo(1150, 120); c.lineTo(1190, 200); c.lineTo(1160, 330 * k + 200); c.stroke(); c.restore();
      drawInfIsland(c, 1170, 520, 0.6, P.T, k);
    } }, [
      ['narrator', 'That night, far out over the sea, the sky cracked open. Just a little.'],
      ['voice2', 'Seven gates closed.'],
      ['voice2', 'Infinity opens.', '', { sfx: 'rumble' }],
    ]),
    act({ ch: 'After the credits', music: 'mystery', dur: 8, sfx: [[1.5, 'step'], [3.6, 'clank'], [5.2, 'glitch']] }, (c, t, P) => {
      c.save(); cam(c, 800, 600, 1.5); BG.vault(c); c.restore(); c.fillStyle = 'rgba(0,0,10,.5)'; c.fillRect(0, 0, W, H);
      const reach = easeOut(seg(t, 1.6, 3.4)), lift = easeOut(seg(t, 3.6, 5));
      drawMask(c, 800, 700, 0.9, P.T, { split: 1, rest: 1, only: -1, glow: 0.1 });
      c.save(); c.translate(0, -lift * 260); drawMask(c, 800, 700, 0.9, P.T, { split: 1, rest: 1, only: 1, glow: seg(t, 3.8, 5) }); c.restore();
      drawGlove(c, 850, 660 - lift * 260, 0.9, reach);
      if (t > 5.4) titleText(c, 'SEASON 2', 460, 220, 120, '#7fffd4', { skew: -0.1 });
      if (t > 6.2) titleText(c, 'COMING SOON...', 460, 340, 60, '#fff', { skew: -0.1 });
      flash(c, seg(t, 7.3, 8), '#000');
    }),
  ],
};
