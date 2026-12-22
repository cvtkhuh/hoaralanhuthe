/* Small touches shared by the whole tool: every press squashes the button and
   throws a few drops of ink (or sea water inside the game). Purely decorative:
   nothing here delays a click, and it stays still when the device asks for less motion. */
window.fx = (() => {
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const add = (cls, x, y, color) => { const d = document.createElement('i'); d.className = 'fx ' + cls; d.style.left = x + 'px'; d.style.top = y + 'px'; if (color) d.style.background = color; document.body.append(d); return d; };
  const run = (d, frames, duration, easing) => { const a = d.animate(frames, {duration, easing, fill: 'both'}); a.onfinish = a.oncancel = () => d.remove(); };
  function ring(x, y, size = 1, color = 'var(--cloud)') {
    if (calm()) return;
    const d = add('ring', x, y); d.style.borderColor = color;
    run(d, [{transform: 'scale(.15)', opacity: 1}, {transform: `scale(${size})`, opacity: 0}], 480, 'ease-out');
  }
  /* brush dots thrown outwards from the finger */
  function burst(x, y, colors, n = 7) {
    if (calm()) return;
    const turn = Math.random() * 6;
    for (let i = 0; i < n; i++) {
      const a = turn + i * 6.283 / n, r = 20 + Math.random() * 20, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      run(add('dot', x, y, colors[i % colors.length]), [{transform: `translate(0,0) rotate(${a}rad) scale(1.2,.8)`, opacity: 1}, {transform: `translate(${dx}px,${dy}px) rotate(${a}rad) scale(.9,.35)`, opacity: 1, offset: .65}, {transform: `translate(${dx * 1.15}px,${dy * 1.15}px) rotate(${a}rad) scale(0)`, opacity: 0}], 380 + Math.random() * 120, 'ease-out');
    }
  }
  /* drops that jump out of the water and fall back */
  function splash(x, y, size = 1) {
    if (calm()) return;
    ring(x, y, 1.5 * size);
    for (let i = 0; i < 9; i++) {
      const dx = (i - 4) * 8 * size + Math.random() * 6, h = (26 + Math.random() * 34) * size;
      run(add('dot', x, y, i % 3 ? 'var(--cloud)' : '#8fd3dc'), [{transform: 'translate(0,0) scale(1)', easing: 'ease-out'}, {transform: `translate(${dx * .6}px,${-h}px) scale(1.1)`, easing: 'ease-in', offset: .45}, {transform: `translate(${dx}px,10px) scale(.5)`}], 480 + Math.random() * 140, 'linear');
    }
  }
  const CAN = 'button,summary,a[href],.fig';
  const INK = ['var(--roof)', 'var(--pen)', 'var(--gold)'], WATER = ['var(--cloud)', '#8fd3dc', 'var(--gold)'];
  function press(b, x, y) {
    if (b.disabled || calm()) return;
    const fig = b.classList.contains('fig');
    b.animate(fig ? [{translate: '0 0'}, {translate: '0 -14px'}, {translate: '0 0'}, {translate: '0 -4px'}, {translate: '0 0'}] : [{scale: 1}, {scale: .92}, {scale: 1.04}, {scale: 1}], {duration: fig ? 420 : 240, easing: 'ease-out'});
    const wet = b.closest('#sea,.port,.chart') && !b.closest('.tale,.sheet');
    burst(x, y, wet ? WATER : INK, fig ? 5 : 7);
    if (wet) ring(x, y, 1.1);
  }
  addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest(CAN);
    if (b) press(b, e.clientX, e.clientY);
  }, {passive: true, capture: true});
  addEventListener('click', e => {                 // keyboard "presses" have no pointer
    const b = e.detail === 0 && e.isTrusted && e.target.closest && e.target.closest(CAN);
    if (b) { const r = b.getBoundingClientRect(); press(b, r.left + r.width / 2, r.top + r.height / 2); }
  }, true);
  return {calm, ring, burst, splash};
})();
