/* Làng Cát Vàng: every way of studying is a place in the village.
   Gives the pages their map, their opening pictures, the person who keeps the learner company
   and the little icons of the menu. Drawing pieces come from game.js (kit) and tale.js. */
window.makeVillage = ({O, L, cloud, tale}, esc) => {
  /* place: who is there, the picture behind them */
  const PLACE = {
    bai: {n: 'Bãi cát', job: 'học từ mới', who: 'na', art: ['beach', 'hai na', 'na']},
    nha: {n: 'Nhà ông', job: 'ôn viết', who: 'ong', art: ['home', 'ong muc', 'ong']},
    den: {n: 'Hải đăng', job: 'nghe rồi viết', who: 'den', art: ['radio', 'den', 'den']},
    luoi: {n: 'Sân lưới', job: 'chữ hay sai', who: 'tu', art: ['net', 'tu hai', 'tu']},
    tra: {n: 'Quán trà', job: 'bộ thủ, tra chữ', who: 'vu', art: ['tea', 'vu', 'vu']},
    ruong: {n: 'Rương đồ', job: 'cài đặt', who: 'hai', art: ['shed', 'hai muc', 'hai']},
    ben: {n: 'Bến thuyền', job: 'câu chữ', who: 'hai'},
    sach: {n: 'Tiệm sách', job: 'đọc đoạn ngắn', who: 'van', art: ['shop', 'van', 'van']},
    vo: {n: 'Võ đường', job: 'nét và nhịp viết', who: 'hanh', art: ['dojo', 'hanh', 'hanh']},
    dua: {n: 'Gốc dừa', job: 'trò chuyện', who: 'phong', art: ['palm', 'phong vu', 'phong']},
    ran: {n: 'Rạn san hô', job: 'lặn tìm chữ', who: 'phong', art: ['reef', 'hai', 'hai']},
    song: {n: 'Bãi sóng', job: 'nhận mặt chữ', who: 'na', art: ['surf', 'na', 'na']},
    dinh: {n: 'Đỉnh Gió', job: 'nhảy dù, ghép chữ', who: 'hanh', art: ['peak', 'hanh', 'hanh']},
    rau: {n: 'Đồi rau', job: 'hái chữ theo gốc', who: 'tu', art: ['field', 'tu', 'tu']},
    quanh: {n: 'Quanh làng', job: 'dạo chơi, chuyện mới', who: 'hai'},
    lang: {n: 'Làng', job: 'bản đồ', who: 'ong'}
  };
  const SAY = {
    na: {good: ['Đẹp quá chị Demian ơi!', 'Em cũng viết được rồi nè!', 'Huy Hùng suýt giẫm lên chữ đó.'], bad: ['Sóng xoá đi, mình viết lại nha.', 'Em cũng viết ngược hoài à.', 'Từ từ thôi chị.']},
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
  const talk = (k, text, cls) => `<div class="talk">${tale.face1(k)}<div class="bubble"><b>${window.hero.html(tale.NAME[k])}</b><div class="msg ${cls || ''}" id="msg" aria-live="polite">${window.hero.html(text || '')}</div></div></div>`;
  const scene = (p, text) => { const a = PLACE[p].art; return `<div class="scene">${tale.panel([a[0], a[1], a[2], text])}</div>`; };

  /* ---- icons, 32 x 32 ---- */
  const S = 'stroke="var(--pen)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const icon = d => `<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: icon(`<path d="M6 28V15H26V28Z" fill="var(--panel)" ${S}/><path d="M2 16L9 5H23L30 16Z" fill="var(--roof)" ${S}/><path d="M13 28V20H19V28Z" fill="var(--woodd)" ${S}/>`),
    khoi: icon(`<path d="M16 20V3Q27 10 23 19Z" fill="var(--roof)" ${S}/><path d="M13 7Q6 13 8 19H13Z" fill="var(--panel)" ${S}/><path d="M3 20H29Q26 29 20 29H11Q5 28 3 20Z" fill="var(--wood)" ${S}/>`),
    nghe: icon(`<path d="M9 29L11.500 12H20.500L23 29Z" fill="var(--panel)" ${S}/><path d="M10.300 21L11 16H21L21.700 21Z" fill="var(--roof)" ${S}/><path d="M11 12V7H21V12Z" fill="var(--gold)" ${S}/><path d="M9.500 7Q16-1 22.500 7Z" fill="var(--roof)" ${S}/><path d="M25 7L30 5M25 11L30 13M7 7L2 5M7 11L2 13" fill="none" ${S}/>`),
    sai: icon(`<path d="M3 6Q16 14 29 6L26 27Q16 31 6 27Z" fill="var(--mint)" ${S}/><path d="M8 9L13 28M14 11L20 28M20 10L25 25M25 9L19 28M18 11L11 28M11 10L7 24M5 17Q16 22 27 17M6 23Q16 27 26 23" fill="none" stroke="var(--pen)" stroke-width="1.300"/>`),
    bothu: icon(`<path d="M5 13H23V20Q22 27 14 27Q6 27 5 20Z" fill="var(--panel)" ${S}/><path d="M23 15Q30 14 29 19Q28 23 22 22" fill="none" ${S}/><path d="M10 9Q8 6 11 3M16 9Q14 6 17 3" fill="none" ${S}/><path d="M9 18H18M13.500 15V23" stroke="var(--red)" stroke-width="2.200" stroke-linecap="round"/>`),
    quanh: icon(`<path d="M2 27L12 9L18 18L22 12L30 27Z" fill="var(--hill)" ${S}/><path d="M9 14.500L12 9L15 13.500L12 16Z" fill="var(--cloud)" ${S}/><circle cx="25" cy="6" r="3" fill="var(--gold)" ${S}/><path d="M16 27Q14 23 18 22Q21 20 18 18" fill="none" stroke="var(--sand)" stroke-width="3" stroke-linecap="round"/>`),
    ran: icon(`<path d="M16 29Q15 20 9 15M15 22Q20 14 18 6M16 25Q23 21 26 12M11 17Q5 16 4 10M18 12Q23 9 23 4" fill="none" stroke="var(--pen)" stroke-width="6.500" stroke-linecap="round"/><path d="M16 29Q15 20 9 15M15 22Q20 14 18 6M16 25Q23 21 26 12M11 17Q5 16 4 10M18 12Q23 9 23 4" fill="none" stroke="var(--roof)" stroke-width="3" stroke-linecap="round"/>`),
    song: icon(`<path d="M2 28V20Q8 5 20 6Q30 8 29 18Q24 12 20 16Q17 22 30 25V28Z" fill="var(--sea0)" ${S}/><path d="M7 14Q13 5 20 6Q30 8 29 18Q26 12 20 11Q13 10 7 14Z" fill="var(--cloud)" ${S}/>`),
    dinh: icon(`<path d="M3 14Q4 3 16 3Q28 3 29 14Q25 11 21 14Q16 11 11 14Q7 11 3 14Z" fill="var(--roof)" ${S}/><path d="M3 14L15 25M11 14L15 25M21 14L17 25M29 14L17 25" fill="none" ${S}/><circle cx="16" cy="27" r="2.500" fill="var(--gold)" ${S}/>`),
    rau: icon(`<path d="M16 18Q4 16 4 5Q15 6 16 18Q17 6 28 5Q28 16 16 18Z" fill="var(--grass)" ${S}/><path d="M5 19H27L24 29H8Z" fill="var(--wood)" ${S}/><path d="M7 24H25" ${S}/>`),
    sach: icon(`<path d="M16 8Q9 3 3 6V26Q9 23 16 28Q23 23 29 26V6Q23 3 16 8Z" fill="var(--panel)" ${S}/><path d="M16 8V28M7 12H12M7 17H12M20 12H25M20 17H25" fill="none" ${S}/>`),
    vo: icon(`<path d="M5 5H13L16 12L19 5H27L29 27H3Z" fill="#fffaf0" ${S}/><path d="M13 5L18 18M19 5L13 18" fill="none" ${S}/><path d="M3 18H29V23H3Z" fill="var(--pen)" ${S}/><path d="M15 22L12 29M17 22L20 29" fill="none" stroke="var(--pen)" stroke-width="3.500"/>`),
    dua: icon(`<path d="M14 29Q15 18 17 12L20 13Q18 20 19 29Z" fill="var(--wood)" ${S}/><path d="M18 12Q10 3 3 10Q11 9 18 12Q10 12 8 20Q14 15 18 12Q24 13 27 20Q28 12 18 12Q24 5 30 9Q24 1 18 12Z" fill="var(--hill)" ${S}/>`),
    cai: icon(`<path d="M3 14Q4 5 11 5H21Q28 5 29 14Z" fill="var(--wood)" ${S}/><path d="M3 14H29V27H3Z" fill="var(--woodd)" ${S}/><path d="M8 5.500V27M24 5.500V27" ${S}/><path d="M13 12H19V19H13Z" fill="var(--gold)" ${S}/>`)
  };

  /* ---- the map ---- */
  const house = (x, y, w, roof, extra = '') => `<path d="M${x} ${y}V${y - 34}H${x + w}V${y}Z" fill="#f4e6c2" ${O}/><path d="M${x} ${y}V${y - 34}H${x + 12}V${y}Z" fill="#d9c9a0"/><path d="M${x - 9} ${y - 32}L${x + 8} ${y - 62}H${x + w - 8}L${x + w + 9} ${y - 32}Z" fill="${roof}" ${O}/><path d="M${x + 6} ${y - 52}H${x + w - 6}M${x} ${y - 42}H${x + w}M${x + 22} ${y - 60}L${x + 17} ${y - 34}M${x + w / 2} ${y - 60}V${y - 34}M${x + w - 22} ${y - 60}L${x + w - 17} ${y - 34}" ${L}/>${extra}`;
  const land = `<svg viewBox="0 0 400 440" preserveAspectRatio="none" aria-hidden="true">
    <path d="M-4 150Q50 84 130 100Q200 70 262 118Q330 92 404 128V260H-4Z" fill="var(--far)" ${O}/>
    <path d="M-4 168Q70 118 170 146Q250 124 404 160V444H-4Z" fill="var(--hill)" ${O}/>
    <path d="M244 158Q262 122 320 118Q372 118 404 140V188Q320 176 244 158Z" fill="var(--rock)" ${O}/><path d="M262 148Q276 160 270 166M330 122L326 172M366 126L372 178" ${L}/>
    <path d="M-4 302Q90 262 210 288Q300 268 404 298V444H-4Z" fill="var(--grass)" ${O}/>
    <path d="M120 160Q170 178 176 206Q182 238 150 262Q120 292 170 318Q190 334 176 372L214 372Q232 326 196 304Q172 288 200 262Q226 226 204 194Q190 168 150 154Z" fill="var(--sand)" ${O}/>
    <path d="M200 270Q246 252 262 262M204 200Q262 184 292 168" fill="none" stroke="var(--pen)" stroke-width="14" stroke-linecap="round"/><path d="M196 272Q246 252 262 262M200 201Q262 184 292 168" fill="none" stroke="var(--sand)" stroke-width="10" stroke-linecap="round"/>
    <path d="M-4 356Q100 334 214 356Q240 380 226 444H-4Z" fill="var(--sand)" ${O}/>
    <path d="M214 354Q300 336 404 348V444H222Q240 384 214 354Z" fill="var(--sea1)" ${O}/><path d="M214 354Q240 384 222 444" fill="none" stroke="var(--cloud)" stroke-width="6" stroke-linecap="round"/>
    ${house(42, 158, 92, 'var(--roof)', `<path d="M76 158V138H94V158Z" fill="var(--woodd)" ${O}/><path d="M106 144H122V132H106Z" fill="var(--air)" ${O}/><path d="M112 98V82H122V98Z" fill="var(--wood)" ${O}/>`)}
    ${house(40, 296, 92, 'var(--trim)', `<path d="M34 262H138L142 272H30Z" fill="var(--gold)" ${O}/><path d="M56 296V278H118V296Z" fill="var(--woodd)" ${O}/><path d="M22 246V268" ${L}/><ellipse cx="22" cy="276" rx="8" ry="9" fill="var(--roof)" ${O}/><ellipse cx="150" cy="276" rx="8" ry="9" fill="var(--roof)" ${O}/><path d="M150 252V267" ${L}/>`)}
    <path d="M262 298V232M372 296V228" stroke="var(--pen)" stroke-width="7" stroke-linecap="round"/><path d="M262 298V232M372 296V228" stroke="var(--wood)" stroke-width="3" stroke-linecap="round"/>
    <path d="M262 236Q318 256 372 232Q374 262 368 284Q318 298 266 286Q258 262 262 236Z" fill="var(--mint)" fill-opacity=".85" ${O}/><path d="M276 242L288 292M294 247L312 293M314 247L336 290M334 245L356 286M352 240L330 292M332 245L308 293M312 247L288 290M292 246L270 284M262 254Q318 272 373 250M263 270Q318 288 371 267" ${L}/>
    <path d="M250 362L286 444M286 354L326 444" stroke="var(--pen)" stroke-width="3"/><path d="M248 360L288 352L330 446H284Z" fill="var(--wood)" ${O}/><path d="M256 374L294 366M264 390L301 382M272 408L309 398M280 426L317 415" ${L}/>
    <path d="M30 392Q36 384 42 392M120 404Q126 396 132 404M184 420Q190 412 196 420" ${L}/><path d="M150 392L157 385L164 392L162 401H152Z" fill="#f8b9a6" ${O}/></svg>`;
  const tower = `<svg class="twr" viewBox="-26 -138 52 144" aria-hidden="true"><path d="M-22 0L-15-92H15L22 0Q0 6-22 0Z" fill="#f4edd3" ${O}/><path d="M-19.500-34L-17-64H17L19.500-34Z" fill="var(--roof)" ${O}/><path d="M-22 0L-15-92H-6L-9 2Z" fill="#8fa9ad" opacity=".5"/><path d="M-21-91H21V-101H-21Z" fill="var(--roof)" ${O}/><path d="M-12-101V-117H12V-101Z" fill="var(--gold)" ${O}/><path d="M-15-116Q-12-132 0-134Q12-132 15-116Z" fill="var(--roof)" ${O}/></svg>`;
  const at = (x, y, w, inner, cls = '') => `<div class="on ${cls}" style="left:${x / 4}%;top:${y / 4.4}%;width:${w / 4}%">${inner}</div>`;
  /* spots: the whole house is the button, the sign says what one does there */
  const SPOT = [['nha', 12, 84, 160, 108], ['den', 252, 22, 140, 172], ['tra', 12, 224, 160, 108], ['luoi', 240, 222, 152, 110], ['bai', 12, 346, 180, 90], ['ben', 232, 344, 160, 92]];
  const map = (count, next, boatSvg) => `<div class="vil" id="vil">
    <div class="vsky">${[[.9, 356, 80, .1], [.7, 384, 104, .5], [.55, 340, 92, .8]].map(([s, up, sec, a]) => `<div class="cl" style="width:calc(${200 * s / 2}*var(--u));bottom:calc(${up}*var(--u));animation-duration:${sec}s;animation-delay:-${sec * a}s"><svg viewBox="-16 -8 200 80">${cloud(0, 0, 1)}</svg></div>`).join('')}</div>
    ${at(320, 26, 46, tower)}${land}${at(86, 66, 26, '<i class="puff"></i><i class="puff b"></i><i class="puff c"></i>', 'smoke')}
    ${at(22, 118, 38, tale.bust('ong'))}${at(64, 252, 40, tale.bust('vu'), 'vu')}${at(342, 250, 42, tale.bust('tu'))}${at(338, 104, 36, tale.bust('den'))}${at(40, 350, 40, tale.bust('na'))}
    ${at(290, 314, 100, `<div class="bobs">${boatSvg}</div>`)}
    ${SPOT.map(([k, x, y, w, h]) => `<button class="spot${k === next ? ' next' : ''}" data-p="${k}" style="left:${x / 4}%;top:${y / 4.4}%;width:${w / 4}%;height:${h / 4.4}%"><span class="sign"><b>${PLACE[k].n}</b>${PLACE[k].job}</span>${count[k] ? `<i class="cnt">${count[k]}</i>` : ''}</button>`).join('')}
    <div class="on cat fig" data-k="muc" style="left:43.5%;top:79%;width:8.500%">${tale.bust('muc')}</div></div>`;
  /* the second map, all round the village: the mountain above, the lane, the beach and the reef */
  const ROUND = {dinh: [226, 34, 150, 104], rau: [6, 84, 158, 98], sach: [10, 186, 158, 106], vo: [226, 186, 158, 106], dua: [4, 330, 140, 102], song: [142, 322, 122, 78], ran: [268, 352, 128, 84]};
  const around = (list, fresh) => `<div class="vil" id="vil"><div class="vsky">${[[.8, 372, 90, .2], [.6, 398, 120, .7]].map(([s, up, sec, a]) => `<div class="cl" style="width:calc(${200 * s / 2}*var(--u));bottom:calc(${up}*var(--u));animation-duration:${sec}s;animation-delay:-${sec * a}s"><svg viewBox="-16 -8 200 80">${cloud(0, 0, 1)}</svg></div>`).join('')}</div>
    <svg viewBox="0 0 400 440" preserveAspectRatio="none" aria-hidden="true">
    <path d="M96 210Q170 120 214 92Q250 40 284 26Q304 30 326 66Q352 96 404 128V214H96Z" fill="var(--rock)" ${O}/><path d="M284 26Q258 78 262 120Q240 150 236 200H96Q170 120 214 92Q250 40 284 26Z" fill="var(--rockd)" opacity=".55"/><path d="M252 62Q270 34 284 26Q300 30 316 52Q306 62 298 54Q288 70 276 56Q266 70 252 62Z" fill="var(--cloud)" ${O}/><path d="M318 96L334 122M346 104L356 126M206 128L194 152" ${L}/>
    <path d="M-4 128Q60 84 126 112Q176 138 200 214H-4Z" fill="var(--hill)" ${O}/><path d="M4 146Q66 112 146 142M0 166Q74 134 166 164M0 186Q80 158 180 188" fill="none" stroke="var(--hilld)" stroke-width="3" stroke-linecap="round"/>${[[24, 136], [56, 124], [90, 124], [122, 132], [36, 156], [74, 146], [112, 150], [146, 160]].map(([x, y]) => `<path d="M${x} ${y}Q${x - 9} ${y - 3} ${x - 9} ${y - 11}Q${x - 2} ${y - 10} ${x} ${y}Q${x + 2} ${y - 10} ${x + 9} ${y - 11}Q${x + 9} ${y - 3} ${x} ${y}Z" fill="var(--grass)" ${L}/>`).join('')}
    <path d="M-4 200Q110 180 210 198Q320 186 404 200V330H-4Z" fill="var(--grass)" ${O}/><path d="M-4 292Q100 276 200 286Q300 278 404 290V336H-4Z" fill="var(--hille)" ${O}/>
    <path d="M190 200Q214 238 196 270Q184 292 192 330H224Q220 296 230 272Q240 236 216 198Z" fill="var(--sand)" ${O}/>
    <path d="M-4 324Q110 306 250 318Q340 312 404 320V444H-4Z" fill="var(--sand)" ${O}/>
    <path d="M150 444Q138 388 176 352Q240 326 404 336V444Z" fill="var(--sea1)" ${O}/><path d="M150 444Q138 388 176 352" fill="none" stroke="var(--cloud)" stroke-width="6" stroke-linecap="round"/><path d="M262 444Q270 402 312 388Q360 380 404 386V444Z" fill="var(--sea2)"/>
    <path d="M172 372Q196 336 232 352Q252 364 236 378Q226 366 216 376Q206 390 184 388Z" fill="var(--sea0)" ${O}/><path d="M178 372Q200 342 230 354Q246 362 238 372" fill="none" stroke="var(--cloud)" stroke-width="5" stroke-linecap="round"/>
    <path d="M284 384Q276 362 288 350Q290 368 298 350Q302 368 296 384ZM366 384Q356 366 368 356Q370 368 380 352Q384 372 378 384Z" fill="var(--roof)" ${O}/><path d="M316 366Q326 356 338 366L346 360V374L338 368Q326 378 316 366Z" fill="var(--gold)" ${L}/>
    ${house(38, 262, 88, 'var(--trim)', `<path d="M48 262V236H70V262Z" fill="var(--woodd)" ${O}/><path d="M78 254V234H118V254Z" fill="var(--air)" ${O}/><path d="M82 254V241H87V254M87 254V238H92V254M94 254V243H100V254M102 254V239H107V254" fill="var(--roof)" ${L}/>`)}
    <path d="M252 262V216H356V262Z" fill="#f4e6c2" ${O}/><path d="M238 220Q262 214 274 188H334Q346 214 370 220Z" fill="var(--woodd)" ${O}/><path d="M268 200H340M258 211H350" ${L}/><path d="M286 262V228H322V262Z" fill="#fffaf0" ${O}/><path d="M304 228V262M286 245H322" ${L}/><path d="M262 228H276V248H262ZM332 228H346V248H332Z" fill="var(--roof)" ${O}/>
    <path d="M36 420Q42 380 62 350L70 354Q54 388 54 420Z" fill="var(--wood)" ${O}/><path d="M66 352Q44 330 16 346Q44 344 66 352Q44 354 32 378Q52 360 66 352Q68 374 80 388Q80 366 66 352Q88 356 102 376Q98 352 66 352Q88 334 114 346Q90 318 66 352Q62 324 40 320Q48 340 66 352Z" fill="var(--hill)" ${O}/></svg>
    <div class="on" style="left:46%;top:13%;width:11%"><div class="bobs"><svg viewBox="-24 -30 48 62"><path d="M-22-6Q-20-28 0-28Q20-28 22-6Q14-12 7-6Q0-12-7-6Q-14-12-22-6Z" fill="var(--roof)" ${O}/><path d="M-22-6L-3 16M-7-6L-1 16M7-6L1 16M22-6L3 16" ${L}/><circle cy="19" r="4.500" fill="#f7c9a6" ${O}/><path d="M-5 30Q-6 23 0 23Q6 23 5 30Z" fill="#f4edd3" ${O}/></svg></div></div>
    ${at(128, 206, 38, tale.bust('van'))}${at(356, 204, 38, tale.bust('hanh'))}${at(98, 336, 38, tale.bust('phong'))}
    ${list.map(k => { const [x, y, w, h] = ROUND[k]; return `<button class="spot" data-p="${k}" style="left:${x / 4}%;top:${y / 4.4}%;width:${w / 4}%;height:${h / 4.4}%"><span class="sign"><b>${PLACE[k].n}</b>${PLACE[k].job}</span>${fresh[k] ? '<i class="cnt new">mới</i>' : ''}</button>`; }).join('')}</div>`;
  const AT = {khoi: 'ben', nghe: 'den', bothu: 'tra', sai: 'luoi', cai: 'ruong', quanh: 'quanh', sach: 'sach', vo: 'vo', dua: 'dua', ran: 'ran', song: 'song', dinh: 'dinh', rau: 'rau'};
  /* every page is headed by the name on the map; what one studies there comes second */
  const title = v => AT[v] ? `<div class="ptitle">${ICON[v]}<h2>${PLACE[AT[v]].n}</h2><span>${PLACE[AT[v]].job}</span>${ROUND[v] ? '<button class="b o" data-up>Quanh làng</button>' : ''}</div>` : '';
  return {AT, ROUND, around, title, PLACE, ICON, pick, talk, scene, map, face: tale.face1, NAME: tale.NAME, panel: tale.panel, back: tale.back, pose: tale.pose};
};
