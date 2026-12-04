// Setzt die gemeinsamen Bausteine aus scripts/sprachen.js in die drei deutschen Seiten, die von
// Hand gepflegt werden (index.html, support.html, datenschutz.html).
//
// Aufruf (aus dem Ordner der Webseite):
//   node scripts/gemeinsam-einsetzen.js ../posturo/src/SkoliosePrototyp.tsx
//
// Ersetzt wird nur, was zwischen den Markierungen steht, etwa
//   <!-- gemeinsam:kopf --> ... <!-- /gemeinsam:kopf -->
// Alles andere an den Seiten bleibt Handarbeit. Fehlt eine Markierung, bricht das Skript ab,
// statt still nichts zu tun.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { LANGS, startseite, kopf, bilderleiste, storeLink, profile } = require('./sprachen');

const [, , appPath] = process.argv;
const src = fs.readFileSync(appPath, 'utf8');
const start = src.indexOf('const TRANSLATIONS = {');
if (start < 0) throw new Error('TRANSLATIONS nicht gefunden');
const T = vm.runInNewContext('(' + src.slice(src.indexOf('{', start), src.indexOf('\n};\n', start) + 2) + ')');
const t = T.de;

const ROOT = path.resolve(__dirname, '..');
const beschreibung = (html) => (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || '';
const titel = (html) => (html.match(/<title>([^<]*)<\/title>/) || [])[1] || 'Posturo';

const SEITEN = [
  {
    datei: 'index.html',
    pfad: '',
    // Nur die Startseite verweist auf ihre Gegenstuecke in den anderen Sprachen.
    extra: LANGS.map(([c]) => `<link rel="alternate" hreflang="${c}" href="${startseite(c, 0)}">`).join('\n'),
    bilder: true,
  },
  { datei: 'support.html', pfad: 'support.html' },
  { datei: 'datenschutz.html', pfad: 'datenschutz.html' },
];

const setze = (html, name, inhalt, datei) => {
  // Die schliessende Markierung bekommt dieselbe Einrueckung wie die oeffnende.
  const re = new RegExp(`([ \\t]*)(<!-- gemeinsam:${name} -->)[\\s\\S]*?<!-- /gemeinsam:${name} -->`);
  if (!re.test(html)) throw new Error(`Markierung gemeinsam:${name} fehlt in ${datei}`);
  return html.replace(re, (_, ein, auf) => `${ein}${auf}\n${inhalt}\n${ein}<!-- /gemeinsam:${name} -->`);
};

for (const s of SEITEN) {
  const file = path.join(ROOT, s.datei);
  let html = fs.readFileSync(file, 'utf8');
  const k = kopf({ code: 'de', tiefe: 0, titel: titel(html), beschreibung: beschreibung(html), pfad: s.pfad });
  html = setze(html, 'kopf', [s.extra, k].filter(Boolean).join('\n'), s.datei);
  if (s.bilder) {
    html = setze(html, 'bilder', ['  ' + storeLink('de'), '  ' + bilderleiste('de', 0, t)].filter((x) => x.trim()).join('\n'), s.datei);
  }
  html = setze(html, 'profile', '    ' + profile(), s.datei);
  fs.writeFileSync(file, html);
}
console.log('eingesetzt:', SEITEN.length, 'Seiten');
