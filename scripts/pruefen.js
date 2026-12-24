// Prueft alle Seiten vor dem Veroeffentlichen: Verweise und Bilder vorhanden, Anker vorhanden, keine offenen
// Platzhalter, kein alter Name. Aufruf (aus dem Ordner der Webseite): node scripts/pruefen.js
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const seiten = [];
for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (e.isFile() && e.name.endsWith('.html') && !e.name.startsWith('google')) seiten.push(e.name);
  if (e.isDirectory() && !e.name.startsWith('.')) {
    for (const f of fs.readdirSync(path.join(ROOT, e.name))) if (f.endsWith('.html')) seiten.push(path.join(e.name, f));
  }
}
const html = Object.fromEntries(seiten.map((s) => [s, fs.readFileSync(path.join(ROOT, s), 'utf8')]));
let verweise = 0;
const fehler = [];
for (const s of seiten) {
  const t = html[s];
  for (const [, , ziel] of t.matchAll(/ (href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(ziel)) continue;
    verweise++;
    const [datei, anker] = ziel.split('#');
    const p = datei ? path.normalize(path.join(path.dirname(s), datei)) : s;
    if (!fs.existsSync(path.join(ROOT, p))) fehler.push(`${s}: ${ziel} fehlt`);
    else if (anker && html[p] && !html[p].includes(`id="${anker}"`)) fehler.push(`${s}: Anker ${ziel} fehlt`);
  }
  const text = t.replace(/<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>/g, ' ');
  for (const m of text.match(/\{[a-zA-Z]+\}|undefined|\[object|Posturo\b/g) || []) fehler.push(`${s}: „${m}“ im Text`);
}
console.log(`${seiten.length} Seiten, ${verweise} Verweise, ${fehler.length} Fehler`);
fehler.slice(0, 40).forEach((f) => console.log(' -', f));
process.exit(fehler.length ? 1 : 0);
