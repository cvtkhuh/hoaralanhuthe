/* Ra khơi: fishing game over the radical lessons.
   Radical = bait, the rest of the character = fish. Grades go through the same
   review schedule as the plain lessons (api.matGrade); the rest is a story without an end:
   no score, no money, no race. Texts live in d/story.json, panels in tale.js. */
window.makeSea = api => {
  const {S, save, M, stroke, esc, explain, radOf, matGrade, matDue, nextRad, rid, rivals, blank, clash, mix, speak, go, gloss, charView, SAME, AMB} = api;
  const $ = s => document.querySelector(s);
  const G = () => { api.tidy(); return S.game; };                       // coins and trips are kept per device (see sync.js)
  const T = api.story;
  const ymd = () => +api.today().replace(/-/g, '');
  const calm = () => window.fx.calm();
  // boats arrive with the story, on the day of that radical
  const BOATS = [['Thuyền thúng', ''], ['Xuồng gỗ', '木木'], ['Ghe buồm đỏ', '纟糸'], ['Tàu mắt thần', '车车'], ['Tàu treo đèn', '马马'], ['Xuồng mèo', '-'], ['Thuyền hoa', '-'], ['Tàu mây', '-']];
  const mine = i => !BOATS[i][1] || !!S.mat.rad[BOATS[i][1]] || S.game.own.includes(i);
  const SKIN = [['#f7f0d8', '#d8c79d'], ['#f9beab', '#e08c79'], ['#d3f0e3', '#8fcabf'], ['var(--gold)', '#d5a347']];   // light bodies: characters must stay readable
  const LIMIT = 18;

  /* ---- drawing: picture-book look, brown ink line, flat colour with one flat shadow ---- */
  const O = 'stroke="var(--pen)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"', L = 'fill="none" stroke="var(--pen)" stroke-width="1.5" stroke-linecap="round"';
  const man = (x, y) => `<g transform="translate(${x},${y})"><g class="man"><g class="rod"><path d="M24 24L85-46" fill="none" stroke="var(--pen)" stroke-width="5" stroke-linecap="round"/><path d="M24 24L84-45" fill="none" stroke="#a9693a" stroke-width="2" stroke-linecap="round"/><circle class="tip" cx="85" cy="-46" r="1.500" fill="var(--pen)"/></g>
    <path d="M-20 46Q-24 18-10 11Q2 7 13 12Q23 20 20 46Z" fill="${window.dress.shirt() || '#f4edd3'}" ${O}/><path d="M-20 46Q-23 24-14 15Q-10 32-4 46Z" fill="#cfd8c4"/><path d="M2 18Q4 30 3 44M-13 28Q-9 34-10 42" ${L}/>
    <path d="M9 17Q20 30 32 20L36 25Q24 41 6 32Z" fill="${window.dress.shirt() || '#f4edd3'}" ${O}/><circle cx="34" cy="20" r="4.6" fill="#f0b994" ${O}/>
    <path d="M-12 9Q0 20 13 10L15 16Q2 26-13 17Z" fill="var(--roof)" ${O}/><path class="flap" d="M-10 17L-17 30L-9 28L-6 20Z" fill="var(--roof)" ${O}/>
    <path d="M-13-8Q-14 11 1 13Q15 12 14-8Z" fill="#f7c9a6" ${O}/>${window.hero.me === 'm' ? `<path d="M-14-9Q-19 0-15 7Q-10 6-9-1Q-6-3-5-8Z" fill="#4a342c" ${O}/>` : `<path d="M-14-9Q-23 6-17 20Q-8 22-4 15Q-9 4-5-8Z" fill="#4a342c" ${O}/><path d="M-15 17Q-9 22-14 26Q-8 31-13 37Q-19 33-17 28Q-21 23-15 17Z" fill="#4a342c" ${O}/>`}<g class="blink"><circle cx="3" cy="3" r="1.5" fill="var(--pen)"/><circle cx="10" cy="3" r="1.5" fill="var(--pen)"/></g><path d="M5 8Q7.500 10 9.500 7.500" ${L}/><circle cx="-1" cy="7" r="2.400" fill="#ee9a86"/>
    ${window.dress.has('hai', 'mu') ? `<g transform="translate(1,3) scale(.7)"><path d="M-21 0Q-26-34 0-36Q26-34 21 0Q16-14 0-14Q-16-14-21 0Z" fill="#4a342c" ${O}/>${window.dress.only('hai', 'mu')}</g>` : `<path d="M-28-5Q-12-18 1-31Q14-18 30-6Q2 4-28-5Z" fill="#f3dc9c" ${O}/><path d="M-28-5Q-12-18 1-31Q-4-14-6-1.500Q-18-2-28-5Z" fill="#d2b06a"/><path d="M-18-9Q2-3 21-10M-10-17Q2-13 13-18" ${L}/><path d="M-28-5Q-12-18 1-31Q14-18 30-6Q2 4-28-5Z" fill="none" ${O}/>`}</g></g>`;
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="var(--panel)" ${O}/><circle cx="${x + 2}" cy="${y}" r="4.500" fill="var(--pen)"/>`;
  const HULL = [
    `<path d="M49 128Q52 172 120 175Q188 172 191 127Q120 142 49 128Z" fill="#c08a4c" ${O}/><path d="M49 128Q52 172 120 175Q92 160 88 136Z" fill="#94622f"/><path d="M55 146Q120 163 186 145M63 160Q120 173 177 159M78 138L92 171M108 141L114 174M138 140L134 173M164 136L154 170" ${L}/><path d="M49 128Q120 142 191 127Q186 119 172 118Q178 126 120 129Q66 127 68 118Q53 120 49 128Z" fill="#e0b273" ${O}/>`,
    `<path d="M18 122Q120 146 226 114Q208 170 170 173H72Q36 169 18 122Z" fill="var(--wood)" ${O}/><path d="M18 122Q36 169 72 173H110Q62 160 46 129Z" fill="var(--woodd)"/><path d="M28 140Q120 161 216 133M44 156Q120 172 202 150M92 134V172M150 133L146 172" ${L}/>`,
    `<path d="M70 128V6" stroke="var(--pen)" stroke-width="6" stroke-linecap="round"/><path d="M75 10Q146 48 110 114L75 120Z" fill="var(--roof)" ${O}/><path d="M66 12Q28 60 38 118L66 121Z" fill="var(--roofd)" ${O}/><path d="M75 44Q106 46 122 58M75 78Q100 78 122 84M64 46L44 58M65 82L37 88" ${L}/><path d="M12 118Q120 144 234 108Q214 171 172 174H70Q34 170 12 118Z" fill="var(--wood)" ${O}/><path d="M22 140Q120 163 222 134Q206 172 172 174H70Q40 171 22 140Z" fill="var(--trim)" ${O}/><path d="M22 140Q40 171 70 174H104Q58 164 44 146Z" fill="var(--trimd)"/>`,
    `<path d="M40 72H94V128H40Z" fill="#f4edd3" ${O}/><path d="M40 72H54V128H40Z" fill="#cfd8c4"/><path d="M32 63H102V75H32Z" fill="var(--roof)" ${O}/><path d="M58 86H70V102H58ZM76 86H88V102H76Z" fill="var(--trim)" ${O}/><path d="M46 62V30M46 32L66 40L46 47" fill="var(--roof)" ${O}/><path d="M8 114Q120 140 242 98Q222 174 176 177H64Q26 171 8 114Z" fill="var(--sea1)" ${O}/><path d="M20 144Q120 168 228 136Q208 177 176 177H64Q36 173 20 144Z" fill="var(--roof)" ${O}/><path d="M20 144Q36 173 64 177H100Q54 166 42 150Z" fill="var(--roofd)"/><path d="M14 128Q120 152 236 116" ${L}/>${eye(204, 124)}`,
    `<path d="M26 24Q110 2 196 42" ${L}/>${[[46, 17], [80, 14], [114, 17], [148, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y + 7}" r="8" fill="var(--gold)" ${O}/>`).join('')}<path d="M26 22V122" stroke="var(--pen)" stroke-width="6" stroke-linecap="round"/><path d="M34 60H100V128H34Z" fill="#f4edd3" ${O}/><path d="M34 60H50V128H34Z" fill="#cfd8c4"/><path d="M44 38H88V58H44Z" fill="#f4edd3" ${O}/><path d="M38 32H94V42H38ZM26 54H108V65H26Z" fill="var(--trim)" ${O}/><path d="M56 76H70V93H56ZM78 76H92V93H78Z" fill="var(--gold)" ${O}/><path d="M4 110Q120 138 250 90Q228 176 178 179H60Q20 172 4 110Z" fill="#f4edd3" ${O}/><path d="M12 134Q120 162 240 120Q222 179 178 179H60Q28 174 12 134Z" fill="var(--roof)" ${O}/><path d="M12 134Q28 174 60 179H98Q48 168 34 142Z" fill="var(--roofd)"/>${eye(208, 118)}`,
    `<path d="M20 120Q120 146 240 104Q222 172 176 176H68Q34 172 20 120Z" fill="#f2a65a" ${O}/><path d="M20 120Q34 172 68 176H104Q56 164 42 128Z" fill="#d5863c"/><path d="M182 112L188 74L206 92H226L244 72L248 108Q252 142 216 144Q180 142 182 112Z" fill="#f2a65a" ${O}/><path d="M204 130Q216 118 230 130Q228 144 216 144Q204 143 204 130Z" fill="#fffaf0"/><circle cx="203" cy="112" r="3.500" fill="var(--pen)"/><circle cx="230" cy="112" r="3.500" fill="var(--pen)"/><path d="M212 122H222L217 127Z" fill="#ee9a86" ${O}/><path d="M184 120L170 116M184 126L170 128M248 120L258 115M248 126L258 127M208 92V102M216 92V104M224 92V102M80 138L88 168M106 142L112 170M132 142L136 170" ${L}/><path d="M24 122Q2 104 10 78Q14 66 24 72Q18 92 40 122Z" fill="#f2a65a" ${O}/>`,
    `<path d="M66 124V22" stroke="var(--pen)" stroke-width="6" stroke-linecap="round"/><path d="M70 24Q134 44 112 112L70 118Z" fill="#fffaf0" ${O}/><path d="M62 26Q28 62 36 114L62 118Z" fill="#f8b9a6" ${O}/>${[[88, 58, '#f8b9a6'], [96, 88, '#f3c14b'], [82, 104, '#d9548a']].map(([x, y, c]) => [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a / 57.3) * 6).toFixed(1)}" cy="${(y + Math.sin(a / 57.3) * 6).toFixed(1)}" r="4.500" fill="${c}" stroke="var(--pen)" stroke-width="1"/>`).join('') + `<circle cx="${x}" cy="${y}" r="3.500" fill="var(--gold)"/>`).join('')}<path d="M12 116Q120 142 238 104Q218 172 172 175H68Q32 170 12 116Z" fill="#f8b9a6" ${O}/><path d="M22 138Q120 160 226 128Q208 173 172 175H68Q40 171 22 138Z" fill="var(--hill)" ${O}/>${[24, 52, 80, 108, 136, 164, 192, 220].map((x, i) => [0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a / 57.3) * 6).toFixed(1)}" cy="${(126 - Math.abs(i - 3) * 1.4 + Math.sin(a / 57.3) * 6).toFixed(1)}" r="4.800" fill="${['#d9548a', '#fffaf0', 'var(--gold)'][i % 3]}" stroke="var(--pen)" stroke-width="1"/>`).join('') + `<circle cx="${x}" cy="${(126 - Math.abs(i - 3) * 1.4).toFixed(1)}" r="3.500" fill="var(--roof)"/>`).join('')}`,
    `<path d="M40 60Q44 34 72 40Q88 20 106 40Q122 44 112 62V126H40Z" fill="#fffaf0" ${O}/><path d="M56 72H72V90H56ZM82 72H98V90H82Z" fill="var(--sea0)" ${O}/><path d="M76 24V6M76 7L98 15L76 23" fill="var(--gold)" ${O}/><path d="M18 134Q-2 118 20 106Q30 92 48 104Q70 92 90 106Q116 94 138 106Q166 92 186 100Q214 84 232 100Q258 106 242 126Q236 150 206 158Q186 178 156 170Q130 184 104 172Q70 182 54 164Q24 160 18 134Z" fill="var(--cloud)" ${O}/><path d="M30 136Q48 148 66 138M96 146Q116 158 136 146M164 138Q184 150 204 136" ${L}/>${eye(206, 120)}<path d="M176 60l3 8 9 1-7 5 2 9-7-5-7 5 2-9-7-5 9-1zM214 44l2 6 6 .6-5 3.700 2 6-5-3.500-5 3.500 2-6-5-3.700 6-.6z" fill="var(--gold)" ${O}/>`];
  const boat = l => `<svg viewBox="0 0 260 186" aria-hidden="true">${man(l > 2 ? 138 : 128, l > 2 ? 78 : 86)}${HULL[l]}</svg>`;
  const cloud = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><g class="drift"><path d="M-14 66Q-2 58 4 58Q-8 42 14 40Q8 18 32 20Q34-6 62 0Q88-10 95 16Q120 8 122 32Q148 28 145 50Q160 52 158 60Q172 60 182 66Q80 72-14 66Z" fill="var(--cloud)" ${O}/><path d="M4 60Q18 44 36 56Q46 34 68 50Q88 32 102 50Q124 38 134 56Q148 52 158 62Q172 62 180 66Q80 71-12 66Z" fill="var(--cloudd)"/><path d="M34 34Q42 26 50 32M74 22Q84 14 92 24M104 40Q112 32 120 38M52 52Q56 46 64 48" ${L}/></g></g>`;
  const gull = (x, y, s) => `<path transform="translate(${x},${y}) scale(${s})" d="M-14-5Q-6-10 0 0Q7-10 15-6Q8-4 0 4Q-7-4-14-5Z" fill="var(--panel)" stroke="var(--pen)" stroke-width="1"/>`;
  const hut = (x, y, c) => `<path d="M${x} ${y}V${y - 18}H${x + 34}V${y}Z" fill="#d9c9a0" ${O}/><path d="M${x - 5} ${y - 17}L${x + 6} ${y - 31}H${x + 30}L${x + 39} ${y - 17}Z" fill="${c}" ${O}/><path class="sn" d="M${x - 1} ${y - 22}L${x + 6} ${y - 32}Q${x + 18} ${y - 35} ${x + 30} ${y - 32}L${x + 35} ${y - 22}q-4 5 -9 0q-4 6 -9 0q-4 5 -9 0q-4 5 -9 0Z" fill="#fff" ${O}/><path d="M${x + 12} ${y}V${y - 11}H${x + 20}V${y}" fill="var(--pen)"/>`;
  /* sky, sea floor and swell are still pictures in separate layers; what moves is a small layer of its own.
     --u is one unit of the 800-wide pictures, so the moving pieces keep their place at any size */
  const SKY = [[1.1, 300, 96, 0], [1, 246, 120, .22], [1.5, 104, 84, .4], [1.25, 78, 104, .62], [1.4, 100, 92, .83]];   // scale, height above the horizon, seconds to cross, head start
  const GULLS = [[1, 170, 34, .1], [.8, 140, 41, .45], [1.1, 205, 29, .75], [.65, 118, 47, .9]];
  const cross = (cls, w, up, sec, at, inner) => `<div class="${cls}" style="width:calc(${w}*var(--u));bottom:calc(${up}*var(--u));animation-duration:${sec}s;animation-delay:-${(sec * at).toFixed(1)}s">${inner}</div>`;
  const weed = (x, d, s) => `<svg class="weed" style="left:calc(50% + ${x - 400}*var(--u));animation-duration:${s}s" viewBox="0 0 80 126"><path d="${d}" fill="var(--trim)" ${O}/></svg>`;
  const scenery = `<div class="bg" aria-hidden="true"><div class="sky">${SKY.map(([s, up, sec, a]) => cross('cl', 200 * s, up, sec, a, `<svg viewBox="-16 -8 200 80">${cloud(0, 0, 1)}</svg>`)).join('')}
    <svg class="land" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice"><path d="M-10 402V352Q70 300 150 316Q226 330 330 402Z" fill="var(--far)" ${O}/><path d="M-10 402V372Q60 348 130 360Q190 368 236 402Z" fill="var(--hilld)" ${O}/><path d="M20 376Q30 366 42 374M70 368Q82 358 94 368M120 374Q130 366 142 376M170 388Q178 380 188 388" ${L}/>${hut(176, 400, 'var(--trim)')}${hut(228, 401, 'var(--roof)')}<path d="M282 402L290 330M300 402L306 342M290 332L276 400M306 344L318 400" stroke="var(--pen)" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M524 404Q532 372 556 360Q580 344 626 342Q690 336 730 352Q780 362 812 372V404Z" fill="var(--rock)" ${O}/><path d="M524 404Q532 372 556 360Q566 380 560 404ZM620 343Q606 372 616 404H590Q584 366 598 346ZM706 346Q694 376 704 404H668Q664 370 680 342Z" fill="var(--rockd)"/><path d="M640 352L634 396M656 360L654 390M742 360L738 398M770 368L768 396M576 362L572 392" ${L}/>
    <path d="M592 344L600 246H636L645 343Q618 348 592 344Z" fill="#f4edd3" ${O}/><path d="M597.500 276.500H638.700L641.800 310H594.800Z" fill="var(--roof)" ${O}/><path d="M592 344L600 246H611L608 346Z" fill="#8fa9ad" opacity=".55"/><path d="M594 236H642V247H594Z" fill="var(--roof)" ${O}/><path d="M604 236V218H632V236Z" fill="var(--gold)" ${O}/><path d="M600 219Q604 202 618 200Q632 202 636 219Z" fill="var(--roof)" ${O}/><path d="M618 200V190M612 256V266M626 256V266M596 326H643" ${L}/></svg>
    <i class="beam"></i>${GULLS.map(([s, up, sec, a]) => cross('mew', 40 * s, up, sec, a, `<svg viewBox="-17 -13 34 22">${gull(0, 0, 1)}</svg>`)).join('')}</div>
    <svg class="deep" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice"><rect y="-1400" width="800" height="2000" fill="var(--sea2)"/><path d="M0 250Q120 226 240 250T480 250T800 244V600H0Z" fill="var(--sea3)"/><path d="M0 420Q150 396 300 420T560 418T800 410V600H0Z" fill="var(--sea4)"/>
    <path d="M-10 604V540Q60 500 130 524Q190 540 240 566Q330 590 430 570Q520 548 580 520Q660 492 720 520Q770 530 812 516V604Z" fill="var(--rockd)" ${O}/><path d="M60 604Q70 556 104 516Q124 560 112 604ZM600 604Q604 548 640 506Q664 552 650 604Z" fill="var(--rockd)"/><path d="M40 560L36 590M150 550L146 588M690 530L686 580M740 544L738 584" ${L}/>
    <path d="M546 556Q528 532 536 508M546 556Q552 528 566 520M541 536Q528 530 524 520" stroke="var(--pen)" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M546 556Q528 532 536 508M546 556Q552 528 566 520M541 536Q528 530 524 520" stroke="#d9574f" stroke-width="6" stroke-linecap="round" fill="none"/>
    </svg>
    ${weed(172, 'M24 114Q0 58 24 0Q28 56 42 110ZM44 114Q40 68 68 34Q64 78 60 118Z', 5)}${weed(546, 'M20 116Q2 60 26 6Q34 62 38 110Z', 6.4)}
    <div class="shade"><svg viewBox="0 0 60 30"><path d="M2 15Q14 2 34 8Q42 11 46 14L58 4Q54 15 58 27L46 17Q36 27 22 26Q10 25 2 15Z" fill="var(--sea4)"/></svg></div><div class="shade b"><svg viewBox="0 0 60 30"><path d="M2 15Q14 2 34 8Q42 11 46 14L58 4Q54 15 58 27L46 17Q36 27 22 26Q10 25 2 15Z" fill="var(--sea4)"/></svg></div>
    ${[[12, 9, 0], [27, 6, 3], [46, 10, 5.5], [63, 7, 1.5], [78, 9, 4], [90, 6, 6.5]].map(([x, s, d]) => `<i class="bub" style="left:${x}%;width:${s}px;height:${s}px;animation-delay:-${d}s"></i>`).join('')}
    <svg class="swell back" viewBox="0 0 800 30" preserveAspectRatio="none"><path d="M0 12Q25 2 50 12T100 12T150 12T200 12T250 12T300 12T350 12T400 12T450 12T500 12T550 12T600 12T650 12T700 12T750 12T800 12V30H0Z" fill="var(--sea0)"/></svg><svg class="swell" viewBox="0 0 800 30" preserveAspectRatio="none"><path d="M0 12Q25 2 50 12T100 12T150 12T200 12T250 12T300 12T350 12T400 12T450 12T500 12T550 12T600 12T650 12T700 12T750 12T800 12V30H0Z" fill="var(--sea1)"/></svg>
    <svg class="foam" viewBox="0 0 800 40" preserveAspectRatio="xMidYMin slice"><path d="M30 10Q50 2 70 10M150 20Q172 12 190 20M250 8Q272 0 292 8M430 18Q450 10 470 18M560 9Q580 1 602 9M690 20Q712 12 732 20" fill="none" stroke="var(--cloud)" stroke-width="3" stroke-linecap="round"/></svg><div class="flakes"></div></div>`;
  /* a fish that carries strokes; red strokes = the bait already joined */
  const fishSvg = (skin, id, label) => `<svg viewBox="-3 0 226 124" role="img" aria-label="${esc(label || 'cá')}"><g class="tail"><path d="M174 62Q196 28 217 18Q207 60 217 106Q196 98 174 62Z" fill="${SKIN[skin][1]}" ${O}/><path d="M205 34L188 58M206 88L188 67" ${L}/></g><path d="M66 22Q104-6 142 26Z" fill="${SKIN[skin][1]}" ${O}/><path d="M92 20L96 10M112 20L118 11" ${L}/><path d="M4 65Q34 11 104 12Q160 15 191 62Q160 110 104 113Q36 114 4 65Z" fill="${SKIN[skin][0]}"/><path d="M10 74Q50 98 104 98Q152 96 190 62Q160 110 104 113Q42 114 10 74Z" fill="${SKIN[skin][1]}"/><path d="M4 65Q34 11 104 12Q160 15 191 62Q160 110 104 113Q36 114 4 65Z" fill="none" ${O}/><path d="M56 32Q66 60 54 92M8 70Q16 72 22 68" ${L}/><circle cx="34" cy="51" r="8" fill="#fffdf4" ${O}/><circle class="pupil" cx="33" cy="51" r="3.600" fill="var(--pen)"/><circle class="mouth" cx="7" cy="68" r="1" opacity="0"/><circle cx="38" cy="70" r="5" fill="#e8816f" opacity=".7"/><g id="${id}"></g></svg>`;
  let uid = 0;
  function ink(el, c, g, part, box) {            // part: 'rest' | 'all' | 'bait'
    const idx = ((M.ch[c] || {}).r || {})[g] || [];
    return stroke(c).then(d => {
      const p = d.strokes.map((s, i) => [s, idx.includes(i)]).filter(([, r]) => part === 'all' || (part === 'rest' ? !r : r));
      const body = `<g transform="${box || ''} translate(0,900) scale(1,-1)">${p.map(([s, r], i) => `<path style="--i:${i}" class="${r ? 'r' : ''}" d="${esc(s)}" fill="${r ? 'var(--red)' : '#2b1f1c'}"/>`).join('')}</g>`;
      if (el) el.innerHTML = body;
    }, () => { if (el) el.innerHTML = `<text x="${box ? 104 : 512}" y="${box ? 86 : 800}" text-anchor="middle" font-size="${box ? 72 : 900}">${esc(c)}</text>`; });
  }
  const BELLY = 'translate(62,16) scale(.088)';
  const fish = (c, g, part, i, attr) => { const id = 'fi' + (++uid); setTimeout(() => ink(document.getElementById(id), c, g, part, BELLY)); return `<button class="fish" style="--n:${i % 4}" data-c="${esc(c)}" ${attr || ''}>${fishSvg(i % 4, id, part === 'rest' ? 'Cá ' + (i + 1) : c)}</button>`; };

  const ring = n => window.snd.play(n), good = () => ring('good'), bad = () => ring('soft');

  /* ---- the story ---- */
  const tale = window.makeTale({esc, O, L, cloud, gull, hut, boat, fishSvg});
  const mount = () => { const d = document.createElement('div'); d.id = 'sea'; document.body.append(d); document.body.style.overflow = 'hidden'; return d; };
  const unmount = d => { d.remove(); window.snd.scene('port'); document.body.style.overflow = ''; };
  const reread = pages => { const d = mount(); tale.show(d, pages, () => unmount(d), true); };
  harbour.show = (pages, done, whole) => { const d = mount(); tale.show(d, pages, () => { unmount(d); done(); }, !whole && pages.length > 2); };
  harbour.intro = T && (() => reread(introPages('Về Rương đồ')));
  const introPages = last => { const p = []; for (let i = 0; i < T.intro.length; i += 2) p.push({title: i ? '' : 'Làng Cát Vàng', panels: T.intro.slice(i, i + 2)}); p[p.length - 1].button = last; return p; };
  /* the first visit: the story opens by itself and asks what to call the heroine.
     The name is kept only when the story closes, so progress arriving from another device still wins. */
  harbour.welcome = (done, elsewhere) => {
    const d = mount(), g = G(), I = T.intro; let shut = false;
    const ask = {title: 'Làng Cát Vàng', panels: I.slice(0, 1), button: 'Vào chuyện',
      extra: `<form class="leaf naming" id="nm"><svg viewBox="-34 -44 68 88" aria-hidden="true">${tale.head('hai')}</svg><div><label for="nmi">Bạn là nhân vật chính của chuyện này. Cả làng gọi bạn là gì?</label><input id="nmi" maxlength="${window.hero.MAX}" autocomplete="off" spellcheck="false" placeholder="${window.hero.OWN}"><p class="note">Để trống thì bạn tên ${window.hero.OWN}. Mọi lựa chọn đều đổi lại được ở Rương đồ.</p></div></form><div class="leaf who2">${tale.choose('me', 'Bạn là')}</div>`, foot: elsewhere ? '<p class="els"><button id="els">Đã chơi ở máy khác?</button></p>' : '',
      after: el => { choice(el, () => { el.querySelector('#nm svg').innerHTML = tale.head('hai'); }); el.querySelector('#nm').onsubmit = e => { e.preventDefault(); el.querySelector('#nx').click(); }; const b = el.querySelector('#els'); if (b) b.onclick = () => { close(); elsewhere(); }; },
      leave: el => window.hero.use(el.querySelector('#nmi').value)};
    /* the choice is only tried on here; it is kept together with the name when the story closes */
    const mine = {me: window.hero.me, love: window.hero.love}, choice = (el, then) => { el.querySelector('.who2').onclick = e => { const b = e.target.closest('[data-as]'); if (!b) return; mine[b.parentNode.dataset.kind] = b.dataset.as; window.hero.as(mine); for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); ring('page'); if (then) then(); }; };
    const pages = [ask]; for (let i = 1; i < I.length; i += 2) pages.push({foot: '', panels: I.slice(i, i + 2)}); pages[pages.length - 1].button = 'Về làng';
    const close = () => { if (shut) return; shut = true; unmount(d); window.hero.load(g); };
    tale.show(d, pages, () => { if (shut) return; const n = window.hero.name; if (!window.hero.own) { g.name = n; g.nameT = Date.now(); } if (mine.me === 'm') { g.me = 'm'; g.meT = Date.now(); } g.vg.yeu = 1; g.vg.intro = ymd(); save(); close(); done(); }, true);
    return close;
  };
  /* an ordinary day: something of this season first, else whichever was longest ago */
  function plainDay() {
    const g = G(), mo = +api.today().slice(5, 7), now = ymd(), all = Object.entries(T.days), seen = id => g.vg[id] || 0;
    const season = all.filter(([id, d]) => d.m && d.m.includes(mo) && now - seen(id) > 600);
    return (season.length && g.trips % 2 ? season : all.filter(([, d]) => !d.m)).sort((a, b) => seen(a[0]) - seen(b[0]))[0];
  }
  const leaf = (zh, py, vi, hot) => `<div class="leaf"><p class="note" style="margin:0">Chép vào sổ</p><p class="han">${[...zh].map(c => hot && hot.includes(c) ? `<span class="hot">${esc(c)}</span>` : esc(c)).join('')}</p>${py ? `<p>${esc(py)}</p>` : ''}<p class="mean">${esc(vi)}</p><button class="b o" id="say">Nghe</button></div>`;
  const sayBtn = zh => el => { const b = el.querySelector('#say'); if (b) b.onclick = () => { if (!speak(zh)) b.textContent = 'Máy này không đọc được tiếng Trung'; }; };
  const radPages = (r, e) => [{title: e.t, panels: e.a}, {panels: e.z, extra: leaf(...e.q, r.k), after: sayBtn(e.q[0]), button: 'Gấp sổ'}];

  /* ---- harbour ---- */
  function harbour() {
    window.snd.scene('port');
    const g = G(), due = matDue(), r = nextRad(), withNew = r && due.length <= LIMIT, t = api.today();
    if (!g.vg.intro) {
      const d = mount();
      tale.show(d, introPages('Ra bến'), () => { g.vg.intro = ymd(); save(); unmount(d); harbour(); }, true);
      if (!S.mat.rad[rid(M.rad[0])]) { $('#app').innerHTML = ''; return; }
    }
    const dueIn = x => x.k.filter(c => S.mat.c[c] && S.mat.c[c].due <= t).length;
    const next = withNew ? T.rad[rid(r)] : plainDay()[1], pages = M.rad.filter(x => S.mat.rad[rid(x)]).sort((a, b) => S.mat.rad[rid(a)] < S.mat.rad[rid(b)] ? 1 : -1);
    const past = Object.keys(g.vg).filter(id => T.days[id]).sort((a, b) => g.vg[b] - g.vg[a]);
    const what = [due.length ? `${Math.min(due.length, LIMIT)} chữ quen đang bơi quanh vịnh` : '', withNew ? `trang sổ về bộ ${r.g} (${r.m}) đang chờ` : ''].filter(Boolean).join(', và ');
    $('#app').innerHTML = `
    <div class="port"><div class="pan wide">${scenery}<div class="bt">${boat(g.boat)}</div></div>
      <div class="pan face"><svg viewBox="-34 -40 74 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-90" y="-60" width="200" height="140" fill="var(--air)"/>${cloud(-60, 2, .5)}${man(0, 0)}</svg></div>
      <div class="pan in"><h2>${esc(next.t)}</h2><p>${what ? esc(what[0].toUpperCase() + what.slice(1)) + '.' : 'Biển lặng, chưa có chữ nào quay về. Ra ngắm biển một vòng cũng được.'}</p>
      <button class="gobtn" id="sail">Ra khơi</button></div></div>
    <p class="note" style="margin-top:14px"><b>Cách câu chữ:</b> bộ thủ là mồi, con cá mang nửa còn lại. Ghép đúng gốc với đúng cá thì chữ trở về sổ. Cứ thong thả, biển không vội.</p>
    <p class="note">${api.syncLine()}</p>
    <div class="row"><button class="b o" id="book">Mở Sổ chữ</button><button class="b o" id="again">Xem lại mở đầu</button><button class="b o" data-snd="text"></button></div>
    <div class="sec"><h2>Cuốn sổ của ông</h2><p class="note">${pages.length ? `${pages.length} trang đã có chữ. Chữ mờ là chữ biển đang mượn lại, ra khơi sẽ gặp.` : 'Những trang giấy còn trắng. Chữ câu được sẽ chép vào đây.'}</p>
      ${pages.map(x => { const e = T.rad[rid(x)]; return `<details class="leafs"><summary><span class="han hot">${esc(x.g)}</span> ${esc(e.t)}</summary><div class="chips">${x.k.map(c => `<button data-c="${esc(c)}" class="${S.mat.c[c] && S.mat.c[c].due <= t ? 'dim' : ''}">${esc(c)}</button>`).join('')}</div><p class="han" style="font-size:20px;margin:6px 0 0">${esc(e.q[0])}</p><p class="note" style="margin:2px 0 8px">${esc(e.q[2])}</p><button class="b o" data-r="${esc(rid(x))}">Đọc lại ngày này</button></details>`; }).join('')}
      ${past.length ? `<details class="leafs"><summary>Những ngày thường</summary><div class="row" style="margin:8px 0">${past.map(id => `<button class="b o" data-d="${id}">${esc(T.days[id].t)}</button>`).join('')}</div></details>` : ''}</div>
    <div class="sec"><h2>Hải đồ</h2><p class="note">Phao kem là nơi đã ghé, phao đỏ là nơi sắp tới, số trên phao là chữ đang bơi về. Chạm để ghé nơi nào bạn thích.</p>
      <div class="chart" id="map">${M.rad.map((x, i) => { const n = dueIn(x); return `<button data-i="${i}" class="${S.mat.rad[rid(x)] ? 'ok' : x === r ? 'nx' : ''}"><b>${esc(x.g)}</b>${esc(x.m.split(/[,(]/)[0])}${n ? `<i>${n}</i>` : ''}</button>`; }).join('')}</div></div>
    <div class="sec"><h2>Thuyền ở bến</h2><p class="note">Chọn chiếc nào hôm nay cũng được. Thuyền khác sẽ đến khi câu chuyện tới, hoặc mua bằng xu.</p><div class="row"><button class="b o" data-shop>Xem thuyền bán bằng xu</button></div>
      <div class="yard" id="yard">${BOATS.map(([n], i) => mine(i) ? `<div>${boat(i)}<b>${n}</b><button class="b ${g.boat === i ? '' : 'o'}" data-i="${i}" ${g.boat === i ? 'disabled' : ''}>${g.boat === i ? 'Đang đi' : 'Đi chiếc này'}</button></div>` : '').join('')}</div></div>`;
    $('#sail').onclick = () => trip(due.slice(0, LIMIT), withNew ? r : null, true);
    $('#book').onclick = () => go('so');
    $('#again').onclick = () => reread(introPages('Về bến'));
    $('#map').onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = M.rad[b.dataset.i]; trip([], x, !S.mat.rad[rid(x)]); };
    $('#app').querySelectorAll('.leafs').forEach(d => d.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.c) charView(b.dataset.c);
      else if (b.dataset.r) reread(radPages(M.rad.find(x => rid(x) === b.dataset.r), T.rad[b.dataset.r]));
      else { const d = T.days[b.dataset.d]; reread([{title: d.t, panels: [...d.a, ...d.z], button: 'Gấp sổ'}]); }
    });
    $('#yard').onclick = e => { const b = e.target.closest('button'); if (!b) return; g.boat = +b.dataset.i; g.boatT = Date.now(); save(); const y = scrollY; harbour(); scrollTo(0, y); };
  }

  /* ---- a trip ---- */
  const ASK = {ong: 'Ông nhớ có chữ', na: 'Na hỏi chữ', vu: 'Lâm Vũ nhắc chữ', tu: 'Bà Tư tìm chữ', den: 'Chú Đèn nhắc chữ'};
  function trip(due, rad, full) {
    const g = G(), left = full && g.at && g.at.khoi, back = left && left.d === api.today() && left.q.length ? left : null;
    if (back) { rad = M.rad.find(r => rid(r) === back.r) || null; due = []; }
    const learn = back ? back.learn : rad && !S.mat.rad[rid(rad)], caught = back ? [...back.caught] : [], missed = new Set(back ? back.missed : []), seen = new Set(back ? back.seen : []);
    const plain = full && !learn ? plainDay() : null, ep = learn ? T.rad[rid(rad)] : plain && plain[1];
    const folk = [...new Set((ep ? [...ep.a, ...ep.z] : []).flatMap(p => p[1].split(' ')).filter(k => ASK[k]))]; if (!folk.length) folk.push('ong');
    let done = back ? back.done : 0, keys = [], open = true;
    const q = [];
    for (const c of due) {                        // known fish: rotate the three ways of recalling
      const n = (S.mat.c[c] || {n: 0}).n, x = M.ch[c], rg = radOf(c);
      let t = ['net', 'cast', 'bait'][n % 3];
      if (!rg) t = 'net'; else if (t === 'bait' && !(x.s === rg && /[gs]/.test(x.t))) t = 'cast';
      q.push({t, c, g: rg, grade: true});
    }
    const maiden = full && learn && !g.trips && !Object.keys(S.mat.rad).length, kin = rad ? maiden ? rad.k.slice(0, Math.min(4, Math.ceil(rad.k.length / 2))) : rad.k : [];
    if (full) for (const r of M.rad.filter(r => S.mat.rad[rid(r)])) for (const c of r.k) if (!S.mat.c[c] && q.filter(x => x.late).length < 4 && !q.some(x => x.c === c)) q.push({t: 'cast', c, g: r.g, first: true, late: true});
    if (rad) {
      if (learn) {
        q.push({t: 'isle'});
        for (let i = 0; i < kin.length; i += maiden ? 2 : 3) {
          const part = kin.slice(i, i + (maiden ? 2 : 3));
          part.forEach(c => q.push({t: 'guess', c, g: rad.g}));
          mix(part).forEach(c => q.push({t: 'cast', c, g: rad.g, first: true}));
        }
        q.push({t: 'mark'});
      } else mix(rad.k).forEach((c, i) => q.push({t: i % 2 ? 'net' : 'cast', c, g: rad.g}));
    }
    if (back) q.splice(0, q.length, ...back.q);
    const total = back ? back.total : Math.max(1, q.filter(x => x.c).length + (full ? 1 : 0));
    const big = full && !maiden ? M.conf[g.trips % M.conf.length] : null;

    const sea = mount();
    sea.innerHTML = `${scenery}<div class="top"><button class="tov" data-vil></button><button id="out" class="up1" aria-label="Về bến"><span>Về bến</span></button><div class="pg" aria-hidden="true"><i style="left:0"></i></div>${window.snd.button}<button class="sndb hlp" data-help aria-label="Hướng dẫn và giải thích">?</button></div><div class="dusk"></div><div class="boat">${boat(g.boat)}</div><svg class="line"><path d=""/></svg><div id="play"></div>`;
    const at = s => sea.querySelector(s), play = at('#play');
    const close = () => { if (!open) return; open = false; removeEventListener('keydown', onKey); removeEventListener('resize', rope); unmount(sea); go('khoi'); };
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (/^[1-4]$/.test(e.key) && keys[e.key - 1]) { keys[e.key - 1].click(); return; }
      if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') { const n = at('#nx'); if (n) n.click(); }
    }
    addEventListener('keydown', onKey);
    at('#out').onclick = close;
    // the sun crosses the sky as the day goes by
    const bar = () => { const d = Math.min(1, done / total); at('.pg i').style.left = d * 100 + '%'; at('.dusk').style.opacity = d * d * .75; sea.style.setProperty('--dusk', d); };
    const tip = () => { const b = at('.tip').getBoundingClientRect(); return [b.left + 1, b.top + 1]; };
    /* the line is redrawn every frame from the tip of the rod to whatever it holds */
    let hold = null, busy = false, fast = false;
    const running = new Set();
    const water = () => innerHeight * .4;
    const mid = (el, dy = .5) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height * dy]; };
    function rope() {
      const [a, b] = tip(), h = at('.hook'), t = performance.now(), [x, y] = hold ? hold() : [a + (calm() ? 0 : Math.sin(t / 700) * 7), b + 36], slack = hold && !busy ? 5 + 4 * Math.sin(t / 900) : 0;
      if (h && !h.dataset.free) h.style.left = a + 'px';
      at('.line path').setAttribute('d', `M${a} ${b}Q${(a + x) / 2 - slack} ${(b + y) / 2} ${x} ${y}`);
    }
    const loop = () => { if (!open) return; if (!at('.tale')) rope(); if (!calm()) requestAnimationFrame(loop); };
    addEventListener('resize', rope);
    const idle = () => { hold = null; rope(); };
    /* every movement can be cut short: a tap while the fish is coming up jumps to the result */
    function move(el, frames, duration, easing) {
      if (calm() || !el) return Promise.resolve();
      const a = el.animate(frames, {duration, easing: easing || 'ease-in-out', fill: 'forwards'}), end = () => running.delete(a);
      running.add(a); if (fast) a.finish();
      return a.finished.then(end, end);
    }
    const hurry = () => { fast = true; running.forEach(a => a.finish()); };
    sea.addEventListener('pointerdown', e => {
      if (busy) hurry();
      else if (e.clientY > water() && !e.target.closest('.sheet,.tale,.order')) {      // playing with the water
        window.fx.ring(e.clientX, e.clientY, 1.6); ring('drop');
        play.querySelectorAll('.fish').forEach(f => { const [x, y] = mid(f), d = Math.hypot(x - e.clientX, y - e.clientY) || 1; if (d < 190 && !calm()) f.animate([{translate: '0 0'}, {translate: `${(x - e.clientX) / d * 16}px ${(y - e.clientY) / d * 12}px`}, {translate: '0 0'}], {duration: 700, easing: 'ease-out'}); });
      }
    });
    const swing = (...deg) => calm() || at('.rod').animate(deg.map(d => ({transform: `rotate(${d}deg)`})), {duration: 170 * deg.length, easing: 'ease-in-out'});
    const newHook = (x, y) => { const h = document.createElement('div'); h.className = 'hook'; h.style.left = x + 'px'; h.style.top = y + 'px'; h.innerHTML = '<svg viewBox="0 0 1024 1024"></svg>'; play.append(h); return h; };
    const hang = (c, rg) => {                     // cast: the rod swings, the bait flies out and sinks
      const [x, y0] = tip(), y = Math.max(y0 + 70, innerHeight * .42), h = newHook(x, y);
      ink(h.firstChild, c, rg, 'bait'); hold = () => mid(h, .06); rope();
      ring('cast');
      if (calm()) return;
      swing(0, -26, 12, 0);
      move(h, [{transform: `translate(-46px,${y0 - y - 24}px) scale(.35)`, easing: 'ease-out'}, {transform: `translate(26px,${y0 - y - 34}px) scale(.6)`, offset: .45, easing: 'ease-in'}, {transform: 'translate(0,10px) scale(1.05)', offset: .85}, {transform: 'none'}], 520, 'linear').then(() => { if (open && !busy && h.isConnected) window.fx.splash(mid(h)[0], water(), .7); });
    };
    /* the bait goes to the fish, joins its body as the red strokes, and the fish comes up */
    async function haul(el, c, rg, from) {
      running.forEach(a => a.finish()); busy = true; fast = false;
      if (!calm()) {
        const m = el.querySelector('.mouth'), [mx, my] = mid(m);
        let h = at('.hook');
        if (from) { h = newHook(from[0], from[1] - 26); ink(h.firstChild, c, rg, 'bait'); }
        if (h) {
          const [hx, hy] = mid(h); h.dataset.free = 1; h.style.animation = 'none';
          await move(h, [{transform: 'none'}, {transform: `translate(${mx + 14 - hx}px,${my - hy}px) scale(.55)`}], 190, 'ease-in');
          h.remove();
        }
        hold = () => mid(m); ring('bite');
        window.fx.burst(mx + 10, my, ['var(--cloud)', 'var(--gold)', 'var(--roof)'], 8);
        if (rg) { ink(el.querySelector('g[id]'), c, rg, 'all', BELLY); el.classList.add('join'); ring('join'); }
        swing(0, 14, 9, 14, -12, 0);
        await move(el, [{transform: 'none'}, {transform: 'rotate(-7deg) scale(1.06)'}, {transform: 'rotate(7deg) scale(1.08)'}, {transform: 'none'}], rg ? 300 : 200);
        const b = el.getBoundingClientRect(), [bx, by] = mid(at('.boat'), .74), [tx] = tip(), dx = tx - b.left - b.width / 2, cy = b.top + b.height / 2;
        if (!fast) ring('reel');
        const up = `translate(${dx}px,${water() - cy}px) rotate(74deg) scale(.7)`;
        await move(el, [{transform: 'none'}, {transform: up}], 230, 'ease-in');
        if (!fast) { window.fx.splash(tx, water(), 1.2); ring('splash'); }
        await move(el, [{transform: up, opacity: 1, easing: 'ease-out'}, {transform: `translate(${(dx + bx - b.left - b.width / 2) / 2}px,${water() - cy - 110}px) rotate(150deg) scale(.55)`, opacity: 1, offset: .55, easing: 'ease-in'}, {transform: `translate(${bx - b.left - b.width / 2}px,${by - cy}px) rotate(250deg) scale(.25)`, opacity: 0}], 360, 'linear');
        ring('land');
        at('.boat').animate([{translate: '0 0'}, {translate: '0 9px'}, {translate: '0 -4px'}, {translate: '0 0'}], {duration: 420, easing: 'ease-out'});
        at('.man').animate([{transform: 'none'}, {transform: 'translateY(-9px)'}, {transform: 'none'}, {transform: 'translateY(-4px)'}, {transform: 'none'}], {duration: 520});
      }
      el.style.visibility = 'hidden'; busy = false; idle();
    }
    async function flee(el) {                     // not this one: it shakes its head and swims off
      running.forEach(a => a.finish()); busy = true; fast = false;
      if (!calm()) {
        const [x, y] = mid(el); ring('swim');
        await move(el, [{transform: 'none'}, {transform: 'rotate(-6deg)'}, {transform: 'rotate(6deg)'}, {transform: 'translateX(16px)'}], 240);
        if (!fast) window.fx.burst(x + 30, y, ['#d3f0e3', '#8fd3dc'], 6);
        await move(el, [{transform: 'translateX(16px)'}, {transform: 'translateX(-110vw) rotate(-4deg)'}], 380, 'ease-in');
      }
      busy = false; rope();
    }
    const sheet = (html, next, fullSize) => {
      const s = document.createElement('div'); s.className = 'sheet' + (fullSize ? ' full' : ''); s.innerHTML = html; play.append(s); keys = [];
      const say = s.querySelector('#say'); if (say) say.onclick = () => { if (!speak(say.dataset.w)) say.textContent = 'Máy này không đọc được tiếng Trung'; };
      s.querySelector('#nx').onclick = next;
      return s;
    };
    function after(task, ok, note) { play.querySelectorAll('[data-hoi]').forEach(x => x.removeAttribute('data-hoi'));              // shared ending of every catch
      const {c} = task, retry = seen.has(c + task.t);
      if (task.t !== 'guess') {
        if (!retry && (task.grade || (task.first && !S.mat.c[c]))) matGrade(c, ok);
        if (ok) { if (!caught.includes(c)) caught.push(c); } else missed.add(c);
        if (!ok && (task.tries = (task.tries || 0) + 1) < 3) q.splice(Math.min(3, q.length), 0, task);   // third miss: leave it for tomorrow
        seen.add(c + task.t);
      }
      if (!retry) done++;
      bar(); ok ? good() : bad();
      if (!open) return;
      const s = sheet(`<div class="head"><svg class="hs" viewBox="0 0 1024 1024"></svg><p class="msg ${ok ? 'good' : 'bad'}" style="margin:0">${note}</p></div>${explain(c, ok && task.t !== 'guess', true)}`, step);
      ink(s.querySelector('.hs'), c, task.g || radOf(c), 'all');
      s.querySelector('#say').dataset.w = M.ch[c].w || c;
      if (!g.mute) speak(M.ch[c].w || c);
    }
    const want = c => { const x = M.ch[c], b = (S.mat.c[c] || {b: 0}).b; const k = folk[Math.floor(Math.random() * folk.length)]; return `${tale.face1(k)}<p><small>${ASK[k]}</small></p><p class="big1">${esc(x.m)}</p>${x.h !== '-' && b < 2 ? `<p><small>Hán Việt: ${esc(x.h)}</small></p>` : ''}`; };
    const setKeys = sel => keys = [...play.querySelectorAll(sel)];

    const ASKS = {guess: 'Bộ thủ cho biết chữ nói về chuyện gì. Chọn nghĩa gần với bộ ấy nhất.', cast: 'Mồi đỏ là bộ thủ đã có sẵn. Tìm con cá mang phần còn lại của chữ, thường là phần gợi âm.', net: 'Đọc nghĩa cả câu trước, rồi vớt chữ hợp với chỗ trống.', bait: 'Con cá đã có phần gợi âm. Chọn bộ thủ hợp với nghĩa đang cần.'};
    const ACT = {
      isle() {
        const r = rad;
        const s = sheet(`<p class="note" style="margin:0">Trang sổ mới. Gốc chữ hôm nay là:</p><div class="hero"><div class="gl han">${esc(r.g)}</div><div><h2>Bộ ${esc(r.h)}</h2><p style="font-size:20px;font-weight:600;margin:0">${esc(r.m)}</p><p class="mean" style="margin:4px 0 0">${r.o !== r.g ? `Dạng đầy đủ: <span class="han" style="font-size:24px">${esc(r.o)}</span>. ` : ''}Vị trí: ${esc(r.pos)}.</p></div></div><p>${esc(r.n)}</p><p class="note">Quanh đây có ${r.k.length} chữ mang gốc này. Gặp vài con cá một, đoán nghĩa trước, rồi tự câu lại.</p><button class="gobtn" id="nx">Thả câu</button>`, step, true);
      },
      mark() { S.mat.rad[rid(rad)] = S.mat.rad[rid(rad)] || api.today(); save(); step(); },
      guess(k) {
        const {c, g: rg} = k, x = M.ch[c], ph = x.ph && x.t !== 'x' ? x.ph.split(' ') : null;
        const opt = mix([c, ...mix(rad.k.filter(z => z !== c && M.ch[z].m !== x.m && !clash(AMB, c, z))).slice(0, 2)]);
        play.innerHTML = `<div class="order" data-hoi><p><b>Cá lạ!</b> Mồi ${esc(rg)} là “${esc(rad.m)}”.${ph ? ` Thân cá <span class="han">${esc(ph[0])}</span> đọc “${esc(ph[1])}”.` : ''}</p><p>Đoán xem chữ này nói về gì?</p></div><div class="pool solo">${fish(c, rg, 'all', c.codePointAt(0), 'disabled')}</div><div class="crates">${opt.map(z => `<button data-c="${esc(z)}">${esc(M.ch[z].m)}</button>`).join('')}</div>`;
        idle(); setKeys('.crates button');
        at('.crates').onclick = e => { const b = e.target.closest('button'); if (!b) return; at('.crates').remove(); if (b.dataset.c === c && !calm()) { at('.fish').animate([{translate: '0 0'}, {translate: '0 -34px', rotate: '-8deg'}, {translate: '0 0'}], {duration: 480, easing: 'ease-out'}); window.fx.splash(...mid(at('.fish'), .3)); } after(k, b.dataset.c === c, b.dataset.c === c ? 'Đoán đúng.' : 'Chưa đúng, xem vì sao:'); };
      },
      cast(k) {                                   // bait is on the hook: which body completes the order?
        const {c, g: rg} = k, r = M.rad.find(r => r.g === rg && r.k.includes(c));
        const o = mix([c, ...mix(r.k.filter(z => z !== c && M.ch[z].m !== M.ch[c].m && !clash(AMB, c, z))).slice(0, 3)]);
        play.innerHTML = `<div class="order" data-hoi>${want(c)}</div><div class="pool">${o.map((z, i) => fish(z, rg, 'rest', i)).join('')}</div>`;
        hang(c, rg); setKeys('.fish');
        pick(k, z => z === c ? `Câu được ${c}.` : `Con đó ghép với mồi thành ${z} (${M.ch[z].m}). Sổ đang thiếu ${c}.`);
      },
      net(k) {                                    // whole characters: which one fits the sentence?
        const {c} = k, x = M.ch[c], o = rivals(c, k.pool);
        play.innerHTML = `<div class="order" data-hoi><p><small>Trong sổ có câu bị nhoè:</small></p><p class="sen han">${blank(x)(c)}</p><p><small>${esc(x.xv)}</small></p></div><div class="pool">${o.map((z, i) => fish(z, '', 'all', i)).join('')}</div>`;
        idle(); setKeys('.fish');
        pick(k, z => z === c ? `Vớt đúng ${c}.` : `Bạn vớt ${z} (${M.ch[z].m}). Câu này cần ${c}.`);
      },
      bait(k) {                                   // the fish is there: which bait makes the order?
        const {c, g: rg} = k, x = M.ch[c];
        const all = [...new Set(M.rad.map(r => r.g))].filter(z => z !== rg && !clash(SAME, z, rg)), f = M.fam.find(f => f.k.includes(c));
        const near = f ? f.k.map(z => M.ch[z].s).filter(z => all.includes(z)) : [];
        const o = mix([rg, ...[...new Set([...mix(near).slice(0, 2), ...mix(all)])].slice(0, 3)]);
        play.innerHTML = `<div class="order" data-hoi>${want(c)}</div><div class="pool solo">${fish(c, rg, 'rest', c.codePointAt(0), 'disabled')}</div><div class="bait"><p>Chọn mồi cho con cá này</p><div>${o.map(z => `<button data-g="${esc(z)}">${esc(z)}</button>`).join('')}</div></div>`;
        idle(); setKeys('.bait button');
        at('.bait').onclick = async e => {
          const b = e.target.closest('button'); if (!b) return; at('.bait').onclick = null; keys = [];
          const z = b.dataset.g, ok = z === rg, other = !ok && f && f.k.find(y => M.ch[y].s === z);
          play.querySelectorAll('.bait button').forEach(y => y.className = y.dataset.g === rg ? 'y' : 'n');
          await (ok ? haul(at('.fish'), c, rg, mid(b)) : flee(at('.fish')));
          if (!open) return;
          after(k, ok, ok ? `Đúng mồi, câu được ${esc(c)}.` : other ? `Mồi ${esc(z)} câu lên ${esc(other)} (${esc(M.ch[other].m)}). Sổ đang thiếu ${esc(c)}.` : `Mồi ${esc(z)} là “${esc(gloss(z))}”, cá không cắn. Phải là ${esc(rg)}.`);
        };
      }
    };
    function pick(k, say, end) {
      const p = at('.pool');
      p.onclick = async e => {
        const b = e.target.closest('.fish'); if (!b) return; p.onclick = null; keys = [];
        const z = b.dataset.c, ok = z === k.c;
        if (!ok) { const y = [...p.children].find(f => f.dataset.c === k.c); if (y) y.classList.add('hit'); }
        await (ok ? haul(b, z, k.t === 'cast' ? k.g : '') : flee(b));
        if (!open) return;
        (end || ((k, ok, n) => after(k, ok, n)))(k, ok, esc(say(z)));
      };
    }

    /* a shoal of look-alikes: each one is met once, nothing to win or lose */
    function boss() {
      const id = big.k.join(''), order = mix(big.k).slice(0, 3);
      const round = () => {
        if (!open) return;
        const c = order.pop(); if (!c) { done = total; bar(); finish(); return; }
        const x = M.ch[c]; if (window.help) window.help.set({c: [c], w: x.w, q: big.n});
        play.innerHTML = `<div class="order" data-hoi><p><small>Đàn cá hay trêu, con nào cũng na ná nhau</small></p><p class="sen han">${blank(x)(c)}</p><p><small>${esc(x.xv)}</small></p></div><div class="pool">${mix(big.k).map((z, i) => fish(z, '', 'all', i)).join('')}</div>`;
        idle(); setKeys('.fish');
        pick({c}, z => z === c ? '' : `Đó là ${z} (${M.ch[z].m}). Câu này cần ${c}.`, (k, ok, n) => {
          ok ? good() : bad(); if (!g.mute) speak(c);
          if (ok) setTimeout(round, calm() ? 0 : 120);
          else sheet(`<p class="msg bad" style="margin:0 0 6px">${n}</p><p>${esc(big.n)}</p><button class="b r" id="nx">Tiếp</button>`, round);
        });
      };
      if (g.big[id]) round();
      else { g.big[id] = 1; save(); play.innerHTML = ''; idle();
        sheet(`<h2>Đàn cá hay trêu</h2><p>Chúng giống nhau như anh em sinh đôi. Nhìn kỹ một chút thì phân biệt được:</p><div style="display:grid;grid-template-columns:repeat(${big.k.length === 4 ? 2 : Math.min(3, big.k.length)},minmax(0,1fr));gap:10px">${big.k.map(c => `<div style="text-align:center"><span class="han" style="font-size:52px;font-weight:900;line-height:1.1">${esc(c)}</span><div><b>${esc(M.ch[c].p)}</b> <span class="mean">${esc(M.ch[c].m)}</span></div></div>`).join('')}</div><p>${esc(big.n)}</p><button class="gobtn" id="nx">Thử gọi tên</button>`, round, true); }
    }
    /* evening: the last panel, a line for the notebook, the characters that came home */
    function finish() {
      const news = learn ? BOATS.findIndex(b => b[1] === rid(rad)) : -1;
      if (news > 0) { g.boat = news; g.boatT = Date.now(); }
      if (full) { g.tr[api.DEV] = (g.tr[api.DEV] || 0) + 1; api.played('khoi'); api.tidy(); }
      if (plain) g.vg[plain[0]] = ymd();
      save(); play.innerHTML = ''; keys = []; ring('done');
      const ws = learn ? rad.k.map(c => M.ch[c].w).filter(w => w && !S.cards[w] && !S.custom.includes(w)) : [];
      const known = Object.keys(S.mat.c).filter(c => M.ch[c]), from = caught.length ? caught : known, any = from[Math.floor(Math.random() * from.length)];
      const q = learn ? ep.q : any ? [M.ch[any].x, '', M.ch[any].xv] : null, hot = learn ? rad.k : [any];
      const extra = `${q ? leaf(...q, hot) : ''}${caught.length ? `<p style="margin:12px 0 0">Chữ về sổ: <span class="han" style="font-size:24px">${caught.map((c, i) => `<i class="home" style="--n:${i}">${esc(c)}</i>`).join(' ')}</span></p>` : ''}${missed.size ? `<p class="note" style="margin:4px 0 0">Còn ham chơi: <span class="han" style="font-size:20px">${[...missed].map(esc).join(' ')}</span>. Mai chúng lại ghé.</p>` : ''}${ws.length ? `<p style="margin:10px 0 0"><button class="b o" id="wr">Thêm ${ws.length} từ vào luyện viết</button></p>` : ''}`;
      tale.show(sea, [{title: ep ? 'Chiều về' : 'Về bến', panels: ep ? ep.z : [], extra, button: 'Gấp sổ', after(el) {
        if (q) sayBtn(q[0])(el);
        const b = el.querySelector('#wr'); if (b) b.onclick = () => { for (const w of ws) if (!S.custom.includes(w)) S.custom.push(w); save(); b.disabled = true; b.textContent = 'Đã thêm'; };
      }}], close);
    }
    function step() {
      if (!open) return;
      play.innerHTML = '';
      if (full && q.length) { g.at = g.at || {}; g.at.khoi = {d: api.today(), r: rad ? rid(rad) : '', learn: !!learn, q: q.map(x => ({...x})), done, total, caught, missed: [...missed], seen: [...seen]}; save(); }
      const k = q.shift();
      if (!k) { if (full && g.at) delete g.at.khoi; big ? boss() : finish(); return; }
      if (window.help) window.help.set(k.c ? {c: [k.c], w: M.ch[k.c].w, q: ASKS[k.t]} : null);
      ACT[k.t](k);
    }
    function start() {                            // the boat sails in while the first card is already there
      if (!calm()) at('.boat').animate([{translate: '-75vw 0'}, {translate: '0 0'}], {duration: 1000, easing: 'cubic-bezier(.2,.7,.3,1)'});
      window.snd.scene('sea'); loop(); step();
    }
    if (ep && !back) tale.show(sea, [{title: ep.t, panels: ep.a, button: 'Ra khơi'}], start); else start();
  }
  harbour.kit = {O, L, cloud, tale, boat};
  return harbour;
};
