/* Lessons: grammar, listening, speaking, reading and writing, five parts in every lesson, each lesson in one place of the village.
   data = d/lesson.json (g: glosses, hv: Hán Việt words, l: lessons), meo = d/meo.json (tips for characters).
   This file draws the lessons only; the page of a place belongs to the game, which asks:
     list             every lesson in the common order: {id, place, t, g, hsk, parts: [{k, n, done}], done, open}
     next(place)      the first lesson not done yet, in the common order or in one place; null when there is none
     skip(level)      after the level check: lessons up to that HSK level count as known
     offer(place)     what that place has now: {kind: 'bai' (a lesson) | 'on' (a review), id, t}, null for a newcomer without lessons there
     stage()          {n, of, done, total, left: places with a lesson left, test: {id, t, place} | null, skills}
     skills()         [{k, n, seen, ok: 0..100}]
     open('on:' + place, skill or null, back), open('thu:' + id, null, back)   a review; the test closing a stage
     coin(n, why)     optional, from the game: called when something is earned
     known(w), knew(w)   optional: a word the learner knows already; a word just marked "Biết rồi"
     keep(id, state), kept(id)   optional, from the game: where a whole lesson was left; state is plain JSON, null when done
     open(id, part, back)   the whole lesson (part = null) or one part of it; back = the view to return to
   Progress: life['b_' + place] = [lessons done there, day]; life['q_' + place] = [32 * lesson + parts done, day] for the
   lesson being learned part by part. HSK 1 lessons use 'a_' and 'p_' instead, so either set can grow. Nothing is scored; a wrong answer explains itself and the learner goes on. */
window.makeLesson = ({data, meo, S, save, today, frame, soon, tell, cheer, esc: safe, V, go, speak, makeWriter, $, keep, kept, coin, known, knew}) => {
  /* {for a woman|for a man} follows the hero, [..|..] follows Văn; the game swaps them where it swaps the name.
     A game that does not know them yet gets the first form. */
  const lead = s => s.replace(/[{\[]([^{}[\]|]*)\|[^{}[\]|]*[}\]]/g, '$1'), plainGame = !window.hero.text || window.hero.text('{1|2}') === '{1|2}';
  if (plainGame) for (const e of data.l) for (const p of [...e.a, e.b, ...e.z]) p[3] = lead(p[3]);
  const {g: GLOSS, hv: HV, l: L} = data, snd = window.snd, esc = s => window.hero.html(safe(s));
  const PARTS = ['ngu', 'nghe', 'noi', 'doc', 'viet'], NAME = {ngu: 'Ngữ pháp', nghe: 'Nghe', noi: 'Nói', doc: 'Đọc', viet: 'Viết', khoi: 'Đố nhanh', ke: 'Chuyện làng', tu: 'Từ mới'};
  const WHO = {nha: 'ong', bai: 'na', ben: 'den', tra: 'vu', sach: 'van', vo: 'hanh', nui: 'tu'};
  const SAY = {
    ong: [['Ừ, đúng nó đấy.', 'Con nhớ giỏi hơn ông.'], ['Không sao, thử câu khác xem.', 'Chỗ này ông cũng hay nhầm.']],
    na: [['Đúng rồi {chị|anh}!', 'Em cũng chọn câu đó nè!'], ['Hổng phải rồi, chọn lại nha {chị|anh}.', 'Em cũng nhầm y vậy!']],
    den: [['Đúng hướng rồi cháu.', 'Tốt. Đi tiếp nhé.'], ['Lệch một chút. Vòng lại xem.', 'Không vội. Tàu còn đợi.']],
    vu: [['Đúng rồi. Uống ngụm trà đã.', 'Bạn nhớ nhanh thật.'], ['Chưa phải. Trà còn nóng, cứ từ từ.', 'Hồi đầu mình cũng nhầm chỗ này.']],
    van: [['Đúng rồi. Mình ghi lại câu này nhé.', 'Ừ, chỗ ấy mình cũng thích.'], ['Chưa phải. Mình cùng xem lại nhé.', 'Chỗ này dễ lướt qua lắm.']],
    hanh: [['Được. Vai lỏng rồi đấy.', 'Đúng nhịp. Thở ra.'], ['Chậm lại một nhịp.', 'Không vội. Thở đã.']],
    tu: [['Khéo đấy cháu.', 'Đúng rồi. Bà cho thêm cọng rau.'], ['Nhầm luống rồi, nhìn lại xem.', 'Từ từ, rau có chạy đâu.']]
  };
  /* where each lesson stands among the lessons of its place */
  const at = {}; for (const e of L) { e.key = (e.l === 1 ? 'a_' : 'b_') + e.pl; e.part = (e.l === 1 ? 'p_' : 'q_') + e.pl; at[e.key] = at[e.key] || 0; e.i = at[e.key]++; }
  const got = k => (S.game.life[k] || [0])[0], isDone = e => e.i < got(e.key);
  const mask = e => { if (isDone(e)) return 31; const v = (S.game.life[e.part] || [0])[0]; return v >> 5 === e.i ? v & 31 : 0; };
  const list = L.map(e => ({id: e.id, place: e.pl, t: e.t, g: e.g, hsk: e.l, get done() { return isDone(e); }, get open() { return e.i <= got(e.key); }, get parts() { const m = mask(e); return PARTS.map((k, j) => ({k, n: NAME[k], done: !!(m >> j & 1)})); }}));
  /* The path. Lessons go in stages; inside a stage the places can be visited in any order, and the next stage begins when this one is complete,
     so nothing is left out whatever the learner chooses. A place that has no lesson left in the stage offers a review made of the weak points. */
  const num = k => (S.game.life[k] || [0])[0], add = (k, n = 1) => { S.game.life[k] = [num(k) + n, today()]; }, dayOf = k => (S.game.life[k] || [0, ''])[1];
  const STAGE = []; { let a = 0; for (const c of data.c || []) { const b = L.findIndex(e => e.id === c.id) + 1; STAGE.push({...c, l: L.slice(a, b)}); a = b; } while (a < L.length) { STAGE.push({l: L.slice(a, a + 10)}); a += 10; } }
  const at0 = () => { const i = STAGE.findIndex(s => s.l.some(e => !isDone(e))); return i < 0 ? STAGE.length : i; };
  /* only the test of the stage just finished is asked for; it never blocks the way */
  const due = () => { const i = at0() - 1; return i >= 0 && STAGE[i].t && !num('th_' + STAGE[i].id) ? i : -1; };
  const next = place => { const s = STAGE[at0()]; const e = s && s.l.find(x => !isDone(x) && (!place || x.pl === place)); return e ? list[L.indexOf(e)] : null; };
  /* first answers only: kd_/ks_ + skill, bd_/bs_ + lesson count right and wrong. The numbers only grow, so two devices merge by the larger one. */
  const weak = (a, b) => (num(b) + 1) / (num(a) + num(b) + 3), weakSkill = k => weak('kd_' + k, 'ks_' + k), weakLesson = e => weak('bd_' + e.id, 'bs_' + e.id) + Math.min(.25, dayOf('bd_' + e.id) ? (Date.parse(today()) - Date.parse(dayOf('bd_' + e.id))) / 864e5 / 80 : .12);
  const REF = {}, sign = s => [s[0], s[1], s[2]].join('|'), home = {}; for (const o of L) home[o.id] = o;
  const pay = (n, why) => { if (coin && n) coin(n, why); };
  /* what a place has to offer today, and where the learner stands */
  const offer = place => { const e = next(place); if (e) return {kind: 'bai', id: e.id, t: e.t, g: e.g}; return L.some(isDone) ? {kind: 'on', id: 'on:' + place, t: 'Ngồi chơi, nhắc chuyện cũ'} : null; };
  function stage() {
    const i = at0(), s = STAGE[i], d = due();
    return {n: i + 1, of: STAGE.length, done: s ? s.l.filter(isDone).length : 0, total: s ? s.l.length : 0, left: s ? [...new Set(s.l.filter(e => !isDone(e)).map(e => e.pl))] : [], test: d < 0 ? null : {id: 'thu:' + STAGE[d].id, t: STAGE[d].t, place: STAGE[d].pl}, skills: skills()};
  }
  const skills = () => PARTS.map(k => ({k, n: NAME[k], seen: num('kd_' + k) + num('ks_' + k), ok: Math.round(100 * (1 - weakSkill(k)))}));
  /* a lesson counts only when it is the next one of its place; learning an old one again changes nothing */
  function mark(e, part) {
    if (e.kind) return; if (e.i !== got(e.key)) { if (!part && dayOf('x_cu') !== today()) { add('x_cu'); pay(5, 'học lại một bài cũ'); } return; }
    const was = mask(e), m = part ? mask(e) | 1 << PARTS.indexOf(part) : 31;
    if (m === 31) S.game.life[e.key] = [e.i + 1, today()]; else  S.game.life[e.part] = [e.i * 32 + m, today()]; save(); if (m !== was) pay(part ? 6 : 6 * PARTS.filter((k, j) => !(was >> j & 1)).length, part ? 'xong một phần của bài' : 'xong một bài mới');
  }
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const join = s => s.replace(/ /g, ''), said = s => join(s).replace(/[AB]：/g, '');
  /* beginners see the reading above every word */
  let PY = false;
  const zw = w => PY && GLOSS[w] ? `<ruby>${w}<rt style="font:500 12px/1.3 'Be Vietnam Pro',sans-serif">${esc(GLOSS[w][0])}</rt></ruby>` : w;
  const opt = s => PY ? s.split(' ').map(w => esc(w).replace(/[一-鿿]+/, zw)).join(' ') : esc(join(s));
  const words = s => s.replace(/([，。？！；、])(?=[一-鿿])/g, '$1 ').split(' ').map((w, j) => w === 'B：' && j ? '<br>' + w : w).map(w => { if (w.startsWith('<br>')) return w; const m = w.match(/[一-鿿]+/); if (!m || !GLOSS[m[0]]) return esc(w); const [a, b] = w.split(m[0]); const s1 = `${esc(a)}<button data-w="${m[0]}">${zw(m[0])}</button>${esc(b)}`; return a || b ? `<span style="white-space:nowrap">${s1}</span>` : s1; }).join('');
  /* Chinese inside a Vietnamese explanation: drop the spaces between words, use the Chinese font */
  const HZ = /[一-鿿][一-鿿 ，。？！：“”]*[一-鿿。？！”]|[一-鿿]/g;
  const mixed = s => esc(s).replace(HZ, z => `<span class="han" style="font-weight:600;font-size:1.15em">${join(z)}</span>`);
  const EAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 12H10L17 5V27L10 20H4Z" fill="var(--gold)" stroke="var(--pen)" stroke-width="2" stroke-linejoin="round"/><path d="M21 11Q25 16 21 21M25 7Q32 16 25 25" fill="none" stroke="var(--pen)" stroke-width="2" stroke-linecap="round"/></svg>';
  const ear = i => `<button class="ear" data-i="${i}" aria-label="Nghe câu này">${EAR}</button>`;
  const panels = l => `<div class="tps n${l.length}">${l.map(V.panel).join('')}</div>`;
  /* speak() is false on a device without a Chinese voice; a step that needs the ear then shows the words instead */
  const hear = (s, mute) => { const ok = speak(said(s)); if (!ok && mute) mute(); return ok; };
  const spelt = z => { const was = PY; PY = true; const h = words(z); PY = was; return h; };
  const NOVOICE = 'Máy chưa có giọng tiếng Trung, mình đọc chữ thay cho nghe nhé.';
  const HINT = 'Chạm vào một từ để xem cách đọc và nghĩa.';
  const lookUp = e => { const b = e.target.closest('[data-w]'); if (!b) return false; document.querySelectorAll('.zh .on').forEach(x => x.classList.remove('on')); b.classList.add('on'); const [p, m] = GLOSS[b.dataset.w]; $('#gl').innerHTML = `<b>${esc(b.dataset.w)}</b> ${esc(p)}: ${esc(m)}`; return true; };

  /* one checkable question of a lesson, of the given skill when there is one */
  const ASKS = 'c x n h u d r k pair y'.split(), pickQ = (o, skill, used = []) => { const l = p => o.st[p].filter(s => ASKS.includes(s[0]) && !used.includes(s)); return mix(skill ? l(skill) : [])[0] || mix([...l('ngu'), ...l('nghe'), ...l('viet')].filter(s => s[0] !== 'y'))[0]; };
  /* words of a lesson that no lesson done so far has used */
  function newWords(e) {
    const of = x => [...x.e, ...(x.p || [])].flatMap(y => y[0].match(/[一-鿿]+/g) || []), old = new Set(L.filter(x => x !== e && isDone(x)).flatMap(of));
    return [...new Set(of(e))].filter(w => GLOSS[w] && !old.has(w) && !num('bt_' + w) && !(known && known(w))).slice(0, 8);
  }
  /* a reading day leans on the lessons just before it; the ones not learned yet are told in short, so the order of the visits does not matter */
  function missing(e) { if (!e.p) return []; const i = L.indexOf(e), l = []; for (let j = i - 1; j >= 0 && !L[j].p; j--) if (L[j].e.length && !isDone(L[j]) && L[j].l === e.l) l.unshift(L[j]); return l.slice(-4); }

  /* ---- three short breaks inside a lesson: a character tip, tone or Hán Việt by turns, one question from a lesson already done ---- */
  function warmUp(e) {
    const old = L.filter(x => x !== e && isDone(x)), q = mix(e.m || []).slice(0, 1).map(c => ['tip', c]);
    const t = !e.id.startsWith('am-') && mix([...old, e].flatMap(x => x.m || []).filter(c => meo[c] && meo[c].t))[0]; const odd = L.indexOf(e) % 2; if (t && (odd || e.l === 1)) q.push(['tone', t]);
    if (HV.length && e.l > 1 && !(t && odd)) q.push(['hv', HV[(L.indexOf(e) * 7 + new Date().getDate()) % HV.length]]);
    /* questions from lessons already done: the weakest one first, else one, three lessons ago in this place or anything elsewhere */
    const here = [1, 3].map(b => old.find(x => x.pl === e.pl && x.i === e.i - b)), away = mix(old.filter(x => x.pl !== e.pl))[0], bad = old.filter(x => num('bs_' + x.id)).sort((a, b) => weakLesson(b) - weakLesson(a)).slice(0, 3).filter(x => weakLesson(x) > .34);
    const skill = PARTS.filter(k => k !== 'noi' && num('ks_' + k)).sort((a, b) => weakSkill(b) - weakSkill(a))[0];
    for (const o of [mix(bad)[0], mix([...here, away].filter(Boolean))[0]].filter((x, j, a) => x && a.indexOf(x) === j).slice(0, bad.length ? 2 : 1)) { const s = pickQ(o, bad.includes(o) && skill, q); if (s) q.push(s[0] === 'c' || s[0] === 'x' ? [...s, 'old'] : s); }
    return q;
  }

  /* ---- the "?" button of the game: how this step works, the grammar behind it, and the answer with its reason, folded ---- */
  const HOW = {
    nw: 'Mấy từ lần đầu gặp trong buổi này. Bấm loa để nghe. Từ nào biết rồi thì bấm “Biết rồi”, lần sau không hiện nữa. Chưa cần thuộc, lát nữa gặp lại trong câu.',
    pre: 'Buổi này có dùng vài mẫu câu ở những nơi bạn chưa ghé. Đọc lướt qua cho quen, sau này ghé sẽ học kỹ.',
    tip: 'Đọc mẹo, hình dung ra hình, rồi chọn chữ khớp với hình ấy. Các chữ còn lại trông gần giống nên dễ nhầm.',
    tone: 'Dấu của âm Hán Việt gợi ý thanh điệu tiếng Trung. Nhìn dấu, đoán thanh, rồi bấm.',
    hv: 'Nhiều từ Hán Việt giữ đúng nghĩa trong tiếng Trung, một số thì lệch hẳn. Đoán nghĩa thật của từ này.',
    open: 'Xem chuyện hôm nay, rồi bấm “Tiếp”. Các câu hỏi phía sau đều xoay quanh chuyện này hoặc mẫu câu của buổi.',
    mid: 'Nghỉ một nhịp, xem chuyện tới đâu rồi.',
    teach: 'Đọc phần giải thích, chạm vào từ để xem cách đọc và nghĩa, bấm loa để nghe từng ví dụ.',
    pair: 'Hai câu gần giống nhau, chỉ một câu đúng ngữ pháp. Câu kia là lỗi hay gặp khi dịch thẳng từ tiếng Việt.',
    c: 'Đọc nghĩa tiếng Việt trước, rồi chọn từ hợp với chỗ trống. Chọn sai thì chọn lại, không mất gì.',
    k: 'Năm từ, một chỗ trống. Xem chỗ ấy cần tên sự vật, việc làm hay tính chất, rồi mới xét nghĩa.',
    x: 'Chạm các từ theo thứ tự để thành câu. Xếp chưa đúng thì phần đầu đã đúng được giữ lại. Trật tự hay gặp: ai, khi nào, ở đâu, làm gì.',
    u: 'Bấm loa nghe vài lần nếu có, tự đọc thành tiếng rồi chọn. Tai chưa quen thì nhầm là chuyện thường, nghe lại vài hôm sẽ rõ.',
    n: 'Bấm loa nghe lại bao nhiêu lần cũng được. Đọc câu hỏi trước để biết cần nghe gì. Khó quá thì bấm “Hiện chữ”.',
    h: 'Nghe câu rồi chọn nghĩa. Bắt lấy một hai từ quen là đủ để loại bớt.',
    v: 'Tự nói câu này bằng tiếng Trung thành tiếng, rồi mới xem câu mẫu và nói lại theo mẫu. Máy không chấm giọng của bạn.',
    e: 'Nghe trọn câu, dừng một nhịp, rồi nhắc lại. Xong mới xem chữ để kiểm tra.',
    o: 'Nói xem trong tranh có ai, ở đâu, đang làm gì. Mẫu chỉ là một cách nói.',
    a: 'Trả lời vài câu, nghĩ gì nói nấy. Bí từ thì xem mẫu rồi thay bằng chuyện của mình.',
    read: 'Đọc hết một lượt trước, từ lạ thì đoán. Sau đó chạm vào từ hoặc bấm loa để kiểm tra.',
    ask: 'Tìm trong đoạn văn đúng câu trả lời cho câu hỏi, rồi mới nhìn các lựa chọn.',
    d: 'Đọc câu hỏi trước, rồi tìm trong đoạn văn chỗ nói về điều ấy.',
    r: 'Tưởng tượng ai đó nói câu này với mình, rồi chọn câu đáp lại hợp nhất.',
    y: 'Nhìn cách đọc và nghĩa của câu, nhớ ra chữ còn thiếu rồi viết từng nét. “Hiện vết mờ” cho viết theo, “Xem viết mẫu” cho xem thứ tự nét.',
    s: 'Viết một câu có từ cho sẵn và hợp với cảnh. Câu của bạn không cần giống mẫu.',
    write: 'Viết vài câu theo đề. Game không chấm được bài tự viết, nên có nút chép bài kèm lời nhờ sửa để dán cho Claude hoặc gửi bạn bè.'
  };
  const SRC = {}; for (const o of L) if (o.w.length && o.e.length) for (const s of Object.values(o.st).flat()) SRC[s[0] + s[1]] = SRC[s[0] + s[1]] || o;
  const han = s => `<span class="han" style="font-weight:600;font-size:1.15em">${esc(join(s))}</span>`;
  const defs = l => [...new Set(l.flatMap(s => s.match(/[一-鿿]+/g) || []))].filter(w => GLOSS[w]).map(w => `${han(w)} ${esc(GLOSS[w][0])}: ${esc(GLOSS[w][1])}`).join('<br>');
  const RULE = 'Âm Hán Việt không dấu thường là thanh 1 (bắt đầu bằng m, n, l, v, d thì thanh 2), dấu huyền là thanh 2, hỏi và ngã là thanh 3, sắc và nặng là thanh 4. Đúng khoảng chín phần mười, riêng dấu ngã khoảng ba phần tư. Âm có đuôi c, ch, p, t thì không theo lệ này.';
  function reason(s, e) {
    const [k, a, b, c, d, f, g] = s, x = meo[k === 'y' ? b : a];
    if (k === 'tip') return `${han(a)} ${esc(x.p)}: ${esc(x.n)}. ${mixed(x.m)}`;
    if (k === 'tone') return `${han(a)} đọc là <b>${esc(x.p)}</b>. ${RULE}`;
    if (k === 'hv') return `${han(a[0])} ${esc(a[1])} là “${esc(a[3])}”.`;
    if (k === 'pair') return `${han(b)}<br>${mixed(c)}`;
    if (k === 'c') return `${han(c)}. ${mixed(g)}<br>${defs([c, d, f])}`;
    if (k === 'k') return `${han(c)}<br>${defs(s.slice(3))}`;
    if (k === 'x') return `${han(a)}<br>${defs([a])}`;
    if (k === 'n' || k === 'd') return `${esc(c)}. ${mixed(g)}`;
    if (k === 'u') return `${mixed(c)}. ${mixed(g)}`;
    if (k === 'h') return `${han(a)}<br>${esc(b)}<br>${defs([a])}`;
    if (k === 'ask') return `${esc(b)}. ${mixed(f)}`;
    if (k === 'r') return `${han(b)} ${mixed(f)}<br>${defs([b, c, d])}`;
    if (k === 'y') return `${han(b)} ${esc(c)}${x ? `: ${esc(x.n)}. ${mixed(x.m)}` : ''}`;
    if (k === 'v' || k === 'e') return `${han(a)}<br>${esc(b)}<br>${defs([a])}`;
    return k === 's' ? `${han(c)}<br>${esc(d)}` : '';
  }
  function guide(s, e, t) {
    if (!window.help) return; const o = SRC[s[0] + s[1]] || (e.e.length ? e : null), why = reason(s, e), gram = o && !['tip', 'tone', 'hv', 'teach', 'y', 'write', 'ask', 'read', 'open', 'mid', 'nw', 'pre'].includes(s[0]);
    window.help.set({t, h: `<p>${HOW[s[0]]}</p>${gram ? `<p><b>Ngữ pháp liên quan:</b> ${mixed(o.g)}</p>${o.w.map(w => `<p>${mixed(w)}</p>`).join('')}` : ''}${why ? `<details><summary>Xem đáp án và giải thích</summary><p>${why}</p></details>` : ''}`});
  }

  /* leaving half way: the game keeps {n: step, q: steps}; a step is stored by its place in the data, or whole when it is made on the spot */
  for (const o of L) for (const p of PARTS) o.st[p].forEach((s, j) => { REF[sign(s)] = REF[sign(s)] || [o.id, p, j]; });
  const pack = q => q.map(([k, s, id]) => { const f = REF[sign(s)]; return f ? [k, ...f, ...(s[s.length - 1] === 'old' ? ['old'] : [])] : id ? [k, s, id] : [k, s]; });
  function unpack(x) {
    if (!x || !Array.isArray(x.q) || !(x.n > 0 && x.n < x.q.length)) return null;
    const q = x.q.map(([k, a, p, j, old]) => { if (Array.isArray(a)) return p ? [k, a, p] : [k, a]; const o = L.find(l => l.id === a), s = o && o.st[p] && o.st[p][j]; return s ? [k, old ? [...s, old] : s] : null; });
    return q.every(y => y && (y[1][0] !== 'tip' && y[1][0] !== 'tone' || meo[y[1][1]])) ? q : null;
  }

  function open(id, part, back) {
    const e = L.find(x => x.id === id) || special(id, part); if (e.kind) part = null; PY = e.l === 1; const K = e.pl, who = WHO[K], exam = e.id.startsWith('de-') && !e.e.length, doc = !!e.p;
    const first = {ngu: exam || doc ? [] : [['teach']], doc: doc ? [['read']] : []}, of = k => [...(first[k] || []), ...e.st[k]].map(s => [k, s]);
    /* the whole lesson: the story opens, the kinds of question take turns, the story goes on half way.
       An ordinary lesson keeps its spare questions (second cloze, second ordering, meaning by ear) for the single parts and for reviews. */
    const whole = () => {
      if (e.kind) return e.q();
      const spread = l => { const by = Object.values(l.reduce((o, s) => { (o[s[0]] = o[s[0]] || []).push(s); return o; }, {})); return l.map((s, j) => by.flatMap(b => b[j] ? [b[j]] : [])).flat(); };
      const take = k => (exam || k === 'doc' ? spread(e.st[k]) : k === 'viet' && doc ? e.st.viet : e.st[k].filter((s, j, l) => s[0] === 'u' ? l.slice(0, j).filter(z => z[0] === 'u').length < 2 : s[0] !== 'h' && l.findIndex(z => z[0] === s[0]) === j)).map(s => [k, s]);
      const turn = (exam ? ['nghe', 'doc', 'viet', 'noi'] : doc ? ['doc', 'nghe', 'noi', 'viet'] : ['ngu', 'nghe', 'noi', 'doc', 'viet']).map(take), rest = warmUp(e).map(s => ['khoi', s]), q = [];
      if (doc || exam) rest.push(...mix(e.st.ngu.slice()).slice(0, 1).map(s => ['ngu', s])); const last = turn.flat().filter(x => x[1][0] === 'write');
      for (let j = 0; turn.some(l => l[j]); j++) for (const l of turn) if (l[j] && l[j][1][0] !== 'write') q.push(l[j]);
      rest.forEach((x, j) => q.splice(Math.round(q.length * (j + 1) / (rest.length + 1)), 0, x));
      q.splice(Math.ceil(q.length / 2), 0, ['ke', ['mid']]);
      const nw = exam || e.id.startsWith('am-') ? [] : newWords(e), pre = missing(e);
      if (pre.length) for (const [j, o] of pre.slice(0, 2).entries()) { const s = pickQ(o, 'ngu'); if (s) q.splice(j * 2 + 1, 0, ['ngu', s]); }
      return [['ke', ['open']], ...(pre.length ? [['ngu', ['pre', pre.map(o => o.id)]]] : []), ...(nw.length ? [['tu', ['nw', nw]]] : []), ...(exam ? [] : [[doc ? 'doc' : 'ngu', [doc ? 'read' : 'teach']]]), ...q, ...last];
    };
    const was = !part && keep && kept ? kept(id) : null, again = unpack(was), steps = part ? of(part) : again || whole();
    const tot = steps.length + 1, packed = pack(steps); let n = again ? was.n : 0, now = '', ask = null;
    const got1 = again && was.r || {};                /* skill -> [right, asked], for the result of a test */
    /* the first answer to a question is the one that counts, for its skill and for the lesson it comes from */
    const score = ok => {
      if (!ask) return; const [k, s, id] = ask, o = (REF[sign(s)] || [id || e.id])[0], sk = PARTS.includes(k) ? k : s[0] === 'n' || s[0] === 'h' ? 'nghe' : s[0] === 'x' ? 'viet' : s[0] === 'c' ? 'ngu' : ''; ask = null;
      if (!sk) return; add((ok ? 'kd_' : 'ks_') + sk); if (home[o]) add((ok ? 'bd_' : 'bs_') + o); const g = got1[sk] = got1[sk] || [0, 0]; g[0] += ok ? 1 : 0; g[1]++;
      if (dayOf('x_5') !== today() && PARTS.every(p => dayOf('kd_' + p) === today())) { add('x_5'); pay(20, 'hôm nay đủ nghe, nói, đọc, viết, ngữ pháp'); } save();
    };
    const end = () => {
      if (e.kind) { finish(); return; }
      mark(e, part); if (!part && keep) keep(id, null); snd.play('done'); scrollTo(0, 0);
      const left = part && list.find(x => x.id === id).parts.find(x => !x.done);
      frame(K, 1, 1, `<div class="one">${left ? V.talk(who, `Xong phần ${NAME[part]}. Còn phần ${left.n}, học tiếp hay để lát nữa cũng được.`) : panels(e.z)}<div class="row">${left ? `<button class="gobtn" id="mo">Học tiếp phần ${left.n}</button>` : ''}<button class="${left ? 'b o' : 'gobtn'}" id="bk">Xong</button></div></div>`, back);
      if (left) $('#mo').onclick = () => open(id, left.k, back); $('#bk').onclick = () => go(back);
    };
    const next = () => { if (n >= steps.length) { end(); return; } if (!part && keep && n) keep(id, {n, q: packed, ...(e.kind ? {r: got1} : {})}); const [k, s, from] = steps[n]; now = k; ask = steps[n]; if (e.kind) PY = (home[(REF[sign(s)] || [from])[0]] || e).l === 1; ACT[s[0]](s, n + 1); guide(s, e, NAME[k]); scrollTo(0, 0); };
    const on = () => { n++; next(); };
    /* data-hoi: a question not answered yet, so the page must not explain its characters */
    const CALM = ['open', 'mid', 'teach', 'read', 'nw', 'pre'], show = (k, html) => frame(K, k, tot, `<div class="desk one"${CALM.includes(steps[n][1][0]) ? '' : ' data-hoi'}>${html}</div>`, back);
    const free = () => { const d = document.querySelector('[data-hoi]'); if (d) d.removeAttribute('data-hoi'); };
    const foot = (t = 'Tiếp') => { const g = $('#go'); if (!g || $('#nx')) return; free(); if (['e', 'v', 'a', 'o', 's', 'write'].includes(steps[n][1][0])) { if (e.kind === 'thu' && now === 'noi') { g.innerHTML = '<button class="gobtn" id="nx">Nói trôi rồi</button> <button class="b o" id="no">Còn vấp</button>'; $('#nx').onclick = () => { score(true); on(); }; $('#no').onclick = () => { score(false); on(); }; return; } score(true); } g.innerHTML = `<button class="gobtn" id="nx">${t}</button>`; $('#nx').onclick = on; $('#nx').scrollIntoView({block: 'nearest'}); };
    const sure = ok => { const s = mix(SAY[who][ok ? 0 : 1])[0]; return plainGame ? lead(s) : s; };
    /* one question, several answers; a wrong one stays marked and the learner tries again */
    function choose(opts, right, why, done) {
      const box = $('#op');
      box.onclick = ev => {
        const b = ev.target.closest('button'); if (!b || b.disabled) return; const x = opts[b.dataset.i]; b.disabled = true;
        score(x === right); if (x !== right) { b.className = 'n'; tell(sure(false), 'bad'); return; }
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
      show(k, `${head(old ? 'ôn bài trước, điền vào chỗ trống' : 'điền vào chỗ trống')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(l.trimEnd())}${/ $/.test(l) ? ' ' : ''}<span id="gap" style="display:inline-block;min-width:52px;text-align:center;border-bottom:3px solid var(--hot)">&nbsp;</span>${/^ /.test(m) ? ' ' : ''}${words(m.trimStart())}</p><span class="vi">${esc(v)}</span></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p>${V.talk(who, 'Từ nào hợp với chỗ này?')}${optHTML(opts, x => opt(x), o.length > 3 ? 'say q' : 'say')}${WHY}`);
      $('#zh').onclick = lookUp;
      choose(opts, r, why && note(why), () => { $('#gap').textContent = join(r); hear(z.replace('__', r)); });
    }

    /* saying it aloud: the browser's recogniser only where there is one and only for a fixed sentence, and never in the way */
    function say(k, title, top, prompt, z, v, fixed) {
      const R = fixed && (window.SpeechRecognition || window.webkitSpeechRecognition);
      show(k, `${head(title)}${top}<div id="ans"></div>${V.talk(who, esc(prompt))}<div class="row"><button class="b" id="see">Xem và nghe mẫu</button>${R ? '<button class="b o" id="mic">Nói vào máy</button>' : ''}</div>${R ? '<p class="note">Nút “Nói vào máy” dùng bộ nhận giọng của trình duyệt, có thể gửi tiếng nói tới máy chủ của hãng làm trình duyệt.</p>' : ''}<p class="gloss" id="gl" aria-live="polite" hidden></p><div class="row" id="go"></div>`);
      const model = mute => { $('#ans').innerHTML = `<div class="board" style="display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;align-items:center"><div><span class="zh" id="zh">${mute ? spelt(z) : words(z)}</span>${v ? `<span class="vi">${esc(v)}</span>` : ''}</div>${ear(0)}</div>`; $('#gl').hidden = false; $('#gl').textContent = HINT; $('#zh').onclick = lookUp; $('#ans .ear').onclick = () => hear(z); };
      const mute = () => { model(true); tell('Đọc to theo pinyin, chú ý dấu thanh.'); foot('Tôi đã nói rồi'); };
      $('#see').onclick = () => { model(); if (hear(z, mute)) tell('Nghe rồi nói theo, chú ý thanh điệu.'); $('#see').textContent = 'Nghe lại'; $('#see').onclick = () => hear(z); foot('Tôi đã nói rồi'); };
      if (R) $('#mic').onclick = () => {
        const r = new R(), b = $('#mic'), plain = s => s.replace(/[^一-鿿]/g, ''); r.lang = 'zh-CN'; r.maxAlternatives = 3; b.disabled = true; tell('Đang nghe đây.');
        const mine = () => b.isConnected;
        r.onresult = ev => { if (!mine()) return; const l = [...ev.results[0]].map(x => plain(x.transcript)), ok = l.includes(plain(z)); model(); tell(ok ? sure(true) : `Máy nghe ra: ${l[0] || 'chưa rõ'}. Máy cũng hay nghe nhầm, so với câu mẫu xem.`, ok ? 'good' : ''); if (ok) cheer($('#ans')); foot('Tiếp'); };
        r.onerror = () => { if (mine()) { tell('Không dùng được micro. Cứ nói to rồi so với câu mẫu.'); foot('Tiếp'); } }; r.onend = () => { if (mine()) b.disabled = false; };
        try { r.start(); } catch (x) { r.onerror(); b.disabled = false; }
      };
      return mute;
    }

    const ACT = {
      open(_, k) { show(k, `<h2 style="margin:0 0 10px">${esc(e.t)}</h2>${panels(e.a)}${exam ? `<p class="note">${e.w.map(mixed).join(' ')}</p>` : ''}<div class="row" id="go"></div>`); foot(); },
      mid(_, k) { show(k, `${panels([e.b])}<div class="row" id="go"></div>`); foot('Rồi sao nữa'); },
      nw([, l], k) {
        show(k, `${head('gặp lần đầu trong buổi này')}<ul class="lines" id="ln">${l.filter(w => GLOSS[w]).map(w => `<li data-t="${w}"><div><span class="han" style="font-size:26px;font-weight:600">${w}</span> ${esc(GLOSS[w][0])}<span class="vi">${esc(GLOSS[w][1])}</span></div>${ear(w)}<button class="b o" data-b="${w}" style="padding:6px 10px">Biết rồi</button></li>`).join('')}</ul><div class="row" id="go"></div>`);
        for (const li of $('#ln').children) li.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) 44px auto;gap:10px;align-items:center';
        $('#ln').onclick = ev => { const b = ev.target.closest('[data-b]'), m = ev.target.closest('.ear'); if (m) hear(m.dataset.i); if (b) { add('bt_' + b.dataset.b); save(); if (knew) knew(b.dataset.b); b.closest('li').remove(); if (!$('#ln').children.length) $('#nx').click(); } }; foot('Xem trong câu');
      },
      pre([, ids], k) {
        const l = ids.map(i => home[i]).filter(Boolean);
        show(k, `${head('lướt qua trước khi đọc')}<div class="board book" style="padding-left:34px"><ul class="lines" id="ln">${l.map((o, j) => `<li><div><b style="display:block">${mixed(o.g)}</b><span class="zh">${words(o.e[0][0])}</span><span class="vi">${esc(o.e[0][1])}</span></div>${ear(j)}</li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div><div class="row" id="go"></div>`);
        $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(l[b.dataset.i].e[0][0]); }; foot('Vào bài đọc');
      },
      tip([, c], k) {
        const x = meo[c], opts = mix(x.a);
        show(k, `${head('mẹo này của chữ nào?')}<div class="board"><p style="font-size:19px;margin:0">${mixed(x.q.replace(/ Đó là chữ nào\?$/, ''))}</p></div>${V.talk(who, 'Nhớ hình trước, rồi hãy nhìn đáp án.')}${optHTML(opts, zi)}${WHY}`);
        choose(opts, c, note(`<b>${esc(c)}</b> ${esc(x.p)}: ${esc(x.n)}${x.h !== '-' ? `. Hán Việt: ${esc(x.h)}` : ''}`), () => hear(c));
      },
      tone([, c], k) {
        const x = meo[c], r = RULE;
        show(k, `${head('đoán thanh điệu từ âm Hán Việt')}<div class="board" style="text-align:center">${zi(c)}<p style="margin:4px 0 0">${esc(x.n)}, Hán Việt đọc là <b>${esc(x.h)}</b></p></div>${V.talk(who, 'Nhìn dấu của âm Hán Việt mà đoán.')}${optHTML(x.t, esc)}${WHY}`);
        choose(x.t, x.p, note(r), () => hear(c));
      },
      hv([, w], k) {
        const [z, p, h, m, f] = w, others = HV.filter(y => y !== w && y[3] !== m), opts = mix([m, f || others[(z.charCodeAt(0)) % others.length][3], others[(z.charCodeAt(1) + 5) % others.length][3]].filter((y, j, a) => a.indexOf(y) === j));
        show(k, `${head('âm Hán Việt giúp hay gạt mình?')}<div class="board" style="text-align:center">${zi(z)}<p style="margin:4px 0 0">${esc(p)}, từng chữ đọc là <b>${esc(h)}</b></p></div>${V.talk(who, 'Trong tiếng Trung, từ này nghĩa là gì?')}${optHTML(opts, esc)}${WHY}`);
        choose(opts, m, note(f ? `Từ này dễ gạt người Việt: “${esc(h)}” không cho ra nghĩa đúng. <b>${esc(z)}</b> là “${esc(m)}”.` : `Từ này giúp mình: “${esc(h)}” đúng là nghĩa ấy.`), () => hear(z));
      },
      teach(_, k) {
        const cut = e.id.startsWith('am-') ? e.w.length : 1, main = e.w.slice(0, cut), more = e.w.slice(cut);
        show(k, `${head(esc(e.t))}${part ? panels(e.a) : ''}<div class="board book" style="padding-left:34px;margin-top:12px"><h2 style="margin:0 0 6px">${mixed(e.g)}</h2>${main.map(w => `<p>${mixed(w)}</p>`).join('')}${more.length ? `<details><summary>Giảng thêm</summary>${more.map(w => `<p>${mixed(w)}</p>`).join('')}</details>` : ''}<ul class="lines" id="ln">${e.e.map(([z, v], j) => `<li><div><span class="zh">${words(z)}</span><span class="vi">${esc(v)}</span></div>${ear(j)}</li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div><div class="row" id="go"></div>`);
        $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(e.e[b.dataset.i][0]); }; foot('Tập thử');
      },
      pair([, ...b], k) {
        const opts = mix(b.slice(0, 2));
        show(k, `${head('câu nào đúng?')}${V.talk(who, 'Một câu là lỗi người Việt hay gặp.')}${optHTML(opts, x => opt(x), 'say')}${WHY}`);
        choose(opts, b[1], note(mixed(b[2])), () => hear(b[1]));
      },
      c([, z, v, r, a, b, why, old], k) { gap(k, z, v, r, [r, a, b], `${mixed(why)}<br>${defs([r, a, b])}`, old); },
      k([, z, v, ...o], k) { gap(k, z, v, o[0], o, defs(o)); },
      x([, z, v, alt, old], k) {
        const end = (z.match(/[。？！]$/) || [''])[0], ws = z.slice(0, z.length - end.length).split(' '), good = [ws, ...alt].map(y => y.join(' '));
        let bank = mix(ws.map((w, j) => [w, j])), put = []; if (bank.map(x => x[0]).join(' ') === good[0]) bank.reverse();
        const order = bank.slice();
        show(k, `${head(old ? 'ôn bài trước, xếp thành câu' : 'xếp thành câu')}<p style="font-size:19px;font-weight:600;margin:0 0 10px">${esc(v)}</p><div class="board"><div class="chips" id="put" aria-live="polite" style="min-height:52px;margin:0"></div></div><div class="chips" id="bank" style="min-height:52px"></div>${V.talk(who, 'Chạm từng từ theo thứ tự. Chạm từ trên bảng để lấy xuống.')}<div class="row" id="more"><button class="b o" id="see">Xem câu mẫu</button></div>${WHY}`);
        const chip = ([w, j]) => `<button data-j="${j}" style="font-size:22px">${opt(w)}</button>`;
        const paint = () => { $('#put').innerHTML = put.map(chip).join('') + (put.length ? `<span class="han" style="font-size:24px;align-self:center">${end}</span>` : ''); $('#bank').innerHTML = order.filter(x => !put.includes(x)).map(chip).join(''); };
        const done = (s, ok) => { score(ok); put = s.split(' ').reduce((a, w) => { a.push(order.find(x => x[0] === w && !a.includes(x))); return a; }, []); paint(); for (const b of $('#put').querySelectorAll('button')) { b.disabled = true; b.style.opacity = 1; b.style.color = 'var(--ink)'; } $('#more').innerHTML = ''; if (ok) { cheer($('#put')); tell(sure(true), 'good'); } else tell('Đọc to câu này một lần rồi đi tiếp.'); $('#why').innerHTML = note(`Theo mẫu: ${mixed((SRC['x' + z] || e).g)}`); hear(s + end); foot(); };
        const move = (ev, from) => {
          const b = ev.target.closest('button'); if (!b || b.disabled) return; const x = order.find(y => y[1] === +b.dataset.j);
          put = from ? put.filter(y => y !== x) : [...put, x]; paint(); snd.play('drop');
          if (put.length < order.length) return; const s = put.map(y => y[0]).join(' ');
          if (good.includes(s)) { done(s, true); return; }
          score(false); const m = Math.max(...good.map(g => { const a = g.split(' '); let j = 0; while (j < a.length && a[j] === put[j][0]) j++; return j; }));
          put = put.slice(0, m); paint(); tell(m ? `${m} từ đầu đúng rồi, xếp tiếp từ đó.` : 'Thử bắt đầu bằng từ khác xem.', 'bad');
        };
        $('#put').onclick = ev => move(ev, true); $('#bank').onclick = ev => move(ev, false); $('#see').onclick = () => done(good[0], false); paint();
      },
      /* sounds: a question about reading aloud, with or without something to listen to */
      u([, z, q, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head(z ? 'nghe và phân biệt âm' : 'âm này đọc thế nào?')}<div class="board" style="display:flex;gap:12px;align-items:center">${z ? ear(0) : ''}<span style="font-size:19px">${mixed(q)}</span></div>${V.talk(who, z ? 'Nghe vài lần, nói theo rồi hãy chọn.' : 'Đọc to từng lựa chọn lên, rồi hãy chọn.')}${optHTML(opts, mixed)}${WHY}`);
        if (z) { const mute = () => { $('.ear').outerHTML = `${zi(z)}`; tell('Máy chưa có giọng tiếng Trung. Nhìn chữ này, nhớ xem đọc thế nào.'); }; $('.ear').onclick = () => hear(z, mute); soon(() => hear(z, mute), 350); } choose(opts, r, note(mixed(why)));
      },
      n([, z, q, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('nghe rồi trả lời')}<div class="board" style="display:flex;gap:12px;align-items:center">${ear(0)}<span>Nghe bao nhiêu lần cũng được.</span></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}<div class="row" id="more"><button class="b o" id="txt">Hiện chữ</button></div>${WHY}`);
        let spell = false; const text = mute => { if (mute === true) { tell(NOVOICE); spell = true; } $('#more').innerHTML = `<div style="width:100%"><p class="zh" id="zh" style="margin:0">${spell ? spelt(z) : words(z)}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>`; $('#zh').onclick = lookUp; };
        const mute = () => { if (!spell) text(true); }; $('.ear').onclick = () => hear(z, mute); $('#txt').onclick = text; soon(() => hear(z, mute), 350);
        choose(opts, r, why ? note(mixed(why)) : '', () => text());
      },
      h([, z, r, a, b], k) { ACT.n([0, z, 'Câu vừa nghe nghĩa là gì?', r, a, b], k); },
      v([, z, v], k) { say(k, 'nói câu này bằng tiếng Trung', `<p style="font-size:21px;font-weight:600;margin:0 0 10px">${esc(v)}</p>`, 'Nói trước đã, rồi hãy xem câu mẫu.', z, '', true); },
      e([, z, v], k) { const mute = say(k, 'nghe rồi nhắc lại', `<div class="board" style="display:flex;gap:12px;align-items:center;margin-bottom:10px"><span id="lis">${ear(0)}</span><span>Nghe hết câu rồi nhắc lại, chưa nhìn chữ.</span></div>`, 'Nói to lên, đừng ngại.', z, v, true); $('#lis').onclick = () => hear(z, mute); soon(() => hear(z, mute), 350); },
      o([, p, z, v], k) { say(k, 'nhìn tranh, kể một hai câu', panels([p]), 'Ai ở đâu, đang làm gì? Nói gì cũng được, miễn hợp với tranh.', z, v); },
      a([, q, v, tip, z], k) { say(k, 'trả lời câu hỏi', `<div class="board" style="display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:8px;margin-bottom:10px"><div><p class="zh" id="qz" style="margin:0">${words(q)}</p><span class="vi">${esc(v)}</span></div><span id="lis">${ear(0)}</span></div>`, tip, z, 'Đây chỉ là một cách trả lời. Câu trả lời của bạn có thể khác.'); $('#lis').onclick = () => hear(q); $('#qz').onclick = lookUp; soon(() => hear(q), 350); },
      read(_, k) {
        show(k, `${head(esc(e.t))}${part ? panels(e.a) : ''}<div class="board book" style="padding-left:34px;margin-top:12px"><ul class="lines" id="ln">${e.p.map(([z, v], j) => `<li><div><span class="zh">${words(z)}</span><span class="vi" hidden>${esc(v)}</span></div>${ear(j)}</li>`).join('')}</ul><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div><div class="row"><button class="b o" id="vi">Hiện nghĩa cả đoạn</button><span id="go"></span></div>`);
        $('#ln').onclick = ev => { if (lookUp(ev)) return; const b = ev.target.closest('.ear'); if (b) hear(e.p[b.dataset.i][0]); };
        $('#vi').onclick = () => { document.querySelectorAll('.vi').forEach(x => x.hidden = false); $('#vi').remove(); }; foot('Đọc xong rồi');
      },
      ask([, q, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('đọc lại đoạn văn rồi trả lời')}<div class="board book" style="padding-left:34px"><p class="zh" id="zh" style="margin:0">${e.p.map(p => words(p[0])).join('')}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, note(mixed(why)));
      },
      d([, z, q, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('đọc rồi trả lời')}<div class="board book" style="padding-left:34px"><p class="zh" id="zh" style="margin:0">${words(z)}</p><p class="gloss" id="gl" aria-live="polite">${HINT}</p></div>${V.talk(who, esc(q))}${optHTML(opts, esc)}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, note(mixed(why)), () => hear(z));
      },
      r([, z, r, a, b, why], k) {
        const opts = mix([r, a, b]);
        show(k, `${head('chọn câu đáp lại')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(z)}</p></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p>${V.talk(who, 'Người kia nên đáp thế nào?')}${optHTML(opts, x => opt(x), 'say')}${WHY}`);
        $('#zh').onclick = lookUp; choose(opts, r, note(mixed(why)), () => hear(z + ' ' + r));
      },
      /* one character by hand, inside its sentence */
      y([, z, c, p, v], k) {
        const [l, m] = z.split('__'); let w = null, over = false;
        show(k, `${head('viết chữ còn thiếu')}<div class="board"><p class="zh" id="zh" style="margin:0">${words(l.trimEnd())}${/ $/.test(l) ? ' ' : ''}<span id="gap" style="display:inline-block;min-width:52px;text-align:center;border-bottom:3px solid var(--hot);font-family:'Be Vietnam Pro',sans-serif;font-size:18px">${esc(p)}</span>${/^ /.test(m) ? ' ' : ''}${words(m.trimStart())}</p><span class="vi">${esc(v)}</span></div><p class="gloss" id="gl" aria-live="polite">${HINT}</p><div class="boxes"><div class="tz cur" id="tz"></div></div>${V.talk(who, 'Viết bằng ngón tay, từng nét một.')}<div class="row" id="more"><button class="b o" id="dim">Hiện vết mờ</button><button class="b o" id="see">Xem viết mẫu</button></div><div class="row" id="go"></div>`);
        $('#zh').onclick = lookUp;
        const done = () => { over = true; $('#gap').textContent = c; $('#gap').className = 'han'; $('#gap').style.cssText += ';font-family:inherit;font-size:inherit'; $('#tz').className = 'tz done'; $('#more').innerHTML = ''; hear(z.replace('__', c)); foot(); };
        const quiz = () => { w = makeWriter($('#tz'), c, {}, 1); w.quiz({leniency: 1.1, onCorrectStroke: () => snd.play('brush'), onMistake: () => snd.play('stray'), onComplete: () => { score(true); cheer($('#tz')); tell(sure(true), 'good'); done(); }}); };
        $('#dim').onclick = () => { score(false); w.showOutline(); };
        $('#see').onclick = () => { if (over) return; score(false); w.cancelQuiz(); w = makeWriter($('#tz'), c, {showOutline: true}, 1); w.animateCharacter(); tell('Nhìn thứ tự nét, rồi viết theo lên lòng bàn tay.'); done(); };
        quiz();
      },
      /* one sentence with a given word: compared with a model by the learner */
      s([, w, scene, z, v], k) {
        show(k, `${head('viết một câu có từ cho sẵn')}<div class="board"><p style="margin:0">${zi(w)}</p><p style="margin:4px 0 0">Cảnh: ${esc(scene)}</p></div><textarea id="tx" lang="zh-CN" rows="2" style="font-size:20px;border:2.5px solid var(--pen);margin-top:10px" aria-label="Câu của bạn"></textarea><div id="ans"></div><p class="gloss" id="gl" aria-live="polite" hidden></p>${V.talk(who, 'Viết xong rồi mới xem câu mẫu. Câu khác mẫu vẫn có thể đúng.')}<div class="row"><button class="b" id="see">Xem câu mẫu</button></div><div class="row" id="go"></div>`);
        $('#see').onclick = () => { const miss = $('#tx').value.trim() && !join($('#tx').value).includes(w); $('#ans').innerHTML = `<div class="board" style="margin-top:10px"><p class="zh" id="zh" style="margin:0">${words(z)}</p><span class="vi">${esc(v)}</span></div>`; $('#gl').hidden = false; $('#gl').textContent = HINT; $('#zh').onclick = lookUp; $('#see').remove(); if (miss) tell(`Câu của bạn chưa có từ ${w}. Thêm vào thử xem.`); hear(z); foot(); };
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
    /* the end of a review or a test: how each skill went, in words, and what to do about it */
    function finish() {
      if (keep) keep(id, null); snd.play('done'); scrollTo(0, 0); const l = PARTS.filter(k => got1[k]).map(k => [k, got1[k][0] / got1[k][1], ...got1[k]]), low = l.slice().sort((a, b) => a[1] - b[1])[0], sum = l.reduce((a, x) => a + x[2], 0) / Math.max(1, l.reduce((a, x) => a + x[3], 0));
      if (e.kind === 'thu') { const first = !num('th_' + e.at), v = Math.round(sum * 100) + 1; if (v > num('th_' + e.at)) S.game.life['th_' + e.at] = [v, today()]; save(); pay(first ? 60 + 8 * l.filter(x => x[1] >= .8).length : dayOf('x_thu') !== today() ? 10 : 0, first ? 'qua một chặng' : 'thử sức lại'); if (!first) add('x_thu'); }
      else { const n = ['x_on1', 'x_on2'].findIndex(k => dayOf(k) !== today()); if (n >= 0) { add(['x_on1', 'x_on2'][n]); pay([15, 8][n], 'một buổi ôn'); } save(); }
      const say = x => x >= .8 ? 'Vững' : x >= .5 ? 'Khá' : 'Nên ghé lại', wide = e.kind === 'thu';
      frame(K, 1, 1, `<div class="one">${panels(e.z)}${wide ? `<h2 style="margin:14px 0 6px">${esc(e.t)}: bạn đang ở đâu</h2>` : '<p class="note" style="margin:14px 0 6px">Buổi này</p>'}<div class="board">${l.map(([k, r, a, b]) => `<div style="display:grid;grid-template-columns:84px minmax(0,1fr) auto;gap:10px;align-items:center;margin:6px 0"><b>${NAME[k]}</b><span style="height:14px;border:2px solid var(--pen);border-radius:9px;overflow:hidden;background:var(--panel)"><i style="display:block;height:100%;width:${Math.max(6, Math.round(100 * r))}%;background:var(--${r >= .8 ? 'mint' : r >= .5 ? 'gold' : 'hot'})"></i></span><span>${say(r)} (${a}/${b})</span></div>`).join('')}</div>${wide ? `<p>${low && low[1] < .8 ? `${NAME[low[0]]} là chỗ nên quay lại trước. Các bài sau sẽ tự nhắc phần này, hoặc bạn ôn ngay bây giờ.` : 'Phần nào cũng vững. Cứ thế đi tiếp thôi.'}</p>${e.level ? `<p>${esc(e.level)}</p>` : ''}` : ''}<div class="row">${wide && low && low[1] < .8 ? `<button class="gobtn" id="mo">Ôn ${NAME[low[0]].toLowerCase()} một lát</button>` : ''}<button class="${wide && low && low[1] < .8 ? 'b o' : 'gobtn'}" id="bk">Xong</button></div></div>`, back);
      if ($('#mo')) $('#mo').onclick = () => open('on:' + K, low[0], back); $('#bk').onclick = () => go(back);
    }
    next();
  }
  /* "on:<place>" is a review made on the spot, "thu:<last lesson of a stage>" the test of that stage. Both borrow the questions of the lessons. */
  function special(id, skill) {
    const [kind, x] = id.split(':'), flat = (k, s, o) => s[0] === 'ask' ? [k, ['d', o.p.map(p => p[0]).join(' '), ...s.slice(1)], o.id] : [k, s, o.id], one = l => l[Math.floor(Math.random() * l.length)];
    const base = {id, kind, i: -1, w: [], e: [], st: {}, m: [], l: 2, g: ''};
    /* n questions of a skill out of the given lessons, a lesson giving a second one only when all have given one */
    const draw = (k, l, n, ok) => { const q = []; for (let t = 0; t < 4 && q.length < n; t++) for (const o of l) { if (q.length >= n) break; const s = mix(o.st[k].filter(s => ok.includes(s[0]) && !q.some(y => y[2] === o.id && (y[1] === s || y[1][2] === s[1])) && (o.l > 1 || !(k !== 'ngu' && s[0] === 'u' && !s[1]))))[0]; if (s) q.push(flat(k, s, o)); } return q; };
    const KIND = {ngu: ['c', 'pair', 'u'], nghe: ['n', 'h', 'u'], noi: ['e', 'v'], doc: ['d', 'ask', 'r', 'k', 'u'], viet: ['x', 'y']};
    const turns = q => { const by = PARTS.map(k => q.filter(x => x[0] === k)), out = []; for (let j = 0; by.some(l => l[j]); j++) for (const l of by) if (l[j]) out.push(l[j]); return out; };
    const story = q => [['ke', ['open']], ...q];
    if (kind === 'thu') {
      const i = STAGE.findIndex(s => s.id === x), s = STAGE[i], top = s.l[s.l.length - 1].l, last = !STAGE[i + 1] || STAGE[i + 1].l[0].l > top;
      return {...base, at: x, pl: s.pl, t: s.t, a: s.a, b: s.b, z: s.z, level: last ? `Tới đây là hết phần HSK ${top} trong game: ${s.l[0].l === 1 ? 'chào hỏi, hỏi đáp và những câu ngắn hằng ngày' : top === 2 ? 'chuyện hằng ngày, chỉ đường, hẹn giờ' : 'kể chuyện, nêu lý do, đọc đoạn ngắn'}. Từ vựng của cấp này thì còn ở bãi cát và cuốn sổ của ông.` : '', q() {
        const l = mix(s.l), q = turns([...draw('ngu', l, 4, KIND.ngu), ...draw('nghe', mix(l), 3, KIND.nghe), ...draw('noi', mix(l), 2, KIND.noi), ...draw('doc', mix(l), 3, KIND.doc), ...draw('viet', mix(l), 3, KIND.viet)]); q.splice(Math.ceil(q.length / 2), 0, ['ke', ['mid']]); return story(q);
      }};
    }
    const T = (data.o || {})[x] || {a: [], z: []}, done = L.filter(isDone).sort((a, b) => weakLesson(b) + Math.random() * .12 - weakLesson(a) - Math.random() * .12), order = PARTS.slice().sort((a, b) => weakSkill(b) - weakSkill(a));
    return {...base, pl: x, t: 'Ngồi chơi, nhắc chuyện cũ', a: [one(T.a)].filter(Boolean), z: [one(T.z)].filter(Boolean), q() {
      const l = done.slice(0, 8), n = k => skill ? (k === skill ? 8 : 0) : [3, 2, 1, 1, 1][order.indexOf(k)]; return story(turns(PARTS.flatMap(k => draw(k, mix(l), n(k), KIND[k]))));
    }};
  }
  /* after the level check: lessons up to that HSK level count as known (still open for review), so next() starts above them */
  function skip(level) {
    let any = false; for (const p in at) { const k = L.filter(e => e.key === p && e.l <= level).length; if (k > got(p)) { S.game.life[p] = [k, (S.game.life[p] || [0, ''])[1]]; any = true; } } for (const s of STAGE) if (s.t && s.l.every(e => e.l <= level) && !num('th_' + s.id)) { S.game.life['th_' + s.id] = [1, today()]; any = true; } if (any) save();
  }
  return {list, next, open, skip, offer, stage, skills};
};
