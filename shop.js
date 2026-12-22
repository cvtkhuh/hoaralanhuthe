/* Coins and what they build. Learning and playing earn coins, a wrong answer never costs any; coins turn into things that
   stay in the village for good and into better boats. Nobody is ranked, nothing is lost.
   Money is kept as a ledger: S.game.led[device] = all that was ever earned there (only grows, so devices add up),
   S.game.own = the numbers of what was bought; the balance S.game.xu is worked out from the two (tidy() in index.html). */
window.makeShop = ({S, save, tidy, dev, kit, V, esc, tell, cheer, price, go, $}) => {
  const O = kit.O, L = kit.L, P = (d, f) => `<path d="${d}" fill="${f}" ${O}/>`, C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${O}/>`, l = d => `<path d="${d}" ${L}/>`, post = (d, c = 'var(--wood)', w = 5) => `<path d="${d}" fill="none" stroke="var(--pen)" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const spin = (x, y, s, inner) => `<g transform="translate(${x},${y})"><g class="turn" style="animation-duration:${s}s">${inner}</g></g>`;
  const flower = (x, y, c, r = 4) => [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a / 57.3) * r).toFixed(1)}" cy="${(y + Math.sin(a / 57.3) * r).toFixed(1)}" r="${r * .72}" fill="${c}" stroke="var(--pen)" stroke-width="1"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="var(--gold)"/>`;
  const lamp = (x, y, c = 'var(--roof)') => `${post(`M${x} ${y + 34}V${y}`, 'var(--woodd)', 3)}<ellipse cx="${x}" cy="${y}" rx="8" ry="9" fill="${c}" ${O}/>${l(`M${x - 4} ${y - 8}V${y + 8}M${x + 4} ${y - 8}V${y + 8}`)}`;
  /* every drawing is 100 x 100, standing on y = 96; at = left, top and width on the 400 x 490 map */
  const ART = {
    10: post('M14 96L30 18H72L88 96', 'var(--wood)', 5) + `<g class="sway" style="transform-origin:50px 18px">${l('M40 20V66M62 20V66')}${P('M34 66H68V73H34Z', 'var(--gold)')}</g>`,
    11: post('M22 96V34M40 96V34', 'var(--woodd)', 4) + l('M22 48H40M22 62H40M22 76H40') + P('M18 34Q32 12 46 34Z', 'var(--roof)') + P('M40 38Q58 44 62 66Q66 86 92 86V96H78Q54 96 50 74Q48 56 40 52Z', 'var(--sea0)') + l('M44 45Q56 52 58 72Q62 90 88 90'),
    12: P('M10 96V54Q12 40 22 26L34 38H66L78 26Q88 40 90 54V96Z', '#f2a65a') + P('M36 96V76Q50 62 64 76V96Z', 'var(--pen)') + `<circle cx="34" cy="56" r="4" fill="var(--pen)"/><circle cx="66" cy="56" r="4" fill="var(--pen)"/>` + P('M46 62H54L50 67Z', '#ee9a86') + l('M10 60L24 62M10 68L24 67M90 60L76 62M90 68L76 67M44 38V46M50 38V48M56 38V46') + `<path d="M12 96V84H30V96ZM70 96V84H88V96Z" fill="#fffaf0" ${O}/>`,
    13: post('M50 46L28 96M50 46L72 96', '#f4edd3', 5) + spin(50, 44, 24, `<circle r="36" fill="none" stroke="var(--pen)" stroke-width="6"/><circle r="36" fill="none" stroke="var(--panel)" stroke-width="3"/>${[0, 45, 90, 135].map(a => `<path transform="rotate(${a})" d="M-36 0H36" stroke="var(--pen)" stroke-width="2"/>`).join('')}${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => C((Math.cos(a / 57.3) * 36).toFixed(1), (Math.sin(a / 57.3) * 36).toFixed(1), 7, ['var(--roof)', 'var(--gold)', 'var(--trim)', '#f8b9a6'][i % 4])).join('')}`) + C(50, 44, 5, 'var(--gold)'),
    20: post('M14 96V34M86 96V34', 'var(--wood)', 5) + P('M6 38Q10 20 28 24Q36 10 52 18Q68 8 76 22Q94 20 94 38Q84 48 74 40Q62 50 50 40Q38 50 26 41Q14 48 6 38Z', 'var(--hill)') + [[18, 34], [32, 28], [46, 34], [60, 26], [74, 33], [86, 30], [24, 44], [70, 45]].map(([x, y]) => flower(x, y, '#d9548a')).join(''),
    21: lamp(18, 58) + lamp(50, 48, 'var(--gold)') + lamp(82, 58) + l('M18 48Q34 62 50 39Q66 62 82 48'),
    22: [[18, 56], [38, 44], [60, 52], [82, 42]].map(([x, y]) => post(`M${x} 96V${y}`, 'var(--grass)', 3) + `<path d="M${x} 78Q${x + 12} 66 ${x + 14} 76Q${x + 8} 84 ${x} 82Z" fill="var(--grass)" ${L}/>` + Array.from({length: 10}, (_, i) => `<ellipse transform="translate(${x},${y}) rotate(${i * 36})" cx="0" cy="-11" rx="4" ry="7" fill="var(--gold)" stroke="var(--pen)" stroke-width="1"/>`).join('') + C(x, y, 7, 'var(--woodd)')).join(''),
    23: P('M42 96Q48 74 44 50H60Q56 76 64 96Z', 'var(--wood)') + P('M10 50Q-2 26 22 22Q28 2 50 8Q74 0 80 20Q102 26 90 50Q72 62 50 56Q26 62 10 50Z', 'var(--hill)') + P('M30 58V34H70V58Z', '#f4e6c2') + P('M24 36L50 18L76 36Z', 'var(--roof)') + P('M44 58V42H56V58Z', 'var(--woodd)') + l('M70 58L82 96M62 58L72 96M66 68H74M69 78H77M71 88H79'),
    24: `<ellipse cx="50" cy="76" rx="44" ry="18" fill="var(--rock)" ${O}/><ellipse cx="50" cy="74" rx="36" ry="13" fill="var(--sea0)" ${O}/><g class="swim"><path d="M34 74Q42 66 52 74L60 69V80L52 76Q42 82 34 74Z" fill="var(--roof)" ${O}/></g><path d="M62 80Q68 76 74 80L79 77V84L74 82Q68 85 62 80Z" fill="#fffaf0" ${L}/>` + `<path d="M66 68A9 4 0 1 0 74 72L70 69Z" fill="var(--grass)" ${L}/>` + flower(70, 65, '#f8b9a6', 3.4),
    25: post('M26 96V52M74 96V52', 'var(--wood)', 5) + P('M16 78H84V86H16Z', 'var(--woodd)') + P('M10 54Q34 44 50 20Q66 44 90 54Z', 'var(--trim)') + C(50, 17, 4, 'var(--gold)') + P('M42 78L54 60L60 64L50 78Z', 'var(--gold)') + l('M58 60L66 48') + '<path d="M80 22l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1zM18 16l1.600 4 4 .8-3 2.600.8 4-3.400-2-3.600 2 1-4-3-2.600 4-.8z" fill="var(--gold)" stroke="var(--pen)" stroke-width="1"/>',
    26: P('M34 96L41 42H59L66 96Z', '#f4e6c2') + P('M38 44Q50 24 62 44Z', 'var(--roof)') + P('M44 96V78H56V96Z', 'var(--woodd)') + P('M46 62H54V54H46Z', 'var(--air)') + spin(50, 42, 14, [0, 90, 180, 270].map(a => `<path transform="rotate(${a})" d="M0 0L3-10H12V-40H3Z" fill="#fffaf0" ${O}/>`).join('')) + C(50, 42, 4, 'var(--gold)')
  };
  const GOODS = [
    {n: 'Khu vui chơi', d: 'Cả làng, nhất là Na, chờ mấy thứ này.', l: [
      [10, 'Xích đu bãi biển', 'Đẩy nhẹ thôi, Phong hay ngã.', 138, 340, 46], [11, 'Cầu trượt sóng', 'Trượt xuống là tới nước.', 186, 374, 48], [12, 'Nhà hơi hình mèo', 'Huy Hùng cho rằng đây là tượng của nó.', 4, 342, 50], [13, 'Đu quay trên đồi', 'Lên cao nhất là thấy hải đăng.', 334, 74, 64]]},
    {n: 'Nhà và vườn', d: 'Sửa sang cho nhà ông và con đường làng.', l: [
      [20, 'Giàn hoa giấy', 'Ông ngồi dưới này đọc báo.', 149, 184, 46], [21, 'Đèn lồng dọc đường', 'Tối về không vấp nữa.', 194, 186, 46], [24, 'Ao cá chép', 'Có biển “Mèo xin đi vòng”.', 184, 322, 50], [22, 'Luống hướng dương', 'Sáng nào cũng quay về phía biển.', 104, 118, 44], [23, 'Nhà trên cây', 'Phong xin một chìa khoá.', 4, 80, 52], [25, 'Chòi ngắm sao', 'Có sẵn ống nhòm và chỗ cho hai người.', 264, 112, 46], [26, 'Cối xay gió', 'Quay cả khi trời lặng. Không ai biết vì sao.', 118, 58, 56]]}
  ];
  const BOATS = [[5, 'Xuồng mèo', 'Có tai, có ria, và rất tự hào.'], [6, 'Thuyền hoa', 'Đi tới đâu cánh hoa rơi tới đó.'], [7, 'Tàu mây', 'Chạy êm tới mức cá không hay biết.']];
  const has = i => S.game.own.includes(i), g = () => S.game, svg = i => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART[i]}</svg>`;
  const COIN = '<svg class="xu" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--gold)" stroke="var(--pen)" stroke-width="2"/><path d="M6 13Q9 9 12 13T18 13" fill="none" stroke="var(--pen)" stroke-width="2" stroke-linecap="round"/></svg>';
  /* things on the map, further ones first */
  const onMap = () => {
    /* somebody from the village is enjoying one of the things; every few hours it is another one */
    const l = GOODS.flatMap(x => x.l).filter(x => has(x[0])), n = new Date(), busy = l.length ? l[(n.getDate() * 5 + Math.floor(n.getHours() / 3)) % l.length][0] : 0;
    return l.sort((a, b) => a[4] - b[4]).map(([i, name, , x, y, w]) => `<button class="on built" data-built="${i}" aria-label="${name}, chạm để ghé chơi" style="left:${x / 4}%;top:${y / 4.9}%;width:${w / 4}%">${svg(i)}${i === busy ? `<i class="guest">${V.face(YARD[i].who[n.getHours() % YARD[i].who.length])}</i>` : ''}</button>`).join('')
      /* a boat that was bought is there to be visited as well */
      + (g().boat > 4 ? `<button class="on built" data-built="${g().boat}" aria-label="Xuống thuyền" style="left:68%;top:78.6%;width:18%;aspect-ratio:3/2"></button>` : '');
  };

  /* ---- a visit to one of them: tap and something happens. The first visit is the opening, with a ribbon to cut ---- */
  const T = kit.tale, rider = (k, x, y, z, id = 'rd') => `<g transform="translate(${x},${y}) scale(${z})"><g id="${id}">${T.head(k)}</g></g>`;
  const YARD = {
    10: {bg: 'beach', who: ['na', 'phong', 'vu'], act: 'Đẩy xích đu', on: 'Cho {chị|anh} một chỗ với! À không, để em đẩy trước nha!', say: [['na', 'Cao nữa! Em thấy cả nóc hải đăng rồi!'], ['phong', 'Từ từ thôi! Tao mới ăn xong!'], ['vu', 'Ở quê tôi cũng có một cái, buộc dưới cây long não.'], ['na', 'Đẩy nữa đi, em chưa bay tới mây mà.']]},
    11: {bg: 'beach', who: ['na', 'phong'], act: 'Trượt xuống', on: 'Em trượt đầu tiên! Em xếp hàng từ hôm qua rồi đó!', say: [['na', 'Ướt hết rồi! Lần nữa đi!'], ['phong', 'Tao kẹt. Đợi chút. Rồi, xuống được rồi.'], ['muc', '(đứng trên đỉnh, nhìn xuống nước, rồi đi cầu thang)']]},
    12: {bg: 'beach', who: ['na', 'phong', 'tu'], act: 'Nhún thử', on: 'Ủa, cái nhà này giống Huy Hùng ghê. Nó biết chưa?', say: [['na', 'Em nhảy tới lỗ tai rồi nè!'], ['muc', '(ngồi trước cửa, dáng vẻ của chủ nhà)'], ['tu', 'Bà đứng ngoài coi thôi. Ờ, thôi cho bà nhún một cái.'], ['phong', 'Nằm trong này ngủ trưa là nhất.']]},
    13: {bg: 'hill', who: ['ong', 'na', 'vu', 'van'], act: 'Quay nhanh hơn', on: 'Ông đi biển cả đời, giờ mới được nhìn làng mình từ trên trời.', say: [['ong', 'Nhà mình kia. Nhỏ xíu mà ấm.'], ['vu', 'Lên tới đỉnh thì gió có mùi trà. Chắc tôi tưởng tượng.'], ['na', 'Em đếm được mười hai chiếc thuyền!'], ['van', 'Dừng ở trên cao lâu một chút cũng được.']]},
    20: {bg: 'village', who: ['ong', 'tu', 'hanh'], act: 'Rung giàn hoa', on: 'Có bóng mát rồi. Con đem ấm trà ra đây cho ông.', say: [['ong', 'Hoa rụng vào chén trà. Thôi cứ để đó, đẹp.'], ['tu', 'Xin một cành về cắm nghe.'], ['hanh', 'Đứng dưới này tập thở là hợp nhất.'], ['muc', '(đuổi theo một cánh hoa, bắt hụt)']]},
    21: {bg: 'village', who: ['den', 'vu', 'hanh'], act: 'Thắp đèn', off: 'Tắt đèn', on: 'Từ nay hải đăng có em út rồi. Thắp lên xem nào.', say: [['den', 'Sáng thế này, chú khỏi soi đường cho cháu về.'], ['vu', 'Ở quê tôi, thắp đèn là để gọi người đi xa về nhà.'], ['hanh', 'Đẹp. Tối nay lớp tập ngoài đường luôn.']]},
    22: {bg: 'field', who: ['tu', 'na'], act: 'Gọi gió', on: 'Trồng khéo lắm. Bông nào bông nấy to bằng cái mặt con Na.', say: [['na', 'Nó quay qua nhìn em kìa!'], ['tu', 'Để dành hạt nghe, tết bà rang cho.'], ['muc', '(ngồi giữa luống hoa, tưởng không ai thấy)']]},
    23: {bg: 'hill', who: ['phong', 'na'], act: 'Gõ cửa', on: 'Mật khẩu là gì? Sai. Thôi vào đi, tao quên mật khẩu rồi.', say: [['phong', 'Ai đó? Người nhà thì vào, người lạ thì vào nhẹ thôi.'], ['na', 'Em có thư mật! Mà em chưa biết viết gì trong đó.'], ['phong', 'Trên này nghe rõ tiếng biển lắm.']]},
    24: {bg: 'village', who: ['ong', 'na', 'bach'], act: 'Cho cá ăn', on: 'Con đỏ tên Ớt, con trắng tên Muối. Đặt vậy cho dễ nhớ.', say: [['ong', 'Nó nhận ra tiếng chân con rồi đấy.'], ['na', 'Con Ớt ăn nhanh quá, con Muối chưa kịp gì hết!'], ['muc', '(chỉ nhìn thôi. thật đấy.)'], ['bach', 'Ngồi đây đọc sách thì cá cũng nghe được vài trang.']]},
    25: {bg: 'night', who: ['van', 'den', 'vu'], act: 'Tìm sao băng', on: 'Trời trong thế này, ngồi cả đêm cũng được.', say: [['van', 'Bạn có thấy không? Vừa có một ngôi rơi ngay sau mái.'], ['den', 'Ngày xưa đi biển, chú chỉ nhìn mấy ngôi này mà về.'], ['vu', 'Ngôi kia tôi đặt tên là Ấm Trà. Chưa ai đồng ý cả.']]},
    26: {bg: 'field', who: ['bach', 'tu', 'phong'], act: 'Thổi một hơi', on: 'Hay quá. Từ nay muốn biết gió hướng nào thì khỏi liếm ngón tay.', say: [['bach', 'Quay đều như lật trang sách.'], ['phong', 'Tao thổi đó! Thấy mạnh chưa?'], ['tu', 'Xay cho bà ký gạo nghe.'], ['muc', '(ngồi xoay đầu theo cánh quạt)']]},
    5: {bg: 'sea', who: ['den', 'na'], act: 'Chèo một vòng', on: 'Hạ thuỷ! Huy Hùng soi bóng xuống nước, thấy hai con mèo.', say: [['na', 'Nó cười kìa! Thuyền cười kìa!'], ['den', 'Êm đấy. Mũi hơi nhiều ria, nhưng êm.'], ['muc', '(gật đầu chào con thuyền, rất trang trọng)']]},
    6: {bg: 'sea', who: ['tu', 'vu'], act: 'Chèo một vòng', on: 'Trời đất, đi câu hay đi rước dâu vậy cháu?', say: [['vu', 'Đứng trên bờ cũng ngửi thấy mùi hoa.'], ['tu', 'Cá mà thấy chắc nó tự nhảy lên.']]},
    7: {bg: 'sea', who: ['ong', 'phong'], act: 'Lướt một vòng', on: 'Bốn mươi năm đi biển, ông chưa thấy đám mây nào biết neo.', say: [['phong', 'Cho tao nằm lên thử. Ủa, êm hơn giường nhà tao.'], ['ong', 'Nhẹ nhàng thôi con, kẻo nó bay mất.']]}
  };
  const thing = i => { for (const x of GOODS) for (const y of x.l) if (y[0] === i) return y; return BOATS.find(b => b[0] === i); };
  /* the drawing with somebody in it */
  function live(i, k) {
    const a = ART[i];
    if (i < 10) return kit.boat(i);
    const put = (at, x) => a.replace(at, x + at);
    const s = i === 10 ? a.replace('</g>', rider(k, 51, 42, .42) + '</g>') : i === 11 ? a + rider(k, 32, 14, .3) : i === 12 ? rider(k, 50, 40, .4) + a : i === 23 ? put('<path d="M24 36L50 18', rider(k, 50, 34, .34)) : i === 13 ? a.replace('</g></g>', [0, 135, 270].map((d, j) => `<g transform="translate(${(Math.cos(d / 57.3) * 36).toFixed(1)},${(Math.sin(d / 57.3) * 36).toFixed(1)})"><g class="turn" style="animation-duration:24s;animation-direction:reverse"><g transform="scale(.2)">${T.head([k, 'hai', 'phong'][j])}</g></g></g>`).join('') + '</g></g>') : a;
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
  }
  const still = () => window.fx.calm();
  /* small things that fly over the stage: from and to in per cent of it */
  function fly(st, html, [x0, y0], [x1, y1], ms, wait = 0, size = 14) {
    if (still()) return; const d = document.createElement('i'); d.className = 'bit1'; d.style.cssText = `left:${x0}%;top:${y0}%;width:${size}px`; d.innerHTML = html; st.append(d);
    const w = st.clientWidth, h = st.clientHeight, a = d.animate([{transform: 'none', opacity: 1}, {transform: `translate(${(x1 - x0) / 100 * w}px,${(y1 - y0) / 100 * h}px) rotate(${ms / 8 % 500}deg)`, opacity: 1, offset: .85}, {transform: `translate(${(x1 - x0) / 100 * w}px,${(y1 - y0) / 100 * h}px) rotate(${ms / 8 % 500}deg)`, opacity: 0}], {duration: ms, delay: wait, easing: 'ease-in-out', fill: 'both'}); a.onfinish = () => d.remove();
  }
  const petal = c => `<svg viewBox="0 0 20 20"><path d="M10 2Q18 8 10 18Q2 8 10 2Z" fill="${c}" ${O}/></svg>`, star = '<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="var(--gold)" stroke="var(--pen)" stroke-width="1.500"/></svg>';
  const speed = (st, r) => st.querySelectorAll('.turn').forEach(e => e.getAnimations().forEach(a => a.updatePlaybackRate(r)));
  const pop = (e, y) => still() || e.animate([{transform: 'none'}, {transform: `translateY(${y}px)`, offset: .25}, {transform: `translateY(${y}px)`, offset: .75}, {transform: 'none'}], {duration: 1900, easing: 'cubic-bezier(.3,1.4,.5,1)'});
  function act(i, st, n) {
    const q = s => st.querySelector(s), snd = window.snd, box = q('.yi'), r = box.getBoundingClientRect(), wet = () => window.fx.splash(r.left + r.width * .85, r.top + r.height * .85, 1.2);
    if (i === 10) { snd.play('swim'); const a = Math.min(40, 14 + n * 7); if (!still()) q('.sway').animate([-.4, 1, -.95, .8, -.65, .45, -.3, .15].map(k => ({transform: `rotate(${k * a}deg)`})), {duration: 5200, easing: 'ease-in-out'}); }
    else if (i === 11) { snd.play('sand'); const e = q('#rd'), z = .3; if (still()) return; e.animate([[0, 0], [14, 22], [26, 34], [33, 56], [60, 72], [60, 72], [0, 0]].map(([x, y], j) => ({transform: `translate(${x / z}px,${y / z}px)`, opacity: j > 4 ? 0 : 1, offset: [0, .15, .3, .5, .72, .8, 1][j]})), {duration: 1700}); setTimeout(() => { if (st.isConnected) { snd.play('splash'); wet(); } }, 1150); }
    else if (i === 12) { snd.play(n % 2 ? 'meow' : 'drop'); if (!still()) box.animate([{transform: 'none'}, {transform: 'scale(1.1,.82)'}, {transform: 'scale(.94,1.12)'}, {transform: 'none'}], {duration: 620, easing: 'ease-out', iterations: 2}); pop(q('#rd'), -72); }
    else if (i === 13 || i === 26) { snd.play('wave'); speed(st, i === 13 ? 5 : 9); clearTimeout(act.t); act.t = setTimeout(() => speed(st, 1), 3600); if (i === 26) for (let j = 0; j < 7; j++) fly(st, petal('var(--grass)'), [-4, 20 + j * 9], [104, 12 + j * 10], 1900, j * 130); }
    else if (i === 20) { snd.play('page'); for (let j = 0; j < 18; j++) fly(st, petal(j % 3 ? '#d9548a' : '#f8b9a6'), [22 + j * 7 % 58, 26 + j % 4 * 4], [16 + j * 11 % 70, 92], 2300 + j % 5 * 260, j * 70); }
    else if (i === 21) { const lit = st.classList.toggle('lit'); snd.play(lit ? 'coin' : 'tap'); return lit; }
    else if (i === 22) { snd.play('wave'); if (!still()) box.animate([0, 7, -5, 4, -2, 0].map(a => ({transform: `skewX(${a}deg)`})), {duration: 2600, easing: 'ease-in-out'}); for (let j = 0; j < 9; j++) fly(st, petal('var(--gold)'), [24 + j * 6, 40], [70 + j * 4, 30 + j * 7], 2200, j * 110); }
    else if (i === 23) { snd.play('tap'); setTimeout(() => { if (st.isConnected) { snd.play('good'); pop(q('#rd'), -52); } }, 380); }
    else if (i === 24) { snd.play('drop'); for (let j = 0; j < 5; j++) fly(st, '<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="var(--wood)" stroke="var(--pen)"/></svg>', [44 + j * 3, 18], [40 + j * 5, 70], 800, j * 70, 8); setTimeout(() => { if (!st.isConnected) return; snd.play('plop'); window.fx.splash(r.left + r.width * .5, r.top + r.height * .74, .7); if (!still()) q('.swim').animate([{transform: 'none'}, {transform: 'translate(10px,-3px)'}, {transform: 'translate(-6px,2px)'}, {transform: 'translate(12px,0)'}, {transform: 'none'}], {duration: 1700}); }, 700); }
    else if (i === 25) { snd.play('coin'); for (let j = 0; j < 3; j++) fly(st, star, [90 - j * 18, 4 + j * 3], [30 - j * 12, 46 + j * 5], 1300, j * 420, 20); }
    else { snd.play('wave'); if (!still()) box.animate([{transform: 'none'}, {transform: 'translateX(18%) rotate(-3deg)', offset: .2}, {transform: 'translateX(150%) rotate(2deg)', offset: .5}, {transform: 'translateX(-150%) rotate(-2deg)', offset: .501}, {transform: 'none'}], {duration: 3800, easing: 'ease-in-out'}); }
  }
  function visit(i, opening) {
    const y = YARD[i], [, name] = thing(i); if (!y || document.querySelector('#sea')) return;
    const ks = y.who, k0 = ks[Math.floor(Math.random() * ks.length)], rides = [10, 11, 12, 13, 23].includes(i), crowd = opening ? [...new Set(['ong', ...ks, 'na', 'tu', 'vu', 'den', 'phong'])].filter(k => !rides || k !== k0 && (i !== 13 || k !== 'phong')).slice(0, 4) : [ks.find(k => k !== k0) || 'na'];
    const d = document.createElement('div'); d.id = 'sea'; document.body.append(d); document.body.style.overflow = 'hidden'; let n = 0, last = -1;
    d.innerHTML = `<div class="tale vst"><button class="tov" data-vil></button><div class="page"><h2>${opening ? 'Khánh thành ' + name.replace(/^./, c => c.toLowerCase()) : name}</h2>
      <div class="stage1 y${i}${opening ? ' shut' : ''}" id="yst">${T.back(y.bg)}<div class="shade"></div><div class="yi ${i < 10 ? 'boat1' : ''}">${live(i, k0)}</div>${opening ? '<div class="ribbon" aria-hidden="true"><i></i><i></i><b></b></div>' : ''}
        <div class="crowd">${crowd.map((k, j) => `<span class="fig" data-k="${k}" style="--j:${j}">${T.bust(k)}</span>`).join('')}<span class="fig cat1" data-k="muc">${T.bust('muc')}</span></div></div>
      <div id="yt">${V.talk(opening ? ks[0] : k0, opening ? 'Cả làng tới đủ rồi. Cắt băng đi nào!' : y.say.filter(x => x[0] === k0).concat([[k0, y.on]])[0][1])}</div>
      <div class="row"><button class="gobtn" id="yd">${opening ? 'Cắt băng khánh thành' : y.act}</button>${i < 10 ? '<button class="b o" id="yb">Ra khơi luôn</button>' : ''}<button class="b o" id="nx">Xem trên bản đồ</button></div></div></div>`;
    const st = d.querySelector('#yst'), talk = ([k, t]) => { d.querySelector('#yt').innerHTML = V.talk(k, esc(t)); };
    const close = () => { d.remove(); document.body.style.overflow = ''; };
    const go1 = () => {
      const on = act(i, st, n++); if (y.off) d.querySelector('#yd').textContent = on ? y.off : y.act;
      let j; do j = Math.floor(Math.random() * y.say.length); while (y.say.length > 1 && j === last); last = j; if (n > 1 || !opening) talk(y.say[j]);
    };
    d.querySelector('#nx').onclick = () => { close(); find(i); };
    if (i < 10) d.querySelector('#yb').onclick = () => { close(); g().boat = i; g().boatT = Date.now(); save(); go('khoi'); };
    st.onclick = e => { if (!st.classList.contains('shut') && !e.target.closest('.fig')) go1(); };
    d.querySelector('#yd').onclick = () => {
      if (!st.classList.contains('shut')) { go1(); return; }
      st.classList.remove('shut'); st.classList.add('open1'); window.snd.play('build'); d.querySelector('#yd').textContent = y.act; talk([ks[0], y.on]);
      const r = st.getBoundingClientRect(); for (let j = 0; j < 5; j++) setTimeout(() => { if (st.isConnected) window.fx.burst(r.left + r.width * (.15 + j * .18), r.top + r.height * (.3 + j % 2 * .15), ['var(--roof)', 'var(--gold)', 'var(--trim)', '#f8b9a6'], 12); }, 200 + j * 190);
      for (let j = 0; j < 22; j++) fly(st, petal(['var(--roof)', 'var(--gold)', 'var(--trim)', '#f8b9a6'][j % 4]), [4 + j * 13 % 92, -6], [2 + j * 17 % 94, 96], 2400 + j % 6 * 250, j * 45, 11);
      setTimeout(() => { if (st.isConnected) window.snd.play('meow'); }, 1300);
    };
    who.greet(d);
  }
  /* a new thing to wear: whoever has it on steps into the middle and everybody looks */
  function parade(k, name, line, done) {
    const d = document.createElement('div'); d.id = 'sea'; document.body.append(d); document.body.style.overflow = 'hidden'; const f = window.hero.hid;
    const crowd = ['ong', 'na', f ? 'bach' : 'van', 'phong', 'tu', 'vu'].filter(x => x !== k).slice(0, 4);
    d.innerHTML = `<div class="tale vst"><button class="tov" data-vil></button><div class="page"><h2>${name}</h2><div class="stage1 open1" id="yst">${T.back('beach')}<div class="yi one1">${T.bust(k)}</div><div class="crowd">${crowd.map((x, j) => `<span class="fig" data-k="${x}" style="--j:${j}">${T.bust(x)}</span>`).join('')}${k === 'muc' ? '' : `<span class="fig cat1" data-k="muc">${T.bust('muc')}</span>`}</div></div>${V.talk(k, esc(line))}<div class="row"><button class="gobtn" id="nx">Đẹp rồi!</button></div></div></div>`;
    const st = d.querySelector('#yst'), r = st.getBoundingClientRect(); window.snd.play('done'); window.fx.burst(r.left + r.width / 2, r.top + r.height * .35, ['var(--roof)', 'var(--gold)', 'var(--trim)', '#f8b9a6'], 14);
    for (let j = 0; j < 20; j++) fly(st, petal(['var(--roof)', 'var(--gold)', 'var(--trim)', '#f8b9a6'][j % 4]), [4 + j * 13 % 92, -6], [2 + j * 17 % 94, 96], 2400 + j % 6 * 250, j * 45, 11);
    d.querySelector('#nx').onclick = () => { d.remove(); document.body.style.overflow = ''; done(); };
  }
  /* back on the map, with the thing in the middle of the screen and its name over it */
  function find(i) {
    go('home'); const e = document.querySelector(i < 10 ? '#vil .myboat' : `#vil [data-built="${i}"]`); if (!e) return;
    e.classList.add('found'); e.insertAdjacentHTML('beforeend', `<b class="tag1">${thing(i)[1]}</b>`); e.scrollIntoView({block: 'center', behavior: still() ? 'auto' : 'smooth'});
    setTimeout(() => { e.classList.remove('found'); const t = e.querySelector('.tag1'); if (t) t.remove(); }, 9000);
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-built],[data-play],[data-find]'); if (!b) return; const x = b.dataset; if (x.find) find(+x.find); else visit(+(x.built || x.play)); });

  function earn(n) {
    n = Math.round(n); if (!(n > 0)) return; g().led[dev] = (g().led[dev] || 0) + n; tidy(); save();
    for (const e of document.querySelectorAll('[data-xu]')) e.textContent = g().xu;
    /* several coins in one breath show as one */
    let t = document.querySelector('.plus'); if (t) n += +t.dataset.n; else { t = document.createElement('div'); t.setAttribute('role', 'status'); document.body.append(t); window.snd.play('coin'); }
    t.className = 'plus'; t.dataset.n = n; t.innerHTML = `${COIN}+${n} xu`; clearTimeout(earn.t); earn.t = setTimeout(() => t.remove(), 1700);
  }
  const purse = () => `<button class="purse" data-shop>${COIN}<b><span data-xu>${g().xu}</span> xu</b><span>${GOODS.some(x => x.l.some(y => !has(y[0]) && price[y[0]] <= g().xu)) || BOATS.some(b => !has(b[0]) && price[b[0]] <= g().xu) ? 'đủ xây thêm một thứ' : 'để dành xây làng'}</span><i aria-hidden="true">→</i></button>`;
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-shop]')) go('xay'); });

  function page() {
    const buy = (i, t = 'Xây') => has(i) ? '' : price[i] <= g().xu ? `<button class="b r" data-buy="${i}">${t}, ${price[i]} xu</button>` : `<button class="b o" disabled>${price[i]} xu, còn thiếu ${price[i] - g().xu}</button>`;
    const mine = (i, x) => `<button class="b r" data-play="${i}">${i < 10 ? 'Xuống thuyền' : 'Ghé chơi'}</button>${x || `<button class="b o" data-find="${i}">Ở đâu trong làng?</button>`}`, all = GOODS.flatMap(x => x.l), got = all.filter(x => has(x[0])).length;
    const card = ([i, n, d], pic, tail) => `<div class="ware ${has(i) ? 'got' : ''}"><div class="wp">${pic}</div><b>${n}</b><span>${d}</span>${tail}</div>`;
    $('#app').innerHTML = `<div class="two"><div class="look1">${V.map({}, '', kit.boat(g().boat), onMap())}</div><div>${V.talk('den', has(10) || has(11) || has(20) || has(21) ? 'Làng mình đông vui hẳn lên. Cháu tính dựng gì tiếp?' : 'Cháu góp xu, chú góp búa. Muốn dựng gì trước thì chỉ chú xem.')}
      <div class="row"><button class="b o" data-do="hai">Sang Tủ đồ</button></div><p class="wallet">${COIN}<b><span data-xu>${g().xu}</span> xu</b></p>${got ? `<p><b>Làng đã có ${got} trên ${all.length} thứ.</b> Chạm vào món đồ trên bản đồ để ghé chơi.</p>` : ''}<p class="note">Học xong một bài, viết một từ, ra khơi hay chơi một lượt đều có xu. Làm sai không mất xu. Thứ đã xây thì ở lại làng mãi.</p></div></div>
      ${GOODS.map(x => `<h2 class="dayh">${x.n}</h2><p class="note" style="margin:0 0 8px">${x.d}</p><div class="wares">${x.l.map(y => card(y, svg(y[0]), has(y[0]) ? mine(y[0]) : buy(y[0]))).join('')}</div>`).join('')}
      <h2 class="dayh">Thuyền</h2><p class="note" style="margin:0 0 8px">Thuyền khác nữa sẽ đến theo chuyện, khi bạn mở thêm trang sổ của ông.</p><div class="wares">${BOATS.map(y => card(y, kit.boat(y[0]), has(y[0]) ? mine(y[0], g().boat === y[0] ? '<em>Đang đi</em>' : `<button class="b o" data-sail="${y[0]}">Đi chiếc này</button>`) : buy(y[0], 'Mua'))).join('')}</div><p id="rest" hidden></p>`;
    $('#app').onclick = e => {
      const b = e.target.closest('[data-buy]'), s = e.target.closest('[data-sail]'); if (!$('.wares')) { $('#app').onclick = null; return; }
      if (s) { g().boat = +s.dataset.sail; g().boatT = Date.now(); save(); go('xay'); return; }
      if (!b) return; const i = +b.dataset.buy; if (has(i) || price[i] > g().xu) return;
      g().own.push(i); g().own.sort((x, y) => x - y); if (i < 10) { g().boat = i; g().boatT = Date.now(); } tidy(); save(); go('xay'); visit(i, true);
    };
  }
  return {earn, purse, page, onMap, COIN, visit, find, parade};
};
