/* Every sound is made here from oscillators and noise: no recordings, nothing to download or credit.
   Browsers keep audio asleep until the first real tap, so each tap, click or key also wakes it.
   While Chinese is being read aloud everything else drops to a whisper. */
window.snd = (() => {
  let ac = null, out = null, sea = null, seaGain = null, noiseBuf = null, state = {get: () => false, set() {}}, level = 0, unduck = 0, gullTimer = 0;
  const off = () => !!state.get();

  /* ---- building blocks: c = context, o = where the sound goes, t = start time ---- */
  const env = (c, o, t, peak, dur, attack = .006) => { const g = c.createGain(); g.gain.value = .0001; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(o); return g; };
  function tone(c, o, t, {f, to, type = 'sine', dur = .2, v = .2, attack}) {
    const s = c.createOscillator(); s.type = type; s.frequency.setValueAtTime(f, t); if (to) s.frequency.exponentialRampToValueAtTime(to, t + dur * .8);
    s.connect(env(c, o, t, v, dur, attack)); s.start(t); s.stop(t + dur + .02);
  }
  function hiss(c, o, t, {type = 'bandpass', f, to, q = .8, dur = .3, v = .2, attack = .02}) {
    const s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = noise(c); s.loop = true; b.type = type; b.Q.value = q; b.frequency.value = f;
    b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur * .85);
    s.connect(b).connect(env(c, o, t, v, dur, attack)); s.start(t, Math.random()); s.stop(t + dur + .02);
  }
  function noise(c) {
    if (noiseBuf && noiseBuf.sampleRate === c.sampleRate) return noiseBuf;
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf = b;
  }
  /* a bamboo-marimba note */
  const bar = (c, o, t, f, v = .22) => { tone(c, o, t, {f, dur: .5, v}); tone(c, o, t, {f: f * 3.93, dur: .11, v: v * .28}); };
  /* a voice: buzzing source through a moving mouth */
  function voice(c, o, t, notes, mouth, dur, v, type = 'sawtooth') {
    const s = c.createOscillator(), b = c.createBiquadFilter(), g = c.createGain(); s.type = type; b.type = 'bandpass'; b.Q.value = 2.4;
    const run = (p, list) => list.forEach(([at, x], i) => i ? p.linearRampToValueAtTime(x, t + at * dur) : p.setValueAtTime(x, t));
    run(s.frequency, notes); run(b.frequency, mouth); run(g.gain, [[0, .0001], [.15, v], [.7, v * .8], [1, .0001]]);
    g.gain.value = .0001; s.connect(b).connect(g).connect(o); s.start(t); s.stop(t + dur + .02);
  }
  const PENTA = [523, 587, 659, 784, 880, 1047];

  const SOUND = {
    tap: (c, o, t) => { tone(c, o, t, {f: 520, to: 300, dur: .07, v: .26}); hiss(c, o, t, {f: 1900, dur: .03, v: .12, attack: .002}); },       // knuckle on wood
    drop: (c, o, t) => tone(c, o, t, {f: 420 + Math.random() * 160, to: 1250, dur: .11, v: .2}),                                               // water drop
    page: (c, o, t) => { hiss(c, o, t, {type: 'highpass', f: 1500, to: 4200, dur: .2, v: .11, attack: .05}); hiss(c, o, t + .13, {type: 'highpass', f: 3200, dur: .1, v: .08}); },
    cast: (c, o, t) => { hiss(c, o, t, {f: 500, to: 2300, dur: .32, v: .2, attack: .12}); SOUND.plop(c, o, t + .44); },
    plop: (c, o, t) => { tone(c, o, t, {f: 300, to: 110, dur: .13, v: .34}); tone(c, o, t + .07, {f: 380, to: 950, dur: .1, v: .15}); },
    bite: (c, o, t) => { tone(c, o, t, {f: 230, to: 520, dur: .08, v: .3}); tone(c, o, t + .1, {f: 260, to: 640, dur: .09, v: .26}); },
    join: (c, o, t) => { bar(c, o, t, 784, .17); bar(c, o, t + .07, 1175, .15); },                                                             // the radical clicks into place
    reel: (c, o, t) => { for (let i = 0; i < 8; i++) hiss(c, o, t + i * .035, {f: 2600 + i * 120, q: 5, dur: .025, v: .22, attack: .002}); },
    splash: (c, o, t) => { hiss(c, o, t, {type: 'lowpass', f: 3400, to: 500, dur: .42, v: .27, attack: .01}); for (let i = 0; i < 4; i++) tone(c, o, t + .1 + i * .06, {f: 600 + Math.random() * 500, to: 1500, dur: .07, v: .06}); },
    land: (c, o, t) => { tone(c, o, t, {f: 190, to: 90, dur: .16, v: .4}); hiss(c, o, t, {f: 700, dur: .05, v: .16, attack: .002}); },
    coin: (c, o, t) => { bar(c, o, t, 1319, .16); bar(c, o, t + .07, 1760, .18); },
    build: (c, o, t) => { for (let i = 0; i < 3; i++) tone(c, o, t + i * .16, {f: 220, to: 120, dur: .1, v: .35}); [659, 784, 988, 1319].forEach((f, i) => bar(c, o, t + .5 + i * .09, f, .2)); },
    good: (c, o, t) => { bar(c, o, t, 659); bar(c, o, t + .1, 784); bar(c, o, t + .2, 1047, .2); },
    soft: (c, o, t) => { bar(c, o, t, 440, .15); bar(c, o, t + .16, 392, .13); },                                                              // not this time: two low notes, no buzzer
    swim: (c, o, t) => { hiss(c, o, t, {type: 'lowpass', f: 500, to: 1400, dur: .3, v: .28, attack: .1}); for (let i = 0; i < 3; i++) tone(c, o, t + .1 + i * .08, {f: 500 + i * 130, to: 1000 + i * 200, dur: .06, v: .08}); },
    brush: (c, o, t) => hiss(c, o, t, {f: 2300, to: 1300, q: .6, dur: .15, v: .22, attack: .03}),
    sand: (c, o, t) => hiss(c, o, t, {f: 1100, to: 650, q: .5, dur: .19, v: .32, attack: .03}),
    stray: (c, o, t) => tone(c, o, t, {f: 210, to: 170, dur: .1, v: .15}),
    wave: (c, o, t) => { hiss(c, o, t, {type: 'lowpass', f: 420, to: 1700, dur: .75, v: .5, attack: .38}); hiss(c, o, t + .5, {type: 'highpass', f: 2600, dur: .6, v: .05, attack: .15}); },
    done: (c, o, t) => [0, 2, 3, 5, 4].forEach((n, i) => bar(c, o, t + i * .13, PENTA[n], .18)),
    meow: (c, o, t) => { const k = .92 + Math.random() * .2; voice(c, o, t, [[0, 430 * k], [.3, 700 * k], [.6, 640 * k], [1, 400 * k]], [[0, 800], [.35, 1900], [1, 750]], .55, .34); },
    gull: (c, o, t) => { for (let i = 0; i < 3; i++) voice(c, o, t + i * .3, [[0, 1150], [.25, 1650 - i * 90], [1, 950]], [[0, 1700], [.3, 2500], [1, 1500]], .25, .2 - i * .04); },
    hello: (c, o, t, k) => { const f = {na: 560, vu: 440, tu: 330, hai: 240, ong: 165, den: 145, van: 230, bach: 160, phong: 215, hanh: 400}[k] || 300; voice(c, o, t, [[0, f], [.5, f * 1.22], [1, f * 1.05]], [[0, 500], [.5, 900], [1, 600]], .2, .36, 'triangle'); },
    drum: (c, o, t) => { tone(c, o, t, {f: 150, to: 58, dur: .34, v: .5}); hiss(c, o, t, {f: 420, dur: .05, v: .16, attack: .002}); },              // the dojo drum, one beat a stroke
    radio: (c, o, t) => { hiss(c, o, t, {f: 1700, q: 1.2, dur: .26, v: .24}); tone(c, o, t + .2, {f: 980, dur: .09, v: .07}); },
    thunder: (c, o, t) => { hiss(c, o, t, {type: 'lowpass', f: 380, to: 70, dur: 1.9, v: .5, attack: .06}); hiss(c, o, t + .3, {type: 'lowpass', f: 160, dur: 1.5, v: .4, attack: .2}); }
  };

  /* Android can leave the audio asleep after a call, a locked screen or another app: the clock says "running" but stands
     still, or never wakes again. Every tap looks at the clock; if it has not moved, everything is built anew. */
  let seenAt = 0, seenClock = 0, asked = 0;
  function stuck() {
    const now = performance.now(), c = ac.currentTime;
    if (ac.state === 'running') { asked = 0; if (c !== seenClock) { seenClock = c; seenAt = now; return false; } return now - seenAt > 1200 && !document.hidden; }
    seenClock = -1; seenAt = now; if (!asked) asked = now; return now - asked > 1500;
  }
  function rebuild() { try { ac.close().catch(() => {}); } catch (e) {} ac = out = sea = seaGain = null; seenClock = -1; asked = 0; seenAt = performance.now(); }
  function wake() {
    if (off()) return;
    try {
      if (ac && (ac.state === 'closed' || stuck())) rebuild();
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        out = ac.createGain(); out.gain.value = .75; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -14; out.connect(lim).connect(ac.destination);
      }
      if (ac.state !== 'running' && !document.hidden) ac.resume().then(surf, () => {}); else surf();
    } catch (e) { ac = null; }
  }
  function play(name, arg) {
    if (off() || document.hidden) return; if (!ac) wake(); if (!ac) return;
    try { SOUND[name](ac, out, ac.currentTime + .005, arg); } catch (e) {}
  }
  /* the sea itself: slow swells under everything, louder when afloat */
  function surf() {
    if (!ac || ac.state !== 'running') return;
    if (!sea && level) {
      sea = ac.createBufferSource(); sea.buffer = noise(ac); sea.loop = true; const f = ac.createBiquadFilter(), swell = ac.createGain(), lfo = ac.createOscillator(), depth = ac.createGain();
      f.type = 'lowpass'; f.frequency.value = 620; swell.gain.value = .6; lfo.frequency.value = .13; depth.gain.value = .38; lfo.connect(depth).connect(swell.gain); seaGain = ac.createGain(); seaGain.gain.value = 0;
      sea.connect(f).connect(swell).connect(seaGain).connect(out); sea.start(0, 0); lfo.start();
      /* the hiss of foam running up the sand: phone speakers cannot play the low part, this is what one hears there */
      const foam = ac.createBufferSource(), b = ac.createBiquadFilter(), wash = ac.createGain(), slow = ac.createOscillator(), far = ac.createGain(); foam.buffer = noise(ac); foam.loop = true; foam.playbackRate.value = .83;
      b.type = 'bandpass'; b.frequency.value = 1500; b.Q.value = .45; wash.gain.value = .34; slow.frequency.value = .13; far.gain.value = .3; slow.connect(far).connect(wash.gain); foam.connect(b).connect(wash).connect(seaGain); foam.start(0, .7); slow.start(ac.currentTime + .9);
    }
    if (seaGain) seaGain.gain.setTargetAtTime(off() ? 0 : level, ac.currentTime, .6);
  }
  const gulls = () => { clearTimeout(gullTimer); gullTimer = setTimeout(() => { if (level >= .1 && !document.body.classList.contains('talking')) play('gull'); gulls(); }, 9000 + Math.random() * 14000); };
  const LEVEL = {sea: .42, port: .32, beach: .3, '': .06};                      // '' = the sea heard from indoors
  let named = ''; const at = () => named;
  const scene = name => { named = name; level = LEVEL[name] || 0; surf(); if (level) gulls(); else clearTimeout(gullTimer); };
  function duck(on) { clearTimeout(unduck); if (window.nhac) window.nhac.duck(on); if (ac) out.gain.setTargetAtTime(on ? .14 : .75, ac.currentTime, on ? .12 : .25); if (on) unduck = setTimeout(() => duck(false), 7000); }

  const ICON = m => `<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="var(--pen)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12H10L18 5V27L10 20H4Z" fill="${m ? '#cbbb9d' : 'var(--gold)'}"/><path d="${m ? 'M22 12L29 20M29 12L22 20' : 'M22 11Q25 16 22 21M26 7Q32 16 26 25'}"/></svg>`;
  const paint = root => (root || document).querySelectorAll('[data-snd]').forEach(b => { const m = off(); b.setAttribute('aria-pressed', !m); b.setAttribute('aria-label', m ? 'Bật âm thanh' : 'Tắt âm thanh'); b.innerHTML = b.dataset.snd === 'text' ? (m ? 'Bật âm thanh' : 'Tắt âm thanh') : ICON(m); });
  const button = '<button class="sndb" data-snd></button>';
  new MutationObserver(l => { for (const m of l) for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches('[data-snd]') || n.querySelector('[data-snd]'))) { paint(n.parentNode || document); return; } }).observe(document.documentElement, {childList: true, subtree: true});

  addEventListener('click', e => {
    const s = e.target.closest && e.target.closest('[data-snd]');
    if (s) { state.set(!off()); if (off()) surf(); else { wake(); play('good'); } paint(); return; }
    wake();
    const b = e.target.closest && e.target.closest('button,summary,a[href],.fig'); if (!b || b.disabled) return;
    if (b.classList.contains('fig')) { b.dataset.k === 'muc' ? play('meow') : play('hello', b.dataset.k); return; }
    if (!b.classList.contains('fish')) play(b.closest('#sea') && !b.closest('.tale,.sheet') ? 'drop' : 'tap');
  }, true);
  for (const n of ['pointerup', 'touchend', 'keydown']) addEventListener(n, wake, {capture: true, passive: true});
  addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend().catch(() => {}); else { seenClock = -1; seenAt = performance.now(); asked = 0; if (!off()) ac.resume().then(surf, () => {}); } });
  const live = () => !!ac && ac.state === 'running' && !off(), bus = () => { if (!off() && (!ac || ac.state !== 'running')) wake(); return ac && !off() ? {ac, to: out} : null; };
  return {play, scene, at, duck, live, bus, button, paint, use(s) { state = s; paint(); }, names: Object.keys(SOUND), recipe: SOUND, state: () => ac && ac.state};
})();
