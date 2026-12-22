/* The đàn class: Vũ plays a line, the learner plays it back, line by line, then both play the whole tune. Ten strings numbered
   in Chinese. A wrong string is only a wrong string: it sounds, the right one glows, and the line goes on.
   data = d/dan.json (what Vũ says, names of the tunes). Finished tunes: S.game.life['dan_' + n] = [times, day]. */
window.makeDan = ({data, S, save, today, frame, tell, cheer, esc, V, go, speak, played, $}) => {
  const NUM = '一二三四五六七八九十', STEP = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], F = STEP.map(s => 220 * 2 ** (s / 12)), nhac = window.nhac;
  /* lines of [string, beats]; written for this game */
  const TUNE = [
    {bpm: 76, l: [[[0, 1], [1, 1], [2, 1], [3, 1], [4, 2]], [[4, 1], [3, 1], [2, 1], [1, 1], [0, 2]], [[2, 1], [3, 1], [4, 1], [5, 1], [4, 2]], [[4, 1], [3, 1], [2, 1], [1, 1], [0, 3]]]},
    {bpm: 80, l: [[[2, 1], [2, 1], [3, 1], [2, 2]], [[1, 1], [1, 1], [2, 1], [1, 2]], [[2, 1], [3, 1], [4, 1], [4, 2]], [[3, 1], [2, 1], [1, 1], [0, 3]]]},
    {bpm: 116, l: [[[0, 1], [2, 1], [1, 1], [3, 2]], [[2, 1], [4, 1], [3, 1], [5, 2]], [[5, 1], [3, 1], [4, 1], [2, 1], [3, 2]], [[1, 1], [4, 1], [2, 1], [0, 1], [0, 2]]]},
    {bpm: 96, l: [[[5, 1], [4, 1], [3, 2]], [[6, 1], [5, 1], [4, 2]], [[4, 1], [3, 1], [2, 2]], [[5, 1], [4, 1], [2, 1], [3, 1], [1, 1], [0, 3]]]},
    {bpm: 88, l: [[[3, 1], [5, 1], [4, 1], [5, 2]], [[3, 1], [5, 1], [4, 1], [6, 2]], [[3, 1], [5, 1], [4, 1], [7, 2]], [[6, 1], [5, 1], [4, 1], [3, 1], [3, 3]]]},
    {bpm: 60, l: [[[0, 1], [3, 1], [4, 2]], [[5, 1], [4, 1], [3, 1], [4, 2]], [[2, 1], [3, 1], [5, 1], [7, 2]], [[6, 1], [5, 1], [4, 1], [3, 1], [5, 3]]]}
  ];
  const times = i => (S.game.life['dan_' + i] || [0])[0], one = l => l[Math.floor(Math.random() * l.length)];
  /* a string sounds; false when the sound is off */
  function sound(i, v = .75, wait = 0) { const b = window.snd.bus(); if (!b) return false; nhac.pluck(b.ac, b.to, b.ac.currentTime + .005 + wait, F[i], v, Math.random() < .3 ? .02 : 0); return true; }
  /* two people play a tune by themselves: the đàn, and a soft guitar an octave below; stops when `sel` leaves the page */
  window.makeDan.duet = (n, sel) => {
    const me = ++run, T = TUNE[n], beat = 60000 / T.bpm; let t = 200; nhac.hush(true);
    T.l.flat().forEach(([i, len]) => { setTimeout(() => { const b = window.snd.bus(); if (me !== run || !$(sel) || !b) return; const c = b.ac.currentTime + .01; nhac.pluck(b.ac, b.to, c, F[i], .7, len > 1 ? .02 : 0); nhac.pluck(b.ac, b.to, c + .02, F[i] / 2, .4); if (len > 1) nhac.pluck(b.ac, b.to, c + beat / 1000, F[(i + 2) % 5] / 2, .3); }, t); t += len * beat; });
    setTimeout(() => { if (me === run) nhac.hush(false); }, t + 800);
  };
  let run = 0;                                       // a number for whatever is playing by itself; a new page or a tap stops it
  const harp = () => `<div class="harp" id="hp" role="group" aria-label="Mười dây đàn">${F.map((_, i) => `<button class="str" data-i="${i}" aria-label="Dây ${i + 1}" style="--t:${(4.4 - i * .28).toFixed(1)}px;--b:${18 + i * 5.5}%"><span class="han">${NUM[i]}</span><i></i><u></u></button>`).join('')}</div>`;
  const shake = (i, cls = '') => { const e = $(`#hp [data-i="${i}"]`); if (!e) return; e.classList.remove('hit', 'miss'); void e.offsetWidth; e.classList.add('hit'); if (cls) e.classList.add(cls); clearTimeout(e.t); e.t = setTimeout(() => e.classList.remove('hit', 'miss'), 520); };
  /* touch and mouse both ring at once, and sliding over the strings rings each of them */
  function strings(f) {
    const h = $('#hp'); let down = false, last = -1; const at = e => { const x = document.elementFromPoint(e.clientX, e.clientY), b = x && x.closest('.str'); return b ? +b.dataset.i : -1; };
    h.onpointerdown = e => { const i = at(e); if (i < 0) return; down = true; last = i; if (h.setPointerCapture) try { h.setPointerCapture(e.pointerId); } catch (x) {} f(i, false); };
    h.onpointermove = e => { if (!down) return; const i = at(e); if (i >= 0 && i !== last) { last = i; f(i, true); } }; h.onpointerup = h.onpointercancel = () => { down = false; last = -1; };
    h.onclick = e => { if (e.detail === 0) { const b = e.target.closest('.str'); if (b) f(+b.dataset.i, false); } };
    const keys = e => { if (!h.isConnected) { document.removeEventListener('keydown', keys); return; } if (/^\d$/.test(e.key) && !e.repeat) f(e.key === '0' ? 9 : e.key - 1, false); }; document.addEventListener('keydown', keys);
  }
  /* plays lines while the strings light up */
  function show(lines, bpm, done) {
    const me = ++run, beat = 60000 / bpm; let t = 250; const all = lines.flat();
    all.forEach(([i, n]) => { setTimeout(() => { if (me === run && $('#hp')) { sound(i); shake(i); } }, t); t += n * beat; }); setTimeout(() => { if (me === run && $('#hp')) done(); }, t);
  }
  const vu = (t, cls) => { const m = $('#msg'); if (m) { m.className = 'msg ' + (cls || ''); m.textContent = window.hero.text(t); } };
  const quiet = () => { if (!window.snd.bus()) vu('Máy đang tắt tiếng. Bạn bật loa lên thì mới nghe được đàn.'); };
  const word = x => `<button class="hz" data-say="${esc(x[0])}"><b class="han">${esc(x[0])}</b> ${esc(x[1])}<small>${esc(x[2])}</small></button>`;
  const says = root => root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));

  function page() {
    nhac.hush(false); const nx = TUNE.findIndex((_, i) => !times(i)), first = nx < 0 ? [...TUNE.keys()].sort((a, b) => times(a) - times(b))[0] : nx;
    $('#app').innerHTML = `<div class="two">${V.scene('dan', one(data.mo))}<div><div class="card"><h2>${esc(data.bai[first].t)}</h2><p>Mình đánh trước một câu, bạn đánh lại câu đó. Bốn câu là xong một bài. Lạc nốt cũng không sao cả.</p><div class="row"><button class="gobtn" id="in">Ngồi vào đàn</button><button class="b o" id="free">Gảy chơi thôi</button></div></div>
      <h2 class="dayh">Chọn bài khác</h2><div class="past" id="ds">${data.bai.map((b, i) => `<button class="b o" data-i="${i}">${esc(b.t)}${times(i) ? ' ✓' : ''}</button>`).join('')}</div></div></div>`;
    $('#in').onclick = () => learn(first); $('#free').onclick = free; $('#ds').onclick = e => { const b = e.target.closest('button'); if (b) learn(+b.dataset.i); };
  }
  function free() {
    nhac.hush(true); run++; frame('dan', 0, 0, `<div class="desk one"><h2 style="margin:0 0 8px">Gảy chơi</h2>${harp()}${V.talk('vu', 'Mười dây này gảy dây nào cạnh dây nào cũng êm. Bạn thử lướt ngón tay qua cả hàng xem.')}<div class="row"><button class="b o" id="bk">Nghỉ tay</button></div></div>`, 'dan');
    strings((i, sl) => { sound(i, sl ? .5 : .75); shake(i); }); $('#bk').onclick = () => go('dan'); quiet(); scrollTo(0, 0);
  }
  function learn(n) {
    nhac.hush(true); const T = TUNE[n], B = data.bai[n]; let li = 0, k = 0, slips = 0, mine = false;
    const dots = () => { const d = $('#dt'); if (d) d.innerHTML = T.l[li].map((_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join(''); }, glow = i => { document.querySelectorAll('.str.next').forEach(e => e.classList.remove('next')); if (i >= 0) $(`#hp [data-i="${i}"]`).classList.add('next'); };
    const line = () => {
      run++; k = 0; slips = 0; mine = false;
      frame('dan', li, T.l.length, `<div class="desk one"><h2 style="margin:0 0 2px">${esc(B.t)}</h2><p class="note" style="margin:0 0 8px">Câu ${li + 1} trên ${T.l.length}</p>${harp()}<div class="beats" id="dt" aria-hidden="true"></div>${V.talk('vu', li ? 'Nghe câu tiếp theo nhé.' : 'Mình đánh trước, bạn nhìn dây nào rung.')}<div class="row" id="go"><button class="b o" id="ag">Nghe lại câu này</button><button class="b o" id="sk">Bỏ qua câu này</button></div></div>`, 'dan');
      strings((i, sl) => { if (!mine) { run++; mine = true; } hit(i, sl); }); $('#ag').onclick = demo; $('#sk').onclick = next; dots(); quiet(); demo(); scrollTo(0, 0);
    };
    const demo = () => { mine = false; k = 0; dots(); glow(-1); if (window.snd.bus()) vu('Nghe nhé.'); show([T.l[li]], T.bpm, () => { mine = true; if (window.snd.bus()) vu('Tới lượt bạn.'); if (!times(n) && !li || slips > 2) glow(T.l[li][0][0]); }); };
    const hit = (i, sl) => {
      if (k >= T.l[li].length) { sound(i, .5); shake(i); return; } const want = T.l[li][k][0];
      if (i !== want) { if (sl) return; sound(i, .5); shake(i, 'miss'); slips++; vu(one(data.lo)); glow(want); return; }
      sound(i); shake(i); k++; dots(); glow(slips && k < T.l[li].length ? T.l[li][k][0] : -1);
      if (k === T.l[li].length) { vu(one(data.khen), 'good'); cheer($('#dt')); $('#go').innerHTML = `<button class="gobtn" id="nx">${li + 1 < T.l.length ? 'Câu tiếp' : 'Đánh cả bài'}</button>`; $('#nx').onclick = next; $('#nx').scrollIntoView({block: 'nearest'}); }
    };
    const next = () => { if (++li < T.l.length) line(); else whole(); };
    /* the whole tune by itself, Vũ and the hero together; it can be left at any moment */
    const whole = () => {
      frame('dan', 1, 1, `<div class="one"><div class="scene">${V.panel(['tea', 'vu hai', '', `${B.t}, hai người cùng đàn.`])}</div>${harp()}<div class="row"><button class="gobtn" id="nx">Nghe đủ rồi</button></div></div>`, 'dan');
      strings(i => { sound(i, .45); shake(i); }); show([...T.l, ...T.l], T.bpm, end); $('#nx').onclick = end; scrollTo(0, 0);
    };
    const end = () => {
      run++; S.game.life['dan_' + n] = [times(n) + 1, today()]; save(); played('dan'); window.snd.play('done'); nhac.hush(false);
      frame('dan', 1, 1, `<div class="one">${V.panel(['tea', 'vu hai', 'vu', one(data.chao)])}<div class="leaf"><p class="note" style="margin:0">Tên bài này bằng tiếng Trung</p>${word(B.han)}<p class="note" style="margin:8px 0 0">Vũ hay nói trong lớp đàn</p>${word(one(data.han))}</div><div class="row"><button class="gobtn" id="bk">Về Quán trà</button><button class="b o" id="mo">Bài khác</button></div></div>`, 'dan');
      says($('#app')); $('#bk').onclick = () => go('tra'); $('#mo').onclick = () => go('dan'); scrollTo(0, 0);
    };
    line();
  }
  window.makeDan.TUNE = TUNE;
  return {page, stop() { run++; nhac.hush(false); }};
};
