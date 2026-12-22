/* The heroine's name. The story is written with "Demian"; a player may give her another name,
   and every caption, speech bubble and hint swaps it in while being drawn. The name is free text
   typed by a person, so it is trimmed and shortened here and escaped wherever it becomes HTML. */
{
  const OWN = 'Demian', MAX = 16;
  let name = OWN;
  const safe = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const clean = s => [...String(s ?? '').normalize('NFC').replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Cs}]/gu, ' ').replace(/\s+/g, ' ').trim()].slice(0, MAX).join('').trim();
  window.hero = {
    OWN, MAX, clean,
    use: n => { name = clean(n) || OWN; },
    get name() { return name; },
    get own() { return name === OWN; },
    text: s => String(s).replace(/Demian/g, () => name),
    html: s => String(s).replace(/Demian/g, () => safe(name))
  };
}
