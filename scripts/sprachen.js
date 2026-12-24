// Die 78 Sprachen der App (Stand 1.7), Name und Zeichen wie LANGUAGES dort (Deutsch vorn). Eine Liste fuer alle
// Seiten: Startseiten, Rechtstexte und die Sprachwahl im Kopf. Deutsch liegt im Wurzelordner (index.html), alle
// anderen in einem eigenen Ordner. zh-Hant, gl und eu haben keine Flagge, sondern ein Kuerzel wie in der App.
const fs = require('fs');
const path = require('path');

const ALLE = [
  ['de', '🇩🇪', 'Deutsch'],
  ['en', '🇬🇧', 'English'],
  ['es', '🇪🇸', 'Español'],
  ['ru', '🇷🇺', 'Русский'],
  ['pt', '🇧🇷', 'Português'],
  ['pl', '🇵🇱', 'Polski'],
  ['fr', '🇫🇷', 'Français'],
  ['zh', '🇨🇳', '中文'],
  ['zh-Hant', '繁', '中文（繁體）'],
  ['ja', '🇯🇵', '日本語'],
  ['it', '🇮🇹', 'Italiano'],
  ['tr', '🇹🇷', 'Türkçe'],
  ['ko', '🇰🇷', '한국어'],
  ['hi', '🇮🇳', 'हिन्दी'],
  ['bn', '🇧🇩', 'বাংলা'],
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
  ['sr', '🇷🇸', 'Srpski'],
  ['bg', '🇧🇬', 'Български'],
  ['sl', '🇸🇮', 'Slovenščina'],
  ['id', '🇮🇩', 'Bahasa Indonesia'],
  ['sw', '🇰🇪', 'Kiswahili'],
  ['fa', '🇮🇷', 'فارسی'],
  ['vi', '🇻🇳', 'Tiếng Việt'],
  ['sq', '🇦🇱', 'Shqip'],
  ['sk', '🇸🇰', 'Slovenčina'],
  ['ca', '🇦🇩', 'Català'],
  ['he', '🇮🇱', 'עברית'],
  ['ur', '🇵🇰', 'اردو'],
  ['th', '🇹🇭', 'ไทย'],
  ['ms', '🇲🇾', 'Bahasa Melayu'],
  ['fil', '🇵🇭', 'Filipino'],
  ['is', '🇮🇸', 'Íslenska'],
  ['ga', '🇮🇪', 'Gaeilge'],
  ['uz', '🇺🇿', 'Oʻzbekcha'],
  ['lt', '🇱🇹', 'Lietuvių'],
  ['lv', '🇱🇻', 'Latviešu'],
  ['et', '🇪🇪', 'Eesti'],
  ['mr', '🇮🇳', 'मराठी'],
  ['gu', '🇮🇳', 'ગુજરાતી'],
  ['pa', '🇮🇳', 'ਪੰਜਾਬੀ'],
  ['ta', '🇮🇳', 'தமிழ்'],
  ['te', '🇮🇳', 'తెలుగు'],
  ['kn', '🇮🇳', 'ಕನ್ನಡ'],
  ['az', '🇦🇿', 'Azərbaycanca'],
  ['kk', '🇰🇿', 'Қазақша'],
  ['ha', '🇳🇬', 'Hausa'],
  ['yo', '🇳🇬', 'Yorùbá'],
  ['ml', '🇮🇳', 'മലയാളം'],
  ['or', '🇮🇳', 'ଓଡ଼ିଆ'],
  ['am', '🇪🇹', 'አማርኛ'],
  ['bs', '🇧🇦', 'Bosanski'],
  ['gl', 'GL', 'Galego'],
  ['eu', 'EU', 'Euskara'],
  ['af', '🇿🇦', 'Afrikaans'],
  ['hy', '🇦🇲', 'Հայերեն'],
  ['ka', '🇬🇪', 'ქართული'],
  ['zu', '🇿🇦', 'isiZulu'],
  ['be', '🇧🇾', 'Беларуская'],
  ['mk', '🇲🇰', 'Македонски'],
  ['ky', '🇰🇬', 'Кыргызча'],
  ['mn', '🇲🇳', 'Монгол'],
  ['ne', '🇳🇵', 'नेपाली'],
  ['si', '🇱🇰', 'සිංහල'],
  ['as', '🇮🇳', 'অসমীয়া'],
  ['my', '🇲🇲', 'မြန်မာ'],
  ['km', '🇰🇭', 'ខ្មែរ'],
  ['lo', '🇱🇦', 'ລາວ'],
];

// Seit 24.12.2026 hat jede Sprache der App ihre eigenen Seiten.
const LANGS = ALLE;

// Reihenfolge in der Sprachwahl: lateinische Schrift nach Alphabet, danach die anderen Schriften. In der Reihenfolge
// der App findet man unter 78 Namen keinen wieder.
const lateinisch = (name) => /^\p{Script=Latin}/u.test(name);
const AUSWAHL = [...LANGS].sort(
  ([, , a], [, , b]) => lateinisch(b) - lateinisch(a) || a.localeCompare(b, 'en')
);

// Sprachen, die von rechts nach links laufen.
const RTL = ['ar', 'fa', 'he', 'ur'];

// Pfad der Startseite einer Sprache, von einer Seite aus gesehen, die `tiefe` Ordner unter der
// Wurzel liegt (0 = Wurzel, 1 = z. B. en/ oder recht/).
const startseite = (code, tiefe) => {
  const hoch = '../'.repeat(tiefe);
  return code === 'de' ? `${hoch}index.html` : `${hoch}${code}/index.html`;
};

// Sprachwahl im Kopf jeder Seite: ein kleiner Umschalter mit der aktuellen Sprache, der beim
// Antippen die Liste aller Sprachen öffnet. Vorher standen alle vierzehn als Knöpfe über dem
// Namen - am Rechner zwei Zeilen, am Handy drei, und das Erste, was man sah, war eine
// Flaggenwand statt Posmova. <details> statt Skript: funktioniert ohne JavaScript und ist mit
// Tastatur und Bildschirmleser bedienbar. `ziel(code)` liefert den Link, `label` den
// Bildschirmleser-Namen ("Sprache" in der Seitensprache).
const sprachwahl = (aktiv, ziel, label = 'Language') => {
  const [, flag] = LANGS.find(([c]) => c === aktiv) || LANGS[0];
  const links = AUSWAHL.map(
    ([c, f, name]) =>
      `<a href="${ziel(c)}" lang="${c}" hreflang="${c}"${c === aktiv ? ' aria-current="true"' : ''}><span class="flag">${f}</span>${name}</a>`
  ).join('');
  return `<details class="langs"><summary aria-label="${label}"><span class="flag">${flag}</span>${aktiv.toUpperCase()}</summary><div class="lang-menu">${links}</div></details>`;
};

// Name mit App-Symbol. Vorher nur „POSMOVA“ als Schriftzug - das Symbol, das man vom
// Homescreen kennt, macht aus einer Textzeile eine Marke.
const marke = (href, tiefe, tagline) =>
  `<a class="brand" href="${href}"><img src="${'../'.repeat(tiefe)}img/icon-192.png" alt="" width="40" height="40"><span class="brand-text">POSMOVA<span>${tagline}</span></span></a>`;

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
  ['Instagram', 'https://www.instagram.com/posmovaapp/'],
  ['Facebook', 'https://www.facebook.com/posmovaapp/'],
  ['TikTok', 'https://www.tiktok.com/@posturoapp'],
];

// Facebook liest og:locale in seinem eigenen Format (Arabisch: ar_AR).
const OG_LOCALE = {
  de: 'de_DE', en: 'en_GB', es: 'es_ES', ru: 'ru_RU', pt: 'pt_BR', pl: 'pl_PL', fr: 'fr_FR',
  zh: 'zh_CN', ja: 'ja_JP', it: 'it_IT', tr: 'tr_TR', ko: 'ko_KR', hi: 'hi_IN', ar: 'ar_AR',
  uk: 'uk_UA', nl: 'nl_NL', sv: 'sv_SE', ro: 'ro_RO', el: 'el_GR', da: 'da_DK', nb: 'nb_NO', fi: 'fi_FI',
  cs: 'cs_CZ', hu: 'hu_HU', hr: 'hr_HR', id: 'id_ID', fa: 'fa_IR', vi: 'vi_VN', sq: 'sq_AL',
  'zh-Hant': 'zh_TW', bn: 'bn_IN', sr: 'sr_RS', bg: 'bg_BG', sl: 'sl_SI', sw: 'sw_KE', sk: 'sk_SK', ca: 'ca_ES',
  he: 'he_IL', ur: 'ur_PK', th: 'th_TH', ms: 'ms_MY', fil: 'tl_PH', lt: 'lt_LT', lv: 'lv_LV', et: 'et_EE',
  is: 'is_IS', ga: 'ga_IE', uz: 'uz_UZ', ta: 'ta_IN', te: 'te_IN', kn: 'kn_IN', mr: 'mr_IN', gu: 'gu_IN',
  pa: 'pa_IN', az: 'az_AZ', kk: 'kk_KZ', ha: 'ha_NG', yo: 'yo_NG', ml: 'ml_IN', or: 'or_IN', am: 'am_ET',
  bs: 'bs_BA', gl: 'gl_ES', eu: 'eu_ES', af: 'af_ZA', hy: 'hy_AM', ka: 'ka_GE', zu: 'zu_ZA', be: 'be_BY',
  mk: 'mk_MK', ky: 'ky_KG', mn: 'mn_MN', ne: 'ne_NP', si: 'si_LK', as: 'as_IN', my: 'my_MM', km: 'km_KH',
  lo: 'lo_LA',
};

// Store-Abzeichen (seit 19.12.2026, Wunsch von Jan): App Store und Google Play nebeneinander,
// je Sprache die Originalgrafik von Apple bzw. Google aus img/badges/ (nachgebaut waere ein
// Abzeichen ein Verstoss gegen die Markenregeln beider). Herkunft und Zuordnung in
// img/badges/LIESMICH.md. Die Grafiken liegen hier und werden nicht von Apple oder Google
// nachgeladen, sonst ginge bei jedem Besuch die IP-Adresse dorthin. Die Texte unten sind der
// Alternativtext der Bilder; Sprachen ohne Eintrag bekommen nur die beiden Namen.
const PLAY_URL = 'https://play.google.com/store/apps/details?id=de.sanusconsult.posturo';
const STORE_TEXT = {
  de: 'Posmova im App Store', en: 'Posmova on the App Store', es: 'Posmova en el App Store',
  ru: 'Posmova в App Store', pt: 'Posmova na App Store', pl: 'Posmova w App Store',
  fr: 'Posmova sur l’App Store', zh: 'App Store 上的 Posmova', ja: 'App Store の Posmova',
  it: 'Posmova su App Store', tr: 'App Store’da Posmova', ko: 'App Store의 Posmova',
  hi: 'App Store पर Posmova', ar: 'Posmova على App Store',
  uk: 'Posmova в App Store', nl: 'Posmova in de App Store', sv: 'Posmova i App Store',
  ro: 'Posmova în App Store', el: 'Το Posmova στο App Store', da: 'Posmova i App Store',
  nb: 'Posmova i App Store', fi: 'Posmova App Storessa', cs: 'Posmova v App Storu',
  hu: 'A Posmova az App Store-ban', hr: 'Posmova u App Storeu', id: 'Posmova di App Store',
  fa: 'Posmova در App Store', vi: 'Posmova trên App Store', sq: 'Posmova në App Store',
};

const PLAY_TEXT = {
  de: 'Posmova bei Google Play', en: 'Posmova on Google Play', es: 'Posmova en Google Play',
  ru: 'Posmova в Google Play', pt: 'Posmova no Google Play', pl: 'Posmova w Google Play',
  fr: 'Posmova sur Google Play', zh: 'Google Play 上的 Posmova', ja: 'Google Play の Posmova',
  it: 'Posmova su Google Play', tr: 'Google Play’de Posmova', ko: 'Google Play의 Posmova',
  hi: 'Google Play पर Posmova', ar: 'Posmova على Google Play',
  uk: 'Posmova в Google Play', nl: 'Posmova op Google Play', sv: 'Posmova på Google Play',
  ro: 'Posmova pe Google Play', el: 'Το Posmova στο Google Play', da: 'Posmova på Google Play',
  nb: 'Posmova på Google Play', fi: 'Posmova Google Playssa', cs: 'Posmova na Google Play',
  hu: 'A Posmova a Google Playen', hr: 'Posmova na Google Playu', id: 'Posmova di Google Play',
  fa: 'Posmova در Google Play', vi: 'Posmova trên Google Play', sq: 'Posmova në Google Play',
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
    '<meta property="og:site_name" content="Posmova">',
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

// Bilderleiste der Startseiten. Seit 24.12.2026 die Store-Bilder von Version 1.7 (Nummern wie 1.6; 1.5 hatte eine
// helle Ansicht und andere Nummern). Reihenfolge: Bericht zuerst, weil er wie früher der
// Steckbrief das ist, wofuer bezahlt wird (Beschluss vom 03.12.); dann Skelett, Muskulatur,
// Bewegungen, Uebungen (Kniebeuge). Die Nummern sind die der Store-Bilder 1.7
// (CLAUDE.md der App, „Store-Bilder und Einreichung 1.6“ und „Store-Bilder 1.7“). Die Bildbeschreibungen sind die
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
  return `<p class="store">${badge(hoch, APP_STORE_URL, `appstore-${code}.svg`, STORE_TEXT[code] || 'Posmova – App Store')}${badge(hoch, PLAY_URL, `googleplay-${code}.svg`, PLAY_TEXT[code] || 'Posmova – Google Play')}</p>`;
};

const profile = () =>
  `<span class="profiles">${PROFILE.map(([name, url]) => `<a href="${url}" rel="noopener">${name}</a>`).join('')}</span>`;

module.exports = {
  ALLE, LANGS, RTL, BILDER, startseite, sprachwahl, marke, SITE, APP_STORE_LIVE, kopf, bilderleiste, storeLink, profile,
};
