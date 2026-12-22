/* What is said when a page opens: the hero's own line for a place (noi.json) and the greeting of the day (chao.json).
   const G = makeGreet({data, day, S, save, today})      data = noi.json, day = chao.json (may be missing)
     G.greet(p, tin)  -> {me, k, re, han, py, vi} or null   p = a key of PLACE; tin = {mua, troi, vuaHoc}, all optional
     G.chao(tin)      -> {k, say, han, py, vi, moi} or null   the same all day; moi is true until seen() was called today
     G.seen()         the greeting has been shown today
   Texts still hold {chị|anh}, [anh|chị] and Demian, exactly like the lessons. */
window.makeGreet = ({data, day, S, save, today}) => {
  const DAY = 864e5, mem = () => { S.game = S.game || {}; return S.game.noi = S.game.noi || {}; };
  const num = d => Math.round(Date.parse(d + 'T00:00:00Z') / DAY);
  const TIME = ['sang', 'trua', 'chieu', 'toi', 'khuya'], AIR = ['xuan', 'ha', 'thu', 'dong', 'mua', 'tuyet'], KIND = ['xong', 'lau', 'dau'];
  const hour = h => h < 4 || h >= 23 ? 'khuya' : h < 11 ? 'sang' : h < 14 ? 'trua' : h < 18 ? 'chieu' : 'toi';
  const zh = h => ({han: h ? h[0] : '', py: h ? h[1] : '', vi: h ? h[2] : ''});

  function greet(p, tin = {}, now = new Date()) {
    const own = data && data[p]; if (!own) return null;
    const M = mem(), old = M[p], t = today(), gap = old ? num(t) - num(old[0]) : -1;
    const is = new Set([hour(now.getHours()), tin.mua, tin.troi].filter(Boolean)); if (tin.vuaHoc) is.add('xong'); if (gap < 0) is.add('dau'); if (gap >= 5) is.add('lau');
    const fits = x => { const g = x[1] ? x[1].split(' ') : []; return [TIME, AIR, KIND].every(k => { const l = g.filter(z => k.includes(z)); return !l.length || l.some(z => is.has(z)); }); };
    const any = data.dau_cung, said = {[p]: old ? old[1] : [], '*': M['*'] ? M['*'][1] : []};
    let l = [...own.map(x => [p, x]), ...any.map(x => ['*', x])].filter(([, x]) => fits(x)), fresh = l.filter(([q, x]) => !said[q].includes(x[0]));
    /* everything has been said: begin again, but never with the latest ones */
    if (!fresh.some(([q]) => q === p)) { said[p] = said[p].slice(-4); fresh = l.filter(([q, x]) => !said[q].includes(x[0])); }
    /* the moment comes first, a line for this hour or weather is likelier, a rare one stays rare */
    const w = ([q, x]) => { const g = x[1].split(' '); return (g.includes('dau') ? 60 : g.includes('lau') ? 25 : g.includes('xong') ? 14 : g.includes('hiem') ? .5 : x[1] ? 2.5 : 1) * (q === '*' ? .22 : 1); };
    let r = Math.random() * fresh.reduce((a, x) => a + w(x), 0), at = fresh[0]; for (const x of fresh) { r -= w(x); if (r <= 0) { at = x; break; } }
    if (!at) return null; const [q, x] = at;
    said[q] = [...said[q].filter(k => k !== x[0]), x[0]].slice(-40); M[p] = [t, said[p]]; if (q === '*') M['*'] = [t, said['*']]; save();
    return {me: x[2], k: x[3], re: x[4], ...zh(x[5])};
  }

  /* the greeting: this very date, then a holiday, then back after some days, then the weather, then the day of the week */
  function chao(tin = {}) {
    if (!day) return null; const t = today(), M = mem(), c = M.chao || [], n = num(t), wd = new Date(t + 'T00:00:00Z').getUTCDay(), week = Math.floor((n + 3) / 7);
    const turn = (l, i) => l && l.length ? l[((i % l.length) + l.length) % l.length] : null;
    const away = c[0] && c[0] !== t ? n - num(c[0]) : c[0] === t ? c[1] || 0 : 0;
    const x = (day.ngay || {})[t] || (day.dip || {})[t] || (day.dip || {})[t.slice(5)] || (away >= 4 ? turn(day.vang, n) : null) || (tin.troi === 'mua' && n % 2 ? turn(day.mua, n >> 1) : null)
      || (wd === 1 ? turn(day.dau_tuan, week) : wd === 0 || wd === 6 ? turn(day.cuoi_tuan, week * 2 + (wd ? 0 : 1)) : turn(day.kho, week * 4 + wd - 2));
    return x ? {k: x[0], say: x[1], ...zh(x[2]), moi: c[0] !== t} : null;
  }
  function seen() { const t = today(), M = mem(), c = M.chao || []; if (c[0] !== t) { M.chao = [t, c[0] ? num(t) - num(c[0]) : 0]; save(); } }
  return {greet, chao, seen};
};
