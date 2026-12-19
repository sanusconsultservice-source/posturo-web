// Die 29 Sprachen der App, in derselben Reihenfolge wie LANGUAGES in der App (Deutsch vorn).
// Seit 18.12.2026 alle 29 (vorher 14); Persisch und Albanisch haben keinen Store-Eintrag und
// darum keine eigenen Store-Bilder - ihre Bilderleiste zeigt die englischen (bilder-bauen.py).
// Eine Liste fuer alle Seiten: Startseiten, Rechtstexte und die Sprachwahl im Kopf.
// Deutsch liegt im Wurzelordner (index.html), alle anderen in einem eigenen Ordner.
const fs = require('fs');
const path = require('path');

const LANGS = [
  ['de', '🇩🇪', 'Deutsch'],
  ['en', '🇬🇧', 'English'],
  ['es', '🇪🇸', 'Español'],
  ['ru', '🇷🇺', 'Русский'],
  ['pt', '🇧🇷', 'Português'],
  ['pl', '🇵🇱', 'Polski'],
  ['fr', '🇫🇷', 'Français'],
  ['zh', '🇨🇳', '中文'],
  ['ja', '🇯🇵', '日本語'],
  ['it', '🇮🇹', 'Italiano'],
  ['tr', '🇹🇷', 'Türkçe'],
  ['ko', '🇰🇷', '한국어'],
  ['hi', '🇮🇳', 'हिन्दी'],
  ['ar', '🇸🇦', 'العربية'],
  ['uk', '🇺🇦', 'Українська'],
  ['nl', '🇳🇱', 'Nederlands'],
  ['sv', '🇸🇪', 'Svenska'],
  ['ro', '🇷🇴', 'Română'],
  ['el', '🇬🇷', 'Ελληνικά'],
  ['da', '🇩🇰', 'Dansk'],
  ['nb', '🇳🇴', 'Norsk'],
  ['fi', '🇫🇮', 'Suomi'],
  ['cs', '🇨🇿', 'Čeština'],
  ['hu', '🇭🇺', 'Magyar'],
  ['hr', '🇭🇷', 'Hrvatski'],
  ['id', '🇮🇩', 'Bahasa Indonesia'],
  ['fa', '🇮🇷', 'فارسی'],
  ['vi', '🇻🇳', 'Tiếng Việt'],
  ['sq', '🇦🇱', 'Shqip'],
];

// Sprachen, die von rechts nach links laufen.
const RTL = ['ar', 'fa'];

// Pfad der Startseite einer Sprache, von einer Seite aus gesehen, die `tiefe` Ordner unter der
// Wurzel liegt (0 = Wurzel, 1 = z. B. en/ oder recht/).
const startseite = (code, tiefe) => {
  const hoch = '../'.repeat(tiefe);
  return code === 'de' ? `${hoch}index.html` : `${hoch}${code}/index.html`;
};

// Sprachwahl im Kopf jeder Seite: ein kleiner Umschalter mit der aktuellen Sprache, der beim
// Antippen die Liste aller Sprachen öffnet. Vorher standen alle vierzehn als Knöpfe über dem
// Namen - am Rechner zwei Zeilen, am Handy drei, und das Erste, was man sah, war eine
// Flaggenwand statt Posturo. <details> statt Skript: funktioniert ohne JavaScript und ist mit
// Tastatur und Bildschirmleser bedienbar. `ziel(code)` liefert den Link, `label` den
// Bildschirmleser-Namen ("Sprache" in der Seitensprache).
const sprachwahl = (aktiv, ziel, label = 'Language') => {
  const [, flag] = LANGS.find(([c]) => c === aktiv) || LANGS[0];
  const links = LANGS.map(
    ([c, f, name]) =>
      `<a href="${ziel(c)}" lang="${c}" hreflang="${c}"${c === aktiv ? ' aria-current="true"' : ''}><span class="flag">${f}</span>${name}</a>`
  ).join('');
  return `<details class="langs"><summary aria-label="${label}"><span class="flag">${flag}</span>${aktiv.toUpperCase()}</summary><div class="lang-menu">${links}</div></details>`;
};

// Name mit App-Symbol. Vorher nur „POSTURO“ als Schriftzug - das Symbol, das man vom
// Homescreen kennt, macht aus einer Textzeile eine Marke.
const marke = (href, tiefe, tagline) =>
  `<a class="brand" href="${href}"><img src="${'../'.repeat(tiefe)}img/icon-192.png" alt="" width="40" height="40"><span class="brand-text">POSTURO<span>${tagline}</span></span></a>`;

// --- Gemeinsame Bausteine aller Seiten -------------------------------------------------------
// Die erzeugten Seiten holen sie aus den Bau-Skripten; die drei deutschen Seiten, die von Hand
// gepflegt werden (index, support, datenschutz), bekommen sie ueber scripts/gemeinsam-einsetzen.js
// zwischen Markierungen wie <!-- gemeinsam:kopf --> ... <!-- /gemeinsam:kopf -->. So steht jeder
// Baustein genau einmal hier, und der Freigabetag ist eine Zeile plus ein Neubau.

const SITE = 'https://sanusconsultservice-source.github.io/posturo-web/';

// Am Tag der Apple-Freigabe auf true setzen und alle Seiten neu bauen (scripts/LIESMICH.md).
// Vorher zeigt die Webseite keinen Store-Link: Die App-Seite gibt es erst nach der Freigabe,
// ein Link darauf liefe bis dahin ins Leere.
const APP_STORE_LIVE = true;
const APP_STORE_URL = 'https://apps.apple.com/app/id6840151536';

// Eigene Profile. Dieselben drei nennt die Datenschutzerklaerung (Teil 4); wer hier eines
// ergaenzt (YouTube), muss es dort auch eintragen.
const PROFILE = [
  ['Instagram', 'https://www.instagram.com/posturoapp/'],
  ['Facebook', 'https://www.facebook.com/posturoapp/'],
  ['TikTok', 'https://www.tiktok.com/@posturoapp'],
];

// Facebook liest og:locale in seinem eigenen Format (Arabisch: ar_AR).
const OG_LOCALE = {
  de: 'de_DE', en: 'en_GB', es: 'es_ES', ru: 'ru_RU', pt: 'pt_BR', pl: 'pl_PL', fr: 'fr_FR',
  zh: 'zh_CN', ja: 'ja_JP', it: 'it_IT', tr: 'tr_TR', ko: 'ko_KR', hi: 'hi_IN', ar: 'ar_AR',
  uk: 'uk_UA', nl: 'nl_NL', sv: 'sv_SE', ro: 'ro_RO', el: 'el_GR', da: 'da_DK', nb: 'nb_NO', fi: 'fi_FI',
  cs: 'cs_CZ', hu: 'hu_HU', hr: 'hr_HR', id: 'id_ID', fa: 'fa_IR', vi: 'vi_VN', sq: 'sq_AL',
};

// Store-Abzeichen (seit 19.12.2026, Wunsch von Jan): App Store und Google Play nebeneinander,
// je Sprache die Originalgrafik von Apple bzw. Google aus img/badges/ (nachgebaut waere ein
// Abzeichen ein Verstoss gegen die Markenregeln beider). Herkunft und Zuordnung in
// img/badges/LIESMICH.md. Die Grafiken liegen hier und werden nicht von Apple oder Google
// nachgeladen, sonst ginge bei jedem Besuch die IP-Adresse dorthin. Die Texte unten sind der
// Alternativtext der Bilder.
const PLAY_URL = 'https://play.google.com/store/apps/details?id=de.sanusconsult.posturo';
const STORE_TEXT = {
  de: 'Posturo im App Store', en: 'Posturo on the App Store', es: 'Posturo en el App Store',
  ru: 'Posturo в App Store', pt: 'Posturo na App Store', pl: 'Posturo w App Store',
  fr: 'Posturo sur l’App Store', zh: 'App Store 上的 Posturo', ja: 'App Store の Posturo',
  it: 'Posturo su App Store', tr: 'App Store’da Posturo', ko: 'App Store의 Posturo',
  hi: 'App Store पर Posturo', ar: 'Posturo على App Store',
  uk: 'Posturo в App Store', nl: 'Posturo in de App Store', sv: 'Posturo i App Store',
  ro: 'Posturo în App Store', el: 'Το Posturo στο App Store', da: 'Posturo i App Store',
  nb: 'Posturo i App Store', fi: 'Posturo App Storessa', cs: 'Posturo v App Storu',
  hu: 'A Posturo az App Store-ban', hr: 'Posturo u App Storeu', id: 'Posturo di App Store',
  fa: 'Posturo در App Store', vi: 'Posturo trên App Store', sq: 'Posturo në App Store',
};

const PLAY_TEXT = {
  de: 'Posturo bei Google Play', en: 'Posturo on Google Play', es: 'Posturo en Google Play',
  ru: 'Posturo в Google Play', pt: 'Posturo no Google Play', pl: 'Posturo w Google Play',
  fr: 'Posturo sur Google Play', zh: 'Google Play 上的 Posturo', ja: 'Google Play の Posturo',
  it: 'Posturo su Google Play', tr: 'Google Play’de Posturo', ko: 'Google Play의 Posturo',
  hi: 'Google Play पर Posturo', ar: 'Posturo على Google Play',
  uk: 'Posturo в Google Play', nl: 'Posturo op Google Play', sv: 'Posturo på Google Play',
  ro: 'Posturo pe Google Play', el: 'Το Posturo στο Google Play', da: 'Posturo på Google Play',
  nb: 'Posturo på Google Play', fi: 'Posturo Google Playssa', cs: 'Posturo na Google Play',
  hu: 'A Posturo a Google Playen', hr: 'Posturo na Google Playu', id: 'Posturo di Google Play',
  fa: 'Posturo در Google Play', vi: 'Posturo trên Google Play', sq: 'Posturo në Google Play',
};

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Symbole und Vorschau beim Teilen. `pfad` ist die Adresse der Seite unterhalb von SITE.
// Ohne og:image zeigen Facebook, WhatsApp und Co. einen geteilten Link als nackte Zeile.
const kopf = ({ code, tiefe, titel, beschreibung, pfad }) => {
  const hoch = '../'.repeat(tiefe);
  return [
    `<link rel="icon" href="${hoch}favicon.ico" sizes="any">`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${hoch}img/icon-32.png">`,
    `<link rel="apple-touch-icon" href="${hoch}img/apple-touch-icon.png">`,
    '<meta name="theme-color" content="#0f3d33">',
    `<link rel="canonical" href="${SITE}${pfad}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Posturo">',
    `<meta property="og:title" content="${escAttr(titel)}">`,
    `<meta property="og:description" content="${escAttr(beschreibung)}">`,
    `<meta property="og:url" content="${SITE}${pfad}">`,
    `<meta property="og:image" content="${SITE}img/og/${code}.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:locale" content="${OG_LOCALE[code]}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n');
};

// Bilderleiste der Startseiten. Seit 18.12.2026 die Store-Bilder von Version 1.6 (vorher 1.5,
// helle Ansicht und andere Nummern). Reihenfolge: Bericht zuerst, weil er wie früher der
// Steckbrief das ist, wofuer bezahlt wird (Beschluss vom 03.12.); dann Skelett, Muskulatur,
// Bewegungen, Uebungen (Kniebeuge). Die Nummern sind die der Store-Bilder 1.6
// (CLAUDE.md der App, „Store-Bilder und Einreichung 1.6“). Die Bildbeschreibungen sind die
// Seitennamen aus der App, damit sie genau dem entsprechen, was man auf dem Bild liest.
const BILDER = [
  [7, 'reportTitle'],
  [1, 'menuSkelettsimulation'],
  [2, 'menuMuskelsimulation'],
  [5, 'bodyStanceTitle'],
  [8, 'menuUebungen'],
];
const bilderleiste = (code, tiefe, t) => {
  const hoch = '../'.repeat(tiefe);
  const bilder = BILDER.map(
    ([n, key]) =>
      `<img src="${hoch}img/screens/${code}-${n}.jpg" alt="${escAttr(t[key])}" width="400" height="869" loading="lazy" decoding="async">`
  ).join('\n    ');
  return `<div class="screens" dir="ltr">\n    ${bilder}\n  </div>`;
};

// Breite aus der viewBox der Grafik, damit beim Laden nichts springt (Apple-Abzeichen sind je
// Sprache verschieden breit). Hoehe 40 wie in Apples Vorgaben.
const BADGE_H = 40;
const badgeWidth = (datei) => {
  const svg = fs.readFileSync(path.join(__dirname, '..', 'img', 'badges', datei), 'utf8');
  const [, w, h] = svg.match(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/);
  return Math.round((BADGE_H * Number(w)) / Number(h));
};
const badge = (hoch, url, datei, alt) =>
  `<a href="${url}" rel="noopener"><img src="${hoch}img/badges/${datei}" alt="${escAttr(alt)}" width="${badgeWidth(datei)}" height="${BADGE_H}"></a>`;
const storeLink = (code, tiefe = 0) => {
  if (!APP_STORE_LIVE) return '';
  const hoch = '../'.repeat(tiefe);
  return `<p class="store">${badge(hoch, APP_STORE_URL, `appstore-${code}.svg`, STORE_TEXT[code])}${badge(hoch, PLAY_URL, `googleplay-${code}.svg`, PLAY_TEXT[code])}</p>`;
};

const profile = () =>
  `<span class="profiles">${PROFILE.map(([name, url]) => `<a href="${url}" rel="noopener">${name}</a>`).join('')}</span>`;

module.exports = {
  LANGS, RTL, BILDER, startseite, sprachwahl, marke, SITE, APP_STORE_LIVE, kopf, bilderleiste, storeLink, profile,
};
