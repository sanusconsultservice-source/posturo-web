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

// Sprachwahl als eine Zeile, wie sie im Kopf jeder Seite steht. `ziel(code)` liefert den Link.
const sprachwahl = (aktiv, ziel) =>
  `<div class="langs">${LANGS.map(
    ([c, flag, name]) =>
      `<a href="${ziel(c)}" lang="${c}" hreflang="${c}" title="${name}"${c === aktiv ? ' aria-current="true"' : ''}><span class="flag">${flag}</span>${c.toUpperCase()}</a>`
  ).join('')}</div>`;

module.exports = { LANGS, startseite, sprachwahl };
