/* Làng Cát Vàng: every way of studying is a place in the village.
   Gives the pages their map, their opening pictures, the person who keeps the learner company
   and the little icons of the menu. Drawing pieces come from game.js (kit) and tale.js. */
window.makeVillage = ({O, L, cloud, tale}, esc) => {
  /* place: who is there, the picture behind them */
  const PLACE = {
    // the seven places on the map; each has a lesson (grammar, listening, speaking, reading, writing) and its own things to do
    nha: {n: 'Nhà ông', job: 'nhà cửa, bữa cơm', who: 'ong', art: ['home', 'ong muc', 'ong'], hi: 'Vào đi con. Ông vừa đặt ấm nước.', do: ['cuon']},
    sach: {n: 'Tiệm sách', job: 'học hành, kể chuyện', who: 'van', art: ['shop', 'van', 'van'], hi: 'Demian tới rồi à? Mình để dành cho bạn cái ghế cạnh cửa sổ.', do: ['doc']},
    tra: {n: 'Quán trà', job: 'mua bán, hẹn bạn', who: 'vu', art: ['tea', 'vu', 'vu'], hi: 'Trà vừa pha. Phong với bé Na đang ngồi ngoài gốc dừa đấy.', do: ['pv', 'dua', 'dan', 'ke']},
    vo: {n: 'Võ đường', job: 'sức khoẻ, thân thể', who: 'hanh', art: ['dojo', 'hanh', 'hanh'], hi: 'Cởi dép, cúi chào, rồi vào sàn.', do: ['net']},
    bai: {n: 'Bãi biển', job: 'vui chơi, thời tiết', who: 'na', art: ['beach', 'hai na', 'na'], hi: '{Chị|Anh} Demian ơi, triều rút rồi! Hôm nay mình chơi gì?', do: ['cat', 'song', 'ran']},
    ben: {n: 'Bến thuyền', job: 'đi lại, giờ giấc', who: 'den', art: ['pier', 'den', 'den'], hi: 'Gió nhẹ, sóng êm. Cháu ra khơi hay ngồi nghe đài với chú?', do: ['khoi', 'nghe']},
    nui: {n: 'Lên núi', job: 'mùa, cây cối, chợ', who: 'tu', art: ['field', 'tu hai', 'tu'], hi: 'Lên tới đây là khoẻ rồi. Nghỉ một lát hẵng hái.', do: ['rau', 'dinh']},
    // things to do, each inside one place; `ky` is the skill it trains
    cuon: {n: 'Cuốn sổ của ông', job: 'viết lại từ đã học', ky: 'Viết', who: 'ong', in: 'nha'},
    cat: {n: 'Viết trên cát', job: 'học từ mới', ky: 'Từ mới', who: 'na', in: 'bai'},
    song: {n: 'Lướt sóng', job: 'nhận mặt chữ', ky: 'Đọc', who: 'na', art: ['surf', 'na', 'na'], in: 'bai'},
    ran: {n: 'Lặn biển', job: 'tìm chữ sắp quên', ky: 'Đọc', who: 'phong', art: ['reef', 'hai', 'hai'], in: 'bai'},
    khoi: {n: 'Câu chữ', job: 'ghép chữ theo bộ thủ', ky: 'Mặt chữ', who: 'hai', in: 'ben'},
    nghe: {n: 'Bộ đàm', job: 'nghe rồi viết', ky: 'Nghe', who: 'den', art: ['radio', 'den', 'den'], in: 'ben'},
    dua: {n: 'Gốc dừa', job: 'trò chuyện với bạn', ky: 'Nghe, nói', who: 'phong', art: ['palm', 'phong vu', 'phong'], in: 'tra'},
    pv: {n: 'Phong và Vũ', job: 'một chuyện tình có mặt nạ mèo', ky: 'Nghe, nói', who: 'phong', art: ['palm', 'phong hai', 'phong'], in: 'tra'},
    dan: {n: 'Lớp đàn của Vũ', job: 'gảy đàn tranh, không học gì cả', ky: 'Nghỉ ngơi', who: 'vu', art: ['tea', 'vu', 'vu'], in: 'tra'},
    ke: {n: 'Vũ kể bộ thủ', job: 'một gốc chữ mỗi ngày', ky: 'Mặt chữ', who: 'vu', art: ['tea', 'vu', 'vu'], in: 'tra'},
    doc: {get n() { return window.hero.text('Đọc cùng Văn'); }, job: 'đọc đoạn ngắn', ky: 'Đọc', who: 'van', art: ['shop', 'van', 'van'], in: 'sach'},
    net: {n: 'Trống và nét', job: 'viết theo nhịp', ky: 'Viết', who: 'hanh', art: ['dojo', 'hanh', 'hanh'], in: 'vo'},
    dinh: {n: 'Nhảy dù', job: 'ghép chữ giữa trời', ky: 'Mặt chữ', who: 'hanh', art: ['peak', 'hanh', 'hanh'], in: 'nui'},
    rau: {n: 'Hái rau', job: 'hái chữ theo gốc', ky: 'Mặt chữ', who: 'tu', art: ['field', 'tu', 'tu'], in: 'nui'},
    // not places: tools
    so: {n: 'Sổ chữ', job: 'chữ hay sai, tra chữ', who: 'tu', art: ['net', 'tu hai', 'tu']},
    ruong: {n: 'Rương đồ', job: 'cài đặt', who: 'hai', art: ['shed', 'hai muc', 'hai']},
    bac: {n: 'Trình độ', job: 'bắt đầu từ đâu', who: 'den', art: ['port', 'den hai', 'den'], in: 'cai'},
    tudo: {n: 'Tủ đồ', job: 'thay đồ cho cả làng', who: 'tu'},
    xay: {n: 'Xây làng', job: 'đổi xu lấy đồ cho làng', who: 'den'},
    lang: {n: 'Làng', job: 'bản đồ', who: 'ong'}
  };
  PLACE.cai = PLACE.ruong;
  const TOWN = ['nha', 'sach', 'tra', 'vo', 'bai', 'ben', 'nui'];
  const SAY = {
    na: {good: ['Đẹp quá {chị|anh} Demian ơi!', 'Em cũng viết được rồi nè!', 'Huy Hùng suýt giẫm lên chữ đó.'], bad: ['Sóng xoá đi, mình viết lại nha.', 'Em cũng viết ngược hoài à.', 'Từ từ thôi {chị|anh}.']},
    ong: {good: ['Chữ về sổ rồi đấy con.', 'Nét này giống ông viết hồi trẻ.', 'Ừ, đúng nó đấy.'], bad: ['Không sao, sổ còn nhiều trang.', 'Chữ này ông cũng hay quên.', 'Hồi trước ông viết mấy lần mới nhớ.']},
    den: {good: ['Nghe rõ. Ghi đúng.', 'Tai cháu thính đấy.', 'Tốt. Chú đọc tiếp nhé.'], bad: ['Gió to quá, nghe nhầm là thường.', 'Từ này nghe dễ lẫn thật.', 'Không vội. Đèn còn sáng lâu.']},
    tu: {good: ['Mắt lưới này chắc rồi.', 'Khéo tay đấy cháu.', 'Vậy là khỏi lọt nữa.'], bad: ['Lưới nào chẳng có lúc rách.', 'Mắt này để bà buộc tạm.', 'Chỗ này bà vá mấy lần rồi đấy.']},
    vu: {good: ['Đúng rồi. Uống ngụm trà đã.', 'Nhìn gốc là ra chữ nhỉ.', 'Demian nhớ nhanh thật.'], bad: ['Hồi nhỏ mình cũng nhầm chữ này.', 'Nhìn lại phần gốc xem.', 'Trà còn nóng, cứ từ từ.']},
    van: {good: ['Đúng rồi. Mình ghi lại câu này nhé.', 'Demian đọc nghe ra gió đấy.', 'Ừ, chỗ ấy mình cũng thích.'], bad: ['Chưa phải. Mình cùng đọc lại nhé.', 'Đoạn này dễ lướt qua lắm.', 'Thử nhìn lại từng câu xem.']},
    hanh: {good: ['Được. Vai lỏng rồi đấy.', 'Nét ấy có lực.', 'Đúng nhịp. Thở ra.'], bad: ['Lệch thì viết lại, sàn còn rộng.', 'Chậm lại một nhịp.', 'Không vội. Thở đã.']},
    phong: {good: ['Chuẩn!', 'Mày nói nghe như người bản xứ.', 'Đấy, dễ mà!'], bad: ['Ơ, tao hỏi chuyện khác cơ.', 'Nghe lại câu hỏi đi mày.', 'Hả? Lạc đề rồi.']},
    hai: {good: [''], bad: ['']}
  };
  const pick = (k, ok) => { const l = SAY[k][ok ? 'good' : 'bad']; return l[Math.floor(Math.random() * l.length)]; };
  const talk = (k, text, cls) => `<div class="talk">${tale.face1(k)}<div class="bubble"><b data-k="${k}">${window.hero.html(tale.NAME[k])}</b><div class="msg ${cls || ''}" id="msg" aria-live="polite">${window.hero.html(text || '')}</div></div></div>`;
  const scene = (p, text) => { const a = PLACE[p].art; return `<div class="scene">${tale.panel([a[0], a[1], a[2], text])}</div>`; };

  /* ---- icons, 32 x 32 ---- */
  const S = 'stroke="var(--pen)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const icon = d => `<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: icon(`<path d="M6 28V15H26V28Z" fill="var(--panel)" ${S}/><path d="M2 16L9 5H23L30 16Z" fill="var(--roof)" ${S}/><path d="M13 28V20H19V28Z" fill="var(--woodd)" ${S}/>`),
    get nha() { return this.home; },
    tudo: icon(`<path d="M10 5L4 10L8 15L10 13V28H22V13L24 15L28 10L22 5Q16 11 10 5Z" fill="var(--trim)" ${S}/><path d="M13 19H19" ${S}/>`),
    xay: icon(`<path d="M5 13L16 4L27 13V28H5Z" fill="var(--panel)" ${S}/><path d="M2 14L16 3L30 14" fill="none" ${S}/><circle cx="16" cy="20" r="6" fill="var(--gold)" ${S}/><path d="M13 21Q14.500 18 16 20T19 20" fill="none" ${S}/>`),
    bai: icon(`<circle cx="22" cy="10" r="6" fill="var(--gold)" ${S}/><path d="M2 20Q9 15 16 20T30 20V25H2Z" fill="var(--sea0)" ${S}/><path d="M2 25Q16 20 30 25V29H2Z" fill="var(--sand)" ${S}/>`),
    ben: icon(`<path d="M16 20V3Q27 10 23 19Z" fill="var(--roof)" ${S}/><path d="M13 7Q6 13 8 19H13Z" fill="var(--panel)" ${S}/><path d="M3 20H29Q26 29 20 29H11Q5 28 3 20Z" fill="var(--wood)" ${S}/>`),
    nghe: icon(`<path d="M9 29L11.500 12H20.500L23 29Z" fill="var(--panel)" ${S}/><path d="M10.300 21L11 16H21L21.700 21Z" fill="var(--roof)" ${S}/><path d="M11 12V7H21V12Z" fill="var(--gold)" ${S}/><path d="M9.500 7Q16-1 22.500 7Z" fill="var(--roof)" ${S}/><path d="M25 7L30 5M25 11L30 13M7 7L2 5M7 11L2 13" fill="none" ${S}/>`),
    so: icon(`<path d="M3 6Q16 14 29 6L26 27Q16 31 6 27Z" fill="var(--mint)" ${S}/><path d="M8 9L13 28M14 11L20 28M20 10L25 25M25 9L19 28M18 11L11 28M11 10L7 24M5 17Q16 22 27 17M6 23Q16 27 26 23" fill="none" stroke="var(--pen)" stroke-width="1.300"/>`),
    tra: icon(`<path d="M5 13H23V20Q22 27 14 27Q6 27 5 20Z" fill="var(--panel)" ${S}/><path d="M23 15Q30 14 29 19Q28 23 22 22" fill="none" ${S}/><path d="M10 9Q8 6 11 3M16 9Q14 6 17 3" fill="none" ${S}/><path d="M9 18H18M13.500 15V23" stroke="var(--red)" stroke-width="2.200" stroke-linecap="round"/>`),
    nui: icon(`<path d="M2 27L12 9L18 18L22 12L30 27Z" fill="var(--hill)" ${S}/><path d="M9 14.500L12 9L15 13.500L12 16Z" fill="var(--cloud)" ${S}/><circle cx="25" cy="6" r="3" fill="var(--gold)" ${S}/><path d="M16 27Q14 23 18 22Q21 20 18 18" fill="none" stroke="var(--sand)" stroke-width="3" stroke-linecap="round"/>`),
    ran: icon(`<path d="M16 29Q15 20 9 15M15 22Q20 14 18 6M16 25Q23 21 26 12M11 17Q5 16 4 10M18 12Q23 9 23 4" fill="none" stroke="var(--pen)" stroke-width="6.500" stroke-linecap="round"/><path d="M16 29Q15 20 9 15M15 22Q20 14 18 6M16 25Q23 21 26 12M11 17Q5 16 4 10M18 12Q23 9 23 4" fill="none" stroke="var(--roof)" stroke-width="3" stroke-linecap="round"/>`),
    song: icon(`<path d="M2 28V20Q8 5 20 6Q30 8 29 18Q24 12 20 16Q17 22 30 25V28Z" fill="var(--sea0)" ${S}/><path d="M7 14Q13 5 20 6Q30 8 29 18Q26 12 20 11Q13 10 7 14Z" fill="var(--cloud)" ${S}/>`),
    dinh: icon(`<path d="M3 14Q4 3 16 3Q28 3 29 14Q25 11 21 14Q16 11 11 14Q7 11 3 14Z" fill="var(--roof)" ${S}/><path d="M3 14L15 25M11 14L15 25M21 14L17 25M29 14L17 25" fill="none" ${S}/><circle cx="16" cy="27" r="2.500" fill="var(--gold)" ${S}/>`),
    rau: icon(`<path d="M16 18Q4 16 4 5Q15 6 16 18Q17 6 28 5Q28 16 16 18Z" fill="var(--grass)" ${S}/><path d="M5 19H27L24 29H8Z" fill="var(--wood)" ${S}/><path d="M7 24H25" ${S}/>`),
    sach: icon(`<path d="M16 8Q9 3 3 6V26Q9 23 16 28Q23 23 29 26V6Q23 3 16 8Z" fill="var(--panel)" ${S}/><path d="M16 8V28M7 12H12M7 17H12M20 12H25M20 17H25" fill="none" ${S}/>`),
    vo: icon(`<path d="M5 5H13L16 12L19 5H27L29 27H3Z" fill="#fffaf0" ${S}/><path d="M13 5L18 18M19 5L13 18" fill="none" ${S}/><path d="M3 18H29V23H3Z" fill="var(--pen)" ${S}/><path d="M15 22L12 29M17 22L20 29" fill="none" stroke="var(--pen)" stroke-width="3.500"/>`),
    dua: icon(`<path d="M14 29Q15 18 17 12L20 13Q18 20 19 29Z" fill="var(--wood)" ${S}/><path d="M18 12Q10 3 3 10Q11 9 18 12Q10 12 8 20Q14 15 18 12Q24 13 27 20Q28 12 18 12Q24 5 30 9Q24 1 18 12Z" fill="var(--hill)" ${S}/>`),
    cai: icon(`<path d="M3 14Q4 5 11 5H21Q28 5 29 14Z" fill="var(--wood)" ${S}/><path d="M3 14H29V27H3Z" fill="var(--woodd)" ${S}/><path d="M8 5.500V27M24 5.500V27" ${S}/><path d="M13 12H19V19H13Z" fill="var(--gold)" ${S}/>`)
  };

  /* ---- the map: one village, seven places ---- */
  /* snow lies on a roof only in the winter set (html.snow shows .sn) */
  const cap = (x, y, w, up = 30, side = 17) => { const a = x - side * .28, b = x + w + side * .28, m = y - up * .42, n = Math.max(4, Math.round(w / 18)), s = (b - a) / n; let d = `M${a} ${m}L${x + side * .5} ${y - up - 2}Q${x + w / 2} ${y - up - 7} ${x + w - side * .5} ${y - up - 2}L${b} ${m}`; for (let i = 0; i < n; i++) d += `q${-s / 2} ${i % 2 ? 9 : 5} ${-s} 0`; return `<path class="sn" d="${d}Z" fill="#fff" ${O}/>`; };
  const house = (x, y, w, roof, extra = '') => `<path d="M${x} ${y}V${y - 34}H${x + w}V${y}Z" fill="#f4e6c2" ${O}/><path d="M${x} ${y}V${y - 34}H${x + 12}V${y}Z" fill="#d9c9a0"/><path d="M${x - 9} ${y - 32}L${x + 8} ${y - 62}H${x + w - 8}L${x + w + 9} ${y - 32}Z" fill="${roof}" ${O}/><path d="M${x + 6} ${y - 52}H${x + w - 6}M${x} ${y - 42}H${x + w}M${x + 22} ${y - 60}L${x + 17} ${y - 34}M${x + w / 2} ${y - 60}V${y - 34}M${x + w - 22} ${y - 60}L${x + w - 17} ${y - 34}" ${L}/>${cap(x, y - 32, w)}${extra}`;
  const tower = `<svg class="twr" viewBox="-26 -138 52 144" aria-hidden="true"><path d="M-22 0L-15-92H15L22 0Q0 6-22 0Z" fill="#f4edd3" ${O}/><path d="M-19.500-34L-17-64H17L19.500-34Z" fill="var(--roof)" ${O}/><path d="M-22 0L-15-92H-6L-9 2Z" fill="#8fa9ad" opacity=".5"/><path d="M-21-91H21V-101H-21Z" fill="var(--roof)" ${O}/><path d="M-12-101V-117H12V-101Z" fill="var(--gold)" ${O}/><path d="M-15-116Q-12-132 0-134Q12-132 15-116Z" fill="var(--roof)" ${O}/><path class="sn" d="M-14-120Q-10-133 0-136Q10-133 14-120q-4 6-8 0q-3 6-7 0q-4 5-7 0q-3 4-6 0Z" fill="#fff" ${O}/><path class="sn" d="M-22-101H22q-3 6-8 1q-5 5-10 0q-5 5-10-0q-6 5-14-1Z" fill="#fff" ${O}/></svg>`;
  const at = (x, y, w, inner, cls = '') => `<div class="on ${cls}" style="left:${x / 4}%;top:${y / 4.9}%;width:${w / 4}%">${inner}</div>`;
  const land = `<svg viewBox="0 0 400 490" preserveAspectRatio="none" aria-hidden="true">
    <path d="M96 210Q170 120 214 92Q250 40 284 26Q304 30 326 66Q352 96 404 128V214H96Z" fill="var(--rock)" ${O}/><path d="M284 26Q258 78 262 120Q240 150 236 200H96Q170 120 214 92Q250 40 284 26Z" fill="var(--rockd)" opacity=".55"/><path d="M252 62Q270 34 284 26Q300 30 316 52Q306 62 298 54Q288 70 276 56Q266 70 252 62Z" fill="var(--cloud)" ${O}/><path d="M318 96L334 122M346 104L356 126M206 128L194 152" ${L}/>
    <path d="M-4 128Q60 84 126 112Q176 138 200 214H-4Z" fill="var(--hill)" ${O}/><path d="M4 146Q66 112 146 142M0 166Q74 134 166 164M0 186Q80 158 180 188" fill="none" stroke="var(--hilld)" stroke-width="3" stroke-linecap="round"/>${[[24, 134], [96, 122], [126, 134], [36, 150], [118, 152], [150, 158]].map(([x, y]) => `<path d="M${x} ${y}Q${x - 9} ${y - 3} ${x - 9} ${y - 11}Q${x - 2} ${y - 10} ${x} ${y}Q${x + 2} ${y - 10} ${x + 9} ${y - 11}Q${x + 9} ${y - 3} ${x} ${y}Z" fill="var(--grass)" ${L}/>`).join('')}
    <path d="M-4 176Q110 158 210 174Q320 162 404 176V280H-4Z" fill="var(--grass)" ${O}/>
    <path d="M-4 254Q100 240 200 250Q300 242 404 252V370H-4Z" fill="var(--hill)" ${O}/>
    <path d="M188 174Q214 200 200 224Q180 252 206 284Q222 310 196 344L176 372H232Q250 330 238 300Q216 262 232 232Q242 200 216 173Z" fill="var(--sand)" ${O}/>
    <path d="M202 226Q150 238 120 232M214 222Q250 232 290 228M210 316Q160 328 124 322M232 312Q262 322 292 318" fill="none" stroke="var(--pen)" stroke-width="12" stroke-linecap="round"/><path d="M206 226Q150 238 120 232M212 222Q250 232 290 228M212 316Q160 328 124 322M230 312Q262 322 292 318" fill="none" stroke="var(--sand)" stroke-width="8" stroke-linecap="round"/>
    <path d="M-4 356Q110 340 250 350Q340 342 404 352V494H-4Z" fill="var(--sand)" ${O}/>
    <path d="M176 494Q168 440 206 396Q250 362 404 372V494Z" fill="var(--sea1)" ${O}/><path d="M176 494Q168 440 206 396Q220 384 240 378" fill="none" stroke="var(--cloud)" stroke-width="6" stroke-linecap="round"/><path d="M226 494Q240 446 300 436Q360 428 404 432V494Z" fill="var(--sea2)"/>
    <g transform="translate(10,52)"><path d="M172 372Q196 336 232 352Q252 364 236 378Q226 366 216 376Q206 390 184 388Z" fill="var(--sea0)" ${O}/><path d="M178 372Q200 342 230 354Q246 362 238 372" fill="none" stroke="var(--cloud)" stroke-width="5" stroke-linecap="round"/></g>
    <g transform="translate(-86,104) scale(1.02,.98)"><path d="M284 384Q276 362 288 350Q290 368 298 350Q302 368 296 384Z" fill="var(--roof)" ${O}/><path d="M316 366Q326 356 338 366L346 360V374L338 368Q326 378 316 366Z" fill="var(--gold)" ${L}/></g>
    <path d="M330 412Q344 388 372 390Q392 392 404 404V430Q360 436 330 412Z" fill="var(--rock)" ${O}/>
    <path d="M262 366L286 434M300 362L326 434" stroke="var(--pen)" stroke-width="3"/><path d="M256 364L298 356L334 430H290Z" fill="var(--wood)" ${O}/><path d="M264 378L305 370M273 394L313 385M282 410L321 401" ${L}/>
    ${house(42, 230, 92, 'var(--roof)', `<path d="M76 230V210H94V230Z" fill="var(--woodd)" ${O}/><path d="M106 216H122V204H106Z" fill="var(--air)" ${O}/><path d="M112 170V154H122V170Z" fill="var(--wood)" ${O}/>`)}
    ${house(258, 230, 88, 'var(--trim)', `<path d="M268 230V204H290V230Z" fill="var(--woodd)" ${O}/><path d="M298 222V202H338V222Z" fill="var(--air)" ${O}/><path d="M302 222V209H307V222M307 222V206H312V222M314 222V211H320V222M322 222V207H327V222" fill="var(--roof)" ${L}/>`)}
    ${house(40, 322, 92, 'var(--trim)', `<path d="M34 288H138L142 298H30Z" fill="var(--gold)" ${O}/><path d="M56 322V304H118V322Z" fill="var(--woodd)" ${O}/><path d="M22 272V294" ${L}/><ellipse cx="22" cy="302" rx="8" ry="9" fill="var(--roof)" ${O}/><ellipse cx="150" cy="302" rx="8" ry="9" fill="var(--roof)" ${O}/><path d="M150 278V293" ${L}/>`)}
    <g transform="translate(0,60)"><path d="M252 262V216H356V262Z" fill="#f4e6c2" ${O}/><path d="M238 220Q262 214 274 188H334Q346 214 370 220Z" fill="var(--woodd)" ${O}/><path d="M268 200H340M258 211H350" ${L}/><path d="M286 262V228H322V262Z" fill="#fffaf0" ${O}/><path d="M304 228V262M286 245H322" ${L}/><path d="M262 228H276V248H262ZM332 228H346V248H332Z" fill="var(--roof)" ${O}/><path class="sn" d="M262 203L275 187Q304 182 333 187L346 203Q338 210 330 203Q322 211 313 204Q304 212 295 204Q286 211 278 204Q270 210 262 203Z" fill="#fff" ${O}/></g>
    <path d="M36 460Q42 424 60 396L68 400Q54 430 54 460Z" fill="var(--wood)" ${O}/><g transform="translate(-2,46)"><path d="M66 352Q44 330 16 346Q44 344 66 352Q44 354 32 378Q52 360 66 352Q68 374 80 388Q80 366 66 352Q88 356 102 376Q98 352 66 352Q88 334 114 346Q90 318 66 352Q62 324 40 320Q48 340 66 352Z" fill="var(--hill)" ${O}/></g>
    <path d="M140 432L147 425L154 432L152 441H142Z" fill="#f8b9a6" ${O}/><path d="M112 414Q118 406 124 414" ${L}/></svg>`;
  /* spots: the whole place is the button, the sign says what it is about */
  const SPOT = {nui: [8, 34, 384, 118], nha: [10, 146, 160, 108], sach: [230, 146, 160, 108], tra: [10, 236, 160, 110], vo: [230, 236, 160, 110], bai: [6, 372, 160, 108], ben: [226, 366, 168, 112]};
  const map = (count, next, boatSvg, extra = '') => `<div class="vil" id="vil">
    <div class="vsky">${[[.8, 414, 90, .2], [.6, 440, 120, .7]].map(([s, up, sec, a]) => `<div class="cl" style="width:calc(${200 * s / 2}*var(--u));bottom:calc(${up}*var(--u));animation-duration:${sec}s;animation-delay:-${sec * a}s"><svg viewBox="-16 -8 200 80">${cloud(0, 0, 1)}</svg></div>`).join('')}</div>
    ${land}${at(352, 306, 38, tower)}${at(84, 128, 26, '<i class="puff"></i><i class="puff b"></i><i class="puff c"></i>', 'smoke')}
    <div class="on" style="left:43%;top:8%;width:11%"><div class="bobs"><svg viewBox="-24 -30 48 62"><path d="M-22-6Q-20-28 0-28Q20-28 22-6Q14-12 7-6Q0-12-7-6Q-14-12-22-6Z" fill="var(--roof)" ${O}/><path d="M-22-6L-3 16M-7-6L-1 16M7-6L1 16M22-6L3 16" ${L}/><circle cy="19" r="4.500" fill="#f7c9a6" ${O}/><path d="M-5 30Q-6 23 0 23Q6 23 5 30Z" fill="#f4edd3" ${O}/></svg></div></div>
    ${at(20, 170, 36, tale.bust('ong'))}${at(130, 262, 36, tale.bust('vu'))}${at(354, 170, 36, tale.bust('van'))}${at(228, 262, 36, tale.bust('hanh'))}${at(60, 92, 34, tale.bust('tu'))}${at(98, 374, 36, tale.bust('na'))}${at(258, 340, 34, tale.bust('den'))}
    ${at(262, 384, 92, `<div class="bobs">${boatSvg}</div>`, 'myboat')}
    ${extra}<div class="flakes" aria-hidden="true"></div>
    ${TOWN.map(k => { const [x, y, w, h] = SPOT[k]; return `<button class="spot${k === next ? ' next' : ''}" data-p="${k}" style="left:${x / 4}%;top:${y / 4.9}%;width:${w / 4}%;height:${h / 4.9}%"><span class="sign"><b>${PLACE[k].n}</b>${PLACE[k].job}</span>${count[k] ? `<i class="cnt${typeof count[k] === 'number' ? '' : count[k] === '✓' ? ' ok' : ' new'}">${count[k]}</i>` : ''}</button>`; }).join('')}
    <div class="on cat fig" data-k="muc" style="left:39%;top:86%;width:8%">${tale.bust('muc')}</div></div>`;
  /* every page is headed by its name on the map; an activity also shows the way back to its place */
  const AT = new Proxy({cai: 'ruong', home: 'lang'}, {get: (o, k) => o[k] || (PLACE[k] ? k : undefined)});
  const title = v => v === 'home' ? '' : `<div class="ptitle">${ICON[v] || ICON[PLACE[AT[v]].in]}<h2>${PLACE[AT[v]].n}</h2><span>${PLACE[AT[v]].job}</span>${PLACE[AT[v]].in ? `<button class="b o" data-up="${PLACE[AT[v]].in}">${PLACE[PLACE[AT[v]].in].n}</button>` : ''}</div>`;
  return {AT, TOWN, title, PLACE, ICON, pick, talk, scene, map, face: tale.face1, NAME: tale.NAME, panel: tale.panel, art: tale.art, back: tale.back, pose: tale.pose, choose: tale.choose};
};
