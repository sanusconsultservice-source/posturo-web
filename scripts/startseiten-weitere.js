// Startseiten der 49 Sprachen, die am 24.12.2026 dazukamen (App 1.7 hat 78 Sprachen).
//
// Anders als die ersten 29 Sprachen (startseiten-texte.js, startseiten-aufbau.js) haben sie nur 31 eigene Zeilen je
// Sprache (Ordner weitere/, Reihenfolge = ZEILEN unten). Alles, was die App schon in der Sprache sagt (Rechtliches,
// Gesten, Sicherung, Weitergeben, Kontakt), kommt von dort: weniger zu uebersetzen und nie auf altem Stand.
const fs = require('fs');
const path = require('path');

const ZEILEN = [
  'metaDesc', 'h1', 'lead', 'featTitle', 'navSupport', 'founderRole', 'founderQuote', 'reply', 'geraete',
  'costQ', 'costA', 'restoreQ', 'restoreA', 'storeQ', 'storeA', 'updateQ', 'updateA', 'moveQ', 'moveA',
  'devicesQ', 'devicesA', 'langsQ', 'langsA', 'privWeb', 'privSocial', 'privLinks', 'imprintLink', 'standWort',
  'rechtLead', 'rechtWeb', 'home',
];
// Platzhalter, die in der Zeile stehen muessen; ein vergessener faellt sonst niemandem auf.
const PFLICHT = {
  reply: ['{settings}', '{feedback}'], costA: ['{trial}'], restoreA: ['{settings}', '{restore}'],
  moveA: ['{settings}', '{backup}'], langsA: ['{anzahl}', '{langs}', '{settings}'],
  privLinks: ['{appPrivacy}', '{dePrivacy}'], imprintLink: ['{appImprint}'],
};

const ZUSATZ = {};
for (const datei of fs.readdirSync(path.join(__dirname, 'weitere')).filter((f) => f.endsWith('.txt'))) {
  const bloecke = fs.readFileSync(path.join(__dirname, 'weitere', datei), 'utf8').split(/^## /m).slice(1);
  for (const block of bloecke) {
    const [code, ...zeilen] = block.trimEnd().split('\n');
    if (ZUSATZ[code]) throw new Error('Sprache doppelt: ' + code);
    if (zeilen.length !== ZEILEN.length) throw new Error(`${datei}, ${code}: ${zeilen.length} statt ${ZEILEN.length} Zeilen`);
    ZUSATZ[code] = Object.fromEntries(ZEILEN.map((name, i) => [name, zeilen[i].trim()]));
    for (const [name, marken] of Object.entries(PFLICHT))
      for (const m of marken) if (!ZUSATZ[code][name].includes(m)) throw new Error(`${code}.${name}: ${m} fehlt`);
  }
}

// Anfuehrungszeichen wie in der App: dort steht der Name der Einstellungen in Anfuehrungszeichen.
const anfuehrung = (t, o) => {
  const text = o.dataRows[1].text;
  const i = text.indexOf(t.settingsTitle);
  const paar = i > 0 ? [text[i - 1], text[i + t.settingsTitle.length]] : [];
  return paar.length === 2 && /[„“”«»‘’「]/.test(paar[0]) && /[„“”«»‘’」]/.test(paar[1]) ? paar : ['“', '”'];
};

// „Telefon: +49 …“ -> „Telefon“; die Umlenkzeichen fuer Hebraeisch und Urdu fallen weg.
const beschriftung = (zeile, wert) =>
  zeile.slice(0, zeile.indexOf(wert)).replace(/[\u2066-\u2069]/g, '').replace(/[\s:：՝-]+$/, '');

// Texte einer Sprache in der Form, die startseiten-bauen.js auch fuer die ersten 29 Sprachen benutzt.
const texte = (code, t, o, l, esc) => {
  const z = ZUSATZ[code];
  if (!z) return null;
  const [angaben, kontakt, ust] = l.impressum;
  const [, inhaber, , , land] = angaben.text.split('\n');
  const [telefon, mail] = kontakt.text.split('\n');
  const absatz = (a) => `<strong>${esc(a.title)}</strong><br>${esc(a.text)}`;
  const fett = (s) => s.replace(/<(\/?)b>/g, '<$1strong>');
  const geste = (name) => `${t['gesture' + name]}: ${t['gesture' + name + 'Do']}`;
  return {
    ...z,
    navPrivacy: t.legalDatenschutz,
    navImprint: t.legalImpressum,
    langLabel: t.settingsLanguage,
    noteStrong: o.howNot,
    note: o.legalIntro,
    contactIntro: t.feedbackHint,
    faqTitle: t.faqButton,
    privApp: `${absatz(l.datenschutz[5])}</p>\n\n  <p>${absatz(l.datenschutz[6])}`,
    privWeb: fett(z.privWeb),
    privSocial: fett(z.privSocial),
    imprintLabel: angaben.title,
    owner: beschriftung(inhaber, 'Jan-Lukas'),
    country: land,
    contact: kontakt.title,
    phoneLabel: beschriftung(telefon, '+49'),
    emailLabel: beschriftung(mail, 'sanusconsultservice'),
    vat: ust.title,
    vatVoll: true,
    fragen: [
      [t.unlockTitle, [[z.costQ, z.costA], [z.restoreQ, z.restoreA]]],
      [o.howTitle, [[t.gestureGuideTitle, `${['Swipe', 'Pinch', 'DoubleTap', 'Tap'].map(geste).join('\n')}\n${t.gestureGuideAgain}`]]],
      [o.dataTitle, [[z.storeQ, z.storeA], [z.updateQ, z.updateA], [o.dataRows[1].title, o.dataRows[1].text], [z.moveQ, z.moveA]]],
      [o.tourPdfTitle, [[o.tourPdfTitle, o.tourPdfLead], [o.dataRows[2].title, o.dataRows[2].text]]],
      [t.legalHaftungTitle, [0, 2, 3].map((i) => [l.haftung[i].title, l.haftung[i].text])],
      [z.geraete, [[z.devicesQ, z.devicesA], [z.langsQ, z.langsA]]],
    ],
  };
};

// Steht unten auf den Startseiten dieser Sprachen; bei inhaltlichen Aenderungen nachziehen.
const STAND = new Date(Date.UTC(2026, 11, 24));
const datum = (locale, tag) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn' }).format(tag);

module.exports = { STAND, ZUSATZ, anfuehrung, texte, datum };
