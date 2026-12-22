/* Where progress is kept when the tool runs as a plain website (GitHub Pages serves files only).
   The learner pastes a GitHub token that can touch nothing but gists; each part of the progress is one
   file of a single secret gist in their own account. Offers the same few calls sync.js uses on claude.ai:
   doc(k).get(), doc(k).set(), onSnapshot(). Without a token nothing is ever sent anywhere. */
window.gistStore = (() => {
  const KEY = 'hsk-gist', API = 'https://api.github.com', PRE = 'luyen-chu-hsk.', name = k => PRE + k + '.json';
  let me = {}; try { me = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) {} };
  const fail = (code, m) => Object.assign(new Error(m || code), {code});
  async function call(path, method = 'GET', body) {
    const r = await fetch(API + path, {method, cache: 'no-store', headers: {Authorization: 'Bearer ' + me.token, Accept: 'application/vnd.github+json'}, body: body && JSON.stringify(body)});
    if (r.status === 401) throw fail('revoked');
    if (r.status === 404) throw fail('missing');
    if (r.status === 403 || r.status === 429) throw fail(r.headers.get('x-ratelimit-remaining') === '0' || r.headers.get('retry-after') || r.status === 429 ? 'busy' : 'not_granted');
    if (!r.ok) throw fail('http_' + r.status);
    return r.json();
  }
  /* the oldest matching gist, so that two devices always settle on the same one */
  async function find() {
    let hit = null;
    for (let page = 1; page <= 10; page++) {
      const l = await call(`/gists?per_page=100&page=${page}`);
      for (const g of l) if (g.files[name('main')] && (!hit || g.created_at < hit.created_at)) hit = g;
      if (l.length < 100) break;
    }
    return hit && hit.id;
  }
  async function locate() {
    me.id = await find() || (await call('/gists', 'POST', {description: 'Tiến độ Luyện chữ HSK (công cụ tự ghi, đừng xoá)', public: false, files: {[name('main')]: {content: '{}'}}})).id;
    keep();
  }
  let last = null, at = 0;
  async function read(fresh) {
    if (!fresh && last && Date.now() - at < 1500) return last;
    if (!me.id) await locate();
    let g; try { g = await call('/gists/' + me.id); } catch (e) { if (e.code !== 'missing') throw e; await locate(); g = await call('/gists/' + me.id); }
    const out = {};
    for (const [n, f] of Object.entries(g.files)) if (n.startsWith(PRE) && n.endsWith('.json')) {
      const text = f.truncated ? await (await fetch(f.raw_url, {cache: 'no-store'})).text() : f.content;
      try { out[n.slice(PRE.length, -5)] = JSON.parse(text); } catch (e) {}      // a damaged part is rewritten from this device
    }
    last = out; at = Date.now(); return out;
  }
  const store = {
    wait: 5000,                                   // GitHub limits how often content may be written
    doc: k => ({
      get: async () => { const d = (await read())[k]; return {exists: !!d, data: () => d}; },
      set: async v => { await call('/gists/' + me.id, 'PATCH', {files: {[name(k)]: {content: JSON.stringify(v)}}}); if (last) last[k] = v; }
    }),
    onSnapshot(cb, err) {
      let going = false;
      const look = async () => {
        if (going || document.hidden) return; going = true;
        try { const all = await read(true); cb({metadata: {}, docs: Object.entries(all).map(([id, d]) => ({id, data: () => d, metadata: {}}))}); } catch (e) { err(e); }
        going = false;
      };
      look(); setInterval(look, 60000);
      addEventListener('visibilitychange', look); addEventListener('online', look);
    }
  };
  return {
    on: () => !!me.token, store,
    async connect(token) { const was = me; me = {token}; try { await locate(); } catch (e) { me = was; throw e; } },
    leave() { me = {}; try { localStorage.removeItem(KEY); } catch (e) {} },
    link: 'https://github.com/settings/personal-access-tokens/new?name=Luyen%20chu%20HSK&description=Dong%20bo%20tien%20do%20hoc&expires_in=none&gists=write'
  };
})();
