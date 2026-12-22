/* Background music and the plucked strings of the đàn, made here note by note: no recordings, nothing to download or credit.
   Six small tunes written for the village; each place has its own, or the player keeps one on. The music has its own switch
   (S.game.nhac), follows the main sound switch as well, sinks in a lesson and almost disappears while Chinese is read aloud. */
window.nhac = (() => {
  /* bars of eight half-beats. chords: midi notes; mel: steps of the five-note scale from `key`, "." = rest */
  const TUNES = [
    {id: 'lang', n: 'Sáng ở làng', bpm: 82, key: 72, lead: 'bell', drum: 'soft', bars: [[48, 64, 67, 71], [45, 64, 67, 72], [41, 65, 69, 72], [43, 62, 67, 71], [48, 64, 67, 71], [40, 62, 67, 71], [41, 65, 69, 72], [43, 62, 67, 71]],
      mel: ['4.32.3..', '2.1...2.', '4.5.4.3.', '2.....1.', '4.32.3..', '5.4.3...', '2.3.4.2.', '0.......']},
    {id: 'tra', n: 'Ấm trà chiều', bpm: 70, key: 65, lead: 'pluck', drum: 'brush', bars: [[43, 65, 70, 74], [48, 64, 70, 74], [41, 64, 69, 72], [38, 65, 69, 72], [43, 65, 70, 74], [48, 64, 67, 70], [41, 64, 69, 72], [41, 64, 69, 72]],
      mel: ['..6.7.8.', '7.6.5...', '..5.6.7.', '6.......', '..6.7.9.', '8.7.6...', '5.4.3.4.', '5.......']},
    {id: 'bien', n: 'Sóng và ván', bpm: 94, key: 74, lead: 'bar', drum: 'full', bars: [[50, 66, 69, 74], [43, 67, 71, 74], [47, 66, 69, 74], [45, 64, 69, 73], [50, 66, 69, 74], [43, 67, 71, 74], [43, 67, 71, 74], [45, 64, 69, 73]],
      mel: ['0.2.3.2.', '3..4.3..', '2.3.2.1.', '1.......', '0.2.3.2.', '5..4.3..', '4.3.2.3.', '2.1.0...']},
    {id: 'nui', n: 'Đường lên núi', bpm: 76, key: 67, lead: 'reed', drum: 'soft', bars: [[40, 64, 67, 71], [48, 64, 67, 71], [43, 62, 67, 71], [50, 66, 69, 74], [40, 64, 67, 71], [48, 64, 67, 71], [43, 62, 67, 71], [43, 62, 67, 71]],
      mel: ['4...5...', '6.5.4...', '3...4.5.', '3.......', '4...5...', '7.6.5...', '4.3.2.1.', '0.......']},
    {id: 'dem', n: 'Đêm hải đăng', bpm: 62, key: 72, lead: 'bell', drum: 'none', bars: [[45, 64, 67, 72], [41, 64, 69, 72], [48, 64, 67, 71], [43, 62, 67, 71], [45, 64, 67, 72], [41, 64, 69, 72], [48, 64, 67, 72], [48, 64, 67, 72]],
      mel: ['4.......', '..5.4...', '3.......', '..2.1...', '4.......', '..7.5.4.', '3...2...', '0.......']},
    {id: 'meo', n: 'Mèo đi dạo', bpm: 100, key: 67, lead: 'bar', drum: 'hop', bars: [[43, 62, 67, 71], [40, 64, 67, 71], [48, 64, 67, 72], [50, 62, 66, 69], [43, 62, 67, 71], [40, 64, 67, 71], [48, 64, 67, 72], [43, 62, 67, 71]],
      mel: ['5.5.7.5.', '4.4.5...', '5.4.3.2.', '3...1...', '5.5.7.5.', '8.7.5...', '5.4.3.4.', '5...0.0.']}
  ];
  const PLACE = {home: 'lang', nha: 'lang', sach: 'tra', tra: 'tra', vo: 'nui', bai: 'bien', ben: 'bien', nui: 'nui', ruong: 'meo', so: 'meo', xay: 'meo', tudo: 'meo'}, SCALE = [0, 2, 4, 7, 9];
  const hz = m => 440 * 2 ** ((m - 69) / 12), deg = (k, d) => k + 12 * Math.floor(d / 5) + SCALE[d % 5];
  let get = () => ({}), put = () => {}, place = 'home', low = false, hush = false, duck = false, gain = null, ctx = null, tune = null, bar = 0, step = 0, at = 0, timer = 0, round = 0;

  /* ---- instruments ---- */
  function note(c, o, t, f, dur, v, type = 'sine', attack = .01) { const s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(g).connect(o); s.start(t); s.stop(t + dur + .03); return s; }
  let NOISE = null; const noise = c => { if (NOISE && NOISE.sampleRate === c.sampleRate) return NOISE; const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return NOISE = b; };
  function puff(c, o, t, type, f, dur, v) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(b).connect(g).connect(o); s.start(t, Math.random() * .7); s.stop(t + dur + .02); }
  /* a plucked string: a burst of noise going round a loop that grows softer (Karplus and Strong) */
  const STR = new Map();
  function string(c, f) {
    const key = f.toFixed(1) + c.sampleRate; if (STR.has(key)) return STR.get(key);
    const sr = c.sampleRate, n = Math.floor(sr * 2.2), b = c.createBuffer(1, n, sr), d = b.getChannelData(0), P = sr / f - .5, N = Math.floor(P), fr = P - N, ring = new Float32Array(N + 1); let lp = 0;
    for (let i = 0; i <= N; i++) { lp += .55 * (Math.random() * 2 - 1 - lp); ring[i] = lp; } for (let i = N; i > N * .13; i--) ring[i] -= ring[i - Math.floor(N * .13)] * .6;
    let i = 0, last = 0, top = 0; const loss = f > 500 ? .9965 : .9978, L = N + 1;
    for (let k = 0; k < n; k++) { const x = ring[i], y = ring[(i + 1) % L], v = x * fr + y * (1 - fr); d[k] = v; ring[i] = loss * (.5 * v + .5 * last); last = v; i = (i + 1) % L; top = Math.max(top, Math.abs(v)); }
    for (let k = 0; k < n; k++) d[k] = d[k] / top * Math.min(1, (n - k) / (sr * .3)); STR.set(key, b); return b;
  }
  function pluck(c, o, t, f, v = .5, bend = 0) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = string(c, f); g.gain.value = v; if (bend) { s.playbackRate.setValueAtTime(1, t + .12); s.playbackRate.linearRampToValueAtTime(1 + bend, t + .22); s.playbackRate.linearRampToValueAtTime(1, t + .36); s.playbackRate.linearRampToValueAtTime(1 + bend * .6, t + .48); s.playbackRate.linearRampToValueAtTime(1, t + .62); } s.connect(g).connect(o); s.start(t); }
  const LEAD = {
    bell: (c, o, t, f) => { note(c, o, t, f, 1.5, .16); note(c, o, t, f * 3, .5, .03); },
    bar: (c, o, t, f) => { note(c, o, t, f, .55, .2); note(c, o, t, f * 3.93, .12, .05); },
    pluck: (c, o, t, f) => pluck(c, o, t, f, .26, Math.random() < .25 ? .022 : 0),
    reed: (c, o, t, f, d) => { const s = note(c, o, t, f, Math.max(.7, d * 1.1), .13, 'triangle', .07), v = c.createOscillator(), g = c.createGain(); v.frequency.value = 5; g.gain.value = f * .006; v.connect(g).connect(s.frequency); v.start(t + .2); v.stop(t + 2.4); }
  };
  const DRUM = {none: [], soft: [[0, 'k'], [4, 's'], [2, 'h'], [6, 'h'], [5, 'k']], brush: [[0, 'k'], [2, 'b'], [4, 'b'], [6, 'b'], [7, 'h']], full: [[0, 'k'], [3, 'k'], [4, 's'], [1, 'h'], [3, 'h'], [5, 'h'], [7, 'h'], [6, 'h']], hop: [[0, 'k'], [2, 's'], [4, 'k'], [6, 's'], [1, 'h'], [5, 'h'], [7, 'h']]};
  const HIT = {k: (c, o, t) => { const s = note(c, o, t, 110, .2, .3); s.frequency.setValueAtTime(120, t); s.frequency.exponentialRampToValueAtTime(46, t + .12); }, s: (c, o, t) => puff(c, o, t, 'bandpass', 1700, .13, .11), b: (c, o, t) => puff(c, o, t, 'highpass', 3200, .2, .035), h: (c, o, t) => puff(c, o, t, 'highpass', 7500, .05, .045)};
  /* one half-beat of a tune; the tune breathes: some rounds without drums, some without the lead */
  function play(c, o, T, b, s, t, half, r) {
    const ch = T.bars[b], x = T.mel[b][s];
    if (s === 0) ch.slice(1).forEach((m, i) => { note(c, o, t + i * .035, hz(m), half * 7, .05, 'sine', .05); note(c, o, t + i * .035, hz(m) * 2, half * 3, .009, 'triangle', .03); });
    if (s === 4) ch.slice(2).forEach(m => note(c, o, t, hz(m), half * 3, .028, 'sine', .03));
    if (s === 0 || s === 5 && T.drum !== 'none') note(c, o, t, hz(ch[0]), half * (s ? 2 : 4), .17, 'triangle', .015);
    if (r % 4 !== 3) for (const [q, k] of DRUM[T.drum]) if (q === s) HIT[k](c, o, t);
    if (x !== '.' && r % 3 !== 2) LEAD[T.lead](c, o, t, hz(deg(T.key, +x)), half * 2); else if (x !== '.' && s % 4 === 0) LEAD.bell(c, o, t, hz(deg(T.key, +x)) / 2);
  }

  /* ---- the player ---- */
  const wants = () => { const g = get(); return !g.off && !hush && !document.hidden && window.snd.live(); };
  const loud = () => { const v = [.45, .8, 1.25][get().vol ?? 1]; return duck ? v * .06 : low ? v * .42 : v; };
  const pick = () => { const g = get(), h = new Date().getHours(), id = g.bai && TUNES.some(x => x.id === g.bai) ? g.bai : place === 'home' && (h >= 19 || h < 5) ? 'dem' : PLACE[place] || 'lang'; return TUNES.find(x => x.id === id); };
  const level = (s = .5) => { if (gain) gain.gain.setTargetAtTime(wants() ? loud() : 0, ctx.currentTime, s); };
  function tick() {
    const bus = window.snd.bus(); if (!bus || !wants()) { if (gain) level(.25); at = 0; return; }
    if (ctx !== bus.ac) { ctx = bus.ac; gain = ctx.createGain(); gain.gain.value = 0; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 5200; gain.connect(f).connect(bus.to); at = 0; }
    if (!at || at < ctx.currentTime - .5) { at = ctx.currentTime + .15; step = 0; bar = 0; tune = pick(); level(); }
    while (at < ctx.currentTime + .45) {
      const half = 30 / tune.bpm; play(ctx, gain, tune, bar, step, at + (step % 2 ? half * .14 : 0), half, round); at += half;
      /* another place, another tune: it changes at the end of a bar */
      if (++step > 7) { step = 0; if (++bar > 7) { bar = 0; round++; } const T = pick(); if (T !== tune) { tune = T; bar = 0; round = 0; at += .25; } }
    }
  }
  const start = () => { if (!timer) timer = setInterval(tick, 130); tick(); };
  const ICON = off => `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="var(--pen)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M12 23V7L25 4V20"/><ellipse cx="8.500" cy="23.500" rx="4" ry="3.200" fill="${off ? '#cbbb9d' : 'var(--gold)'}"/><ellipse cx="21.500" cy="20.500" rx="4" ry="3.200" fill="${off ? '#cbbb9d' : 'var(--gold)'}"/>${off ? '<path d="M4 4L28 28"/>' : ''}</svg>`;
  const paint = () => document.querySelectorAll('[data-nhac]').forEach(b => { const o = !!get().off; b.innerHTML = ICON(o); b.setAttribute('aria-pressed', !o); b.setAttribute('aria-label', o ? 'Bật nhạc nền' : 'Tắt nhạc nền'); });
  const set = o => { put({...get(), ...o}); paint(); level(.15); start(); };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-nhac]')) { set({off: !get().off}); return; } start(); });
  document.addEventListener('visibilitychange', () => level(.05));
  /* the card in Rương đồ */
  const card = () => { const g = get(); return `<div class="card" id="nhc"><h2>Nhạc nền</h2><p>Mấy bài nho nhỏ viết riêng cho làng. Nhạc tự nhỏ lại lúc học và lúc đọc tiếng Trung.</p><div class="row"><button class="b ${g.off ? 'r' : 'o'}" data-nh="on">${g.off ? 'Bật nhạc' : 'Tắt nhạc'}</button>${['Nhỏ', 'Vừa', 'To'].map((t, i) => `<button class="b ${(g.vol ?? 1) === i ? 'r' : 'o'}" data-nh="v${i}" aria-pressed="${(g.vol ?? 1) === i}">${t}</button>`).join('')}</div><div class="row">${[['', 'Đổi theo nơi'], ...TUNES.map(x => [x.id, x.n])].map(([i, n]) => `<button class="b ${(g.bai || '') === i ? 'r' : 'o'}" data-nh="b${i}" aria-pressed="${(g.bai || '') === i}">${n}</button>`).join('')}</div></div>`; };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-nh]'); if (!b) return; const v = b.dataset.nh; if (v === 'on') set({off: !get().off}); else if (v[0] === 'v') set({vol: +v[1], off: false}); else set({bai: v.slice(1), off: false}); const c = document.querySelector('#nhc'); if (c) c.outerHTML = card(); });
  return {TUNES, play, pluck, card, paint, use(g, p) { get = g; put = p; paint(); }, at(p, l) { place = p; low = !!l; level(); }, hush(x) { hush = !!x; level(.2); }, duck(x) { duck = !!x; level(x ? .08 : .6); }, state: () => ({tune: tune && tune.id, wants: wants(), place, low, hush, gain: gain && gain.gain.value})};
})();
