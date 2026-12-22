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
      [10, 'Xích đu bãi biển', 'Đẩy nhẹ thôi, Phong hay ngã.', 138, 344, 40], [11, 'Cầu trượt sóng', 'Trượt xuống là tới nước.', 148, 392, 40], [12, 'Nhà hơi hình mèo', 'Huy Hùng cho rằng đây là tượng của nó.', 6, 344, 46], [13, 'Đu quay trên đồi', 'Lên cao nhất là thấy hải đăng.', 338, 78, 60]]},
    {n: 'Nhà và vườn', d: 'Sửa sang cho nhà ông và con đường làng.', l: [
      [20, 'Giàn hoa giấy', 'Ông ngồi dưới này đọc báo.', 134, 192, 38], [21, 'Đèn lồng dọc đường', 'Tối về không vấp nữa.', 182, 206, 40], [24, 'Ao cá chép', 'Có biển “Mèo xin đi vòng”.', 184, 330, 44], [22, 'Luống hướng dương', 'Sáng nào cũng quay về phía biển.', 2, 140, 40], [23, 'Nhà trên cây', 'Phong xin một chìa khoá.', 4, 82, 48], [25, 'Chòi ngắm sao', 'Có sẵn ống nhòm và chỗ cho hai người.', 274, 116, 42], [26, 'Cối xay gió', 'Quay cả khi trời lặng. Không ai biết vì sao.', 118, 60, 54]]}
  ];
  const BOATS = [[5, 'Xuồng mèo', 'Có tai, có ria, và rất tự hào.'], [6, 'Thuyền hoa', 'Đi tới đâu cánh hoa rơi tới đó.'], [7, 'Tàu mây', 'Chạy êm tới mức cá không hay biết.']];
  const has = i => S.game.own.includes(i), g = () => S.game, svg = i => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART[i]}</svg>`;
  const COIN = '<svg class="xu" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--gold)" stroke="var(--pen)" stroke-width="2"/><path d="M6 13Q9 9 12 13T18 13" fill="none" stroke="var(--pen)" stroke-width="2" stroke-linecap="round"/></svg>';
  /* things on the map, further ones first */
  const onMap = () => GOODS.flatMap(x => x.l).filter(x => has(x[0])).sort((a, b) => a[4] - b[4]).map(([i, , , x, y, w]) => `<div class="on built${i === fresh ? ' fresh' : ''}" style="left:${x / 4}%;top:${y / 4.9}%;width:${w / 4}%">${svg(i)}</div>`).join('');
  let fresh = 0;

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
    const card = ([i, n, d], pic, tail) => `<div class="ware ${has(i) ? 'got' : ''}"><div class="wp">${pic}</div><b>${n}</b><span>${d}</span>${tail}</div>`;
    $('#app').innerHTML = `<div class="two"><div class="look1">${V.map({}, '', kit.boat(g().boat), onMap())}</div><div>${V.talk('den', has(10) || has(11) || has(20) || has(21) ? 'Làng mình đông vui hẳn lên. Cháu tính dựng gì tiếp?' : 'Cháu góp xu, chú góp búa. Muốn dựng gì trước thì chỉ chú xem.')}
      <p class="wallet">${COIN}<b><span data-xu>${g().xu}</span> xu</b></p><p class="note">Học xong một bài, viết một từ, ra khơi hay chơi một lượt đều có xu. Làm sai không mất xu. Thứ đã xây thì ở lại làng mãi.</p></div></div>
      ${GOODS.map(x => `<h2 class="dayh">${x.n}</h2><p class="note" style="margin:0 0 8px">${x.d}</p><div class="wares">${x.l.map(y => card(y, svg(y[0]), has(y[0]) ? '<em>Đã có trong làng</em>' : buy(y[0]))).join('')}</div>`).join('')}
      <h2 class="dayh">Thuyền</h2><p class="note" style="margin:0 0 8px">Thuyền khác nữa sẽ đến theo chuyện, khi bạn mở thêm trang sổ của ông.</p><div class="wares">${BOATS.map(y => card(y, kit.boat(y[0]), has(y[0]) ? g().boat === y[0] ? '<em>Đang đi</em>' : `<button class="b o" data-sail="${y[0]}">Đi chiếc này</button>` : buy(y[0], 'Mua'))).join('')}</div><p id="rest" hidden></p>`;
    $('#app').onclick = e => {
      const b = e.target.closest('[data-buy]'), s = e.target.closest('[data-sail]'); if (!$('.wares')) { $('#app').onclick = null; return; }
      if (s) { g().boat = +s.dataset.sail; g().boatT = Date.now(); save(); go('xay'); return; }
      if (!b) return; const i = +b.dataset.buy; if (has(i) || price[i] > g().xu) return;
      g().own.push(i); g().own.sort((x, y) => x - y); if (i < 10) { g().boat = i; g().boatT = Date.now(); } tidy(); save(); fresh = i; window.snd.play('build'); go('xay'); fresh = 0;
      const n = document.querySelector('.fresh'); if (n) cheer(n); tell(i < 10 ? 'Thuyền mới của cháu buộc ở bến rồi đó.' : 'Xong! Cả làng ra coi kìa.', 'good');
    };
  }
  return {earn, purse, page, onMap, COIN};
};
