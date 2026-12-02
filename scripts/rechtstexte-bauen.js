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

const LANGS = {
  de: ['🇩🇪', 'Deutsch'], en: ['🇬🇧', 'English'], es: ['🇪🇸', 'Español'], ru: ['🇷🇺', 'Русский'],
  pt: ['🇧🇷', 'Português'], pl: ['🇵🇱', 'Polski'], fr: ['🇫🇷', 'Français'], zh: ['🇨🇳', '中文'],
  ja: ['🇯🇵', '日本語'], it: ['🇮🇹', 'Italiano'], tr: ['🇹🇷', 'Türkçe'], ko: ['🇰🇷', '한국어'],
  hi: ['🇮🇳', 'हिन्दी'], ar: ['🇸🇦', 'العربية'],
};

// Eigene Zeilen der Webseite. Alles andere (Überschriften, Texte) kommt aus der App.
const S = {
  de: { lead: 'Die Rechtstexte der App Posturo, gleichlautend mit der Fassung in der App.', lang: 'Sprache', web: 'Für diese Webseite gilt zusätzlich die Datenschutzerklärung der Webseite (auf Deutsch).', home: 'Startseite', stand: 'Stand' },
  en: { lead: 'The legal texts of the Posturo app, identical to the version inside the app.', lang: 'Language', web: 'This website is additionally covered by the website privacy policy (in German).', home: 'Home', stand: 'Last updated' },
  es: { lead: 'Los textos legales de la app Posturo, idénticos a la versión de la app.', lang: 'Idioma', web: 'Para este sitio web rige además la política de privacidad del sitio (en alemán).', home: 'Inicio', stand: 'Versión' },
  ru: { lead: 'Правовые тексты приложения Posturo — в той же редакции, что и в приложении.', lang: 'Язык', web: 'Для этого сайта дополнительно действует политика конфиденциальности сайта (на немецком).', home: 'Главная', stand: 'Редакция' },
  pt: { lead: 'Os textos legais da app Posturo, idênticos à versão da app.', lang: 'Idioma', web: 'Para este site aplica-se ainda a política de privacidade do site (em alemão).', home: 'Início', stand: 'Versão' },
  pl: { lead: 'Teksty prawne aplikacji Posturo, zgodne z wersją w aplikacji.', lang: 'Język', web: 'Dla tej strony obowiązuje dodatkowo polityka prywatności strony (po niemiecku).', home: 'Strona główna', stand: 'Stan' },
  fr: { lead: 'Les textes juridiques de l’app Posturo, identiques à la version de l’app.', lang: 'Langue', web: 'Ce site est en outre couvert par la politique de confidentialité du site (en allemand).', home: 'Accueil', stand: 'Version du' },
  zh: { lead: 'Posturo 应用的法律文本，与应用内版本一致。', lang: '语言', web: '本网站另适用网站隐私政策（德语）。', home: '首页', stand: '版本日期' },
  ja: { lead: 'Posturo アプリの法的文書です。アプリ内の内容と同じです。', lang: '言語', web: 'このウェブサイトには、別途ウェブサイトのプライバシーポリシー（ドイツ語）が適用されます。', home: 'ホーム', stand: '最終更新' },
  it: { lead: 'I testi legali dell’app Posturo, identici alla versione nell’app.', lang: 'Lingua', web: 'Per questo sito vale inoltre l’informativa sulla privacy del sito (in tedesco).', home: 'Home', stand: 'Versione del' },
  tr: { lead: 'Posturo uygulamasının yasal metinleri, uygulamadaki sürümle aynıdır.', lang: 'Dil', web: 'Bu web sitesi için ayrıca sitenin gizlilik politikası (Almanca) geçerlidir.', home: 'Ana sayfa', stand: 'Sürüm tarihi' },
  ko: { lead: 'Posturo 앱의 법적 고지로, 앱 안의 내용과 같습니다.', lang: '언어', web: '이 웹사이트에는 별도로 웹사이트 개인정보 처리방침(독일어)이 적용됩니다.', home: '홈', stand: '기준일' },
  hi: { lead: 'Posturo ऐप के कानूनी पाठ, ऐप में दिए गए संस्करण के समान।', lang: 'भाषा', web: 'इस वेबसाइट पर अतिरिक्त रूप से वेबसाइट की गोपनीयता नीति (जर्मन में) लागू होती है।', home: 'मुखपृष्ठ', stand: 'संस्करण' },
  ar: { lead: 'النصوص القانونية لتطبيق Posturo، مطابقة للنسخة الموجودة في التطبيق.', lang: 'اللغة', web: 'تسري على هذا الموقع أيضًا سياسة خصوصية الموقع (باللغة الألمانية).', home: 'الرئيسية', stand: 'تاريخ النسخة' },
};

// Webseiten-Sprachen mit eigener Startseite; die übrigen führen auf die englische.
const SITE = { de: '../index.html', en: '../en/index.html', es: '../es/index.html', ru: '../ru/index.html', pt: '../pt/index.html', pl: '../pl/index.html' };

const ORDER = ['impressum', 'datenschutz', 'agb', 'haftung', 'lizenzen', 'kontakt'];
const STAND = new Date(Date.UTC(2026, 11, 2));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// E-Mail-Adressen und Webadressen anklickbar; Zeilenumbrüche aus der App bleiben erhalten.
// Auf Arabisch werden Zeilen ohne arabische Schrift (Adresse, Name) als LTR-Insel gesetzt;
// sonst ordnet der Browser "56068 Koblenz" zu "Koblenz 56068" um.
const linkify = (s, rtl) =>
  s.split('\n')
    .map((line) => {
      const html = esc(line)
        .replace(/(https?:\/\/[^\s<)]+[^\s<).,;:])/g, '<a href="$1" rel="noopener">$1</a>')
        .replace(/([\w.+-]+@[\w-]+\.[\w.-]+\w)/g, '<a href="mailto:$1">$1</a>');
      if (!rtl) return html;
      if (!/[\u0600-\u06FF]/.test(line)) return `<bdi dir="ltr">${html}</bdi>`;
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
  const rtl = code === 'ar';
  const loc = code === 'ar' ? 'ar-u-nu-latn' : t.dateLocale;
  const stand = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(STAND);
  const home = SITE[code] || SITE.en;
  const langs = Object.entries(LANGS)
    .map(([c, [flag, label]]) => `<a href="${c}.html" lang="${c}" hreflang="${c}" title="${label}"${c === code ? ' aria-current="true"' : ''}><span class="flag">${flag}</span>${c.toUpperCase()}</a>`)
    .join('');
  const alternates = Object.keys(LANGS).map((c) => `<link rel="alternate" hreflang="${c}" href="${c}.html">`).join('\n');
  const toc = ORDER.map((p) => `<a href="#${p}">${esc(pageTitle(t, p))}</a>`).join('\n      ');
  const body = ORDER.map((p) => {
    const secs = legal[p] || [];
    if (!secs.length) throw new Error(`Abschnitt fehlt: ${code}/${p}`);
    return `  <h2 id="${p}">${esc(pageTitle(t, p))}</h2>\n` +
      secs.map((x) => `  <h3>${esc(x.title)}</h3>\n  <p>${linkify(x.text, rtl)}</p>`).join('\n');
  }).join('\n\n');

  const html = `<!DOCTYPE html>
<html lang="${code}"${rtl ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.settingsLegal)} – Posturo</title>
<meta name="description" content="${esc(s.lead)}">
${alternates}
<link rel="stylesheet" href="../style.css">
</head>
<body>
<!-- Erzeugt aus LEGAL_CONTENT der App (Repository posturo, Branch "sprachen"). Nicht von Hand bearbeiten. -->

<header>
  <div class="head-inner">
    <nav class="langs" aria-label="${esc(s.lang)}">${langs}</nav>
    <a class="brand" href="${home}">POSTURO<span>${esc(t.appTagline)}</span></a>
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
  </div>
</footer>

</body>
</html>
`;
  fs.writeFileSync(path.join(outDir, code + '.html'), html);
}
console.log('geschrieben:', Object.keys(LANGS).length, 'Seiten');
