// Erzeugt recht/<sprache>.html auf der Webseite aus LEGAL_CONTENT der App.
// Aufruf (aus dem Ordner der Webseite):
//   node scripts/rechtstexte-bauen.js ../posturo/src/SkoliosePrototyp.tsx recht
// Quelle ist immer die App: Wer einen Rechtstext ändert, ändert ihn dort und baut die Seiten
// neu. Zwei Fassungen von Hand zu pflegen, hieße, dass sie früher oder später auseinanderlaufen.
const [, , appPath, outDir] = process.argv;
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const src = fs.readFileSync(appPath, 'utf8');
// Die beiden Tabellen sind reine Objekt-Literale ohne Typangaben und enden mit "};" am
// Zeilenanfang. Herausgeschnitten statt importiert, weil die Datei TSX ist und die App sonst
// ganz geladen werden müsste.
const table = (name) => {
  const start = src.indexOf(`const ${name} = {`);
  if (start < 0) throw new Error(name + ' nicht gefunden');
  const end = src.indexOf('\n};\n', start);
  return vm.runInNewContext('(' + src.slice(src.indexOf('{', start), end + 2) + ')');
};
const L = table('LEGAL_CONTENT');
const T = table('TRANSLATIONS');

// Die Lizenz der Vorlesestimmen steht in der App einmal für alle Sprachen in einer eigenen Datei und
// kommt dort wie hier ans Ende der Lizenzen. Vor dem Auswerten fallen nur die Typangaben weg.
const naturalVoiceLicence = vm.runInNewContext(
  fs.readFileSync(path.join(path.dirname(appPath), 'natural-voice-licence.ts'), 'utf8')
    .replace(/export const naturalVoiceLicence = \(language: string\): \{[^}]*\} =>/, 'const naturalVoiceLicence = (language) =>') +
    '\nnaturalVoiceLicence;'
);

const { LANGS: LANG_LIST, RTL, startseite, sprachwahl, marke, kopf, profile } = require('./sprachen');
const { ZUSATZ } = require('./startseiten-weitere');
const LANGS = Object.fromEntries(LANG_LIST.map(([c, flag, name]) => [c, [flag, name]]));

// Eigene Zeilen der Webseite. Alles andere (Überschriften, Texte) kommt aus der App.
const S = {
  de: { lead: 'Die Rechtstexte der App Posmova, gleichlautend mit der Fassung in der App.', lang: 'Sprache', web: 'Für diese Webseite gilt zusätzlich die Datenschutzerklärung der Webseite (auf Deutsch).', home: 'Startseite', stand: 'Stand' },
  en: { lead: 'The legal texts of the Posmova app, identical to the version inside the app.', lang: 'Language', web: 'This website is additionally covered by the website privacy policy (in German).', home: 'Home', stand: 'Last updated' },
  es: { lead: 'Los textos legales de la app Posmova, idénticos a la versión de la app.', lang: 'Idioma', web: 'Para este sitio web rige además la política de privacidad del sitio (en alemán).', home: 'Inicio', stand: 'Versión' },
  ru: { lead: 'Правовые тексты приложения Posmova — в той же редакции, что и в приложении.', lang: 'Язык', web: 'Для этого сайта дополнительно действует политика конфиденциальности сайта (на немецком).', home: 'Главная', stand: 'Редакция' },
  pt: { lead: 'Os textos legais do app Posmova, idênticos à versão do app.', lang: 'Idioma', web: 'Para este site, também se aplica a política de privacidade do site (em alemão).', home: 'Início', stand: 'Versão' },
  pl: { lead: 'Teksty prawne aplikacji Posmova, zgodne z wersją w aplikacji.', lang: 'Język', web: 'Dla tej strony obowiązuje dodatkowo polityka prywatności strony (po niemiecku).', home: 'Strona główna', stand: 'Stan' },
  fr: { lead: 'Les textes juridiques de l’app Posmova, identiques à la version de l’app.', lang: 'Langue', web: 'Ce site est en outre couvert par la politique de confidentialité du site (en allemand).', home: 'Accueil', stand: 'Version du' },
  zh: { lead: 'Posmova 应用的法律文本，与应用内版本一致。', lang: '语言', web: '本网站另适用网站隐私政策（德语）。', home: '首页', stand: '版本日期' },
  ja: { lead: 'Posmova アプリの法的文書です。アプリ内の内容と同じです。', lang: '言語', web: 'このウェブサイトには、別途ウェブサイトのプライバシーポリシー（ドイツ語）が適用されます。', home: 'ホーム', stand: '最終更新' },
  it: { lead: 'I testi legali dell’app Posmova, identici alla versione nell’app.', lang: 'Lingua', web: 'Per questo sito vale inoltre l’informativa sulla privacy del sito (in tedesco).', home: 'Home', stand: 'Versione del' },
  tr: { lead: 'Posmova uygulamasının yasal metinleri, uygulamadaki sürümle aynıdır.', lang: 'Dil', web: 'Bu web sitesi için ayrıca sitenin gizlilik politikası (Almanca) geçerlidir.', home: 'Ana sayfa', stand: 'Sürüm tarihi' },
  ko: { lead: 'Posmova 앱의 법적 고지로, 앱 안의 내용과 같습니다.', lang: '언어', web: '이 웹사이트에는 별도로 웹사이트 개인정보 처리방침(독일어)이 적용됩니다.', home: '홈', stand: '기준일' },
  hi: { lead: 'Posmova ऐप के कानूनी पाठ, ऐप में दिए गए संस्करण के समान।', lang: 'भाषा', web: 'इस वेबसाइट पर अतिरिक्त रूप से वेबसाइट की गोपनीयता नीति (जर्मन में) लागू होती है।', home: 'मुखपृष्ठ', stand: 'संस्करण' },
  ar: { lead: 'النصوص القانونية لتطبيق Posmova، مطابقة للنسخة الموجودة في التطبيق.', lang: 'اللغة', web: 'تسري على هذا الموقع أيضًا سياسة خصوصية الموقع (باللغة الألمانية).', home: 'الرئيسية', stand: 'تاريخ النسخة' },
  uk: { lead: "Правові тексти застосунку Posmova — у тій самій редакції, що й у застосунку.", lang: "Мова", web: "Для цього сайту додатково діє політика конфіденційності сайту (німецькою).", home: "Головна", stand: "Редакція" },
  nl: { lead: "De juridische teksten van de app Posmova, gelijk aan de versie in de app.", lang: "Taal", web: "Voor deze website geldt daarnaast de privacyverklaring van de website (in het Duits).", home: "Start", stand: "Versie" },
  sv: { lead: "Juridiska texter för appen Posmova, desamma som i appen.", lang: "Språk", web: "För den här webbplatsen gäller dessutom webbplatsens integritetspolicy (på tyska).", home: "Start", stand: "Version" },
  ro: { lead: "Textele juridice ale aplicației Posmova, identice cu versiunea din aplicație.", lang: "Limbă", web: "Pentru acest site se aplică în plus politica de confidențialitate a site-ului (în germană).", home: "Acasă", stand: "Versiune" },
  el: { lead: "Τα νομικά κείμενα της εφαρμογής Posmova, ίδια με την έκδοση μέσα στην εφαρμογή.", lang: "Γλώσσα", web: "Για αυτόν τον ιστότοπο ισχύει επιπλέον η πολιτική απορρήτου του ιστότοπου (στα γερμανικά).", home: "Αρχική", stand: "Έκδοση" },
  da: { lead: "Juridiske tekster for appen Posmova, identiske med udgaven i appen.", lang: "Sprog", web: "For dette websted gælder desuden webstedets privatlivspolitik (på tysk).", home: "Forside", stand: "Version" },
  nb: { lead: "Juridiske tekster for appen Posmova, like med versjonen i appen.", lang: "Språk", web: "For dette nettstedet gjelder i tillegg nettstedets personvernerklæring (på tysk).", home: "Forside", stand: "Versjon" },
  fi: { lead: "Posmova-sovelluksen oikeudelliset tekstit, samat kuin sovelluksessa.", lang: "Kieli", web: "Tähän verkkosivustoon sovelletaan lisäksi sivuston tietosuojaselostetta (saksaksi).", home: "Etusivu", stand: "Versio" },
  cs: { lead: "Právní texty aplikace Posmova, shodné se zněním v aplikaci.", lang: "Jazyk", web: "Pro tento web navíc platí zásady ochrany osobních údajů webu (v němčině).", home: "Úvod", stand: "Stav k" },
  hu: { lead: "A Posmova alkalmazás jogi szövegei, az alkalmazásban szereplő változattal azonosan.", lang: "Nyelv", web: "Erre a weboldalra emellett a weboldal adatvédelmi tájékoztatója is vonatkozik (németül).", home: "Kezdőlap", stand: "Állapot" },
  hr: { lead: "Pravni tekstovi aplikacije Posmova, jednaki verziji u aplikaciji.", lang: "Jezik", web: "Za ovu web-stranicu dodatno vrijede pravila o privatnosti web-stranice (na njemačkom).", home: "Početna", stand: "Stanje" },
  id: { lead: "Teks hukum aplikasi Posmova, sama dengan versi di dalam aplikasi.", lang: "Bahasa", web: "Untuk situs web ini juga berlaku kebijakan privasi situs (dalam bahasa Jerman).", home: "Beranda", stand: "Versi" },
  fa: { lead: "متن‌های حقوقی اپ Posmova، یکسان با نسخهٔ داخل اپ.", lang: "زبان", web: "برای این وب‌سایت، سیاست حریم خصوصی وب‌سایت (به آلمانی) نیز اعمال می‌شود.", home: "صفحهٔ اصلی", stand: "نسخه" },
  vi: { lead: "Các văn bản pháp lý của ứng dụng Posmova, giống với phiên bản trong ứng dụng.", lang: "Ngôn ngữ", web: "Trang web này còn áp dụng thêm chính sách quyền riêng tư của trang web (bằng tiếng Đức).", home: "Trang chủ", stand: "Phiên bản" },
  sq: { lead: "Tekstet ligjore të aplikacionit Posmova, të njëjta me versionin në aplikacion.", lang: "Gjuha", web: "Për këtë faqe interneti vlen gjithashtu politika e privatësisë së faqes (në gjermanisht).", home: "Kreu", stand: "Versioni" },
};

// Die 49 Sprachen vom 24.12.2026 haben diese Zeilen in weitere/ (startseiten-weitere.js).
for (const [code, z] of Object.entries(ZUSATZ))
  S[code] = { lead: z.rechtLead, lang: T[code].settingsLanguage, web: z.rechtWeb, home: z.home, stand: z.standWort };

// Jede Sprache hat ihre eigene Startseite (scripts/startseiten-bauen.js).

const ORDER = ['impressum', 'datenschutz', 'agb', 'haftung', 'lizenzen', 'kontakt'];
const STAND = new Date(Date.UTC(2026, 11, 23));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// E-Mail-Adressen und Webadressen anklickbar; Zeilenumbrüche aus der App bleiben erhalten.
// Auf Arabisch werden Zeilen ohne arabische oder hebraeische Schrift (Adresse, Name) als LTR-Insel gesetzt;
// sonst ordnet der Browser "56068 Koblenz" zu "Koblenz 56068" um.
const linkify = (s, rtl) =>
  s.split('\n')
    .map((line) => {
      const html = esc(line)
        .replace(/(https?:\/\/[^\s<)]+[^\s<).,;:])/g, '<a href="$1" rel="noopener">$1</a>')
        .replace(/([\w.+-]+@[\w-]+\.[\w.-]+\w)/g, '<a href="mailto:$1">$1</a>');
      if (!rtl) return html;
      if (!/[\u0590-\u06FF]/.test(line)) return `<bdi dir="ltr">${html}</bdi>`;
      // Telefonnummer in arabischer Zeile: sonst wird aus "+49 6471 …" "… 6471 49+".
      return html.replace(/(\+?\d[\d ]{3,}\d)/g, '<bdi dir="ltr">$1</bdi>');
    })
    .join('<br>\n');
const pageTitle = (t, p) =>
  ({ haftung: t.legalHaftungTitle, datenschutz: t.legalDatenschutzTitle })[p] ||
  t['legal' + p[0].toUpperCase() + p.slice(1)];

fs.mkdirSync(outDir, { recursive: true });
for (const code of Object.keys(LANGS)) {
  const t = T[code], s = S[code], legal = L[code];
  if (!t || !s || !legal) throw new Error('Sprache unvollständig: ' + code);
  const rtl = RTL.includes(code);
  const stand = new Intl.DateTimeFormat(t.dateLocale, { numberingSystem: 'latn', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(STAND);
  const home = startseite(code, 1);
  const langs = sprachwahl(code, (c) => `${c}.html`, esc(s.lang));
  const alternates = Object.keys(LANGS).map((c) => `<link rel="alternate" hreflang="${c}" href="${c}.html">`).join('\n');
  const toc = ORDER.map((p) => `<a href="#${p}">${esc(pageTitle(t, p))}</a>`).join('\n      ');
  const body = ORDER.map((p) => {
    if (!(legal[p] || []).length) throw new Error(`Abschnitt fehlt: ${code}/${p}`);
    const secs = p === 'lizenzen' ? [...legal[p], naturalVoiceLicence(code)] : legal[p];
    return `  <h2 id="${p}">${esc(pageTitle(t, p))}</h2>\n` +
      secs.map((x) => `  <h3>${esc(x.title)}</h3>\n  <p>${linkify(x.text, rtl)}</p>`).join('\n');
  }).join('\n\n');

  const html = `<!DOCTYPE html>
<html lang="${code}"${rtl ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.settingsLegal)} – Posmova</title>
<meta name="description" content="${esc(s.lead)}">
${alternates}
${kopf({ code, tiefe: 1, titel: `${t.settingsLegal} – Posmova`, beschreibung: s.lead, pfad: `recht/${code}.html` })}
<link rel="stylesheet" href="../style.css">
</head>
<body>
<!-- Erzeugt aus LEGAL_CONTENT der App (Repository posturo). Nicht von Hand bearbeiten. -->

<header>
  <div class="head-inner">
    <div class="head-top">
      ${marke(home, 1, esc(t.appTagline))}
      ${langs}
    </div>
    <nav>
      <a href="${home}">${esc(s.home)}</a>
      <a href="#datenschutz">${esc(t.legalDatenschutz)}</a>
      <a href="#impressum">${esc(t.legalImpressum)}</a>
    </nav>
  </div>
</header>

<main class="wrap">

  <h1>${esc(t.settingsLegal)}</h1>
  <p class="lead">${esc(s.lead)}</p>
  <nav class="toc">
      ${toc}
  </nav>

${body}

  <p style="margin-top:28px">${esc(s.web)} <a href="../datenschutz.html" lang="de">Datenschutzerklärung</a></p>
  <p class="stand">${esc(s.stand)}: <bdi>${stand}</bdi></p>

</main>

<footer>
  <div class="foot-inner">
    <span dir="ltr">© 2026 Sanus Consult</span>
    <a href="${home}">${esc(s.home)}</a>
    <a href="#impressum">${esc(t.legalImpressum)}</a>
    ${profile()}
  </div>
</footer>

</body>
</html>
`;
  fs.writeFileSync(path.join(outDir, code + '.html'), html);
}
console.log('geschrieben:', Object.keys(LANGS).length, 'Seiten');
