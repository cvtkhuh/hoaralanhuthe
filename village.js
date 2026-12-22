/* Làng Cát Vàng: every way of studying is a place in the village.
   Gives the pages their map, their opening pictures, the person who keeps the learner company
   and the little icons of the menu. Drawing pieces come from game.js (kit) and tale.js. */
window.makeVillage = ({O, L, cloud, tale}, esc) => {
  /* place: who is there, the picture behind them */
  const PLACE = {
    bai: {n: 'Bãi cát', job: 'học từ mới', who: 'na', art: ['beach', 'hai na', 'na']},
    nha: {n: 'Nhà ông', job: 'ôn viết', who: 'ong', art: ['home', 'ong muc', 'ong']},
    den: {n: 'Hải đăng', job: 'nghe rồi viết', who: 'den', art: ['radio', 'den', 'den']},
    luoi: {n: 'Vá lưới', job: 'chữ hay sai', who: 'tu', art: ['net', 'tu hai', 'tu']},
    tra: {n: 'Quán trà', job: 'bộ thủ, tra chữ', who: 'vu', art: ['tea', 'vu', 'vu']},
    ruong: {n: 'Rương đồ', job: 'cài đặt', who: 'hai', art: ['shed', 'hai muc', 'hai']},
    ben: {n: 'Bến thuyền', job: 'ra khơi câu chữ', who: 'hai'}
  };
  const SAY = {
    na: {good: ['Đẹp quá chị Demian ơi!', 'Em cũng viết được rồi nè!', 'Huy Hùng suýt giẫm lên chữ đó.'], bad: ['Sóng xoá đi, mình viết lại nha.', 'Em cũng viết ngược hoài à.', 'Từ từ thôi chị.']},
    ong: {good: ['Chữ về sổ rồi đấy con.', 'Nét này giống ông viết hồi trẻ.', 'Ừ, đúng nó đấy.'], bad: ['Không sao, sổ còn nhiều trang.', 'Chữ này ông cũng hay quên.', 'Hồi trước ông viết mấy lần mới nhớ.']},
    den: {good: ['Nghe rõ. Ghi đúng.', 'Tai cháu thính đấy.', 'Tốt. Chú đọc tiếp nhé.'], bad: ['Gió to quá, nghe nhầm là thường.', 'Từ này nghe dễ lẫn thật.', 'Không vội. Đèn còn sáng lâu.']},
    tu: {good: ['Mắt lưới này chắc rồi.', 'Khéo tay đấy cháu.', 'Vậy là khỏi lọt nữa.'], bad: ['Lưới nào chẳng có lúc rách.', 'Mắt này để bà buộc tạm.', 'Chỗ này bà vá mấy lần rồi đấy.']},
    vu: {good: ['Đúng rồi. Uống ngụm trà đã.', 'Nhìn gốc là ra chữ nhỉ.', 'Demian nhớ nhanh thật.'], bad: ['Hồi nhỏ mình cũng nhầm chữ này.', 'Nhìn lại phần gốc xem.', 'Trà còn nóng, cứ từ từ.']},
    hai: {good: [''], bad: ['']}
  };
  const pick = (k, ok) => { const l = SAY[k][ok ? 'good' : 'bad']; return l[Math.floor(Math.random() * l.length)]; };
  const talk = (k, text, cls) => `<div class="talk">${tale.face1(k)}<div class="bubble"><b>${tale.NAME[k]}</b><div class="msg ${cls || ''}" id="msg" aria-live="polite">${text || ''}</div></div></div>`;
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
  return {PLACE, ICON, pick, talk, scene, map, face: tale.face1, NAME: tale.NAME, panel: tale.panel};
};
