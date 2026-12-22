/* Colour sets for the whole village. A set is eleven base colours; every other shade in the drawings,
   the sea and the buttons is worked out from them, and anything that carries text is darkened
   or lightened until it can be read. The first set is the original one and changes nothing. */
window.look = (() => {
  const SETS = [
    {id: 'nang', n: 'Nắng hè', d: 'Trời cao, biển trong'},
    {id: 'cat', n: 'Cát Vàng', d: 'Ngọc lam và cát', c: {air: '#1fa3c1', low: '#c9efe6', cloud: '#eef8ea', sea: '#1d6d94', near: '#63b7c4', hill: '#3f9a78', grass: '#8dbb6d', sand: '#ecd59a', roof: '#c9343a', trim: '#2f8f86', gold: '#f6d68a', wood: '#b5713c', paper: '#fbf6e4'}},
    {id: 'rung', n: 'Rừng sau mưa', d: 'Rêu, lá và hơi nước', c: {air: '#a9dccb', cloud: '#f3fbef', sea: '#3d8f86', hill: '#3f8a4f', grass: '#86bb62', sand: '#e3d9ae', roof: '#b5573a', trim: '#4f7f5a', gold: '#f1dc8a', wood: '#8c6a45', paper: '#f7f6e4'}},
    {id: 'dao', n: 'Đồi hoa đào', d: 'Hồng nhạt đầu xuân', c: {air: '#f6c6cf', cloud: '#fffaf8', sea: '#6fa9bd', hill: '#8fb986', grass: '#c3d98f', sand: '#f7e6cb', roof: '#d9637c', trim: '#6d94a8', gold: '#fbdc9a', wood: '#b5806a', paper: '#fff8f2'}},
    {id: 'chieu', n: 'Chiều cam', d: 'Nắng cuối ngày', c: {air: '#f7a877', cloud: '#ffe9cf', sea: '#4f6d9b', hill: '#7a6a8a', grass: '#b79a62', sand: '#f3cf9b', roof: '#b8404a', trim: '#54608c', gold: '#ffd77a', wood: '#9a5c3f', paper: '#fff4e3'}},
    {id: 'nuoc', n: 'Nước trong', d: 'Ngọc lam và san hô', c: {air: '#8fe0dc', cloud: '#f6fffb', sea: '#1aa0a8', hill: '#4fb59a', grass: '#a4dba0', sand: '#fbe8c4', roof: '#f0674f', trim: '#2378a0', gold: '#ffd86b', wood: '#c08552', paper: '#fefbef'}},
    {id: 'oai', n: 'Đồng oải hương', d: 'Tím dịu trong gió', c: {air: '#b9b8ea', cloud: '#fbf8ff', sea: '#6c7fc4', hill: '#7f9f86', grass: '#b9a6d9', sand: '#efe3d2', roof: '#8a5aa8', trim: '#5b7fa8', gold: '#f7e0a0', wood: '#a07a68', paper: '#fcf9f6'}},
    {id: 'dem', n: 'Đêm hội đèn', d: 'Trời khuya, đèn vàng', c: {air: '#24386b', cloud: '#b9c2e8', sea: '#1c4c78', hill: '#2e5a60', grass: '#4f7f63', sand: '#d8c49a', roof: '#d9534a', trim: '#3f8f96', gold: '#ffd56b', wood: '#8a5a3c', paper: '#fbf3dc'}}
  ];
  const BASE = {air: '#1785d4', mid: '#2fb4ec', low: '#b8f0f5', cloud: '#f8fbec', sea: '#1f6fae', near: '#38b8c4', hill: '#4f9d6b', grass: '#93c46b', sand: '#f0e2bd', roof: '#cf4a3c', trim: '#3f8fa6', gold: '#f7d774', wood: '#a8683f', paper: '#fbf8e8'};
  const INK = '#22303b', WHITE = '#fffaf0', DARK = '#14202e';
  /* the ones a person may mix; the rest follow the chosen set */
  const MIX = [['air', 'Trời'], ['sea', 'Biển'], ['hill', 'Đồi'], ['grass', 'Cỏ'], ['sand', 'Cát'], ['roof', 'Mái nhà và nút'], ['paper', 'Giấy']];

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = a => '#' + a.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  /* nudge a colour towards black or white until it reads against the other one */
  const legible = (c, on, want = 4.6) => { const to = lum(on) > .4 ? '#1a0f0c' : '#ffffff'; let r = c; for (let t = .04; contrast(r, on) < want && t <= 1; t += .04) r = mix(c, to, t); return r; };
  const light = (c, min) => { let r = c; for (let t = .05; lum(r) < min && t <= 1; t += .05) r = mix(c, '#ffffff', t); return r; };

  const valid = h => typeof h === 'string' && /^#[0-9a-f]{6}$/i.test(h);
  const bases = l => { const s = SETS.find(s => s.id === (l && l.id)) || SETS[0], b = s.c ? {...BASE, mid: '', low: '', near: '', ...s.c} : {...BASE}; for (const [k] of MIX) if (l && l.own && valid(l.own[k])) { b[k] = l.own[k]; if (k === 'air') b.mid = b.low = ''; if (k === 'sea') b.near = ''; }
    b.low = b.low || mix(b.air, lum(b.air) < .12 ? '#7f8fd0' : '#fff6df', .55); b.mid = b.mid || mix(b.air, b.low, .4); b.near = b.near || mix(b.sea, '#8fe6dc', .42); return b; };
  function shades(b) {
    const paper = light(b.paper, .8), sand = light(b.sand, .5), gold = light(b.gold, .55), cloud = b.cloud;
    return {
      '--air': b.air, '--airm': b.mid, '--airl': b.low, '--sun': mix(b.air, '#ffffff', .25), '--cloud': cloud, '--cloudd': mix(cloud, b.air, .32), '--sea0': b.near, '--sea1': mix(b.sea, b.near, .5), '--sea2': b.sea, '--sea3': mix(b.sea, DARK, .14), '--sea4': mix(b.sea, DARK, .3),
      '--far': mix(mix(b.sea, b.hill, .5), b.low, .3), '--rock': legible(mix(b.sea, '#7d7f8c', .45), WHITE, 4.5), '--rockd': mix(mix(b.sea, '#7d7f8c', .45), DARK, .4),
      '--hill': b.hill, '--hilld': mix(b.hill, DARK, .3), '--hille': mix(b.hill, DARK, .1), '--grass': b.grass, '--mint': mix(cloud, b.trim, .2),
      '--sand': sand, '--sandd': mix(sand, '#8a6a30', .18), '--sandl': mix(sand, WHITE, .3), '--roof': b.roof, '--roofd': mix(b.roof, DARK, .28), '--hot': legible(b.roof, WHITE), '--trim': b.trim, '--trimd': mix(b.trim, DARK, .28), '--btn': legible(b.trim, WHITE),
      '--gold': gold, '--wood': b.wood, '--woodd': mix(b.wood, DARK, .3), '--plank': legible(b.wood, WHITE), '--panel': paper, '--bg': mix(paper, '#ffffff', .6), '--red': legible(b.roof, paper, 5.2), '--line': mix(paper, '#6d5a50', .32), '--grid': mix(paper, b.roof, .3)
    };
  }
  const s6 = h => { const [r, g, b] = rgb(h); return b > r + 40; };                    // a blue enough sky keeps white clouds
  let now = null;
  function use(l) {
    now = l || {}; const st = document.documentElement.style, b = bases(now), v = shades(b);
    for (const k in v) st.setProperty(k, v[k]);
    st.setProperty('--veil', lum(b.air) < .12 ? 'brightness(.5) saturate(1.5)' : b.air === BASE.air || s6(b.air) ? 'none' : 'sepia(.22) saturate(1.1)');   // clouds take the hour's light
    /* the page around the picture: a soft tint of the set's sky, the same by day and night; only a night set stays dark */
    const outside = b.air === BASE.air ? '#bfe3f5' : lum(b.air) < .12 ? b.air : mix(b.air, '#ffffff', .38), white = contrast(outside, WHITE) >= contrast(outside, INK);
    st.setProperty('--sky', outside); st.setProperty('--head', white ? WHITE : INK); st.setProperty('--heads', white ? '0 2px 0 #3a2a26' : 'none');
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = outside;
  }
  /* pen colours for the writing boards: plain values, the stroke library cannot read variables */
  const pens = sand => { const v = shades(bases(now)); return sand ? {strokeColor: '#5a3719', drawingColor: '#5a3719', outlineColor: mix(v['--sand'], '#7a5020', .3)} : {strokeColor: INK, drawingColor: v['--red'], outlineColor: mix(v['--panel'], '#6d5a50', .24)}; };
  /* a postcard of the village in the colours of a set */
  const card = l => { const v = shades(bases(l)), p = 'stroke="#2b3a45" stroke-width="1" stroke-linejoin="round"'; return `<svg viewBox="0 0 120 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="72" fill="${v['--air']}"/><rect y="14" width="120" height="58" fill="${v['--airm']}"/><rect y="28" width="120" height="44" fill="${v['--airl']}"/><path d="M12 26Q12 17 22 18Q26 8 36 12Q46 8 48 18Q58 18 56 26Z" fill="${v['--cloud']}" ${p}/><path d="M-2 48Q30 24 66 40Q92 26 122 40V74H-2Z" fill="${v['--hill']}" ${p}/><path d="M-2 56Q26 44 60 52V74H-2Z" fill="${v['--sand']}" ${p}/><path d="M52 52Q80 46 122 52V74H60Q64 60 52 52Z" fill="${v['--sea2']}" ${p}/><path d="M20 54V40H42V54Z" fill="${v['--panel']}" ${p}/><path d="M15 41L22 29H40L47 41Z" fill="${v['--roof']}" ${p}/><path d="M76 56H106Q102 66 94 66H86Q78 65 76 56Z" fill="${v['--wood']}" ${p}/><path d="M91 55V36L104 53Z" fill="${v['--gold']}" ${p}/></svg>`; };
  return {SETS, MIX, use, pens, card, bases, shades, contrast, valid};
})();
