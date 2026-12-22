/* Tap any Chinese word on the page to see its pinyin and meaning.
   startTra({dict, speak}) once, dict = tudien.json {word: [pinyin, meaning]}, speak(text) optional.
   It then follows the page by itself; tra(root) does a part of the page at once. A question that is not answered yet carries data-hoi and
   is left alone; when the attribute goes away its words become tappable. */
window.startTra = ({dict, speak}) => {
  const RUN = /[㐀-鿿]+/g, HAS = /[㐀-鿿]/, OFF = 'button,a,input,textarea,select,option,svg,canvas,ruby,script,style,[data-hoi],[data-w],[data-tra],[data-notra],#tra';
  const css = document.createElement('style');
  css.textContent = `[data-tra]{cursor:pointer;text-decoration:underline dotted 1px;text-underline-offset:.22em;text-decoration-color:color-mix(in srgb,currentColor 38%,transparent)}
[data-tra].on{background:color-mix(in srgb,var(--gold,#ffd45e) 55%,transparent);border-radius:4px}
#tra{position:fixed;z-index:9999;max-width:min(300px,calc(100vw - 16px));display:flex;gap:10px;align-items:center;padding:8px 12px;background:var(--panel,#fff);color:var(--ink,#1d2733);border:2.5px solid var(--pen,#1d2733);border-radius:14px;font:500 15px/1.4 'Be Vietnam Pro',sans-serif;text-align:left}
#tra[hidden]{display:none}#tra b{font-size:22px;font-weight:600}#tra i{font-style:normal;font-weight:600}#tra span{display:block}
#tra button{flex:none;width:44px;height:44px;border:2px solid var(--pen,#1d2733);border-radius:50%;background:transparent;color:inherit;padding:10px}`;
  document.head.append(css);
  /* longest word first; a character the dictionary lacks stays plain */
  const cut = z => { const out = []; for (let i = 0; i < z.length;) { let n = Math.min(4, z.length - i); while (n > 1 && !dict[z.slice(i, i + n)]) n--; out.push(z.slice(i, i + n)); i += n; } return out; };
  const wrap = t => {
    const s = t.data, f = document.createDocumentFragment(); let at = 0;
    for (const m of s.matchAll(RUN)) {
      f.append(s.slice(at, m.index)); at = m.index + m[0].length;
      for (const w of cut(m[0])) { if (!dict[w]) { f.append(w); continue; } const e = document.createElement('span'); e.dataset.tra = w; e.textContent = w; f.append(e); }
    }
    f.append(s.slice(at)); t.replaceWith(f);
  };
  const tra = window.tra = (root = document.body) => {
    if (!root || !root.isConnected) return; const l = [], up = root.nodeType === 3 ? root.parentElement : root; if (!up || up.closest(OFF)) return;
    if (root.nodeType === 3) { if (HAS.test(root.data)) wrap(root); return; }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, n => n.nodeType === 1 ? (n.matches(OFF) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP) : HAS.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP);
    while (w.nextNode()) l.push(w.currentNode); l.forEach(wrap);
  };
  const box = document.createElement('div'); box.id = 'tra'; box.hidden = true; box.setAttribute('role', 'status'); document.body.append(box);
  let on = null; const shut = () => { box.hidden = true; if (on) on.classList.remove('on'); on = null; };
  const show = e => {
    shut(); on = e; e.classList.add('on'); const w = e.dataset.tra, [p, m] = dict[w], d = document.createElement('div'), b = document.createElement('b'), i = document.createElement('i'), v = document.createElement('span');
    b.textContent = w; b.lang = 'zh-CN'; i.textContent = ' ' + p; v.textContent = m; d.append(b, i, v); box.replaceChildren(d);
    if (speak) { const k = document.createElement('button'); k.type = 'button'; k.setAttribute('aria-label', 'Nghe ' + w); k.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>'; k.onclick = () => speak(w); box.append(k); }
    (e.closest('dialog') || document.body).append(box); box.hidden = false; const r = e.getBoundingClientRect(), q = box.getBoundingClientRect();
    box.style.left = Math.max(8, Math.min(innerWidth - q.width - 8, r.left + r.width / 2 - q.width / 2)) + 'px'; box.style.top = (r.top - q.height - 8 > 8 ? r.top - q.height - 8 : r.bottom + 8) + 'px';
  };
  document.addEventListener('click', ev => { const e = ev.target.closest('[data-tra]'); if (e) { ev.stopPropagation(); if (e === on) shut(); else show(e); } else if (!ev.target.closest('#tra')) shut(); }, true);
  addEventListener('scroll', shut, {passive: true, capture: true}); addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
  /* new pieces of the page, once per frame */
  let todo = new Set(); const run = () => { const l = todo; todo = new Set(); for (const n of l) tra(n); if (on && !on.isConnected) shut(); };
  new MutationObserver(l => {
    const n0 = todo.size;
    for (const m of l) { if (box.contains(m.target)) continue; if (m.type === 'attributes') { if (!m.target.hasAttribute('data-hoi')) todo.add(m.target); } else if (m.type === 'characterData') todo.add(m.target); else for (const n of m.addedNodes) if (n.nodeType === 1 || n.nodeType === 3) todo.add(n); }
    if (!n0 && todo.size) requestAnimationFrame(run);
  }).observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-hoi']});
  tra(); return tra;
};
