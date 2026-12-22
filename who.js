/* Who is who. The first time someone appears or speaks, a small card says who they are and they say hello;
   after that, tapping a face or a name opens the card again, and Rương đồ keeps an album of everyone met so far.
   Met = S.game.vg['q_' + key], which syncs like the other first-time marks. */
window.makeWho = ({S, save, tale, esc, places}) => {
  const vg = () => S.game.vg, H = s => window.hero.html(esc(s)), $$ = (r, s) => [...r.querySelectorAll(s)];
  /* r: who they are to the hero; at: where to find them; d: one thing about them; hi: what they say first */
  const P = {
    hai: {r: 'là bạn, {cô gái|chàng trai} hai mươi hai tuổi của làng Cát Vàng', at: 'khắp làng', d: 'Lớn lên cùng ông nội, một chiếc thuyền thúng và con mèo mướp. Biển thì quen, chữ thì đang quen dần.'},
    ong: {r: 'ông của bạn, nuôi bạn từ nhỏ', at: 'nha', d: 'Hồi trẻ đi biển khắp nơi, chuyện gì cũng ghi vào sổ bằng chữ Hán. Giờ mắt kém, nên nhờ bạn chép lại.', hi: 'Ông đây. Đi đâu thì đi, nhớ về ăn cơm.'},
    muc: {r: 'mèo mướp cam trắng nhà bạn', at: 'nơi nào có cá', d: 'Nghe được chữ “cá” từ cách ba nhà. Không bao giờ nghe thấy chữ “đi tắm”.', hi: 'Meo.'},
    na: {r: 'cô bé hàng xóm, quấn bạn như em ruột', at: 'bai', d: 'Thích vẽ trên cát, hỏi cả ngày không hết câu hỏi, và ngủ gật rất nhanh.', hi: 'Em là Na nè! {Chị|Anh} đi đâu cho em đi với!'},
    vu: {r: 'chủ quán trà đầu làng, bạn mới của bạn', at: 'tra', d: 'Từ Quảng Tây sang, nói tiếng Việt còn hơi ngập ngừng. Dạy bạn tiếng Trung đổi lấy tiếng Việt.', hi: 'Chào bạn, tôi là Lâm Vũ. Tôi nói chậm, bạn đừng cười nhé.'},
    phong: {r: 'bạn thân của bạn từ hồi còn chạy chân đất', at: 'tra', d: 'Hay nằm dưới gốc dừa cạnh quán trà. Ý tưởng nào cũng hay, tới lúc làm thì buồn ngủ.', hi: 'Tao nè. Khỏi giới thiệu, ai trong làng chẳng biết tao.'},
    bach: {r: 'chủ tiệm sách Gió Lùa, bạn đánh cờ của ông', at: 'sach', d: 'Nhớ từng cuốn nằm ở kệ nào, chỉ hay quên giá.', hi: 'Vào đi cháu. Đọc xong rồi mua cũng được, không mua cũng được.'},
    van: {r: '[con trai|con gái] bác Bách, và là người bạn thầm thích', at: 'sach', d: 'Dịch sách ở bàn sau kệ, ít nói, hay cười trước khi nói. Bạn chưa kể với ai. Cả làng hình như biết rồi.', hi: 'Mình là Văn. Bạn… hay ghé tiệm, mình có thấy.'},
    hanh: {r: 'cô giáo dạy karate ở võ đường gần nhà', at: 'vo', d: 'Nghiêm lúc tập, hết giờ thì hay cho kẹo gừng. Cô bảo gió cũng là học trò.', hi: 'Chào em. Lưng thẳng lên rồi mình nói chuyện.'},
    den: {r: 'người gác hải đăng, bạn đi biển của ông', at: 'ben', d: 'Thức khi cả làng ngủ. Biết dăm câu tiếng Trung học lỏm từ các bạn thuyền.', hi: 'Chú trông ngọn đèn kia kìa. Đêm nào thấy sáng là chú còn thức.'},
    tu: {r: 'bà bán cá ở chợ, thương bạn như cháu trong nhà', at: 'nui', d: 'Bán cá đã bốn mươi năm, sáng sáng còn lên đồi trồng rau. Nhớ tên con cháu của cả làng.', hi: 'Con cháu ông Hai đó hả? Ăn gì chưa? Chưa thì ngồi xuống.'}
  };
  const met = k => k === 'hai' || !!vg()['q_' + k], where = k => places[P[k].at] ? places[P[k].at].n : P[k].at;
  const card = k => `<div class="hello" data-hello="${k}">${tale.face1(k)}<div><b>${window.hero.html(tale.NAME[k])}</b>, ${H(P[k].r)}.<p>“${H(P[k].hi)}”</p></div></div>`;
  /* who speaks or stands in what was just drawn; the ones never met introduce themselves above it */
  function greet(root) {
    const spots = $$(root, '.tp .fig[data-k],.talk svg.who[data-k]').filter(x => !x.closest('.hello,#sheet,.coach')); if (!spots.length) return;
    const fresh = [...new Set(spots.map(x => x.dataset.k))].filter(k => P[k] && !met(k) && !(k === 'van' && window.hero.hid)); if (!fresh.length) return;
    for (const k of fresh) { vg()['q_' + k] = 1; const x = spots.find(z => z.dataset.k === k).closest('.tp,div.talk'); x.insertAdjacentHTML('beforebegin', card(k)); }
    save();
  }
  let dlg = null;
  function show(k) {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'ask-sheet'; dlg.setAttribute('aria-labelledby', 'whn'); document.body.append(dlg); dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); }); dlg.addEventListener('keydown', e => e.stopPropagation()); }
    dlg.innerHTML = `<div class="head"><h2 id="whn">${window.hero.html(tale.NAME[k])}</h2><button class="b o" data-x>Đóng</button></div><div class="whocard">${tale.bust(k)}<div><p><b>${H(P[k].r.replace(/^./, c => c.toUpperCase()))}</b></p><p>${H(P[k].d)}</p><p class="note">Hay gặp ở: ${esc(where(k))}</p><button class="b o" data-do="${k}">Thay đồ</button></div></div>`;
    dlg.showModal(); window.snd.play('page');
  }
  document.addEventListener('click', e => {
    const x = e.target.closest && e.target.closest('[data-k]'); if (!x || !P[x.dataset.k] || x.dataset.k === 'van' && window.hero.hid || !x.closest('.tp,.talk,.hello,.album') || x.closest('button:not(.whob)')) return;
    show(x.dataset.k);
  });
  /* everyone met so far; the others stay a shape until they turn up. A player from before the walk knows the village already */
  const album = () => `<div class="card" id="album"><h2>Người trong làng</h2><p class="note">Chạm vào một người để nhớ lại đó là ai. Gặp ở đâu trong chuyện, chạm vào mặt hay tên cũng mở ra như vậy.</p><div class="album">${Object.keys(P).map(k => met(k) || !vg().dao ? `<button class="whob" data-k="${k}">${tale.face1(k)}${window.hero.html(tale.NAME[k])}</button>` : `<span class="whob dimmed">${tale.face1(k)}chưa gặp</span>`).join('')}</div></div>`;
  return {greet, show, album, met, card};
};
