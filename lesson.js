/* Lessons: grammar, listening, speaking, reading and writing, five parts in every lesson, each lesson in one place of the village.
   data = d/lesson.json (g: glosses, hv: Hán Việt words, l: lessons), meo = d/meo.json (tips for characters).
   This file draws the lessons only; the page of a place belongs to the game, which asks:
     list             every lesson in the common order: {id, place, t, g, hsk, parts: [{k, n, done}], done, open}
     next(place)      the first lesson not done yet, in the common order or in one place; null when there is none
     open(id, part, back)   the whole lesson (part = null) or one part of it; back = the view to return to
   Progress: life['b_' + place] = [lessons done there, day]; life['q_' + place] = [32 * lesson + parts done, day] for the
   lesson being learned part by part. Nothing is scored; a wrong answer explains itself and the learner goes on. */
window.makeLesson = ({data, meo, S, save, today, frame, soon, tell, cheer, esc: safe, V, go, speak, makeWriter, $}) => {
  const {g: GLOSS, hv: HV, l: L} = data, snd = window.snd, esc = s => window.hero.html(safe(s));
  const PARTS = ['ngu', 'nghe', 'noi', 'doc', 'viet'], NAME = {ngu: 'Ngữ pháp', nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết', khoi: 'Khởi động'};
  const WHO = {nha: 'ong', bai: 'na', ben: 'den', tra: 'vu', sach: 'van', vo: 'hanh', nui: 'tu'};
  const SAY = {
    ong: [['Ừ, đúng nó đấy.', 'Con nhớ giỏi hơn ông.'], ['Không sao, thử câu khác xem.', 'Chỗ này ông cũng hay nhầm.']],
    na: [['Đúng rồi chị!', 'Em cũng chọn câu đó nè!'], ['Hổng phải rồi, chọn lại nha chị.', 'Em cũng nhầm y vậy!']],
    den: [['Đúng hướng rồi cháu.', 'Tốt. Đi tiếp nhé.'], ['Lệch một chút. Vòng lại xem.', 'Không vội. Tàu còn đợi.']],
    vu: [['Đúng rồi. Uống ngụm trà đã.', 'Bạn nhớ nhanh thật.'], ['Chưa phải. Trà còn nóng, cứ từ từ.', 'Hồi đầu mình cũng nhầm chỗ này.']],
    van: [['Đúng rồi. Mình ghi lại câu này nhé.', 'Ừ, chỗ ấy mình cũng thích.'], ['Chưa phải. Mình cùng xem lại nhé.', 'Chỗ này dễ lướt qua lắm.']],
    hanh: [['Được. Vai lỏng rồi đấy.', 'Đúng nhịp. Thở ra.'], ['Chậm lại một nhịp.', 'Không vội. Thở đã.']],
    tu: [['Khéo đấy cháu.', 'Đúng rồi. Bà cho thêm cọng rau.'], ['Nhầm luống rồi, nhìn lại xem.', 'Từ từ, rau có chạy đâu.']]
  };
  /* where each lesson stands among the lessons of its place */
  const at = {}; for (const e of L) { at[e.pl] = at[e.pl] || 0; e.i = at[e.pl]++; }
  const got = p => (S.game.life['b_' + p] || [0])[0], isDone = e => e.i < got(e.pl);
  const mask = e => { if (isDone(e)) return 31; const v = (S.game.life['q_' + e.pl] || [0])[0]; return v >> 5 === e.i ? v & 31 : 0; };
  const list = L.map(e => ({id: e.id, place: e.pl, t: e.t, g: e.g, hsk: e.l, get done() { return isDone(e); }, get open() { return e.i <= got(e.pl); }, get parts() { const m = mask(e); return PARTS.map((k, j) => ({k, n: NAME[k], done: !!(m >> j & 1)})); }}));
  const next = place => list.find(x => !x.done && (!place || x.place === place)) || null;
  /* a lesson counts only when it is the next one of its place; learning an old one again changes nothing */
  function mark(e, part) {
    if (e.i !== got(e.pl)) return; const m = part ? mask(e) | 1 << PARTS.indexOf(part) : 31;
    if (m === 31) S.game.life['b_' + e.pl] = [e.i + 1, today()]; else S.game.life['q_' + e.pl] = [e.i * 32 + m, today()]; save();
  }
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const join = s => s.replace(/ /g, ''), said = s => join(s).replace(/[AB]：/g, '');
  const words = s => s.split(' ').map((w, j) => w === 'B：' && j ? '<br>' + w : w).map(w => { if (w.startsWith('<br>')) return w; const m = w.match(/[一-鿿]+/); if (!m || !GLOSS[m[0]]) return esc(w); const [a, b] = w.split(m[0]); const s1 = `${esc(a)}<button data-w="${m[0]}">${m[0]}</button>${esc(b)}`; return a || b ? `<span style="white-space:nowrap">${s1}</span>` : s1; }).join('');
  /* Chinese inside a Vietnamese explanation: drop the spaces between words, use the Chinese font */
  const HZ = /[一-鿿][一-鿿 ，。？！：“”]*[一-鿿。？！”]|[一-鿿]/g;
  const mixed = s => esc(s).replace(HZ, z => `<span class="han" style="font-weight:600;font-size:1.15em">${join(z)}</span>`);
  const EAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12H10L17 5V27L10 20H4Z" fill="var(--gold)" stroke="var(--pen)" stroke-width="2" stroke-linejoin="round"/><path d="M21 11Q25 16 21 21M25 7Q32 16 25 25" fill="none" stroke="var(--pen)" stroke-width="2" stroke-linecap="round"/></svg>';
  const ear = i => `<button class="ear" data-i="${i}" aria-label="Nghe câu này">${EAR}</button>`;
  const panels = l => `<div class="tps n${l.length}">${l.map(V.panel).join('')}</div>`;
  const hear = s => { const ok = speak(said(s)); if (!ok) tell('Máy này không đọc được tiếng Trung.'); return ok; };
  const HINT = 'Chạm vào một từ để xem cách đọc và nghĩa.';
  const lookUp = e => { const b = e.target.closest('[data-w]'); if (!b) return false; document.querySelectorAll('.zh .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const [p, m] = GLOSS[b.dataset.w]; $('#gl').innerHTML = `<b>${esc(b.dataset.w)}</b> ${esc(p)}: ${esc(m)}`; return true; };

  /* ---- warm-up: two tips, one tone, one Hán Việt word, then something from lessons already done ---- */
  function warmUp(e) {
    const old = L.filter(x => x !== e && isDone(x)), q = mix(e.m).slice(0, 2).map(c => ['tip', c]);
    const t = mix([...old, e].flatMap(x => x.m).filter(c => meo[c] && meo[c].t))[0]; if (t) q.push(['tone', t]);
    if (HV.length) q.push(['hv', HV[(L.indexOf(e) * 7 + new Date().getDate()) % HV.length]]);
    const here = [1, 3].map(b => old.find(x => x.pl === e.pl && x.i === e.i - b)), away = mix(old.filter(x => x.pl !== e.pl))[0];
    for (const o of [...here, away]) if (o) { const s = mix([...o.st.ngu, ...o.st.viet].filter(x => x[0] === 'c' || x[0] === 'x'))[0]; if (s) q.push([...s, 'old']); }
    return q;
  }

  function open(id, part, back) {
    const e = L.find(x => x.id === id), K = e.pl, who = WHO[K], exam = e.id.startsWith('de-') && !e.e.length, doc = !!e.p;
    const first = {ngu: exam || doc ? [] : [['teach']], doc: doc ? [['read']] : []}, of = k => [...(first[k] || []), ...e.st[k]].map(s => [k, s]);
    const order = exam ? ['ngu', 'nghe', 'doc', 'viet', 'noi'] : doc ? ['doc', 'nghe', 'noi', 'ngu', 'viet'] : PARTS;
    const steps = part ? of(part) : [...(exam ? [['khoi', ['intro']]] : warmUp(e).map(s => ['khoi', s])), ...order.flatMap(of)];
    const tot = steps.length + 1; let n = 0, now = '';
    const end = () => {
      mark(e, part); snd.play('done'); scrollTo(0, 0);
      const left = part && list.find(x => x.id === id).parts.find(x => !x.done), take = (doc ? e.p : e.e)[0];
      frame(K, 1, 1, `<div class="one">${left ? V.talk(who, `Xong phần ${NAME[part]}. Còn phần ${left.n}, học tiếp hay để lát nữa cũng được.`) : panels(e.z) + (take ? `<div class="leaf"><p class="note" style="margin:0">Ghi vào vở</p><p class="han">${esc(join(take[0]))}</p><p class="mean">${esc(take[1])}</p></div>` : '')}<div class="row">${left ? `<button class="gobtn" id="mo">Học tiếp phần ${left.n}</button>` : ''}<button class="${left ? 'b o' : 'gobtn'}" id="bk">Xong</button></div></div>`, back);
      if (left) $('#mo').onclick = () => open(id, left.k, back); $('#bk').onclick = () => go(back);
    };
    const next = () => { if (n >= steps.length) { end(); return; } const [k, s] = steps[n]; now = k; ACT[s[0]](s, n + 1); scrollTo(0, 0); };
    const on = () => { n++; next(); };
    const show = (k, html) => frame(K, k, tot, `<div class="desk one">${html}</div>`, back);
    const foot = (t = 'Tiếp') => { const g = $('#go'); if (!g || $('#nx')) return; g.innerHTML = `<button class="gobtn" id="nx">${t}</button>`; $('#nx').onclick = on; $('#nx').scrollIntoView({block: 'nearest'}); };
    const sure = ok => mix(SAY[who][ok ? 0 : 1])[0];
    /* one question, several answers; a wrong one stays marked and the learner tries again */
    function choose(opts, right, why, done) {
      const box = $('#op');
      box.onclick = ev => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return; const x = opts[b.dataset.i]; b.disabled = true;
        if (x !== right) { b.className = 'n'; tell(sure(false), 'bad'); return; }
        b.className = 'y'; for (const z of box.children) z.disabled = true; cheer(b); tell(sure(true), 'good');
        if (why) $('#why').innerHTML = why; if (done) done(); foot();
      };
    }
    const optHTML = (opts, f, cls = '') => `<div class="opts ${cls}" id="op">${opts.map((x, j) => `<button data-i="${j}">${f(x)}</button>`).join('')}</div>`;
    const WHY = '<div id="why" aria-live="polite"></div><div class="row" id="go"></div>';
    const head = t => `<p class="note" style="margin:0 0 8px"><b>${NAME[now]}:</b> ${t}</p>`;
    const note = s => `<p class="gloss" style="margin-top:10px">${s}</p>`;
    const zi = o => `<span class="han" style="font-size:34px;font-weight:600">${esc(o)}</span>`;

    function gap(k, z, v, r, o, why, old) {
      const opts = mix(o), [l, m] = z.split('__');
      show(k, `${head(old ? 'ôn bài trước, điền vào chỗ trống' : 'điền vào chỗ trống')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(l.trimEnd())}${/ $/.test(l) ? ' ' : ''}<span id="gap" style="display:inline-block;min-width:52px;text-align:center;border-bottom:3px solid var(--hot)">&nbsp;</span>${/^ /.test(m) ? ' ' : ''}${words(m.trimStart())}</p><span class="vi">${esc(v)}</span></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p>${V.talk(who, 'Từ nào hợp với chỗ này?')}${optHTML(opts, x => esc(join(x)), o.length > 3 ? 'say q' : 'say')}${WHY}`);
      $('#zh').onclick = lookUp;
      choose(opts, r, why && note(why), () => { $('#gap').textContent = join(r); hear(z.replace('__', r)); });
    }

    /* saying it aloud: the browser's recogniser only where there is one and only for a fixed sentence, and never in the way */
    function say(k, title, top, prompt, z, v, fixed) {
      const R = fixed && (window.SpeechRecognition || window.webkitSpeechRecognition);
      show(k, `${head(title)}${top}<div id="ans"></div>${V.talk(who, esc(prompt))}<div class="row"><button class="b" id="see">Xem và nghe mẫu</button>${R ? '<button class="b o" id="mic">Nói vào máy</button>' : ''}</div>${R ? '<p class="note">Nút “Nói vào máy” dùng bộ nhận giọng của trình duyệt, có thể gửi tiếng nói tới máy chủ của hãng làm trình duyệt.</p>' : ''}<p class="gloss" id="gl" aria-live="polite"></p><div class="row" id="go"></div>`);
      const model = () => { $('#ans').innerHTML = `<div class="board" style="display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;align-items:center"><div><span class="zh" id="zh">${words(z)}</span>${v ? `<span class="vi">${esc(v)}</span>` : ''}</div>${ear(0)}</div>`; $('#gl').textContent = HINT; $('#zh').onclick = lookUp; $('#ans .ear').onclick = () => hear(z); };
      $('#see').onclick = () => { model(); if (hear(z)) tell('Nghe rồi nói theo, chú ý thanh điệu.'); $('#see').textContent = 'Nghe lại'; $('#see').onclick = () => hear(z); foot('Tôi đã nói rồi'); };
      if (R) $('#mic').onclick = () => {
        const r = new R(), b = $('#mic'), plain = s => s.replace(/[^一-鿿]/g, ''); r.lang = 'zh-CN'; r.maxAlternatives = 3; b.disabled = true; tell('Đang nghe đây.');
        const mine = () => b.isConnected;
        r.onresult = ev => { if (!mine()) return; const l = [...ev.results[0]].map(x => plain(x.transcript)), ok = l.includes(plain(z)); model(); tell(ok ? sure(true) : `Máy nghe ra: ${l[0] || 'chưa rõ'}. Máy cũng hay nghe nhầm, so với câu mẫu xem.`, ok ? 'good' : ''); if (ok) cheer($('#ans')); foot('Tiếp'); };
        r.onerror = () => { if (mine()) { tell('Không dùng được micro. Cứ nói to rồi so với câu mẫu.'); foot('Tiếp'); } }; r.onend = () => { if (mine()) b.disabled = false; };
        try { r.start(); } catch (x) { r.onerror(); b.disabled = false; }
      };
    }

    const ACT = {
      intro(_, k) { show(k, `${head(esc(e.t))}${panels(e.a)}<div class="board book" style="padding-left:34px;margin-top:12px">${e.w.map(w => `<p>${mixed(w)}</p>`).join('')}</div><div class="row" id="go"></div>`); foot('Bắt đầu'); },
      tip([, c], k) {
        const x = meo[c], opts = mix(x.a);
        show(k, `${head('mẹo này của chữ nào?')}<div class="board"><p style="font-size:19px;margin:0">${mixed(x.q.replace(/ Đó là chữ nào\?$/, ''))}</p></div>${V.talk(who, 'Nhớ hình trước, rồi hãy nhìn đáp án.')}${optHTML(opts, zi)}${WHY}`);
        choose(opts, c, note(`<b>${esc(c)}</b> ${esc(x.p)}: ${esc(x.n)}${x.h !== '-' ? `. Hán Việt: ${esc(x.h)}` : ''}`), () => hear(c));
      },
      tone([, c], k) {
        const x = meo[c], r = 'Âm Hán Việt không dấu thường là thanh 1 (bắt đầu bằng m, n, l, v, d thì thanh 2), dấu huyền là thanh 2, hỏi và ngã là thanh 3, sắc và nặng là thanh 4. Đúng khoảng chín phần mười, riêng dấu ngã khoảng ba phần tư. Âm có đuôi c, ch, p, t thì không theo lệ này.';
        show(k, `${head('đoán thanh điệu từ âm Hán Việt')}<div class="board" style="text-align:center">${zi(c)}<p style="margin:4px 0 0">${esc(x.n)}, Hán Việt đọc là <b>${esc(x.h)}</b></p></div>${V.talk(who, 'Nhìn dấu của âm Hán Việt mà đoán.')}${optHTML(x.t, esc)}${WHY}`);
        choose(x.t, x.p, note(r), () => hear(c));
      },
      hv([, w], k) {
        const [z, p, h, m, f] = w, others = HV.filter(y => y !== w && y[3] !== m), opts = mix([m, f || others[(z.charCodeAt(0)) % others.length][3], others[(z.charCodeAt(1) + 5) % others.length][3]].filter((y, j, a) => a.indexOf(y) === j));
        show(k, `${head('âm Hán Việt giúp hay gạt mình?')}<div class="board" style="text-align:center">${zi(z)}<p style="margin:4px 0 0">${esc(p)}, từng chữ đọc là <b>${esc(h)}</b></p></div>${V.talk(who, 'Trong tiếng Trung, từ này nghĩa là gì?')}${optHTML(opts, esc)}${WHY}`);
        choose(opts, m, note(f ? `Từ này dễ gạt người Việt: “${esc(h)}” không cho ra nghĩa đúng. <b>${esc(z)}</b> là “${esc(m)}”.` : `Từ này giúp mình: “${esc(h)}” đúng là nghĩa ấy.`), () => hear(z));
      },
      teach(_, k) {
        show(k, `${head(esc(e.t))}${panels(e.a)}<div class="board book" style="padding-left:34px;margin-top:12px"><h2 style="margin:0 0 6px">${mixed(e.g)}</h2>${e.w.map(w => `<p>${mixed(w)}</p>`).join('')}<ul class="lines" id="ln">${e.e.map(([z, v], j) => `<li><div><span class="zh">${words(z)}</span><span class="vi">${esc(v)}</span></div>${ear(j)}</li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div><div class="row" id="go"></div>`);
        $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(e.e[b.dataset.i][0]); }; foot('Tập ghép câu');
      },
      pair([, ...b], k) {
        const opts = mix(b.slice(0, 2));
        show(k, `${head('câu nào đúng?')}${V.talk(who, 'Một câu là lỗi người Việt hay gặp.')}${optHTML(opts, x => esc(join(x)), 'say')}${WHY}`);
        choose(opts, b[1], note(mixed(b[2])), () => hear(b[1]));
      },
      c([, z, v, r, a, b, why, old], k) { gap(k, z, v, r, [r, a, b], mixed(why), old); },
      k([, z, v, ...o], k) { gap(k, z, v, o[0], o, ''); },
      x([, z, v, alt, old], k) {
        const end = (z.match(/[。？！]$/) || [''])[0], ws = z.slice(0, z.length - end.length).split(' '), good = [ws, ...alt].map(y => y.join(' '));
        let bank = mix(ws.map((w, j) => [w, j])), put = []; if (bank.map(x => x[0]).join(' ') === good[0]) bank.reverse();
        const order = bank.slice();
        show(k, `${head(old ? 'ôn bài trước, xếp thành câu' : 'xếp thành câu')}<p style="font-size:19px;font-weight:600;margin:0 0 10px">${esc(v)}</p><div class="board"><div class="chips" id="put" aria-live="polite" style="min-height:52px;margin:0"></div></div><div class="chips" id="bank" style="min-height:52px"></div>${V.talk(who, 'Chạm từng từ theo thứ tự. Chạm từ trên bảng để lấy xuống.')}<div class="row" id="more"><button class="b o" id="see">Xem câu mẫu</button></div>${WHY}`);
        const chip = ([w, j]) => `<button data-j="${j}" style="font-size:22px">${esc(w)}</button>`;
        const paint = () => { $('#put').innerHTML = put.map(chip).join('') + (put.length ? `<span class="han" style="font-size:24px;align-self:center">${end}</span>` : ''); $('#bank').innerHTML = order.filter(x => !put.includes(x)).map(chip).join(''); };
        const done = (s, ok) => { put = s.split(' ').reduce((a, w) => { a.push(order.find(x => x[0] === w && !a.includes(x))); return a; }, []); paint(); for (const b of $('#put').querySelectorAll('button')) { b.disabled = true; b.style.opacity = 1; b.style.color = 'var(--ink)'; } $('#more').innerHTML = ''; if (ok) { cheer($('#put')); tell(sure(true), 'good'); } else tell('Đọc to câu này một lần rồi đi tiếp.'); hear(s + end); foot(); };
        const move = (ev, from) => {
          const b = ev.target.closest('button'); if (!b || b.disabled) return; const x = order.find(y => y[1] === +b.dataset.j);
          put = from ? put.filter(y => y !== x) : [...put, x]; paint(); snd.play('drop');
          if (put.length < order.length) return; const s = put.map(y => y[0]).join(' ');
          if (good.includes(s)) { done(s, true); return; }
          const m = Math.max(...good.map(g => { const a = g.split(' '); let j = 0; while (j < a.length && a[j] === put[j][0]) j++; return j; }));
          put = put.slice(0, m); paint(); tell(m ? `${m} từ đầu đúng rồi, xếp tiếp từ đó.` : 'Thử bắt đầu bằng từ khác xem.', 'bad');
        };
        $('#put').onclick = ev => move(ev, true); $('#bank').onclick = ev => move(ev, false); $('#see').onclick = () => done(good[0], false); paint();
      },
      n([, z, q, r, a, b], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('nghe rồi trả lời')}<div class="board" style="display:flex;gap:12px;align-items:center">${ear(0)}<span>Nghe bao nhiêu lần cũng được.</span></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}<div class="row" id="more"><button class="b o" id="txt">Hiện chữ</button></div>${WHY}`);
        const text = () => { $('#more').innerHTML = `<div style="width:100%"><p class="zh" id="zh" style="margin:0">${words(z)}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>`; $('#zh').onclick = lookUp; };
        $('.ear').onclick = () => hear(z); $('#txt').onclick = text; soon(() => hear(z), 350);
        choose(opts, r, '', text);
      },
      h([, z, r, a, b], k) { ACT.n([0, z, 'Câu vừa nghe nghĩa là gì?', r, a, b], k); },
      v([, z, v], k) { say(k, 'nói câu này bằng tiếng Trung', `<p style="font-size:21px;font-weight:600;margin:0 0 10px">${esc(v)}</p>`, 'Nói trước đã, rồi hãy xem câu mẫu.', z, '', true); },
      e([, z, v], k) { say(k, 'nghe rồi nhắc lại', `<div class="board" style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><span id="lis">${ear(0)}</span><span>Nghe hết câu rồi nhắc lại, chưa nhìn chữ.</span></div>`, 'Nói to lên, đừng ngại.', z, v, true); $('#lis').onclick = () => hear(z); soon(() => hear(z), 350); },
      o([, p, z, v], k) { say(k, 'nhìn tranh, kể một hai câu', panels([p]), 'Ai ở đâu, đang làm gì? Nói gì cũng được, miễn hợp với tranh.', z, v); },
      a([, q, v, tip, z], k) { say(k, 'trả lời câu hỏi', `<div class="board" style="display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;margin-bottom:10px"><div><p class="zh" id="qz" style="margin:0">${words(q)}</p><span class="vi">${esc(v)}</span></div><span id="lis">${ear(0)}</span></div>`, tip, z, 'Đây chỉ là một cách trả lời. Câu trả lời của bạn có thể khác.'); $('#lis').onclick = () => hear(q); $('#qz').onclick = lookUp; soon(() => hear(q), 350); },
      read(_, k) {
        show(k, `${head(esc(e.t))}${panels(e.a)}<div class="board book" style="padding-left:34px;margin-top:12px"><ul class="lines" id="ln">${e.p.map(([z, v], j) => `<li><div><span class="zh">${words(z)}</span><span class="vi" hidden>${esc(v)}</span></div>${ear(j)}</li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div><div class="row"><button class="b o" id="vi">Hiện nghĩa cả đoạn</button><span id="go"></span></div>`);
        $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(e.p[b.dataset.i][0]); };
        $('#vi').onclick = () => { document.querySelectorAll('.vi').forEach(x => x.hidden = false); $('#vi').remove(); }; foot('Đọc xong rồi');
      },
      ask([, q, r, a, b], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('đọc lại đoạn văn rồi trả lời')}<div class="board book" style="padding-left:34px"><p class="zh" id="zh" style="margin:0">${e.p.map(p => words(p[0])).join('')}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, '');
      },
      d([, z, q, r, a, b], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('đọc rồi trả lời')}<div class="board book" style="padding-left:34px"><p class="zh" id="zh" style="margin:0">${words(z)}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, '', () => hear(z));
      },
      r([, z, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('chọn câu đáp lại')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(z)}</p></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p>${V.talk(who, 'Người kia nên đáp thế nào?')}${optHTML(opts, x => esc(join(x)), 'say')}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, note(mixed(why)), () => hear(z + ' ' + r));
      },
      /* one character by hand, inside its sentence */
      y([, z, c, p, v], k) {
        const [l, m] = z.split('__'); let w = null, over = false;
        show(k, `${head('viết chữ còn thiếu')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(l.trimEnd())}${/ $/.test(l) ? ' ' : ''}<span id="gap" style="display:inline-block;min-width:52px;text-align:center;border-bottom:3px solid var(--hot);font-family:'Be Vietnam Pro',sans-serif;font-size:18px">${esc(p)}</span>${/^ /.test(m) ? ' ' : ''}${words(m.trimStart())}</p><span class="vi">${esc(v)}</span></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p><div class="boxes"><div class="tz cur" id="tz"></div></div>${V.talk(who, 'Viết bằng ngón tay, từng nét một.')}<div class="row" id="more"><button class="b o" id="dim">Hiện vết mờ</button><button class="b o" id="see">Xem viết mẫu</button></div><div class="row" id="go"></div>`);
        $('#zh').onclick = lookUp;
        const done = () => { over = true; $('#gap').textContent = c; $('#gap').className = 'han'; $('#gap').style.cssText += ';font-family:inherit;font-size:inherit'; $('#tz').className = 'tz done'; $('#more').innerHTML = ''; hear(z.replace('__', c)); foot(); };
        const quiz = () => { w = makeWriter($('#tz'), c, {}, 1); w.quiz({leniency: 1.1, onCorrectStroke: () => snd.play('brush'), onMistake: () => snd.play('stray'), onComplete: () => { cheer($('#tz')); tell(sure(true), 'good'); done(); }}); };
        $('#dim').onclick = () => w.showOutline();
        $('#see').onclick = () => { if (over) return; w.cancelQuiz(); w = makeWriter($('#tz'), c, {showOutline: true}, 1); w.animateCharacter(); tell('Nhìn thứ tự nét, rồi viết theo lên lòng bàn tay.'); done(); };
        quiz();
      },
      /* one sentence with a given word: compared with a model by the learner */
      s([, w, scene, z, v], k) {
        show(k, `${head('viết một câu có từ cho sẵn')}<div class="board"><p style="margin:0">${zi(w)}</p><p style="margin:4px 0 0">Cảnh: ${esc(scene)}</p></div><textarea id="tx" lang="zh-CN" rows="2" style="font-size:20px;border:2.5px solid var(--pen);margin-top:10px" aria-label="Câu của bạn"></textarea><div id="ans"></div><p class="gloss" id="gl" aria-live="polite"></p>${V.talk(who, 'Viết xong rồi mới xem câu mẫu. Câu khác mẫu vẫn có thể đúng.')}<div class="row"><button class="b" id="see">Xem câu mẫu</button></div><div class="row" id="go"></div>`);
        $('#see').onclick = () => { const miss = $('#tx').value.trim() && !join($('#tx').value).includes(w); $('#ans').innerHTML = `<div class="board" style="margin-top:10px"><p class="zh" id="zh" style="margin:0">${words(z)}</p><span class="vi">${esc(v)}</span></div>`; $('#gl').textContent = HINT; $('#zh').onclick = lookUp; $('#see').remove(); if (miss) tell(`Câu của bạn chưa có từ ${w}. Thêm vào thử xem.`); hear(z); foot(); };
      },
      /* free writing: a page cannot judge it, so it goes to a person or to Claude */
      write([, topic], k) {
        show(k, `${head('tự viết')}<p style="font-size:19px;font-weight:600;margin:0 0 10px">${mixed(topic)}</p><textarea id="tx" lang="zh-CN" rows="5" style="font-size:20px;border:2.5px solid var(--pen)" aria-label="Bài viết"></textarea>${V.talk(who, 'Trang này không chấm được bài tự viết. Chép lời nhờ bên dưới, dán cho Claude hoặc gửi một người bạn biết tiếng Trung.')}<div class="row"><button class="b" id="cp">Chép bài và lời nhờ sửa</button></div><p class="note">Bài viết không được lưu lại ở đây.</p><div class="row" id="go"></div>`);
        $('#cp').onclick = async () => {
          const t = `Sửa giúp tôi bài viết tiếng Trung này, trình độ HSK ${e.l}. Đề: ${topic} Chỉ ra từng lỗi, giải thích ngắn bằng tiếng Việt, rồi cho tôi viết lại. Đừng viết hộ cả bài.\n\n${$('#tx').value.trim()}`;
          try { await navigator.clipboard.writeText(t); tell('Chép rồi. Dán vào Claude là được.', 'good'); } catch (x) { $('#tx').value = t; $('#tx').select(); tell('Máy không cho chép tự động. Phần chữ đang được chọn, bạn chép tay nhé.'); }
        }; foot('Xong bài viết');
      }
    };
    next();
  }
  return {list, next, open};
};
