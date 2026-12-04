// Erzeugt die Startseiten <sprache>/index.html fuer die dreizehn Sprachen neben Deutsch.
// Die deutsche Startseite (index.html) wird von Hand gepflegt; sie traegt das volle Impressum.
//
// Aufruf (aus dem Ordner der Webseite):
//   node scripts/startseiten-bauen.js ../posturo/src/SkoliosePrototyp.tsx
//
// Texte: scripts/startseiten-texte.js. Die Namen von Menues und Knoepfen ("Einstellungen",
// "Kauf wiederherstellen" ...) kommen aus der App selbst, damit die Anleitung auf der Webseite
// genau die Woerter nennt, die man auf dem Bildschirm sieht - auch nach einer Umbenennung.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { LANGS, startseite, sprachwahl, kopf, bilderleiste, storeLink, profile } = require('./sprachen');
const TEXTE = require('./startseiten-texte');

const [, , appPath] = process.argv;
const src = fs.readFileSync(appPath, 'utf8');
const start = src.indexOf('const TRANSLATIONS = {');
if (start < 0) throw new Error('TRANSLATIONS nicht gefunden');
const T = vm.runInNewContext('(' + src.slice(src.indexOf('{', start), src.indexOf('\n};\n', start) + 2) + ')');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const quote = (code, s) =>
  ({ de: `„${s}“`, fr: `« ${s} »`, ru: `«${s}»`, pl: `„${s}”`, zh: `“${s}”`, ja: `「${s}」`, ko: `‘${s}’`, ar: `«${s}»` })[code] || `“${s}”`;

// Trenner fuer Aufzaehlungen: Chinesisch und Japanisch mit dem Aufzaehlungskomma, Arabisch mit
// dem arabischen Komma.
const listSep = (code) => ({ zh: '、', ja: '、', ar: '، ' })[code] || ', ';

const ROOT = path.resolve(__dirname, '..');
for (const [code] of LANGS) {
  if (code === 'de') continue;
  const x = TEXTE[code];
  const t = T[code];
  if (!x || !t) throw new Error('Sprache unvollstaendig: ' + code);
  const rtl = code === 'ar';
  const fill = (s) =>
    s
      .replace(/\{settings\}/g, quote(code, esc(t.settingsTitle)))
      .replace(/\{backup\}/g, quote(code, esc(t.settingsBackup)))
      .replace(/\{restore\}/g, quote(code, esc(t.unlockRestore)))
      .replace(/\{legal\}/g, quote(code, esc(t.settingsLegal)))
      .replace(/\{licenses\}/g, quote(code, esc(t.legalLizenzen)))
      // Sprachnamen in ihrer eigenen Schrift und Sprache, je als Insel (sonst ordnet der
      // Browser im Arabischen die lateinischen Namen samt Kommas um).
      .replace(/\{langs\}/g, LANGS.map(([c, , name]) => `<bdi lang="${c}">${name}</bdi>`).join(listSep(code)))
      .replace(/\{appPrivacy\}/g, `<a href="../recht/${code}.html#datenschutz">${esc(t.legalDatenschutzTitle)}</a>`)
      .replace(/\{appImprint\}/g, `<a href="../recht/${code}.html#impressum">${esc(t.legalImpressum)}</a>`)
      .replace(/\{dePrivacy\}/g, '<a href="../datenschutz.html" lang="de">Datenschutzerklärung</a>');
  // Im Arabischen Adresse, Telefon und Nummern als LTR-Insel, sonst ordnet der Browser um.
  const ltr = (s) => (rtl ? `<bdi dir="ltr">${s}</bdi>` : s);
  // Fragen als eigene Ueberschriften (h3) in einem abgesetzten Abschnitt: Vorher standen sie als
  // fette Zeile ueber der Antwort im selben Absatz, direkt unter dem Kontakt, und lasen sich wie
  // ein durchgehender Textblock.
  const faq = x.faq
    .map(([q, a]) => `    <div class="faq-item">\n      <h3>${esc(q)}</h3>\n      <p>${fill(esc(a))}</p>\n    </div>`)
    .join('\n');
  const alternates = LANGS.map(([c]) => `<link rel="alternate" hreflang="${c}" href="${startseite(c, 1)}">`).join('\n');

  const html = `<!DOCTYPE html>
<html lang="${code}"${rtl ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Posturo – ${esc(t.appTagline)}</title>
<meta name="description" content="${esc(x.metaDesc)}">
${alternates}
${kopf({ code, tiefe: 1, titel: `Posturo – ${t.appTagline}`, beschreibung: x.metaDesc, pfad: `${code}/` })}
<link rel="stylesheet" href="../style.css">
</head>
<body>
<!-- Erzeugt von scripts/startseiten-bauen.js aus scripts/startseiten-texte.js. Nicht von Hand bearbeiten. -->

<header>
  <div class="head-inner">
    ${sprachwahl(code, (c) => startseite(c, 1))}
    <a class="brand" href="index.html">POSTURO<span>${esc(t.appTagline)}</span></a>
    <nav>
      <a href="#support">${esc(x.navSupport)}</a>
      <a href="#privacy">${esc(x.navPrivacy)}</a>
      <a href="#imprint">${esc(x.navImprint)}</a>
    </nav>
  </div>
</header>

<main class="wrap">

  <h1>${esc(x.h1)}</h1>
  <p class="lead">${esc(x.lead)}</p>

  ${storeLink(code)}
  ${bilderleiste(code, 1, t)}

  <p>${esc(x.p1)}</p>

  <p>${esc(x.p2)}</p>

  <p>${esc(x.p3)}</p>

  <p>${esc(x.p4)}</p>

  <p>${esc(x.p5)}</p>

  <div class="note">
    <strong>${esc(x.noteStrong)}</strong> ${esc(x.note)}
  </div>

  <h2 id="support">${esc(x.navSupport)}</h2>

  <div class="contact-card">
    <img src="../img/jan-lukas-maushagen.jpg" alt="Jan-Lukas Maushagen" width="112" height="112" loading="lazy">
    <div>
      <p class="contact-name">Jan-Lukas Maushagen</p>
      <p class="contact-role">${esc(x.founderRole)} · Sanus Consult</p>
      <p>${esc(x.contactIntro)}</p>
      <p class="contact-line">${esc(x.emailLabel)}: ${ltr('<a href="mailto:sanusconsultservice@gmail.com">sanusconsultservice@gmail.com</a>')}</p>
    </div>
  </div>
  <p class="contact-note">${esc(x.reply)}</p>

  <section class="faq" aria-labelledby="faq">
    <h2 id="faq">${esc(x.faqTitle)}</h2>
${faq}
  </section>

  <h2 id="privacy">${esc(x.navPrivacy)}</h2>

  <p>${x.privApp}</p>

  <p>${x.privWeb}</p>

  <p>${x.privSocial}</p>

  <p>${fill(esc(x.privLinks))}</p>

  <h2 id="imprint">${esc(x.navImprint)}</h2>

  <p><strong>${esc(x.imprintLabel)}</strong></p>
  <address class="adr">
    Sanus Consult<br>
    ${esc(x.owner)}: Jan-Lukas Maushagen<br>
    ${ltr('Schützenstraße 36')}<br>
    ${ltr('56068 Koblenz')}<br>
    ${esc(x.country)}
  </address>

  <p style="margin-top:18px"><strong>${esc(x.contact)}</strong><br>
  ${esc(x.phoneLabel)}: ${ltr('<a href="tel:+4964713201023">+49 6471 3201023</a>')}<br>
  ${esc(x.emailLabel)}: ${ltr('<a href="mailto:sanusconsultservice@gmail.com">sanusconsultservice@gmail.com</a>')}</p>

  <p><strong>${esc(x.vat)}</strong> (§ 27a UStG): ${ltr('DE456204259')}</p>

  <p>${fill(esc(x.imprintLink))}</p>

  <p class="stand">${esc(x.stand)}</p>

</main>

<footer>
  <div class="foot-inner">
    <span dir="ltr">© 2026 Sanus Consult</span>
    <a href="#support">${esc(x.navSupport)}</a>
    <a href="#privacy">${esc(x.navPrivacy)}</a>
    <a href="#imprint">${esc(x.navImprint)}</a>
    <a href="../recht/${code}.html">${esc(t.settingsLegal)}</a>
    ${profile()}
  </div>
</footer>

</body>
</html>
`;
  fs.mkdirSync(path.join(ROOT, code), { recursive: true });
  fs.writeFileSync(path.join(ROOT, code, 'index.html'), html.replace(/\n  \n/g, '\n'));
}
console.log('geschrieben:', LANGS.length - 1, 'Startseiten');
