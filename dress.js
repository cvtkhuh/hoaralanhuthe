/* The wardrobe. One layer per kind of thing, drawn once and worn by anybody: every person is drawn around the same head
   and shoulders (tale.js), so a hat fits all of them; Na and Huy Hùng only need it moved and scaled.
   S.game.do[person] = {mu, kinh, tai, co, ao}: number of the item * 10 + colour, or 0 for "nothing there"; a kind that is
   missing means the person's own look. What a person owns by nature is marked in the drawing with <g data-own="kind">. */
window.dress = (() => {
  const O = 'stroke="var(--pen)" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"', L = 'fill="none" stroke="var(--pen)" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"';
  const COLOR = ['#cf3f42', '#2f8f86', '#f3c85c', '#f2a3b3', '#33546c', '#fffaf0', '#a893c9', '#3b3238'], CNAME = ['đỏ', 'xanh ngọc', 'vàng', 'hồng', 'xanh biển', 'trắng', 'tím', 'đen'];
  const p = (d, f, x = O) => `<path d="${d}" fill="${f}" ${x}/>`, l = d => `<path d="${d}" ${L}/>`, c = (x, y, r, f, s = O) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
  const shade = (d, o = .16) => `<path d="${d}" fill="#1b1020" opacity="${o}"/>`;
  const flower = (x, y, f, r = 4) => [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a / 57.3) * r).toFixed(1)}" cy="${(y + Math.sin(a / 57.3) * r).toFixed(1)}" r="${(r * .75).toFixed(1)}" fill="${f}" stroke="var(--pen)" stroke-width="1.200"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .6}" fill="#f3c85c" stroke="var(--pen)" stroke-width="1"/>`;
  const star = (x, y, s, f) => `<path transform="translate(${x},${y}) scale(${s})" d="M0-10L3-3 10-2 5 3 6 10 0 6-6 10-5 3-10-2-3-3Z" fill="${f}" ${O}/>`;
  const BODY = 'M-42 94Q-45 50-22 40Q0 33 22 40Q45 50 42 94Z', SIDE = 'M-42 94Q-45 50-24 41Q-32 60-28 94Z', torso = f => p(BODY, f) + shade(SIDE);
  /* [number, kind, name, price (0 = there from the start), usual colour, drawing(colour)] */
  const ITEMS = [
    [101, 'mu', 'Nón lá', 0, 2, f => p('M-42-13Q-20-26 0-56Q20-26 42-13Q0-1-42-13Z', '#f3dc9c') + shade('M-42-13Q-20-26 0-56Q-8-24-14-7Q-30-9-42-13Z', .12) + l('M-29-22Q0-12 29-22M-17-34Q0-27 17-34') + `<path d="M-22-13Q-20 8-6 25M22-13Q20 8 6 25" fill="none" stroke="${f}" stroke-width="2.200"/>`],
    [102, 'mu', 'Mũ len', 0, 0, f => p('M-24-13Q-26-42 0-43Q26-42 24-13Z', f) + l('M-13-16Q-14-32-6-41M0-16V-42M13-16Q14-32 6-41') + p('M-26-18Q0-26 26-18V-8Q0-16-26-8Z', '#fffaf0') + l('M-16-20V-11M-6-22V-13M6-22V-13M16-20V-11') + c(0, -47, 7, '#fffaf0')],
    [103, 'mu', 'Mũ rơm đi biển', 40, 0, f => p('M-44-12Q0-28 44-12Q32-2 0-6Q-32-2-44-12Z', '#f1d58b') + p('M-24-14Q-24-42 0-43Q24-42 24-14Q0-22-24-14Z', '#f1d58b') + p('M-24-14Q-25-20-24-25Q0-32 24-25Q25-20 24-14Q0-22-24-14Z', f) + l('M-14-36Q0-41 14-36')],
    [104, 'mu', 'Mũ lưỡi trai', 40, 1, f => p('M-24-11Q-25-39 0-40Q25-39 24-11Q0-20-24-11Z', f) + p('M-4-17Q28-20 43-8Q30-3 14-8Q4-12-4-12Z', f) + shade('M-4-13Q14-15 40-8Q28-4 14-8Z', .2) + l('M0-40V-20') + c(0, -40, 2.6, f)],
    [105, 'mu', 'Mũ nồi', 40, 0, f => p('M-25-14Q-42-30-16-41Q12-50 29-34Q36-22 24-13Q0-23-25-14Z', f) + l('M2-44Q3-50 7-51M-14-34Q-4-39 8-37')],
    [106, 'mu', 'Vòng hoa', 60, 3, f => `<path d="M-23-14Q0-32 23-14" fill="none" stroke="var(--pen)" stroke-width="6"/><path d="M-23-14Q0-32 23-14" fill="none" stroke="#5e9a57" stroke-width="3.500"/>` + flower(-20, -17, f) + flower(-8, -24, '#fffaf0', 4.6) + flower(6, -25, f, 5) + flower(19, -17, '#fffaf0')],
    [107, 'mu', 'Nơ to', 40, 3, f => p('M4-34Q-8-52-22-46Q-24-30-14-24Q-4-26 4-34Q12-26 22-24Q32-30 30-46Q16-52 4-34Z', f) + l('M-14-40Q-6-38 0-34M22-40Q14-38 8-34') + c(4, -34, 5, f)],
    [108, 'mu', 'Băng đô tai mèo', 60, 7, f => p('M-22-18L-25-46L-6-33ZM22-18L25-46L6-33Z', f) + p('M-18-26L-20-38L-11-32ZM18-26L20-38L11-32Z', '#f8b9a6', L.replace('fill="none"', '')) + `<path d="M-23-12Q-20-36 0-37Q20-36 23-12" fill="none" stroke="var(--pen)" stroke-width="6"/><path d="M-23-12Q-20-36 0-37Q20-36 23-12" fill="none" stroke="${f}" stroke-width="3.200"/>`],
    [109, 'mu', 'Mũ ếch', 80, 1, f => p('M-26-6Q-30-38 0-39Q30-38 26-6Q18-20 0-20Q-18-20-26-6Z', '#7fb85c') + c(-14, -39, 9, '#7fb85c') + c(14, -39, 9, '#7fb85c') + c(-14, -39, 5, '#fffaf0', 'stroke="none"') + c(14, -39, 5, '#fffaf0', 'stroke="none"') + c(-13, -39, 2.4, 'var(--pen)', 'stroke="none"') + c(13, -39, 2.4, 'var(--pen)', 'stroke="none"') + l('M-8-28Q0-23 8-28') + c(-19, -27, 3, f, 'stroke="none"') + c(19, -27, 3, f, 'stroke="none"')],
    [110, 'mu', 'Mũ thuyền trưởng', 120, 5, f => p('M-32-26Q-34-48 0-46Q34-48 32-26Q20-18 0-20Q-20-18-32-26Z', f) + p('M-25-12Q-26-24-24-27Q0-32 24-27Q26-24 25-12Q0-21-25-12Z', '#24405a') + p('M-22-13Q0-22 22-13Q14-3 0-5Q-14-3-22-13Z', '#1b2836') + `<path d="M0-40V-27M-5-36H5M-6-31Q0-24 6-31" fill="none" stroke="#c98a2b" stroke-width="2.400" stroke-linecap="round"/>`],
    [111, 'mu', 'Mũ tuyết đỏ', 80, 0, f => p('M-24-14Q-24-40 6-46Q32-48 38-24Q30-32 22-28Q26-22 24-14Z', f) + shade('M-24-14Q-24-40 6-46Q-10-34-12-16Z') + p('M-27-20Q0-29 27-20Q30-13 26-8Q0-17-26-8Q-30-13-27-20Z', '#fffaf0') + c(39, -22, 6, '#fffaf0')],
    [112, 'mu', 'Vương miện vỏ sò', 160, 2, f => p('M-20-18L-24-40L-11-30L0-46L11-30L24-40L20-18Q0-26-20-18Z', f) + c(-24, -41, 3, '#f8b9a6') + c(24, -41, 3, '#f8b9a6') + c(0, -47, 3.6, '#f8b9a6') + p('M-6-26Q0-36 6-26L3-22H-3Z', '#f8b9a6') + l('M0-32V-23')],

    [201, 'kinh', 'Kính tròn', 0, 7, f => `<g fill="#e8f6f8" fill-opacity=".35" stroke="var(--pen)" stroke-width="4.600"><circle cx="-8.500" cy="0" r="7.500"/><circle cx="8.500" cy="0" r="7.500"/></g><g fill="none" stroke="${f}" stroke-width="2"><circle cx="-8.500" cy="0" r="7.500"/><circle cx="8.500" cy="0" r="7.500"/></g>` + l('M-1 0H1M-16-1L-20-3M16-1L20-3')],
    [202, 'kinh', 'Kính râm', 40, 7, f => p('M-18-5H-2Q0 7-9 8Q-19 7-18-5ZM18-5H2Q0 7 9 8Q19 7 18-5Z', f) + `<path d="M-14-2L-9 4M6-2L11 4" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>` + l('M-2-3H2M-18-4L-21-5M18-4L21-5')],
    [203, 'kinh', 'Kính trái tim', 60, 3, f => [-9, 9].map(x => `<path transform="translate(${x},0)" d="M0 9Q-10 1-9-4Q-6-9 0-4Q6-9 9-4Q10 1 0 9Z" fill="${f}" fill-opacity=".85" ${O}/>`).join('') + l('M-1-2H1M-18-3L-21-4M18-3L21-4')],
    [204, 'kinh', 'Kính vuông', 40, 4, f => `<g fill="#e8f6f8" fill-opacity=".35" stroke="var(--pen)" stroke-width="4.600" stroke-linejoin="round"><path d="M-17-6H-2V6H-17ZM17-6H2V6H17Z"/></g><g fill="none" stroke="${f}" stroke-width="2"><path d="M-17-6H-2V6H-17ZM17-6H2V6H17Z"/></g>` + l('M-17-3L-21-4M17-3L21-4')],
    [205, 'kinh', 'Kính lặn', 60, 1, f => p('M-22-9Q0-14 22-9Q25 4 17 10H7L0 5L-7 10H-17Q-25 4-22-9Z', f) + p('M-18-6Q0-10 18-6Q20 3 14 6H8L0 1L-8 6H-14Q-20 3-18-6Z', '#bfeaf2') + '<g class="blink"><circle cx="-8" cy="0" r="2.100" fill="var(--pen)"/><circle cx="8" cy="0" r="2.100" fill="var(--pen)"/></g>'],
    [206, 'kinh', 'Kính ngôi sao', 80, 2, f => star(-9, 0, 1, f) + star(9, 0, 1, f)],

    [301, 'tai', 'Ngọc trai', 0, 5, f => c(-22, 11, 3.6, f) + c(22, 11, 3.6, f)],
    [302, 'tai', 'Khuyên vòng', 40, 2, f => [-23, 23].map(x => `<circle cx="${x}" cy="14" r="6" fill="none" stroke="var(--pen)" stroke-width="5"/><circle cx="${x}" cy="14" r="6" fill="none" stroke="${f}" stroke-width="2.400"/>`).join('')],
    [303, 'tai', 'Ngôi sao nhỏ', 40, 2, f => star(-23, 14, .6, f) + star(23, 14, .6, f)],
    [304, 'tai', 'Quả anh đào', 60, 0, f => [-1, 1].map(s => `<path d="M${s * 22} 7Q${s * 26} 10 ${s * 26} 15M${s * 22} 7Q${s * 21} 12 ${s * 20} 17" fill="none" stroke="#4d7a3f" stroke-width="2"/>` + c(s * 26, 17, 3.6, f) + c(s * 20, 19, 3.6, f)).join('')],
    [305, 'tai', 'Lông vũ', 60, 1, f => [-23, 23].map(x => p(`M${x} 8Q${x + 7} 18 ${x} 32Q${x - 7} 18 ${x} 8Z`, f) + l(`M${x} 10V30M${x} 18L${x + 3} 15M${x} 23L${x - 3} 20`)).join('')],
    [306, 'tai', 'Vỏ sò', 60, 3, f => [-23, 23].map(x => p(`M${x - 6} 15Q${x} 4 ${x + 6} 15L${x + 2} 22H${x - 2}Z`, f) + l(`M${x} 11V21M${x - 3} 13L${x - 1} 21M${x + 3} 13L${x + 1} 21`)).join('')],

    [401, 'co', 'Khăn quàng', 0, 0, f => p('M-22 36Q0 52 23 36L26 46Q2 62-25 47Z', f) + p('M-12 50L-20 76L-31 71L-22 47Z', f) + l('M-27 68L-19 71')],
    [402, 'co', 'Khăn len kẻ', 60, 1, f => p('M-24 33Q0 50 25 33L29 47Q2 65-28 48Z', f) + p('M10 52L26 50L30 86L14 88Z', f) + `<path d="M-14 41L-17 54M-1 44V58M13 41L16 54M13 64L28 62M14 76L29 74" fill="none" stroke="#fffaf0" stroke-width="4"/>` + p('M-24 33Q0 50 25 33L29 47Q2 65-28 48Z', 'none') + p('M10 52L26 50L30 86L14 88Z', 'none')],
    [403, 'co', 'Nơ cổ', 40, 4, f => p('M0 47L-18 38V58ZM0 47L18 38V58Z', f) + c(0, 47.5, 4.6, f)],
    [404, 'co', 'Chuỗi ngọc trai', 60, 5, f => [[-18, 40], [-13, 47], [-6.5, 51], [0, 53], [6.5, 51], [13, 47], [18, 40]].map(([x, y]) => c(x, y, 3.7, f)).join('')],
    [405, 'co', 'Lục lạc', 40, 0, f => `<path d="M-19 38Q0 53 19 38" fill="none" stroke="var(--pen)" stroke-width="8" stroke-linecap="round"/><path d="M-19 38Q0 53 19 38" fill="none" stroke="${f}" stroke-width="4.600" stroke-linecap="round"/>` + c(0, 52, 7, '#f3c85c') + l('M-6 51H6M0 54V58')],
    [406, 'co', 'Vòng vỏ sò', 60, 3, f => `<path d="M-18 38Q0 60 18 38" fill="none" stroke="var(--pen)" stroke-width="2"/>` + p('M-8 50Q0 38 8 50L3 60H-3Z', f) + l('M0 46V59M-4 49L-2 59M4 49L2 59') + c(-12, 46, 2.8, '#fffaf0') + c(12, 46, 2.8, '#fffaf0')],
    [407, 'co', 'Tai nghe', 120, 7, f => `<path d="M-20 34Q-24 56 0 57Q24 56 20 34" fill="none" stroke="var(--pen)" stroke-width="7" stroke-linecap="round"/><path d="M-20 34Q-24 56 0 57Q24 56 20 34" fill="none" stroke="${f}" stroke-width="3.600" stroke-linecap="round"/>` + p('M-27 28Q-15 26-15 36Q-15 46-25 45Q-31 37-27 28ZM27 28Q15 26 15 36Q15 46 25 45Q31 37 27 28Z', f)],

    [501, 'ao', 'Áo thun', 0, 5, f => torso(f) + l('M-14 42Q0 54 14 42')],
    [502, 'ao', 'Áo thuỷ thủ', 80, 4, f => torso('#fffaf0') + p('M-23 41L-29 66L0 56L29 66L23 41L10 38L0 54L-10 38Z', f) + `<path d="M-25 60L-1 51M25 60L1 51" fill="none" stroke="#fffaf0" stroke-width="2"/>` + p('M0 54L-10 72L0 67L10 72Z', '#cf3f42')],
    [503, 'ao', 'Áo mưa vàng', 80, 2, f => torso(f) + p('M-26 42Q-22 30 0 34Q22 30 26 42Q14 54 0 52Q-14 54-26 42Z', f) + l('M0 52V94M-22 74H-10M10 74H22') + c(5, 64, 2.4, '#fffaf0') + c(5, 80, 2.4, '#fffaf0')],
    [504, 'ao', 'Sơ mi hoa biển', 80, 1, f => torso(f) + flower(-24, 62, '#fffaf0', 4) + flower(20, 58, '#f3c85c', 4) + flower(-14, 82, '#f8b9a6', 4) + flower(26, 82, '#fffaf0', 4) + p('M-13 40L-3 58L-18 54ZM13 40L3 58L18 54Z', f) + l('M0 57V94')],
    [505, 'ao', 'Áo len sọc', 60, 0, f => torso(f) + `<path d="M-37 60Q0 52 37 60M-40 74Q0 66 40 74M-41 88Q0 80 41 88" fill="none" stroke="#fffaf0" stroke-width="6"/>` + p(BODY, 'none') + p('M-15 40Q0 34 15 40L13 48Q0 54-13 48Z', f)],
    [506, 'ao', 'Áo hoodie', 80, 6, f => torso(f) + p('M-26 44Q-24 28 0 31Q24 28 26 44Q14 58 0 58Q-14 58-26 44Z', f) + `<path d="M-6 56V72M6 56V70" stroke="var(--pen)" stroke-width="4" stroke-linecap="round"/><path d="M-6 56V72M6 56V70" stroke="#fffaf0" stroke-width="2" stroke-linecap="round"/>` + l('M-20 94L-15 80H15L20 94')],
    [507, 'ao', 'Yếm jean', 80, 4, f => torso('#fffaf0') + l('M-14 42Q0 52 14 42') + p('M-20 66H20L28 94H-28Z', f) + p('M-22 42L-14 40L-11 68H-18ZM22 42L14 40L11 68H18Z', f) + c(-14, 68, 2.6, '#f3c85c') + c(14, 68, 2.6, '#f3c85c') + p('M-9 74H9V86H-9Z', f)],
    [508, 'ao', 'Áo dài', 120, 3, f => torso(f) + p('M-9 36Q0 41 9 36L10 47Q0 52-10 47Z', f) + l('M8 48Q20 56 27 74M0 60Q-3 78-1 94') + flower(-14, 78, '#fffaf0', 3.6) + flower(-22, 66, '#fffaf0', 2.8) + c(14, 53, 1.8, '#f3c85c') + c(21, 62, 1.8, '#f3c85c')],
    [509, 'ao', 'Áo phao', 60, 0, f => torso('#fffaf0') + p('M-30 46L-10 40L-4 60V94H-33Q-36 66-30 46ZM30 46L10 40L4 60V94H33Q36 66 30 46Z', f) + `<path d="M-33 68H-4M33 68H4" stroke="#fffaf0" stroke-width="5"/>` + l('M-4 78H4M-4 86H4')]
  ];
  const KIND = {mu: 'Mũ, nón', kinh: 'Kính', tai: 'Khuyên tai', co: 'Khăn, vòng cổ', ao: 'Quần áo'}, BY = Object.fromEntries(ITEMS.map(x => [x[0], x])), WHOM = ['hai', 'muc', 'ong', 'na', 'phong', 'vu', 'van', 'bach', 'hanh', 'den', 'tu'];
  /* where each kind sits on the two who are drawn smaller */
  const FIT = {na: {'*': 'translate(0,20) scale(.8)'}, muc: {mu: 'translate(0,38) scale(.58)', kinh: 'translate(0,39) scale(.84)', co: 'translate(0,28) scale(.72)'}};
  const kinds = k => k === 'muc' ? ['mu', 'kinh', 'co'] : ['mu', 'kinh', 'tai', 'co', 'ao'];
  let worn = {}, tried = null;
  /* only what this file knows how to draw, whatever a saved or synced state may hold */
  const clean = o => { const out = {}; if (o && typeof o === 'object') for (const k of WHOM) if (o[k] && typeof o[k] === 'object') { const e = {}; for (const s of kinds(k)) { const v = o[k][s]; if (v === 0 || Number.isInteger(v) && BY[Math.floor(v / 10)] && BY[Math.floor(v / 10)][1] === s && v % 10 < 8) e[s] = v; } if (Object.keys(e).length) out[k] = e; } return out; };
  const of = k => ({...worn[k], ...(tried && tried.k === k ? tried.o : {})});
  const draw = (v, k, s) => { const x = BY[Math.floor(v / 10)], fit = (FIT[k] || {})[s] || (FIT[k] || {})['*'], g = x[5](COLOR[v % 10]); return fit ? `<g transform="${fit}">${g}</g>` : g; };
  const OWN = s => new RegExp(`<g data-own="${s}">[\\s\\S]*?</g>`, 'g');
  /* put the clothes on a drawing; head = without the body, for the poses that have their own */
  function put(svg, k, head) {
    const o = of(k); let after = '';
    for (const s of ['co', 'tai', 'kinh', 'mu']) if (s in o) { svg = svg.replace(OWN(s), ''); if (o[s]) after += draw(o[s], k, s); }
    if (head) svg = svg.replace(OWN('ao'), ''); else if (o.ao) { const a = BY[Math.floor(o.ao / 10)][5](COLOR[o.ao % 10]); svg = svg.replace(OWN('ao'), () => a); }
    return svg + after;
  }
  return {ITEMS, KIND, COLOR, CNAME, WHOM, BY, kinds, clean, put, of,
    use(o) { worn = clean(o); },
    /* draws something with the clothes of another day */
    as(o, f) { const w = worn, t = tried; worn = clean(o); tried = null; try { return f(); } finally { worn = w; tried = t; } }, try(k, o) { tried = k ? {k, o} : null; },
    only: (k, s) => { const v = of(k)[s]; return v ? draw(v, '', s) : ''; }, has: (k, s) => !!of(k)[s], shirt: () => { const v = of('hai').ao; return v ? COLOR[v % 10] : ''; },
    /* the item alone, for a card */
    pic: (i, col) => { const x = BY[i], box = {mu: '-46 -58 92 60', kinh: '-26 -18 52 34', tai: '-32 0 64 36', co: '-34 26 68 66', ao: '-46 28 92 68'}[x[1]]; return `<svg viewBox="${box}" aria-hidden="true">${x[5](COLOR[col])}</svg>`; }};
})();

/* the page: whom to dress on top, then the kinds, the colours and the things. What is not owned yet can be tried on */
window.makeWardrobe = ({S, save, tidy, V, esc, shop, kit, who, go, $}) => {
  const D = window.dress, T = kit.tale, g = () => S.game; let k = 'hai', kind = 'mu', trying = 0;
  const OWNS = {hai: ['co'], ong: ['kinh'], van: ['kinh'], bach: ['kinh'], den: ['mu'], phong: ['mu'], hanh: ['mu'], tu: ['co']};
  const SAY = {
    hai: ['Soi gương một cái. Ừ, ra dáng người biển đấy.', 'Mặc thế này đi câu chắc cá cũng nể.', 'Thêm chút nữa là thành người thành phố mất.'],
    muc: ['(đứng im như tượng. nó biết nó đẹp)', '(lắc đầu một cái, đồ vẫn còn. đành chấp nhận)', '(đi một vòng quanh sân cho mọi người nhìn)'],
    ong: ['Già rồi còn diện. Mà nhìn cũng được đấy nhỉ?', 'Hồi trẻ ông cũng có một cái thế này.', 'Con chọn thì ông mặc.'],
    na: ['Em mặc đi ngủ luôn được không?', 'Đẹp quá trời! Em đi khoe mọi người đây!', 'Em có giống công chúa biển không?'],
    phong: ['Tao biết tao đẹp mà. Cảm ơn nha.', 'Mặc vô thấy buồn ngủ sang hơn hẳn.', 'Trả tiền sau được không? Khỏi trả hả? Quá đã.'],
    vu: ['Vừa quá. Bạn đo tôi lúc nào vậy?', 'Tôi sẽ mặc lúc pha trà. Khách chắc ngạc nhiên lắm.', 'Cảm ơn bạn. Tôi thích màu này.'],
    van: ['Bạn chọn cho mình à? Vậy mình mặc cả tuần nhé.', 'Có hợp không? Bạn nhìn lâu vậy là… không hợp hả?', 'Mình không giỏi mặc đẹp. May mà có bạn.'],
    bach: ['Bác thấy mình giống nhân vật trong sách rồi.', 'Khách vào chắc tưởng nhầm tiệm.', 'Được đấy. Có túi để bút không nhỉ?'],
    hanh: ['Gọn gàng, dễ cử động. Được.', 'Cô mặc thế này đứng lớp, các em đừng cười.', 'Đẹp. Nhưng lưng vẫn phải thẳng.'],
    den: ['Đứng trên hải đăng, thuyền ngoài khơi cũng thấy.', 'Chú mặc cái này trực đêm cho vui.', 'Oách. Cảm ơn cháu.'],
    tu: ['Trời ơi, bà mà cũng được diện hả con?', 'Mai ra chợ, thế nào cũng bán hết cá sớm.', 'Đẹp dữ. Để dành mặc tết cũng được.']
  };
  const line = () => { const l = SAY[k]; return l[Math.floor(Math.random() * l.length)]; }, people = () => D.WHOM.filter(x => x === 'hai' || x === 'muc' || (x === 'van' && window.hero.hid ? false : who.met(x) || !g().vg.dao));
  const has = i => !D.BY[i][3] || g().own.includes(i), cur = s => (D.clean(g().do)[k] || {})[s];
  function set(s, v) { const o = g().do = D.clean(g().do); o[k] = {...o[k]}; if (v === undefined) delete o[k][s]; else o[k][s] = v; if (!Object.keys(o[k]).length) delete o[k]; g().doT = Date.now(); D.use(o); save(); }
  const wear = (i, col) => i * 10 + col;

  function page(keep) {
    if (!keep) { trying = 0; D.try(); } if (!people().includes(k)) k = 'hai'; if (!D.kinds(k).includes(kind)) kind = 'mu';
    const now = trying || cur(kind), id = now ? Math.floor(now / 10) : now, nat = (OWNS[k] || []).includes(kind) || kind === 'ao', x = trying && D.BY[id], y = scrollY, px = keep && $('.whom') ? $('.whom').scrollLeft : 0;
    const card = (a, pic, name, note, on) => `<button class="robe ${on ? 'on' : ''}" ${a} aria-pressed="${!!on}"><span class="rp">${pic}</span><b>${name}</b><span>${note}</span></button>`;
    const html = `<div class="two ward"><div class="mirror"><div class="stage1 glass">${T.back(k === 'muc' ? 'home' : 'beach') || ''}<div class="yi one1">${T.bust(k)}</div></div>
      <div class="deal">${x ? `<b>${x[2]}</b><button class="b r" id="buy" ${x[3] > g().xu ? 'disabled' : ''}>${x[3] > g().xu ? `Còn thiếu ${x[3] - g().xu} xu` : `Đổi ${x[3]} xu`}</button><button class="b o" id="off">Thôi</button>` : `<b>${window.hero.html(T.NAME[k])}</b><button class="b o" id="mix">Phối ngẫu nhiên</button><span class="wallet">${shop.COIN}<span data-xu>${g().xu}</span></span>`}</div></div>
      <div><div class="whom" role="group" aria-label="Thay đồ cho ai">${people().map(z => `<button data-whom="${z}" aria-pressed="${z === k}">${T.face1(z)}<span>${window.hero.html(T.NAME[z])}</span></button>`).join('')}</div>
      <div class="kinds" role="group" aria-label="Loại đồ">${D.kinds(k).map(z => `<button class="b ${z === kind ? 'r' : 'o'}" data-kind2="${z}" aria-pressed="${z === kind}">${D.KIND[z]}</button>`).join('')}</div>
      ${now ? `<div class="sw" role="group" aria-label="Màu">${D.COLOR.map((c, i) => `<button data-col="${i}" aria-label="Màu ${D.CNAME[i]}" aria-pressed="${now % 10 === i}" style="background:${c}"></button>`).join('')}</div>` : ''}
      <div class="robes">${card('data-item="-1"', '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 28L28 12M20 6A14 14 0 1 0 20 34A14 14 0 1 0 20 6" fill="none" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/></svg>', nat ? 'Như thường ngày' : 'Để trống', nat ? 'đồ của chính mình' : 'không đeo gì', now === undefined)}${nat && kind !== 'ao' ? card('data-item="0"', '', kind === 'mu' ? 'Đầu trần' : 'Tháo ra', 'cất món hay đeo', now === 0) : ''}
      ${D.ITEMS.filter(z => z[1] === kind).map(z => card(`data-item="${z[0]}"`, D.pic(z[0], id === z[0] ? now % 10 : z[4]), z[2], id === z[0] ? trying ? 'đang thử' : 'đang mặc' : has(z[0]) ? 'có trong tủ' : `${z[3]} xu`, id === z[0])).join('')}</div>
      <p class="note">Mua một lần thì cả làng mặc chung được, đổi màu thoải mái. Chưa đủ xu vẫn thử được.</p></div></div>`;
    const a = $('#app'); if (keep && $('.ward')) $('.ward').outerHTML = html; else a.innerHTML = html;
    if (keep) { scrollTo(0, y); const w = $('.whom'); if (w) w.scrollLeft = px; } bind();
  }
  function bind() {
    const again = () => page(true);
    $('.whom').onclick = e => { const b = e.target.closest('button'); if (!b) return; k = b.dataset.whom; trying = 0; D.try(); again(); };
    $('.kinds').onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.kind2; trying = 0; D.try(); again(); };
    if ($('.sw')) $('.sw').onclick = e => { const b = e.target.closest('button'); if (!b) return; const c = +b.dataset.col; if (trying) { trying = wear(Math.floor(trying / 10), c); D.try(k, {[kind]: trying}); } else set(kind, wear(Math.floor(cur(kind) / 10), c)); again(); };
    $('.robes').onclick = e => {
      const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.item; trying = 0; D.try();
      if (i < 1) set(kind, i ? undefined : 0); else if (has(i)) set(kind, wear(i, D.BY[i][4])); else { trying = wear(i, D.BY[i][4]); D.try(k, {[kind]: trying}); }
      window.snd.play(k === 'muc' && i > 0 ? 'meow' : 'page'); again();
    };
    if ($('#off')) $('#off').onclick = () => { trying = 0; D.try(); again(); };
    if ($('#mix')) $('#mix').onclick = () => { for (const s of D.kinds(k)) { const l = D.ITEMS.filter(z => z[1] === s && has(z[0])); set(s, Math.random() < .25 || !l.length ? undefined : wear(l[Math.floor(Math.random() * l.length)][0], Math.floor(Math.random() * 8))); } window.snd.play('reel'); again(); };
    if ($('#buy')) $('#buy').onclick = () => { const i = Math.floor(trying / 10), v = trying; if (has(i) || D.BY[i][3] > g().xu) return; g().own.push(i); g().own.sort((a, b) => a - b); tidy(); trying = 0; D.try(); set(kind, v); shop.parade(k, D.BY[i][2], line(), () => go('tudo')); };
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-do]'); if (!b) return; const d = b.closest('dialog'); if (d) d.close(); k = b.dataset.do; go('tudo'); });
  return {page};
};
