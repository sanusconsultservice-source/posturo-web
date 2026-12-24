// Texte aus der App fuer die Startseiten: Beschriftungen, Kacheln und die Tabelle „kostenlos / Vollversion“.
//
// Seit 24.12.2026 (App 1.7) kommen Kacheln und Kauftabelle aus der App statt aus eigenen Texten der Webseite.
// Grund: Die eigenen Kacheln und die Antwort „Was kostet Posmova?“ blieben bei jeder neuen Fassung stehen (kein
// Wort zu Dehnen, Beschwerden, Testphase), waehrend die App in allen Sprachen auf dem Stand ist. Wer die App
// aendert, baut die Webseite nur neu.
const fs = require('fs');
const vm = require('vm');

const ladeApp = (appPath) => {
  const src = fs.readFileSync(appPath, 'utf8');
  // Reine Objekt-Literale ohne Typangaben, sie enden mit "};" am Zeilenanfang.
  const tabelle = (name) => {
    const start = src.indexOf(`const ${name} = {`);
    if (start < 0) throw new Error(name + ' nicht gefunden');
    return vm.runInNewContext('(' + src.slice(src.indexOf('{', start), src.indexOf('\n};\n', start) + 2) + ')');
  };
  const app = {
    T: tabelle('TRANSLATIONS'),
    O: tabelle('ONBOARDING_TEXT'),
    L: tabelle('LEGAL_CONTENT'),
    SPRACHEN: tabelle('LANGUAGES'),
  };
  // Zahl der Uebungen, die in der Kauftabelle fuer {n} steht (in der App: EXERCISES.length).
  const a = src.indexOf('\n  const EXERCISES = [');
  if (a < 0) throw new Error('EXERCISES nicht gefunden');
  app.uebungen = src.slice(a, src.indexOf('\n  ];\n', a)).split("\n      key: '").length - 1;
  // Eine falsche Zahl faellt auf der Seite niemandem auf; lieber abbrechen, wenn sich der Aufbau der Liste geaendert hat.
  if (app.uebungen < 100) throw new Error('Zahl der Uebungen unglaubwuerdig: ' + app.uebungen);
  return app;
};

// Die ersten vier Zeilen der Kauftabelle sind kostenlos (UNLOCK_INCLUDED_ROWS in der App).
const FREI = 4;
// Preis der Vollversion in Deutschland; die App selbst zeigt immer den Preis aus dem Store.
const PREIS = 9.99;

const kachelTexte = (t, o) => [
  ['modell', o.tourModelTitle, o.tourViewLead],
  ['werte', o.tourSetTitle, o.tourSetLead],
  ['bewegung', t.bodyStanceTitle, t.bodyStanceSub],
  ['uebung', t.menuUebungen, o.tourExLead],
  ['beschwerde', o.tourComplaintsTitle, o.tourComplaintsLead],
  ['pdf', o.tourPdfTitle, o.tourPdfLead],
  ['wirbel', t.menuWirbelsaeule, o.tourSpineLead],
  ['daten', o.dataTitle, `${o.dataRows[0].title}. ${o.dataRows[0].text}`],
];

const testphase = (t) => `${t.trialStartBtn}: ${t.trialTerms}`;

const preistabelle = (t, o, uebungen, esc) => {
  const preis = new Intl.NumberFormat(t.dateLocale, { style: 'currency', currency: 'EUR', numberingSystem: 'latn' }).format(PREIS);
  const liste = (von, bis) =>
    o.tourBuy.slice(von, bis).map((z) => `        <li>${esc(z.replace('{n}', uebungen))}</li>`).join('\n');
  return `<section class="plans" aria-labelledby="plans">
    <h2 id="plans">${esc(o.tourBuyTitle)}</h2>
    <div class="plan-grid">
      <div class="plan"><h3>${esc(o.buyColNo)}</h3><ul>
${liste(0, FREI)}
      </ul></div>
      <div class="plan plan-full"><h3>${esc(o.buyColYes)} · <bdi>${esc(preis)}</bdi></h3><ul>
${liste(FREI)}
      </ul></div>
    </div>
    <p class="plan-trial"><strong>${esc(t.trialStartBtn)}</strong><br>${esc(t.trialTerms)}</p>
    <p class="plan-foot">${esc(o.tourBuyFoot)}</p>
  </section>`;
};

module.exports = { ladeApp, kachelTexte, testphase, preistabelle };
