/* Keeps the site on the device, so that it opens at once the next time, even with a poor connection. Files named with ?v=
   never change and come from here; the page itself is asked for afresh, and shown from here when the answer is slow. */
const MAIN = 'ra-khoi-1', AUDIO = 'ra-khoi-tieng-1', WAIT = 700, CLIPS = 80;
/* the very first visit is enough to open without a network later */
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil((async () => {
  const home = new URL('./', self.registration.scope).href, r = await fetch(home), h = await r.clone().text(); await put(MAIN, home, r);
  await Promise.allSettled([...new Set(h.match(/(?:ra\.js|d\/[a-z-]+\.json)\?v=\w+/g) || [])].map(async f => { const u = new URL(f, home).href; await put(MAIN, u, await fetch(u)); }));
})().catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('ra-khoi-') && k !== MAIN && k !== AUDIO) await caches.delete(k); await self.clients.claim(); })()));
/* a newer file of the same name takes the older one's place */
async function put(name, key, res) {
  if (!res.ok || res.status !== 200) return;
  /* ?v= is the beginning of the content's own sha-256: an answer from the middle of an update is not kept */
  const v = /[?&]v=([0-9a-f]{8})$/.exec(key); if (v && name === MAIN) { const d = new Uint8Array(await crypto.subtle.digest('SHA-256', await res.clone().arrayBuffer())); if ([...d.slice(0, 4)].map(b => b.toString(16).padStart(2, '0')).join('') !== v[1]) return; }
  const c = await caches.open(name), u = new URL(key);
  for (const r of await c.keys(u.origin + u.pathname, {ignoreSearch: true})) if (r.url !== key) await c.delete(r);
  await c.put(key, res); if (name === AUDIO) { const l = await c.keys(); for (const r of l.slice(0, Math.max(0, l.length - CLIPS))) await c.delete(r); }
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range') || /\/sw\.js$/.test(u.pathname)) return;
  const page = q.mode === 'navigate', name = /\/tieng\//.test(u.pathname) ? AUDIO : MAIN, key = page ? new URL('./', self.registration.scope).href : q.url;
  if (page && u.pathname !== new URL(key).pathname && !u.pathname.endsWith('/index.html')) return;
  const net = async () => { const r = await fetch(q), c = r.clone(); e.waitUntil(put(name, key, c).catch(() => {})); return r; };
  if (q.cache === 'reload' || q.cache === 'no-store') { e.respondWith(net()); return; }
  e.respondWith((async () => {
    const had = await caches.match(key); if (!had) return net();
    if (u.search.includes('v=')) return had;
    const fresh = net(); e.waitUntil(fresh.catch(() => {}));
    /* strokes and the like hardly ever change: shown at once, renewed behind the scenes */
    if (!page && name === MAIN) { fresh.catch(() => {}); return had; }
    return Promise.race([fresh.then(r => r.ok ? r : had, () => had), new Promise(r => setTimeout(r, page ? WAIT : 2500, had))]);
  })());
});
