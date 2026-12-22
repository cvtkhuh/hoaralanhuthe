/* How to play, always at hand. One "?" button in the same corner of every page, lesson and trip opens a sheet:
   how this place works, and what the question on screen is about. Newcomers meet the same words little by little,
   spoken by the villagers: a short walk round the map, one hello in every place, one line before each activity.
   Also the learner's level: chosen from a list or suggested by a few questions, changed any time in Rương đồ.
   What was seen is kept in S.game.vg as g_<key>; g_tat = no more hints, g_lai = show them all again. The level is S.game.lv (levels already known). */
window.makeHelp = ({S, M, LES, TEST, WORDS, save, today, frame, esc, V, go, speak, mix, info, about, walk: walk2, walking, $}) => {
  const H = s => window.hero.html(s), vg = () => S.game.vg;
  /* times, because devices keep the larger number: "once more from the start" is a newer time, not an erased one */
  const since = k => (vg()['g_' + k] || 0) > (vg().g_lai || 0), seen = k => since('tat') || since(k), mark = k => { if (!since(k)) { vg()['g_' + k] = Date.now(); save(); } };

  /* who says hello at the first visit, and what the place is for */
  const HOW = {
    home: ['ong', ['Bức tranh đầu trang là chuyện hôm nay trong làng. Ghé xem, hoặc cứ đi chơi đâu tuỳ thích.', 'Bảy biển tên trên bản đồ là bảy nơi. Nơi nào cũng có người để gặp, có chuyện để nghe, có việc để chơi. Bài học nằm trong các chuyện ấy.', 'Việc trong ngày gom lại những gì nên làm hôm nay, khoảng nửa tiếng. Muốn học thẳng thì bấm Vào ở đó.', 'Số trên biển là số từ đang chờ. “mới” là hôm nay ở đó có chuyện mới.']],
    nha: ['ong', ['Nhà ông có bài học về nhà cửa và bữa cơm.', 'Cuốn sổ của ông giữ mọi từ con đã học. Từ nào sắp quên thì nhoè đi, con viết lại là rõ. Ngày nào cũng nên ghé đây trước.']],
    sach: ['van', ['Tiệm sách có bài học về chuyện học hành và kể chuyện.', 'Đọc cùng Văn là vài câu ngắn mỗi ngày. Chạm vào từ chưa biết để xem nghĩa.']],
    tra: ['vu', ['Quán trà có bài học về mua bán và hẹn bạn.', 'Mỗi ngày Vũ kể một bộ thủ, tức là một gốc chữ. Biết gốc thì gặp chữ lạ cũng đoán được.', 'Gốc dừa là chỗ trò chuyện với bạn bằng tiếng Trung.']],
    vo: ['hanh', ['Võ đường có bài học về sức khoẻ và thân thể.', 'Trống và nét là buổi tập viết: đúng một nét thì trống đánh một tiếng. Hợp khi tay còn ngượng.']],
    bai: ['na', ['Bãi biển có bài học về vui chơi và thời tiết.', 'Từ mới mỗi ngày học ở đây, viết trên cát.', 'Lướt sóng và Lặn biển là để gặp lại chữ đã học cho nhớ lâu.']],
    ben: ['den', ['Bến thuyền có bài học về đi lại và giờ giấc.', 'Câu chữ là ra khơi ghép chữ: bộ thủ làm mồi, nửa chữ còn lại là con cá.', 'Bộ đàm là để luyện tai: nghe rồi viết lại.']],
    nui: ['tu', ['Trên núi có bài học về mùa, cây cối và chợ.', 'Nhảy dù là ghép chữ từ hai phần, gợi nghĩa và gợi âm.', 'Hái rau là tìm các chữ có chung một gốc.']],
    so: ['tu', ['Gõ chữ, pinyin, âm Hán Việt hoặc nghĩa để tra.', 'Chữ hay sai gom về đây, bấm vá lưới để viết lại một lượt.', 'Bên dưới là các bộ thủ, cặp chữ dễ nhầm và họ chữ cùng âm. Chạm vào dòng tên để mở.']],
    cai: ['hai', ['Đổi màu của làng, đổi tên, đổi trình độ, chọn số từ mới mỗi ngày.', 'Xem lại mở đầu hoặc dạo lại quanh làng cũng từ đây.', 'Nên copy bản sao lưu thỉnh thoảng, để đổi máy không mất tiến độ.']],
    bac: ['den', ['Chọn dòng gần đúng nhất. Chưa chắc thì bấm thử sức, vài câu thôi và bỏ qua được.', 'Chọn sai cũng không sao, đổi lại lúc nào cũng được. Từ và chữ đã học vẫn giữ nguyên.']],
    cuon: ['ong', ['Nhìn pinyin và nghĩa, viết từng nét vào ô bằng ngón tay hoặc chuột.', 'Bí thì bấm Gợi ý để hiện nét mờ, hoặc Xem đáp án. Từ đó mai sẽ quay lại.', 'Viết đúng thì từ quay lại sau 1, 3, 7, 14, 30 rồi 60 ngày.']],
    cat: ['na', ['Mỗi chữ có bốn bước: xem nét, đồ hai lần, rồi tự nhớ mà viết.', 'Đọc phần cấu tạo và mẹo nhớ ở dưới trước khi viết, nhớ nhanh hơn nhiều.', 'Đã biết chữ này rồi thì bấm Bước tiếp.']],
    khoi: ['den', ['Mồi câu là bộ thủ, con cá mang nửa chữ còn lại. Đọc yêu cầu ở trên, chạm vào con cá ghép với mồi thành chữ ấy.', 'Có lúc ngược lại: cá có sẵn, cháu chọn mồi.', 'Câu nhầm thì đọc lời giải thích, lát sau chữ ấy bơi lại.']],
    nghe: ['den', ['Nghe chú đọc rồi viết lại, không có pinyin hay nghĩa.', 'Bấm Nghe lại bao nhiêu lần cũng được. Không ra thì bấm Gợi ý.']],
    ke: ['vu', ['Xem bộ thủ ở phần màu đỏ, đoán nghĩa từng chữ, rồi tự kiểm tra lại.', 'Đoán sai cũng tốt, đọc xong lời giải thích lại nhớ lâu hơn.']],
    doc: ['van', ['Đọc cả đoạn một lượt, đoán ý trước.', 'Chạm vào từ chưa biết để xem cách đọc và nghĩa, bấm hình cái loa để nghe cả câu.', 'Rồi trả lời một câu ở dưới.']],
    net: ['hanh', ['Xem cô viết mẫu theo nhịp trống, rồi viết lại. Lần đầu có vết mờ, lần sau thì không.', 'Trống chờ em, không giục.']],
    dua: ['phong', ['Nghe tao nói một câu tiếng Trung, rồi chọn câu đáp cho hợp.', 'Chạm vào từ chưa biết để xem nghĩa.']],
    pv: ['phong', ['Mỗi phần là một đoạn chuyện, rồi tao hay Vũ hỏi mày vài câu tiếng Trung. Mày chọn câu đáp cho hợp.', 'Không đợi tới mai đâu, xong phần này xem tiếp phần sau được luôn.', 'Chạm vào từ chưa biết để xem nghĩa.']],
    dan: ['vu', ['Nghe mình đánh một câu, nhìn dây nào rung, rồi bạn chạm lại đúng những dây đó.', 'Quên thì chạm thử một dây, dây đúng sẽ sáng lên. Bỏ qua câu nào cũng được, hoặc chọn Gảy chơi thôi.', 'Trên máy tính, phím số 1 tới 9 và 0 là mười dây.']],
    song: ['na', ['Nhìn chữ trên ngọn sóng, rồi nghiêng ván sang bên có câu trả lời đúng.', 'Vuốt trái phải, bấm nút, hoặc dùng phím mũi tên đều được.']],
    ran: ['phong', ['Rê đèn để soi các con trai. Thấy con mang đúng chữ đang tìm thì chạm vào nó.', 'Chữ sắp quên ra trước, tìm được là tính vào lượt ôn.']],
    dinh: ['hanh', ['Đọc nghĩa của chữ cần ghép. Bắt mảnh gợi nghĩa trước, mảnh gợi âm sau.']],
    rau: ['tu', ['Hái hết những cây có cùng gốc chữ ghi ở trên. Rồi tìm đúng cây bà dặn.']],
    'bai-hoc': ['van', ['Mỗi bài có năm phần: ngữ pháp, nghe, nói, đọc, viết. Học cả bài khoảng 10 phút, hoặc làm từng phần rồi quay lại sau.', 'Phần nói thì đọc to lên, nghe câu mẫu và tự so. Máy không chấm giọng.', 'Chọn sai không mất gì, dưới câu hỏi luôn có lời giải thích.']]
  };
  const KEY = {tale: 'khoi'}, lines = k => HOW[k][1].map(t => `<li>${H(esc(t))}</li>`).join('');

  /* ---- the sheet behind "?" ---- */
  let ctx = null, lesson = false, place = 'home', dlg = null;
  const nameOf = k => k === 'home' ? 'Làng Cát Vàng' : k === 'bai-hoc' ? 'Bài học' : V.PLACE[V.AT[k]].n;
  function sheet() {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'ask-sheet'; dlg.setAttribute('aria-labelledby', 'hpt'); document.body.append(dlg);
      dlg.addEventListener('click', e => {
        if (e.target === dlg || e.target.closest('[data-x]')) { dlg.close(); return; }
        const s = e.target.closest('[data-say]'); if (s && !speak(s.dataset.say)) s.textContent = 'Máy này không đọc được tiếng Trung';
        if (e.target.closest('[data-tour]')) { dlg.close(); again(); }
      });
      dlg.addEventListener('keydown', e => e.stopPropagation());
    }
    const k = HOW[place] ? place : 'home', c = ctx, busy = document.body.className === 'lesson' || /lesson/.test(document.body.className) || !!document.querySelector('#sea');
    let q = '';
    if (c && c.h) q = `<h3>${H(esc(c.t || 'Câu này'))}</h3><div class="why">${H(c.h)}</div>`;
    else if (c && c.c) { const x = c.w && c.w.length > 1 && info(c.w), l = (x && x.p ? `<p><b class="han" style="font-size:26px">${esc(c.w)}</b> ${esc(x.p)}: ${esc(x.m)}</p>` : '') + c.c.map(z => `<div class="why">${about(z)}</div>`).join(''), say = `<button class="b o" data-say="${esc(c.w || c.c.join(''))}">Nghe</button>`;
      q = `<h3>Câu này</h3>${c.q ? `<p>${H(esc(c.q))}</p>` : ''}${c.open ? l + say : `<details><summary>Xem đáp án và vì sao</summary>${l}${say}</details>`}`; }
    dlg.innerHTML = `<div class="head"><h2 id="hpt">${esc(nameOf(k))}</h2><button class="b o" data-x>Đóng</button></div>${q}<h3>Cách ${['home', ...V.TOWN, 'so', 'cai', 'bac'].includes(k) ? 'dùng nơi này' : 'chơi'}</h3><ul>${lines(k)}</ul>${busy ? '' : '<div class="row"><button class="b o" data-tour>Dạo lại quanh làng</button></div>'}`;
    dlg.showModal(); dlg.scrollTop = 0; window.snd.play('page');
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-help]'); if (b) sheet(); });

  /* ---- the villagers show the way ---- */
  let coach = null;
  const quiet = () => { if (coach) { coach.remove(); coach = null; } document.querySelectorAll('.lit').forEach(x => x.classList.remove('lit')); };
  function walk(steps, done) {
    let i = 0; quiet(); coach = document.createElement('div'); coach.className = 'coach'; coach.setAttribute('role', 'region'); coach.setAttribute('aria-label', 'Hướng dẫn'); document.body.append(coach);
    const draw = () => {
      document.querySelectorAll('.lit').forEach(x => x.classList.remove('lit')); if (i >= steps.length) { quiet(); done(); return; }
      const [who, text, at] = steps[i], t = at && $(at);
      coach.innerHTML = `${V.talk(who, H(esc(text)))}<div class="row"><button class="b r" id="cn">${i + 1 < steps.length ? 'Tiếp' : 'Hiểu rồi'}</button><button class="b o" id="cx">${steps.length > 1 ? 'Bỏ qua' : 'Không cần nhắc nữa'}</button><span class="note">${steps.length > 1 ? `${i + 1} trên ${steps.length}` : ''}</span></div>`;
      $('#cn').onclick = () => { i++; draw(); }; $('#cx').onclick = () => { if (steps.length === 1) mark('tat'); quiet(); done(); };
      if (t) { t.classList.add('lit'); t.scrollIntoView({block: 'center', behavior: window.fx.calm() ? 'auto' : 'smooth'}); }
    };
    draw();
  }
  const TOUR = () => [
    ['ong', 'Mỗi ngày trong làng có một chuyện. Con ghé xem, hoặc cứ đi chơi đâu tuỳ thích.', '.hap'],
    ['na', 'Muốn gặp ai thì chạm vào nhà người đó. Em hay ở bãi biển nha!', '#vil'],
    ['ong', 'Còn mấy việc này giúp ông chép lại cuốn sổ. Lúc nào rảnh thì làm, nửa tiếng là xong cả.', '.day'],
    ['van', 'Không biết chơi thế nào thì bấm dấu hỏi. Nó luôn nằm ở góc này.', 'header [data-help]']];
  const again = () => { vg().g_lai = Date.now(); save(); if (walk2) walk2(); else go('home'); };

  /* called after every page and every lesson screen is drawn */
  function page(v) {
    ctx = null; lesson = false; place = v; quiet();
    if (v === 'home') { if (!walking() && !seen('home') && vg().intro) walk(TOUR(), () => mark('home')); return; }
    if (seen(v) || !HOW[v]) return;
    if (v === 'khoi' || v === 'so') note(v);
  }
  function screen(k, view) {
    ctx = null; quiet(); place = lesson ? 'bai-hoc' : k === 'luoi' ? 'cuon' : view === 'so' ? 'ke' : HOW[view] ? view : 'home';
    if (['cuon', 'cat', 'ke', 'nghe'].includes(place) && !seen(place)) note(place);
  }
  /* one line before an activity met for the first time; it stays out of the way of the exercise */
  function note(k) {
    mark(k); const s = $('.strip') || $('.ptitle'); if (!s) return;
    s.insertAdjacentHTML('afterend', `<div class="first"><p><b>Lần đầu đến đây:</b> ${H(esc(HOW[k][1].slice(0, 2).join(' ')))} Cần xem lại thì bấm dấu hỏi.</p><button class="b o" aria-label="Đã hiểu">Hiểu rồi</button></div>`);
    $('.first button').onclick = () => $('.first').remove();
  }

  /* ---- the learner's level ---- */
  const LV = [['Mới bắt đầu', 'chưa biết chữ nào, hoặc chỉ vài chữ'], ['Đã biết HSK 1', 'chào hỏi, số đếm, vài câu quen'], ['Đã biết HSK 2', 'nói chuyện đơn giản hằng ngày'], ['Đã biết HSK 3', 'kể chuyện, đọc đoạn ngắn'], ['Đã biết HSK 4', 'nói được nhiều chủ đề'], ['Đã biết HSK 5', 'đọc báo, xem phim được phần lớn']];
  const deckOf = n => n < 2 ? '12' : String(n + 1), top = () => LES ? Math.max(...LES.list.map(x => x.hsk)) : 0;
  const plan = n => {
    const out = [n < 1 ? 'Từ mới bắt đầu từ HSK 1.' : `Từ mới lấy từ HSK ${n + 1}.`, 'Bộ thủ thì ai cũng đi từ những bộ hay gặp nhất.'];
    if (n < 2) out.push(n ? 'Bài học bắt đầu từ bài đầu tiên của HSK 2. Các bài HSK 1 vẫn mở để ôn.' : 'Bài học bắt đầu từ phát âm, rồi những câu đầu tiên của HSK 1, có pinyin ghi trên chữ.');
    else if (n < top()) out.push(`Bài học bắt đầu từ HSK ${n + 1}. Các bài trước đó vẫn mở để ôn.`);
    else out.push(`Bài học trong làng hiện chỉ có đến HSK ${top()}, nên các bài HSK ${top()} dành để ôn và tìm chỗ hổng. Từ mới thì có đủ đến HSK 6.`);
    return out;
  };
  function setLevel(n) {
    S.game.lv = n; S.game.lvT = Date.now(); S.deck = deckOf(n); S.setT = Date.now();
    if (n && LES) LES.skip(Math.min(n, top() - 1)); save();
  }
  /* progress from before levels existed: its owner is past the first sounds, whatever else they know */
  const known = () => { if (LES && S.game.lv === undefined && !vg().g_bac && [S.cards, S.mat.c, S.mat.rad].some(o => Object.keys(o).length)) LES.skip(1); };
  function level() {
    const cur = S.game.lv;
    $('#app').innerHTML = `<div class="two"><div>${V.talk('den', cur === undefined ? 'Cháu cứ nói thật. Chú cũng chỉ biết dăm câu thôi mà. Cháu biết tiếng Trung đến đâu rồi?' : 'Cháu tiến bộ rồi hả? Để chú xếp lại hải trình.')}
      ${TEST ? '<div class="card" style="margin-top:14px"><h2>Chưa chắc mình ở đâu?</h2><p>Làm thử vài câu, từ dễ đến khó. Không chấm điểm, dừng lúc nào cũng được.</p><button class="b r" id="ts">Thử sức</button></div>' : ''}</div>
      <div><h2 class="dayh">Chọn dòng gần đúng nhất</h2><div class="opts lv" id="lv">${LV.map(([a, b], i) => `<button data-n="${i}" aria-pressed="${cur === i}">${a}<small>${b}</small></button>`).join('')}</div><div class="row"><button class="b o" id="lt">Để sau</button></div></div></div>`;
    $('#lv').onclick = e => { const b = e.target.closest('button'); if (b) told(+b.dataset.n); };
    $('#lt').onclick = () => { if (S.game.lv === undefined && !Object.keys(S.cards).length) { S.deck = '12'; S.setT = Date.now(); } mark('bac'); go('home'); }; if (TEST) $('#ts').onclick = test;
  }
  /* what choosing this level changes, before it is kept */
  function told(n, from) {
    $('#app').innerHTML = `<div class="one">${V.title('bac')}${V.talk('den', from ? 'Theo mấy câu vừa rồi, chú đoán cháu ở đây. Chỉ là ước chừng thôi nhé.' : 'Được, vậy mình đi từ đây.')}<div class="card"><h2>${LV[n][0]}</h2><ul class="plan">${plan(n).map(t => `<li>${t}</li>`).join('')}</ul><p class="note">Những gì bạn đã học vẫn giữ nguyên. Đổi lại lúc nào cũng được, trong Rương đồ.</p><div class="row"><button class="gobtn" id="ok">Bắt đầu từ đây</button><button class="b o" id="no">Chọn mức khác</button></div></div></div>`;
    document.body.className = ''; const u = $('[data-up]'); if (u) u.onclick = () => go('cai'); scrollTo(0, 0);
    $('#ok').onclick = () => { setLevel(n); mark('bac'); window.snd.play('good'); go('home'); }; $('#no').onclick = () => go('bac');
  }
  /* up to three questions a level, easiest first; two misses in one level end it */
  function test() {
    let i = 0, miss = 0, right = 0, at = 1, best = 0;
    const next = () => {
      const q = TEST[i]; if (!q) { told(Math.min(best, 5), true); return; }
      if (q.l !== at) { at = q.l; miss = right = 0; }
      const opts = mix(q.a.map((t, j) => [t, !j]));
      frame('bac', i, TEST.length, `<div class="desk one"><p class="note" style="margin:0">Câu ${i + 1}, mức HSK ${q.l}</p><div class="card" data-hoi><p class="sen han" style="margin:0">${esc(q.z).replace(/ /g, '').replace(/__/g, '<u>&nbsp;</u>')}</p><button class="b o" id="py">Hiện pinyin</button><p style="margin:12px 0 0"><b>${esc(q.q)}</b></p></div><div class="opts" id="op">${opts.map(([t]) => `<button>${esc(t)}</button>`).join('')}</div>${V.talk('den', 'Không biết thì bấm “Chưa biết”, đừng đoán mò.')}<div class="row" id="go"><button class="b o" id="dk">Chưa biết</button><button class="b o" id="en">Dừng ở đây</button></div></div>`, 'bac');
      ctx = {t: 'Câu này', h: `Đây là câu thử mức HSK ${q.l}. Chọn theo hiểu biết của mình, máy chỉ dùng để gợi ý trình độ.<details><summary>Xem đáp án và vì sao</summary><p><b>${esc(q.a[0])}</b>. ${esc(q.w)}</p></details>`};
      $('#py').onclick = () => { $('#py').outerHTML = `<p class="py" style="margin:6px 0 0">${esc(q.p).replace(/__/g, '…')}</p>`; };
      const answer = (ok, b) => {
        $('[data-hoi]').removeAttribute('data-hoi');
        $('#op').onclick = null; [...$('#op').children].forEach((x, j) => { x.disabled = true; if (opts[j][1]) x.className = 'y'; else if (x === b) x.className = 'n'; });
        const m = $('#msg'); if (m) { m.className = 'msg ' + (ok ? 'good' : 'bad'); m.textContent = q.w; } window.snd.play(ok ? 'good' : 'soft');
        if (ok) right++; else miss++; if (right === 2) best = q.l; i++;
        if (miss > 1) i = TEST.length;
        $('#go').innerHTML = `<button class="gobtn" id="nx">${i < TEST.length ? 'Câu tiếp' : 'Xem gợi ý'}</button>`; $('#nx').onclick = next; $('#nx').scrollIntoView({block: 'nearest'});
      };
      $('#op').onclick = e => { const b = e.target.closest('button'); if (b) answer(opts[[...$('#op').children].indexOf(b)][1], b); };
      $('#dk').onclick = () => answer(false); $('#en').onclick = () => told(Math.min(best, 5), true); scrollTo(0, 0);
    };
    next();
  }
  const card = () => `<div class="card" id="lvc"><h2>Trình độ và hướng dẫn</h2><p>${S.game.lv === undefined ? 'Bạn chưa chọn trình độ. Từ mới đang lấy theo mục Chữ mang ra bãi cát.' : `Bạn đang ở mức: <b>${LV[S.game.lv][0]}</b>.`}</p><div class="row"><button class="b r" id="lb">Đổi trình độ</button><button class="b o" id="gb">Dạo lại quanh làng</button></div></div>`;
  const bind = () => { $('#lb').onclick = () => go('bac'); $('#gb').onclick = again; };
  return {page, screen, level, known, card, bind, quiet, seen, inLesson: () => { lesson = true; }, set: o => { ctx = o; }, get lv() { return S.game.lv; }};
};
