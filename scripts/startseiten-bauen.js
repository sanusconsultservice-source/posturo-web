// Erzeugt die Startseiten <sprache>/index.html fuer alle Sprachen neben Deutsch (seit 24.12.: 77).
// Die deutsche Startseite (index.html) wird von Hand gepflegt; das deutsche Impressum steht
// seit 06.12.2026 auf eigener Seite (impressum.html).
//
// Aufruf (aus dem Ordner der Webseite):
//   node scripts/startseiten-bauen.js ../posturo/src/SkoliosePrototyp.tsx
//
// Texte: scripts/startseiten-texte.js, fuer die 49 Sprachen vom 24.12. scripts/startseiten-weitere.js. Die Namen von Menues und Knoepfen ("Einstellungen",
// "Kauf wiederherstellen" ...) kommen aus der App selbst, damit die Anleitung auf der Webseite
// genau die Woerter nennt, die man auf dem Bildschirm sieht - auch nach einer Umbenennung.
const fs = require('fs');
const path = require('path');
const { ALLE, LANGS, RTL, startseite, sprachwahl, marke, kopf, bilderleiste, storeLink, profile, APP_STORE_LIVE } = require('./sprachen');
const TEXTE = require('./startseiten-texte');
const AUFBAU = require('./startseiten-aufbau');
const WEITERE = require('./startseiten-weitere');

const [, , appPath] = process.argv;
const { ladeApp, kachelTexte, testphase, preistabelle } = require('./app-texte');
const { T, O, L, SPRACHEN, uebungen } = ladeApp(appPath);
// Eine Sprache, die nur an einer Stelle steht, faellt sonst erst jemandem auf, der sie sucht.
const inApp = Object.keys(SPRACHEN).sort().join(' ');
if (inApp !== ALLE.map(([c]) => c).sort().join(' ')) throw new Error('Sprachen der App und ALLE in sprachen.js weichen ab: ' + inApp);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const quote = (code, s) => {
  if (WEITERE.ZUSATZ[code]) return WEITERE.anfuehrung(T[code], O[code]).join(s);
  return (
  ({ de: `„${s}“`, fr: `« ${s} »`, ru: `«${s}»`, pl: `„${s}”`, zh: `“${s}”`, ja: `「${s}」`, ko: `‘${s}’`, ar: `«${s}»`,
    uk: `«${s}»`, nl: `‘${s}’`, sv: `”${s}”`, ro: `„${s}”`, el: `«${s}»`, da: `»${s}«`, nb: `«${s}»`, fi: `”${s}”`,
    cs: `„${s}“`, hu: `„${s}”`, hr: `„${s}“`, fa: `«${s}»`, sq: `„${s}“` })[code] || `“${s}”`
  );
};

// Trenner fuer Aufzaehlungen: Chinesisch und Japanisch mit dem Aufzaehlungskomma, Arabisch mit
// dem arabischen Komma (auch Persisch und Urdu).
const listSep = (code) => ({ zh: '、', 'zh-Hant': '、', ja: '、', ar: '، ', fa: '، ', ur: '، ', my: '၊ ', am: '፣ ' })[code] || ', ';

const ROOT = path.resolve(__dirname, '..');
for (const [code] of LANGS) {
  if (code === 'de') continue;
  // Neuer Aufbau (06.12.): Texte aus startseiten-aufbau.js gehen vor; die bisherigen Absätze p1-p5
  // sind dort durch die Funktionskacheln ersetzt.
  const t = T[code];
  const x = WEITERE.texte(code, t, O[code], L[code], esc) || { ...TEXTE[code], ...AUFBAU.T[code] };
  if (x.standWort) x.stand = `${x.standWort}: ${WEITERE.datum(t.dateLocale, WEITERE.STAND)}`;
  if (!x.h1 || !t) throw new Error('Sprache unvollstaendig: ' + code);
  const rtl = RTL.includes(code);
  const fill = (s) =>
    s
      .replace(/\{settings\}/g, quote(code, esc(t.settingsTitle)))
      .replace(/\{feedback\}/g, quote(code, esc(t.settingsFeedback)))
      .replace(/\{backup\}/g, quote(code, esc(t.settingsBackup)))
      .replace(/\{restore\}/g, quote(code, esc(t.unlockRestore)))
      .replace(/\{legal\}/g, quote(code, esc(t.settingsLegal)))
      .replace(/\{licenses\}/g, quote(code, esc(t.legalLizenzen)))
      .replace(/\{entries\}/g, quote(code, esc(t.menuVerlauf)))
      .replace(/\{sheet\}/g, quote(code, esc(t.steckbriefPageTitle)))
      // Sprachnamen in ihrer eigenen Schrift und Sprache, je als Insel (sonst ordnet der
      // Browser im Arabischen die lateinischen Namen samt Kommas um).
      .replace(/\{trial\}/g, esc(testphase(t)))
      .replace(/\{anzahl\}/g, ALLE.length)
      .replace(/\{langs\}/g, ALLE.map(([c, , name]) => `<bdi lang="${c}">${name}</bdi>`).join(listSep(code)))
      .replace(/\{appPrivacy\}/g, `<a href="../recht/${code}.html#datenschutz">${esc(t.legalDatenschutzTitle)}</a>`)
      .replace(/\{appImprint\}/g, `<a href="../recht/${code}.html#impressum">${esc(t.legalImpressum)}</a>`)
      .replace(/\{dePrivacy\}/g, '<a href="../datenschutz.html" lang="de">Datenschutzerklärung</a>');
  // Im Arabischen und Persischen Adresse, Telefon und Nummern als LTR-Insel, sonst ordnet der Browser um.
  const ltr = (s) => (rtl ? `<bdi dir="ltr">${s}</bdi>` : s);
  // Fragen nach Themen gruppiert und aufklappbar (startseiten-aufbau.js): Bei vierzehn Fragen
  // war die Liste eine lange Textwand, und die wichtigste Frage (Preis) fehlte ganz.
  const faq = AUFBAU.fragen(x, (TEXTE[code] || {}).faq, esc, fill);
  const alternates = LANGS.map(([c]) => `<link rel="alternate" hreflang="${c}" href="${startseite(c, 1)}">`).join('\n');

  const html = `<!DOCTYPE html>
<html lang="${code}"${rtl ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Posmova – ${esc(t.appTagline)}</title>
<meta name="description" content="${esc(x.metaDesc)}">
${alternates}
${kopf({ code, tiefe: 1, titel: `Posmova – ${t.appTagline}`, beschreibung: x.metaDesc, pfad: `${code}/` })}
<link rel="stylesheet" href="../style.css">
</head>
<body>
<!-- Erzeugt von scripts/startseiten-bauen.js aus scripts/startseiten-texte.js. Nicht von Hand bearbeiten. -->

<header>
  <div class="head-inner">
    <div class="head-top">
      ${marke('index.html', 1, esc(t.appTagline))}
      ${sprachwahl(code, (c) => startseite(c, 1), esc(x.langLabel || 'Language'))}
    </div>
    <nav>
      <a href="#support">${esc(x.navSupport)}</a>
      <a href="#privacy">${esc(x.navPrivacy)}</a>
      <a href="#imprint">${esc(x.navImprint)}</a>
    </nav>
  </div>
</header>

<main class="wrap">

  <section class="hero">
    <h1>${esc(x.h1)}</h1>
    <p class="lead">${esc(x.lead)}</p>
    ${APP_STORE_LIVE ? storeLink(code, 1) : `<p class="avail">${esc(x.avail)}</p>`}
  </section>

  ${bilderleiste(code, 1, t)}

  ${AUFBAU.kacheln(x, kachelTexte(t, O[code]), esc)}

  ${preistabelle(t, O[code], uebungen, esc)}

  <div class="note">
    <strong>${esc(x.noteStrong)}</strong> ${esc(x.note)}
  </div>

  <h2 id="support">${esc(x.navSupport)}</h2>

  <div class="contact-card">
    <img src="../img/jan-lukas-maushagen.jpg" alt="Jan-Lukas Maushagen" width="112" height="140" loading="lazy">
    <div>
      <p class="contact-name">Jan-Lukas Maushagen</p>
      <p class="contact-role">${esc(x.founderRole)} · Sanus Consult</p>
      <blockquote class="founder-quote">${esc(x.founderQuote)}</blockquote>
      <p>${esc(x.contactIntro)}</p>
      <p class="contact-line">${esc(x.emailLabel)}: ${ltr('<a href="mailto:sanusconsultservice@gmail.com">sanusconsultservice@gmail.com</a>')}</p>
    </div>
  </div>
  <p class="contact-note">${fill(esc(x.reply))}</p>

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

  <p><strong>${esc(x.vat)}</strong>${x.vatVoll ? '' : ' (§ 27a UStG)'}: ${ltr('DE456204259')}</p>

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
