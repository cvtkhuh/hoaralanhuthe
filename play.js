/* Four things to do outdoors, each its own way of meeting characters again:
   the reef (search by torchlight for characters about to fade: this one counts as review),
   the surf (know a character at a glance, lean left or right), the peak (put a character together
   while floating down) and the hill garden (pick by radical, then by meaning).
   Nothing is timed, scored or lost: a wrong pick is explained and stays within reach. */
window.makePlay = ({S, M, today, frame, soon, tell, cheer, esc, V, go, speak, matDue, matGrade, rivals, mix, gloss, played, easy = [], $}) => {
  const snd = window.snd, calm = () => window.fx.calm(), take = (l, n) => mix(l).slice(0, n);
  /* met in the notebook, in the sand or on a trip; filled up to a dozen with the easiest ones for the learner's level */
  const mine = () => [...new Set([...Object.keys(S.mat.c), ...Object.keys(S.cards).flatMap(w => [...w])])].filter(c => M.ch[c]);
  const known = () => { const k = mine(), l = (S.game.lv || 0) + 1; return k.length >= 12 ? k : [...k, ...easy.filter(([c, at]) => at < l + 1 && !k.includes(c)).map(x => x[0]).concat(easy.map(x => x[0]).filter(c => !k.includes(c))).filter((c, i, a) => a.indexOf(c) === i).slice(0, 14 - k.length)]; };
  const fresh = c => !mine().includes(c), py = c => fresh(c) ? `<span class="py">${esc(M.ch[c].p)}</span>` : '';
  const read = c => `${esc(c)} (${esc(M.ch[c].p)}${M.ch[c].h === '-' ? '' : ', ' + esc(M.ch[c].h)}): ${esc(M.ch[c].m)}`;
  const HOW = {
    ran: {go: 'Lặn xuống', about: 'Dưới rạn hơi tối. Rê đèn để soi các con trai, chạm vào con mang đúng chữ đang tìm. Chữ sắp quên ra trước, tìm được là tính vào lượt ôn.', hi: 'Chữ chìm lâu quá thì nhoè. Xuống soi đèn thử xem.'},
    song: {go: 'Ra sóng', about: 'Mỗi con sóng đưa tới một chữ. Nhìn mặt chữ rồi nghiêng ván sang bên đúng. Sóng đứng chờ bạn, không ập xuống.', hi: 'Sóng hôm nay đều. Ngã thì cũng chỉ ướt thôi.'},
    dinh: {go: 'Nhảy', about: 'Dù rơi rất chậm. Các mảnh chữ trôi quanh bạn: bắt phần gợi nghĩa, rồi phần gợi âm, ghép thành chữ.', hi: 'Trên này nhìn thấy cả làng, bé như bàn cờ.'},
    rau: {go: 'Xách giỏ lên đồi', about: 'Mỗi cây mang một chữ. Hái hết những cây có cùng gốc, rồi tìm đúng cây bà Tư dặn.', hi: 'Lá nào có gốc 艹 thì hái, còn lại để cho đồi.'}
  };
  const OPEN = {
    ran: [['reef', 'phong hai', 'phong', 'Tao giữ dây trên này. Giật hai cái là kéo, giật ba cái là tao ngủ quên.'], ['reef', 'hai', '', 'Dưới nước chỉ còn tiếng thở. Demian bật đèn, một đàn cá nhỏ tản ra.']],
    song: [['surf', 'phong hai', 'phong', 'Bí quyết là đừng nghĩ. Tao không nghĩ gì nên tao giỏi lắm.'], ['surf', 'na hai', 'na', '{Chị|Anh} Demian đứng được lâu ghê! Em đếm được tới bảy!']],
    dinh: [['peak', 'hanh hai', 'hanh', 'Hít vào. Chạy ba bước. Phần còn lại gió lo.'], ['peak', 'van hai', 'van', 'Mình đứng đây ghi lại thôi. Có người phải ở lại kể chứ.']],
    rau: [['field', 'tu hai', 'tu', 'Rau dại trên này ngon hơn rau chợ. Nhớ chừa gốc lại cho nó mọc.'], ['field', 'ong hai', 'ong', 'Chậm thôi. Ông với đồi đều không đi đâu cả.']]
  };
  const CLOSE = {
    ran: ['reef', 'hai phong', 'phong', 'Lên rồi à? Tao có ngủ đâu. Tao nhắm mắt nghe sóng.'], song: ['surf', 'hai na', 'na', 'Tóc {chị|anh} dựng đứng luôn! Mai cho em thử nha!'],
    dinh: ['hill', 'hai van', 'van', 'Cái dù mắc vào cây ổi nhà bà Tư. Bà bảo tiện, đang cần cái phơi đồ.'], rau: ['home', 'tu ong', 'ong', 'Canh rau dại. Lâu lắm rồi ông mới ăn lại vị này.']
  };
  const N = {ran: 6, song: 10, dinh: 5, rau: 3};
  const line = k => k === 'ran' && matDue().length ? `${Math.min(N.ran, matDue().length)} chữ sắp quên nằm dưới rạn` : {ran: 'Soi đèn tìm chữ dưới nước', song: 'Nhìn chữ, nghiêng ván', dinh: 'Ghép chữ giữa trời', rau: 'Hái chữ theo gốc cây cỏ'}[k];

  /* a game left half way waits, for as long as the page is open */
  const held = {}, hold = (k, make) => held[k] = held[k] || {list: make(), got: [], n: 0};

  function page(k) {
    const h = HOW[k];
    $('#app').innerHTML = `<div class="two">${V.scene(k, h.hi)}<div class="card"><h2>${esc(line(k))}</h2><p>${h.about}</p><button class="gobtn" id="in">${held[k] ? 'Tiếp chỗ đang dở' : h.go}</button><p class="note" style="margin:12px 0 0">Không tính điểm, không tính giờ. Nghỉ lúc nào cũng được.</p></div></div>`;
    $('#in').onclick = () => {
      if (held[k]) { ({ran: dive, song: surf, dinh: fall, rau: pick})[k](); scrollTo(0, 0); return; }
      const p = OPEN[k][Math.floor(Math.random() * 2)];
      frame(k, 0, 1, `<div class="one">${V.panel(p)}<div class="row"><button class="gobtn" id="nx">${h.go}</button></div></div>`, k); scrollTo(0, 0);
      $('#nx').onclick = () => { snd.play(k === 'rau' ? 'page' : k === 'dinh' ? 'wave' : 'splash'); ({ran: dive, song: surf, dinh: fall, rau: pick})[k](); scrollTo(0, 0); };
    };
  }
  function end(k, got) {
    delete held[k];
    snd.play('done'); played(k);
    frame(k, 1, 1, `<div class="one">${V.panel(CLOSE[k])}${got.length ? `<div class="leaf"><p class="note" style="margin:0">Mang về hôm nay</p><p class="han">${[...new Set(got)].map((w, i) => `<i class="home" style="--n:${i}">${esc(w)}</i>`).join(' ')}</p></div>` : ''}<div class="row"><button class="gobtn" id="bk">Về ${V.PLACE[V.PLACE[k].in].n}</button><button class="b o" id="mo">Thêm một lượt</button></div></div>`, k);
    $('#bk').onclick = () => go(V.PLACE[k].in); $('#mo').onclick = () => ({ran: dive, song: surf, dinh: fall, rau: pick})[k](); scrollTo(0, 0);
  }
  const stage = (k, bg, clue, inner, who, say, cls = '') => `<div class="desk one"><div class="clue" aria-live="polite">${clue}</div><div class="stage ${k} ${cls}" id="sg">${V.back(bg)}${inner}</div>${V.talk(who, say)}<div class="row" id="go"></div></div>`;
  const hint = (c, q) => { if (window.help) window.help.set({c: [c], w: M.ch[c].w, q}); };
  const next = (f, t = 'Tiếp') => { $('#go').innerHTML = `<button class="gobtn" id="nx">${t}</button>`; $('#nx').onclick = f; $('#nx').scrollIntoView({block: 'nearest'}); };
  const meaning = c => `<b>${esc(M.ch[c].m)}</b>${M.ch[c].h === '-' ? '' : `<span>Hán Việt: ${esc(M.ch[c].h)}</span>`}`;

  /* ---- the reef ---- */
  function dive() {
    const due = matDue().slice(0, N.ran), h = hold('ran', () => [...due, ...take(known().filter(c => !due.includes(c)), N.ran - due.length)]), {list, got} = h; let n = h.n;
    const SPOTS = [[20, 34], [48, 42], [80, 38], [30, 64], [62, 58], [84, 76], [12, 84], [48, 86]];
    const one = () => {
      h.n = n; if (n >= list.length) { end('ran', got); return; }
      const c = list[n], graded = due.includes(c), spots = take(SPOTS, 6), o = [c, ...take([...new Set([...rivals(c), ...known()])].filter(z => z !== c && M.ch[z].m !== M.ch[c].m), 5)], cs = mix(o); let first = true;
      frame('ran', n, list.length, stage('ran', 'reef', `<small>Tìm con trai mang chữ</small>${meaning(c)}${py(c)}`, `<div class="diver">${V.pose('dive')}</div>${cs.map((z, i) => `<button class="shell" data-c="${esc(z)}" style="left:${spots[i][0]}%;top:${spots[i][1]}%" aria-label="Con trai mang chữ ${esc(z)}">${SHELL}${cs.some(fresh) ? `<i>${esc(M.ch[z].p)}</i>` : ''}<b class="han">${esc(z)}</b></button>`).join('')}<div class="torch" aria-hidden="true"></div>`, 'phong', n ? 'Tao vẫn giữ dây đây. Soi tiếp đi.' : 'Rê đèn đi mày. Thấy đúng chữ thì chạm vào.'), 'ran');
      hint(c, 'Đọc nghĩa ở trên, nghĩ xem bộ thủ nào hợp, rồi rê đèn tìm chữ có bộ ấy.');
      const sg = $('#sg'), light = (x, y) => { sg.style.setProperty('--x', x + '%'); sg.style.setProperty('--y', y + '%'); }; light(50, 12);
      const beam = e => { const b = sg.getBoundingClientRect(); light((e.clientX - b.left) / b.width * 100, (e.clientY - b.top) / b.height * 100); };
      const lit = b => Math.hypot(parseFloat(b.style.left) - parseFloat(sg.style.getPropertyValue('--x')), (parseFloat(b.style.top) - parseFloat(sg.style.getPropertyValue('--y'))) * 1.1) < 16;
      let was = null; sg.onpointermove = beam;
      sg.onpointerdown = e => { const b = e.target.closest('.shell'); was = b && lit(b) ? b : null; beam(e); };
      sg.onfocusin = e => { const b = e.target.closest('.shell'); if (b && b.matches(':focus-visible')) { light(parseFloat(b.style.left), parseFloat(b.style.top)); was = b; } };
      /* the first touch only turns the light on a shell; the next one opens it */
      sg.onclick = e => {
        const b = e.target.closest('.shell'); if (!b || b.disabled || sg.classList.contains('up')) return;
        if (was !== b && e.detail) { snd.play('drop'); return; }
        const z = b.dataset.c;
        if (z !== c) { b.disabled = true; first = false; tell(`Con này là ${read(z)}. Soi chỗ khác nhé.`, 'bad'); return; }
        if (graded) matGrade(c, first); got.push(c); sg.classList.add('up'); b.classList.add('open'); cheer(b, true); speak(M.ch[c].w || c); n++;
        tell(`${read(c)}. ${first ? 'Thấy ngay!' : 'Đây rồi.'}`, 'good'); next(one, n < list.length ? 'Lặn sâu thêm' : 'Ngoi lên');
      };
    };
    one();
  }
  const SHELL = '<svg viewBox="0 0 80 70" aria-hidden="true"><path class="lid" d="M8 40Q4 8 40 6Q76 8 72 40Q40 28 8 40Z" fill="#e9b7a4" stroke="var(--pen)" stroke-width="2.2"/><path class="lid" d="M40 7V31M24 11L30 32M56 11L50 32M13 21L21 35M67 21L59 35" stroke="var(--pen)" stroke-width="1.5" fill="none"/><path d="M8 40Q40 28 72 40Q70 64 40 66Q10 64 8 40Z" fill="#fff4e4" stroke="var(--pen)" stroke-width="2.2"/></svg>';

  /* ---- the surf ---- */
  function surf() {
    const h = hold('song', () => take(known(), N.song)), {list, got} = h; let n = h.n;
    const one = () => {
      h.n = n; if (n >= list.length) { end('song', got); return; }
      const c = list[n], x = M.ch[c], sound = n % 2 === 0 && !fresh(c), val = z => sound ? M.ch[z].p : M.ch[z].m, foe = mix([...rivals(c), ...known()]).find(z => z !== c && val(z) !== val(c)), o = mix([c, foe]);
      frame('song', n, list.length, stage('song', 'surf', `<small>${sound ? 'Chữ này đọc là gì?' : 'Chữ này nghĩa là gì?'}</small>`, `<div class="crest" data-hoi><span class="han">${esc(c)}</span>${sound ? '' : py(c)}</div><div class="rider" id="rd">${V.pose('surf')}</div>`, 'na', n ? 'Sóng nữa kìa {chị|anh}!' : '{Chị|Anh} nghiêng bên nào, ván đi bên đó nha!') .replace('<div class="talk">', `<div class="lean" id="ln">${o.map((z, i) => `<button data-c="${esc(z)}"><i aria-hidden="true">${i ? '→' : '←'}</i>${esc(val(z))}</button>`).join('')}</div><div class="talk">`), 'song');
      hint(c, sound ? 'Nhìn phần gợi âm của chữ: nó thường đọc gần giống cả chữ.' : 'Nhìn bộ thủ: nó cho biết chữ nói về chuyện gì.');
      const lean = i => {
        const b = $('#ln').children[i], z = b.dataset.c, r = $('#rd'); if (b.disabled) return; b.disabled = true; r.style.transform = `translateX(${i ? 62 : -62}%) rotate(${i ? 14 : -14}deg)`;
        if (z !== c) { b.className = 'n'; snd.play('plop'); soon(() => r.style.transform = '', 500); tell(`Bên đó là ${read(z)}. Nghiêng lại nào.`, 'bad'); return; }
        b.className = 'y'; for (const q of $('#ln').children) q.disabled = true; $('.crest').removeAttribute('data-hoi'); document.onkeydown = null; got.push(c); snd.play('wave'); speak(x.w || c); tell(read(c), 'good'); $('#sg').classList.add('ride'); n++;
        next(one, n < list.length ? 'Đón sóng sau' : 'Vào bờ');
      };
      $('#ln').onclick = e => { const b = e.target.closest('button'); if (b) lean([...$('#ln').children].indexOf(b)); };
      const sg = $('#sg'); let x0 = null; sg.onpointerdown = e => x0 = e.clientX; sg.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 40 && !$('#nx')) lean(e.clientX > x0 ? 1 : 0); x0 = null; };
      const keys = e => { if (!sg.isConnected) { document.removeEventListener('keydown', keys); return; } if (!$('#nx') && /^Arrow(Left|Right)$/.test(e.key)) lean(e.key === 'ArrowRight' ? 1 : 0); }; document.addEventListener('keydown', keys);
    };
    one();
  }

  /* ---- the peak ---- */
  const parts = c => { const x = M.ch[c]; return x.s && x.ph && /[gs]/.test(x.t) ? [x.s, x.ph.split(' ')[0]] : null; };
  function fall() {
    const k = known().filter(parts), h = hold('dinh', () => take(k.length >= N.dinh ? k : Object.keys(M.ch).filter(parts), N.dinh)), {list, got} = h, all = Object.keys(M.ch).filter(parts); let n = h.n;
    const AIR = [[18, 24], [80, 20], [14, 58], [84, 56], [12, 85], [88, 85]];
    const one = () => {
      h.n = n; if (n >= list.length) { end('dinh', got); return; }
      const c = list[n], [s, p] = parts(c), others = mix(all.filter(z => z !== c && M.ch[z].h !== M.ch[c].h).map(parts)), sig = [...new Set(others.map(o => o[0]))].filter(g => g !== s && !clashSig(g, s)).slice(0, 2), pho = [...new Set(others.map(o => o[1]))].filter(g => g !== p && !all.some(z => { const q = parts(z); return q[0] === s && q[1] === g; })).slice(0, 2);
      const cs = mix([s, p, ...sig, ...pho].filter((z, i, a) => a.indexOf(z) === i)); let have = 0;
      frame('dinh', n, list.length, stage('dinh', 'peak', `<small>Ghép chữ</small>${meaning(c)}${fresh(c) ? `<span class="han">${esc(c)}</span>${py(c)}` : ''}`, `<div class="chute">${V.pose('chute')}</div><div class="join2" id="jn"><i></i><em>+</em><i></i></div>${cs.map((z, i) => `<button class="bit han" data-c="${esc(z)}" style="left:${AIR[i][0]}%;top:${AIR[i][1]}%;animation-delay:-${i * .9}s">${esc(z)}</button>`).join('')}`, 'van', 'Bắt phần gợi nghĩa trước. Nghĩ xem chữ này nói về chuyện gì.'), 'dinh');
      hint(c, 'Mảnh gợi nghĩa là bộ thủ, mảnh gợi âm đọc gần giống cả chữ.'); $('#sg').style.setProperty('--h', n / list.length);
      $('#sg').onclick = e => {
        const b = e.target.closest('.bit'); if (!b || b.disabled) return; const z = b.dataset.c, want = have ? p : s;
        if (z !== want) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tell(have ? `Phần này không gợi ra âm “${M.ch[c].h === '-' ? M.ch[c].p : M.ch[c].h}”. Thử mảnh khác.` : z === p ? `${z} là phần gợi âm, để lát nữa. Tìm phần gợi nghĩa trước.` : `${z} (${gloss(z)}) không hợp nghĩa “${M.ch[c].m}”.`, 'bad'); return; }
        b.disabled = true; $('#jn').querySelectorAll('i')[have].textContent = z; snd.play('join'); have++;
        if (have === 1) { tell(`${z}: ${gloss(z)}. Giờ bắt phần gợi âm.`); return; }
        $('#jn').innerHTML = `<b class="han">${esc(c)}</b>`; got.push(c); for (const q of document.querySelectorAll('.bit')) q.disabled = true; cheer($('#jn')); speak(M.ch[c].w || c); n++;
        tell(`${read(c)}. ${M.ch[c].d || ''}`, 'good'); next(one, n < list.length ? 'Trôi tiếp' : 'Đáp đất');
      };
    };
    one();
  }
  const clashSig = (a, b) => ['忄心', '火灬', '辶彳走足', '广宀', '氵冫', '口讠', '扌手'].some(s => s.includes(a) && s.includes(b));

  /* ---- the hill garden ---- */
  const LEAF = '<svg viewBox="0 0 76 82" aria-hidden="true"><path d="M38 80Q8 76 6 46Q28 48 36 66Q30 40 40 32Q50 42 42 66Q50 50 70 46Q70 74 38 80Z" fill="var(--grass)" stroke="var(--pen)" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  function pick() {
    const plants = M.rad.filter(r => '艹木禾⺮米'.includes(r.g)), h = hold('rau', () => take(plants, N.rau)), {list, got} = h; let n = h.n;
    const SPOT9 = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [18 + (i % 3) * 32, 31 + Math.floor(i / 3) * 26]);
    const one = () => {
      h.n = n; if (n >= list.length) { end('rau', got); return; }
      const r = list[n], mine = take(r.k.filter(c => M.ch[c]), 4), rest = take(plants.concat(take(M.rad, 12)).filter(q => q !== r).flatMap(q => q.k).filter((c, i, a) => a.indexOf(c) === i && M.ch[c] && !r.k.includes(c) && !((M.ch[c].r || {})[r.g]) && M.ch[c].s !== r.g && !'茶蓝菜草花药节'.includes(c) && !/[木禾米竹]/.test(M.ch[c].ph || '')), 9 - mine.length), cs = mix([...mine, ...rest]); let left = mine.length, order = null;
      frame('rau', n, list.length, stage('rau', 'field', `<small id="ck">Hái ${mine.length} cây có gốc</small><b><span class="han hot">${esc(r.g)}</span> ${esc(r.m)}</b>`, cs.map((c, i) => `<button class="plant p${i % 3}" data-c="${esc(c)}" style="left:${SPOT9[i][0]}%;top:${SPOT9[i][1]}%">${LEAF}<b class="han">${esc(c)}</b></button>`).join(''), 'tu', esc(r.n)), 'rau');
      if (window.help) window.help.set({t: `Gốc ${r.g}`, h: `<p>${esc(r.n)}</p><details><summary>Xem các cây có gốc này</summary>${mine.map(c => `<p>${read(c)}</p>`).join('')}</details>`});
      $('#sg').onclick = e => {
        const b = e.target.closest('.plant'); if (!b || b.disabled) return; const c = b.dataset.c;
        if (order) {
          if (c !== order) { tell(`Cây này là ${read(c)}.`, 'bad'); return; }
          b.disabled = true; b.classList.add('in'); cheer(b); speak(M.ch[c].w || c); n++; tell(`Đúng cây đó: ${read(c)}. ${M.ch[c].d || ''}`, 'good'); next(one, n < list.length ? 'Sang luống khác' : 'Xách giỏ về'); return;
        }
        if (!mine.includes(c)) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); tell(`${read(c)}. Cây này không có gốc ${r.g}.`, 'bad'); return; }
        b.classList.add('got'); b.disabled = true; got.push(c); left--; snd.play('land'); tell(read(c));
        if (left) { $('#ck').textContent = `Còn ${left} cây có gốc`; return; }
        order = mix(mine)[0]; for (const q of document.querySelectorAll('.plant')) { const m = mine.includes(q.dataset.c); q.classList.remove('got'); q.disabled = !m; if (!m) q.classList.add('off'); }
        document.querySelector('.clue').innerHTML = `<small>Bà Tư cần một cây trong giỏ</small>${meaning(order)}`; tell('Đủ rồi. Giờ đưa bà đúng cây này nhé.', 'good');
      };
    };
    one();
  }
  return {page, line, keys: ['song', 'ran', 'rau', 'dinh']};
};
