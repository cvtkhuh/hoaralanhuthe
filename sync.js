/* Keeps one learner's progress the same on every device they open this page on.
   Everything is also in localStorage; the store holds a second copy under the viewer's own
   private path. Two copies are always MERGED item by item, never replaced whole:
   mergeState(a, b) gives the same answer however often and in whichever order it runs. */
{
  const canon = v => Array.isArray(v) ? '[' + v.map(canon).join() + ']' : v && typeof v === 'object' ? '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join() + '}' : JSON.stringify(v ?? null);
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  // the later review wins: exact time if stamped, else the day, then the number of reviews
  const rank = c => [c.t || 0, c.last || c.added || '', c.n || 0, c.b || 0, canon(c)];
  const later = (a, b) => { const x = rank(a), y = rank(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
  const mergeCards = (to, from) => { for (const [k, c] of Object.entries(obj(from))) { if (!c || typeof c.due !== 'string') continue; const o = to[k], w = Math.max(c.wrong || 0, o && o.wrong || 0); if (!o || later(c, o)) to[k] = {...c, wrong: w}; else if (o.wrong !== w) to[k] = {...o, wrong: w}; } };
  const mergeMax = (to, from) => { for (const [k, n] of Object.entries(obj(from))) if (typeof n === 'number' && !(to[k] >= n)) to[k] = n; };

  /* fold `from` into the live state S, in place */
  function mergeState(S, from) {
    mergeCards(S.cards, from.cards);
    mergeMax(S.newLog, from.newLog); mergeMax(S.revLog, from.revLog);
    if (Array.isArray(from.custom)) { const all = [...new Set([...from.custom.filter(w => typeof w === 'string'), ...S.custom])]; S.custom.splice(0, S.custom.length, ...all); }
    if (from.deck && (from.setT || 0) >= (S.setT || 0)) { S.deck = String(from.deck); S.perDay = +from.perDay || S.perDay; if (from.setT) S.setT = from.setT; }
    if (from.mat) {
      mergeCards(S.mat.c, from.mat.c);
      for (const [k, d] of Object.entries(obj(from.mat.rad))) if (typeof d === 'string' && (!S.mat.rad[k] || d < S.mat.rad[k])) S.mat.rad[k] = d;
    }
    if (from.game) {                              // trips are counted per device, then added up
      const g = S.game, f = from.game;
      mergeMax(g.led, f.led); mergeMax(g.tr, f.tr); mergeMax(g.big, f.big); mergeMax(g.vg, f.vg);
      if (f.look && typeof f.look === 'object' && (f.lookT || 0) > (g.lookT || 0)) { g.look = f.look; g.lookT = f.lookT; }
      if (f.do && typeof f.do === 'object' && (f.doT || 0) > (g.doT || 0)) { g.do = window.dress ? window.dress.clean(f.do) : f.do; g.doT = f.doT; }
      // moments kept in the album: the later one of a kind wins, taking one out counts too
      for (const [k, v] of Object.entries(obj(f.anh))) if (/^[a-z]+\d+$/.test(k) && v && v.t > 0 && typeof v.d === 'string' && !((g.anh = g.anh || {})[k] && g.anh[k].t >= v.t)) g.anh[k] = {t: v.t, d: v.d.slice(0, 10), ...(v.x ? {x: 1} : {o: window.dress ? window.dress.clean(v.o) : v.o || {}})};
      if (typeof f.name === 'string' && (f.nameT || 0) > (g.nameT || 0)) { g.name = f.name.slice(0, 64); g.nameT = f.nameT; }
      if ((f.meT || 0) > (g.meT || 0)) { for (const k of ['me', 'love']) if (f[k] === 'm' || f[k] === 'f') g[k] = f[k]; g.meT = f.meT; }
      if (Number.isInteger(f.lv) && f.lv >= 0 && f.lv < 6 && (f.lvT || 0) > (g.lvT || 0)) { g.lv = f.lv; g.lvT = f.lvT; }
      // evenings with friends: whoever is further along wins, then the later day
      const life = g.life = g.life || {};
      for (const [k, v] of Object.entries(obj(f.life))) if (Array.isArray(v) && Number.isInteger(v[0]) && typeof v[1] === 'string' && (!life[k] || v[0] > life[k][0] || v[0] === life[k][0] && v[1] > life[k][1])) life[k] = v;
      for (const i of f.own || []) if (Number.isInteger(i) && !g.own.includes(i)) g.own.push(i);
      g.own.sort((a, b) => a - b);
      if ((f.boatT || 0) >= (g.boatT || 0) && Number.isInteger(f.boat)) { g.boat = f.boat; if (f.boatT) g.boatT = f.boatT; }
    }
  }

  /* the state cut into documents, each well under the store's size limit */
  const PARTS = 8, slot = w => w.codePointAt(0) % PARTS;
  function split(S) {
    const g = S.game, out = {main: {custom: S.custom, deck: S.deck, perDay: S.perDay, setT: S.setT || 0, newLog: S.newLog, revLog: S.revLog, mat: {rad: S.mat.rad, c: S.mat.c}, game: {led: g.led, tr: g.tr, big: g.big, vg: g.vg, own: g.own, boat: g.boat, boatT: g.boatT || 0, look: g.look, lookT: g.lookT || 0, name: g.name || '', nameT: g.nameT || 0, ...(g.anh ? {anh: g.anh} : {}), ...(g.doT ? {do: g.do || {}, doT: g.doT} : {}), ...(g.meT ? {me: g.me || 'f', love: g.love || 'm', meT: g.meT} : {}), ...(Number.isInteger(g.lv) ? {lv: g.lv, lvT: g.lvT || 0} : {}), life: g.life}}};
    for (const [w, c] of Object.entries(S.cards)) (out['cards' + slot(w)] ||= {cards: {}}).cards[w] = c;
    return out;
  }

  window.makeSync = ({S, tidy, store, changed, status}) => {
    let col = null, ready = false, timer = 0, busy = false, again = false, fails = 0;
    const seen = {};                              // what the store holds, part by part
    const absorb = data => { const was = canon(split(S)); mergeState(S, JSON.parse(JSON.stringify(data))); tidy(); if (canon(split(S)) === was) return false; store(); return true; };
    const dirty = () => { const p = split(S); return Object.keys(p).filter(k => canon(p[k]) !== seen[k]); };
    const later = ms => { clearTimeout(timer); timer = setTimeout(push, ms); };
    async function push() {
      clearTimeout(timer);
      if (!ready) return;
      if (busy) { again = true; return; }
      busy = true; let got = false;
      try {
        for (const k of dirty()) {
          status('busy');
          const now = await col.doc(k).get();     // another device may have written since
          if (now.exists) { got = absorb(now.data()) || got; seen[k] = canon(now.data()); }
          const body = JSON.parse(JSON.stringify(split(S)[k]));
          if (canon(body) !== seen[k]) { await col.doc(k).set(body); seen[k] = canon(body); }
        }
        fails = 0; status('ok');
      } catch (e) {
        const soon = !e || !['invalid_argument', 'quota_exceeded', 'revoked', 'not_granted', 'capability_disabled'].includes(e.code);
        status('off');
        if (soon && fails < 6) later(3000 * 2 ** fails++);
      }
      busy = false; if (got) changed();
      if (again) { again = false; later(300); }
    }
    (async () => {
      try {
        const use = window.claude && window.claude.use, gist = !use && window.gistStore && window.gistStore.on();
        if (!use && !gist) { status('none'); return; }
        status('busy');
        if (gist) col = window.gistStore.store;
        else {
        const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
        const id = db && user && await user.id();
        if (!id) { status('none'); return; }
        col = db.collection('data/users/' + id);
        }
        const slow = setTimeout(() => { if (!ready) status('off'); }, 10000);
        col.onSnapshot(q => {
          let got = false;
          for (const d of q.docs) { got = absorb(d.data()) || got; if (!d.metadata.fromCache && !d.metadata.hasPendingWrites) seen[d.id] = canon(d.data()); }
          if (!q.metadata.fromCache) { ready = true; clearTimeout(slow); if (dirty().length) later(400); else status('ok'); }
          if (got) changed();
        }, () => { clearTimeout(slow); ready = false; status('off'); });
      } catch (e) { status('off'); }
    })();
    addEventListener('visibilitychange', () => { if (document.hidden) push(); });
    addEventListener('online', () => { fails = 0; push(); });
    return {touch: () => { if (ready) later(col.wait || 1500); }};
  };
  window.syncParts = {mergeState, split, canon};
}
