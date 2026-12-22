/* Who the player is in the story. It is written for "Demian", a young woman, who likes Văn, a young man at the
   bookshop. A player may give another name and choose either one's gender; captions, bubbles and hints are
   adapted while being drawn. In the texts {chị|anh} follows the hero (woman|man) and [anh|cô] the one they like
   (man|woman), who is called Nhã Văn as a woman. Until the hero has met that person at the bookshop (hid), nothing
   gives them away: bác Bách stands in for them. The name is free text typed by a person, so it is trimmed and
   shortened here and escaped wherever it becomes HTML. */
{
  const OWN = 'Demian', MAX = 16;
  let name = OWN, me = 'f', love = 'm', hid = false;
  const safe = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const clean = s => [...String(s ?? '').normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Cs}]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, MAX).join('').trim();
  /* the name goes in last, so nothing a player types is read as a mark */
  const suit = (s, n) => { s = String(s).replace(/\{([^{}|<>]*)\|([^{}|<>]*)\}/g, (_, f, m) => me === 'm' ? m : f).replace(/\[([^\[\]|<>]*)\|([^\[\]|<>]*)\]/g, (_, m, f) => love === 'f' ? f : m);
    if (hid) s = s.replace(/(?:Nhã )?Văn(?! (?:phòng|học|hoá|hóa|bản))/g, 'bác Bách');
    else if (love === 'f') s = s.replace(/(?<!Nhã )Văn(?! (?:phòng|học|hoá|hóa|bản))/g, 'Nhã Văn'); return s.replace(/Demian/g, () => n); };
  const use = n => { name = clean(n) || OWN; }, as = g => { me = g.me === 'm' ? 'm' : 'f'; love = g.love === 'f' ? 'f' : 'm'; };
  window.hero = {
    OWN, MAX, clean, use, as,
    load: g => { use(g.name); as(g); if (window.dress) window.dress.use(g.do); hid = !!g.vg && g.vg.yeu === 1 && !g.vg.q_van; },
    get name() { return name; },
    get own() { return name === OWN; },
    get me() { return me; },
    get love() { return love; },
    get hid() { return hid; },
    text: s => suit(s, name),
    html: s => suit(s, safe(name))
  };
}
