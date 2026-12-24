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
const { ALLE, LANGS, startseite, sprachwahl, marke, kopf, bilderleiste, storeLink, profile, APP_STORE_LIVE } = require('./sprachen');
const AUFBAU = require('./startseiten-aufbau');

const [, , appPath] = process.argv;
const { ladeApp, kachelTexte, testphase, preistabelle } = require('./app-texte');
const { T, O, uebungen } = ladeApp(appPath);
const t = T.de;

const ROOT = path.resolve(__dirname, '..');
const beschreibung = (html) => (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || '';
const titel = (html) => (html.match(/<title>([^<]*)<\/title>/) || [])[1] || 'Posmova';

const SEITEN = [
  {
    datei: 'index.html',
    pfad: '',
    // Nur die Startseite verweist auf ihre Gegenstuecke in den anderen Sprachen.
    extra: LANGS.map(([c]) => `<link rel="alternate" hreflang="${c}" href="${startseite(c, 0)}">`).join('\n'),
    bilder: true,
    kacheln: true,
  },
  { datei: 'support.html', pfad: 'support.html', fragen: true },
  { datei: 'datenschutz.html', pfad: 'datenschutz.html' },
  { datei: 'impressum.html', pfad: 'impressum.html' },
];

// Platzhalter der Fragen wie in startseiten-bauen.js, mit deutschen Anfuehrungszeichen.
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const q = (x) => `„${esc(x)}“`;
const fill = (x) =>
  x
    .replace(/\{settings\}/g, q(t.settingsTitle))
    .replace(/\{backup\}/g, q(t.settingsBackup))
    .replace(/\{restore\}/g, q(t.unlockRestore))
    .replace(/\{legal\}/g, q(t.settingsLegal))
    .replace(/\{licenses\}/g, q(t.legalLizenzen))
    .replace(/\{entries\}/g, q(t.menuVerlauf))
    .replace(/\{sheet\}/g, q(t.steckbriefPageTitle))
    .replace(/\{trial\}/g, esc(testphase(t)))
    .replace(/\{anzahl\}/g, ALLE.length)
    .replace(/\{langs\}/g, ALLE.map(([c, , name]) => `<bdi lang="${c}">${name}</bdi>`).join(', '));
const DE = AUFBAU.T.de;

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
  html = setze(html, 'kopfzeile', `      ${marke('index.html', 0, esc(t.appTagline))}\n      ${sprachwahl('de', (c) => startseite(c, 0), DE.langLabel)}`, s.datei);
  if (s.bilder) {
    html = setze(html, 'bilder', [
      '  ' + (APP_STORE_LIVE ? storeLink('de') : `<p class="avail">${esc(DE.avail)}</p>`),
    ].join('\n'), s.datei);
    html = setze(html, 'leiste', '  ' + bilderleiste('de', 0, t), s.datei);
  }
  if (s.kacheln) {
    html = setze(html, 'kacheln', '  ' + AUFBAU.kacheln(DE, kachelTexte(t, O.de), esc), s.datei);
    html = setze(html, 'preise', '  ' + preistabelle(t, O.de, uebungen, esc), s.datei);
  }
  if (s.fragen) {
    const alt = AUFBAU.DE_FAQ;
    html = setze(html, 'fragen', AUFBAU.fragen(DE, alt, esc, fill), s.datei);
    html = setze(html, 'gruender', `      <blockquote class="founder-quote">${esc(DE.founderQuote)}</blockquote>`, s.datei);
  }
  html = setze(html, 'profile', '    ' + profile(), s.datei);
  fs.writeFileSync(file, html);
}
console.log('eingesetzt:', SEITEN.length, 'Seiten');
