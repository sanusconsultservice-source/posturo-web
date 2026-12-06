// Die vierzehn Sprachen der App, in derselben Reihenfolge wie LANGUAGES in der App.
// Eine Liste fuer alle Seiten: Startseiten, Rechtstexte und die Sprachwahl im Kopf.
// Deutsch liegt im Wurzelordner (index.html), alle anderen in einem eigenen Ordner.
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
];

// Pfad der Startseite einer Sprache, von einer Seite aus gesehen, die `tiefe` Ordner unter der
// Wurzel liegt (0 = Wurzel, 1 = z. B. en/ oder recht/).
const startseite = (code, tiefe) => {
  const hoch = '../'.repeat(tiefe);
  return code === 'de' ? `${hoch}index.html` : `${hoch}${code}/index.html`;
};

// Sprachwahl im Kopf jeder Seite: ein kleiner Umschalter mit der aktuellen Sprache, der beim
// Antippen die Liste aller vierzehn öffnet. Vorher standen alle vierzehn als Knöpfe über dem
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
const APP_STORE_LIVE = false;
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
};

// Text des Store-Links. Bewusst ein Textlink und nicht das Apple-Abzeichen: Das Abzeichen darf
// nur in der Originalgrafik von Apple stehen, nachgebaut waere es ein Verstoss gegen Apples
// Markenregeln. Wer es will, legt die Grafiken aus Apples Marketing-Seite unter img/ ab.
const STORE_TEXT = {
  de: 'Posturo im App Store', en: 'Posturo on the App Store', es: 'Posturo en el App Store',
  ru: 'Posturo в App Store', pt: 'Posturo na App Store', pl: 'Posturo w App Store',
  fr: 'Posturo sur l’App Store', zh: 'App Store 上的 Posturo', ja: 'App Store の Posturo',
  it: 'Posturo su App Store', tr: 'App Store’da Posturo', ko: 'App Store의 Posturo',
  hi: 'App Store पर Posturo', ar: 'Posturo على App Store',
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

// Bilderleiste der Startseiten. Reihenfolge: Steckbrief zuerst, weil er das ist, wofuer
// bezahlt wird (Beschluss vom 03.12., siehe Store-Beschreibung); dann Skelett, Muskulatur,
// Fehlhaltungen, Uebungen. Die Nummern sind die der Store-Bilder. Die Bildbeschreibungen sind
// die Seitennamen aus der App, damit sie genau dem entsprechen, was man auf dem Bild liest.
const BILDER = [
  [5, 'steckbriefPageTitle'],
  [1, 'menuSkelettsimulation'],
  [3, 'menuMuskelsimulation'],
  [2, 'menuSkelettpositionen'],
  [4, 'menuUebungen'],
];
const bilderleiste = (code, tiefe, t) => {
  const hoch = '../'.repeat(tiefe);
  const bilder = BILDER.map(
    ([n, key]) =>
      `<img src="${hoch}img/screens/${code}-${n}.jpg" alt="${escAttr(t[key])}" width="400" height="869" loading="lazy" decoding="async">`
  ).join('\n    ');
  return `<div class="screens" dir="ltr">\n    ${bilder}\n  </div>`;
};

const storeLink = (code) =>
  APP_STORE_LIVE
    ? `<p class="store"><a class="store-btn" href="${APP_STORE_URL}" rel="noopener">${STORE_TEXT[code]}</a></p>`
    : '';

const profile = () =>
  `<span class="profiles">${PROFILE.map(([name, url]) => `<a href="${url}" rel="noopener">${name}</a>`).join('')}</span>`;

module.exports = {
  LANGS, startseite, sprachwahl, marke, SITE, APP_STORE_LIVE, kopf, bilderleiste, storeLink, profile,
};
