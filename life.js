/* Free time in the village: the bookshop (reading a few lines), the dojo (strokes to a drum beat)
   and the palm tree (small talk in Chinese). Each place tells its own story, one new part a day;
   parts already seen can be opened again. Nothing here is scored or changes the review schedule. */
window.makeLife = ({data, S, save, today, frame, soon, tell, cheer, esc, V, go, speak, makeWriter, coin = () => {}, $}) => {
  const PAGE = {sach: 'doc', vo: 'net', dua: 'dua', pv: 'pv'};          // the page each set of stories lives on
  const {g: GLOSS, e: PARTS} = data, snd = window.snd;
  const at = k => (S.game.life[k] || [0, ''])[0], seenToday = k => (S.game.life[k] || [0, ''])[1] === today();
  const isNew = k => at(k) < PARTS[k].length && (k === 'pv' || !seenToday(k));
  const fresh = () => Object.fromEntries(Object.keys(PARTS).map(k => [k, isNew(k)]));
  const line = k => isNew(k) ? PARTS[k][at(k)].t : seenToday(k) ? 'Hôm nay đã ghé, mai có chuyện mới' : 'Ghé chơi, xem lại chuyện cũ';
  const HELLO = {sach: ['Mình vừa dịch thêm vài câu. Demian đọc thử nhé?', 'Hôm nay đọc đủ rồi. Ngồi chơi, hoặc lật lại trang cũ.'], vo: ['Vào sàn đi em. Chào đã, rồi tập.', 'Hôm nay tập đủ rồi. Muốn ôn bài cũ thì cứ lên sàn.'], pv: ['Mày qua đây tao nói nhỏ. Chuyện này tao chỉ kể với mình mày.', 'Chuyện cũ hả? Kể lại thì được, nhưng đừng cười to quá.'], dua: ['Ngồi đi mày. Hôm nay nói tiếng Trung nhé!', 'Mai lại ra đây nhé. Giờ kể lại chuyện cũ cũng được.']};
  const ABOUT = {sach: 'Đọc vài câu ngắn, chạm vào từ chưa biết để xem nghĩa, rồi trả lời một câu.', vo: 'Mỗi buổi một loại nét, ba chữ. Viết đúng một nét thì trống đánh một tiếng. Trống chờ bạn, không giục.', pv: 'Chuyện của Phong và Lâm Vũ, còn bạn là người giữ bí mật ở giữa. Xem chuyện, rồi đáp lại hai người bằng tiếng Trung.', dua: 'Nghe bạn hỏi bằng tiếng Trung rồi chọn câu đáp cho hợp.'};
  const EAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12H10L17 5V27L10 20H4Z" fill="var(--gold)" stroke="var(--pen)" stroke-width="2" stroke-linejoin="round"/><path d="M21 11Q25 16 21 21M25 7Q32 16 25 25" fill="none" stroke="var(--pen)" stroke-width="2" stroke-linecap="round"/></svg>';
  const join = s => s.replace(/ /g, ''), low = () => (S.game.lv !== undefined && S.game.lv < 2);
  /* below HSK 2 every word carries its sound */
  const ruby = w => low() && GLOSS[w] ? `<ruby>${w}<rt style="font:500 12px/1.3 'Be Vietnam Pro',sans-serif">${esc(GLOSS[w][0])}</rt></ruby>` : w, opt = s => low() ? s.split(' ').map(w => esc(w).replace(/[一-鿿]+/g, ruby)).join(' ') : esc(join(s));
  const words = s => s.split(' ').map(w => `<span style="white-space:nowrap">${esc(w).replace(/[一-鿿]+/g, m => `<button data-w="${m}">${ruby(m)}</button>`)}</span>`).join(low() ? ' ' : '<wbr>');
  const panels = l => `<div class="tps n${l.length}">${l.map(V.panel).join('')}</div>`;
  /* for the sheet behind "?": the words of a line, each with its sound and meaning */
  const gloss = l => [...new Set(l.flatMap(s => s.match(/[一-鿿]+/g) || []))].filter(w => GLOSS[w]).map(w => `<b class="han">${esc(w)}</b> ${esc(GLOSS[w][0])}: ${esc(GLOSS[w][1])}`).join('<br>');
  const hint = (t, h) => { if (window.help) window.help.set({t, h}); };
  const hear = s => { if (!speak(join(s))) tell('Máy này không đọc được tiếng Trung.'); };
  /* tapping a word shows its sound and meaning in the strip below */
  const lookUp = e => { const b = e.target.closest('[data-w]'); if (!b) return false; document.querySelectorAll('.zh .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const [p, m] = GLOSS[b.dataset.w]; $('#gl').innerHTML = `<b>${esc(b.dataset.w)}</b> ${esc(p)}: ${esc(m)}`; return true; };

  function page(k) {
    const n = at(k), now = isNew(k), past = PARTS[k].slice(0, n);
    $('#app').innerHTML = `<div class="two">${V.scene(PAGE[k], HELLO[k][now ? 0 : 1])}<div><div class="card">${now ? `<h2>${esc(PARTS[k][n].t)}</h2><p>${ABOUT[k]}</p><button class="gobtn" id="in">${{sach: window.hero.text('Đọc cùng Văn'), vo: 'Lên sàn', dua: 'Ngồi xuống', pv: n ? 'Xem tiếp' : 'Nghe Phong kể'}[k]}</button>` : `<h2>${n >= PARTS[k].length ? 'Chuyện cũ kể lại' : 'Mai có chuyện mới'}</h2><p>${ABOUT[k]}</p>`}</div>
      ${past.length ? `<div class="sec" style="margin-top:18px"><h2>Đã qua</h2><p class="note">Chạm để xem lại và luyện thêm.</p><div class="past" id="ps">${past.map((e, i) => `<button class="b o" data-i="${i}">${esc(e.t)}</button>`).join('')}</div></div>` : ''}</div></div>`;
    if (now) $('#in').onclick = () => play(k, n);
    if (past.length) $('#ps').onclick = e => { const b = e.target.closest('button'); if (b) play(k, +b.dataset.i); };
  }

  const held = {};                                   // where the dojo or the palm tree was left, while the page is open
  function play(k, i) {
    const e = PARTS[k][i];
    const end = () => {
      delete held[e.t];
      if (i === at(k) && isNew(k)) { S.game.life[k] = [i + 1, today()]; save(); coin(12); }
      snd.play('done');
      frame(k, 1, 1, `<div class="one">${panels(e.z)}<div class="row">${k === 'pv' && i + 1 < PARTS[k].length ? '<button class="gobtn" id="on">Xem tiếp phần sau</button>' : ''}${e.m ? `<button class="b o" id="mu">${esc(e.m[1])}</button>` : ''}<button class="${k === 'pv' && i + 1 < PARTS[k].length ? 'b o' : 'gobtn'}" id="bk">Về ${V.PLACE[V.PLACE[PAGE[k]].in].n}</button></div></div>`, PAGE[k]);
      $('#bk').onclick = () => go(V.PLACE[PAGE[k]].in); if ($('#on')) $('#on').onclick = () => play(k, i + 1); if (e.m) { $('#mu').onclick = () => window.makeDan.duet(e.m[0], '#mu'); soon(() => window.makeDan.duet(e.m[0], '#mu'), 900); } scrollTo(0, 0);
    };
    if (held[e.t]) { ({vo: train, dua: chat, pv: chat})[k](e, end); scrollTo(0, 0); return; }
    frame(k, 0, 1, `<div class="one"><h2 style="margin:0 0 10px">${esc(e.t)}</h2>${panels(e.a)}<div class="row"><button class="gobtn" id="nx">${{sach: 'Đọc thử', vo: 'Vào tập', dua: 'Nói chuyện', pv: 'Tới lượt bạn'}[k]}</button></div></div>`, PAGE[k]);
    scrollTo(0, 0);
    if (e.a.some(p => p[1].includes('muc'))) soon(() => snd.play('meow'), 600);
    $('#nx').onclick = () => { snd.play('page'); ({sach: read, vo: train, dua: chat, pv: chat})[k](e, end); scrollTo(0, 0); };
  }

  function read(e, end) {
    const ask = [e.q[1], e.q[2], e.q[3]].map(t => [Math.random(), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    frame('sach', 0, 0, `<div class="desk one"><div class="board book" style="padding-left:34px"><ul class="lines" id="ln">${e.s.map(([z, v], i) => `<li><div><span class="zh">${words(z)}</span><span class="vi" hidden>${esc(v)}</span></div><button class="ear" data-i="${i}" aria-label="Nghe câu này">${EAR}</button></li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">Chạm vào một từ để xem cách đọc và nghĩa.</p></div>
      ${V.talk('van', esc(e.q[0]))}<div class="opts" id="op">${ask.map(t => `<button>${esc(t)}</button>`).join('')}</div>
      <div class="row"><button class="b o" id="vi">Hiện nghĩa cả đoạn</button><span id="go"></span></div></div>`, 'doc');
    hint('Đoạn này', `<p>${gloss(e.s.map(x => x[0]))}</p><details><summary>Xem đáp án và vì sao</summary><p>Cả đoạn nghĩa là: ${esc(e.s.map(x => x[1]).join(' '))}</p><p>Câu hỏi: ${esc(e.q[0])}<br>Đáp án: <b>${esc(e.q[1])}</b></p></details>`);
    const show = () => { document.querySelectorAll('.vi').forEach(x => x.hidden = false); const b = $('#vi'); if (b) b.remove(); };
    $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(e.s[b.dataset.i][0]); };
    $('#vi').onclick = show;
    $('#op').onclick = ev => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      if (b.textContent !== e.q[1]) { b.className = 'n'; b.disabled = true; tell(V.pick('van', false), 'bad'); return; }
      b.className = 'y'; for (const x of $('#op').children) x.disabled = true; cheer(b); show(); tell(V.pick('van', true), 'good');
      $('#go').innerHTML = '<button class="gobtn" id="nx">Gấp sách</button>'; $('#nx').onclick = end; $('#nx').scrollIntoView({block: 'nearest'});
    };
  }

  function train(e, end) {
    let n = held[e.t] || 0;
    const next = () => {
      held[e.t] = n; if (n >= e.s.length) { end(); return; }
      const c = e.s[n]; let mem = false, w = null;
      frame('vo', n, e.s.length, `<div class="desk one"><p style="margin:0 0 8px"><b>${esc(e.w[0])}</b></p><div class="board"><div class="beats" id="bt" aria-hidden="true"></div><div class="boxes"><div class="tz cur" id="tz"></div></div>${V.talk('hanh', esc(e.w[1]))}<div class="row"><button class="b" id="sk">Bước tiếp</button><button class="b o" id="ag">Xem cô làm mẫu</button></div></div></div>`, 'net');
      const hit = i => { snd.play('drum'); const d = $('#bt').children[i]; if (d) d.className = 'on'; const f = document.querySelector('.talk .who'); if (f && !window.fx.calm()) f.animate([{translate: '0 0'}, {translate: '7px -4px'}, {translate: '0 0'}], {duration: 180}); };
      if (window.help) window.help.set({c: [c], open: true, q: e.w[1]});
      let turn = 0;
      const beats = m => { $('#bt').innerHTML = '<i></i>'.repeat(m); };
      /* the teacher goes first: one stroke, one beat */
      const demo = () => {
        const my = ++turn; if (w) w.cancelQuiz(); w = makeWriter($('#tz'), c, {showOutline: true, strokeAnimationSpeed: 1.6}, 1);
        const W = w;
        HanziWriter.loadCharacterData(c, {charDataLoader: W._options.charDataLoader}).then(d => {
          if (my !== turn || !$('#bt')) return; const m = d.strokes.length; beats(m); let i = 0;
          const go1 = () => { if (my !== turn || !$('#bt')) return; if (i >= m) { soon(() => { if (my === turn) quiz(); }, 500); return; } hit(i); W.animateStroke(i, {onComplete: () => soon(go1, 120)}); i++; };
          go1();
        });
      };
      const quiz = () => {
        ++turn; if (w) w.cancelQuiz(); w = makeWriter($('#tz'), c, {showOutline: !mem}, 1); let done = 0;
        [...$('#bt').children].forEach(x => x.className = ''); tell(mem ? 'Giờ không có vết mờ nữa. Nhớ bằng tay.' : 'Tới lượt em. Mỗi nét một nhịp.');
        w.quiz({leniency: 1.1, onCorrectStroke: () => hit(done++), onMistake: () => snd.play('stray'), onComplete: r => { const ok = r.totalMistakes <= 1; tell(V.pick('hanh', ok), ok ? 'good' : 'bad'); if (ok) cheer($('#tz')); soon(step, 1100); }});
      };
      const step = () => { if (mem) { n++; next(); } else { mem = true; quiz(); } };
      $('#sk').onclick = () => { ++turn; if (w) w.cancelQuiz(); step(); };
      $('#ag').onclick = demo; demo();
    };
    next();
  }

  function chat(e, end) {
    const k0 = PARTS.pv && PARTS.pv.includes(e) ? 'pv' : 'dua';
    let n = held[e.t] || 0;
    const next = () => {
      held[e.t] = n; if (n >= e.s.length) { end(); return; }
      const [who, z, v, ...o] = e.s[n], opts = [0, 2, 4].map(i => [Math.random(), o[i], o[i + 1], i === 0]).sort((a, b) => a[0] - b[0]), bg = e.a[0][0];
      frame(k0, n, e.s.length, `<div class="desk one"><div class="scene ask">${V.panel([bg, who + ' hai', who, '']).replace(/<figcaption>.*<\/figcaption>/, `<figcaption><div style="display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;align-items:center"><div><b>${V.NAME[who]}</b><br><span class="zh" id="zh">${words(z)}</span><span class="vi" id="qv" ${low() ? '' : 'hidden'}>${esc(v)}</span></div><button class="ear" id="er" aria-label="Nghe lại">${EAR}</button></div></figcaption>`)}</div>
        <p class="gloss" id="gl" aria-live="polite">Chạm vào từ chưa biết để xem nghĩa.</p><div class="opts say" id="op">${opts.map((x, i) => `<button data-i="${i}">${opt(x[1])}</button>`).join('')}</div>${V.talk(who)}<div class="row" id="go"></div></div>`, k0);
      hint('Câu này', `<p>${gloss([z, ...opts.map(x => x[1])])}</p><details><summary>Xem đáp án và vì sao</summary><p>Câu hỏi nghĩa là: ${esc(v)}</p>${opts.map(x => `<p>${x[3] ? '<b>Hợp:</b> ' : ''}<span class="han">${esc(join(x[1]))}</span><br>${esc(x[2])}</p>`).join('')}</details>`);
      const say = () => hear(z); $('#er').onclick = say; $('#zh').onclick = lookUp; soon(say, 350);
      $('#op').onclick = ev => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return; const x = opts[b.dataset.i]; b.disabled = true;
        b.innerHTML = `${opt(x[1])}<small>${esc(x[2])}</small>`;
        if (!x[3]) { b.className = 'n'; tell(V.pick(who, false), 'bad'); return; }
        b.className = 'y'; for (const q of $('#op').children) q.disabled = true; $('#qv').hidden = false; cheer(b); tell(V.pick(who, true), 'good'); soon(() => hear(x[1]), 500);
        $('#go').innerHTML = `<button class="gobtn" id="nx">${n + 1 < e.s.length ? 'Nói tiếp' : 'Xong chuyện'}</button>`; $('#nx').onclick = () => { n++; next(); scrollTo(0, 0); }; $('#nx').scrollIntoView({block: 'nearest'});
      };
    };
    next();
  }
  return {page, fresh, line};
};
