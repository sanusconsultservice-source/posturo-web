# Skripte der Webseite

Alle Skripte laufen aus dem Ordner der Webseite. Die App liegt daneben als `../posturo`
(Branch `main`); Texte, Rechtstexte und Bilder kommen von dort.

| Skript | erzeugt | Quelle |
|---|---|---|
| `startseiten-bauen.js` | `<sprache>/index.html` (28 Sprachen neben Deutsch) | `startseiten-texte.js`, `startseiten-aufbau.js` + Beschriftungen der App |
| `rechtstexte-bauen.js` | `recht/<sprache>.html` | `LEGAL_CONTENT` der App, Lizenz der Vorlesestimmen aus `src/natural-voice-licence.ts` |
| `gemeinsam-einsetzen.js` | Bausteine in `index.html`, `support.html`, `datenschutz.html`, `impressum.html` | `sprachen.js`, `startseiten-aufbau.js` |
| `bilder-bauen.py` | `img/screens/`, `img/og/`, Favicon und App-Symbole | Store-Bilder 1.7 (`store-bilder` bzw. Projektordner `store-1.7/bilder`) und `resources/icon.png` der App |

Gemeinsame Bausteine (Symbole, Vorschau beim Teilen, Kopfzeile mit Sprachwahl, Bilderleiste,
Store-Link, Profil-Links) stehen einmal in `sprachen.js`.

Funktionskacheln, Satz des Gründers und die Häufigen Fragen stehen für **alle 29 Sprachen**
(Deutsch eingeschlossen) in `startseiten-aufbau.js`. Eine neue Frage kommt dort in jede Sprache
und in `FAQ_GRUPPEN`; die deutsche Seite `support.html` bekommt sie über
`gemeinsam-einsetzen.js` (Markierung `gemeinsam:fragen`), nicht von Hand.

Die Texte dürfen nichts bewerten oder versprechen, was die App nicht hält (keine Diagnose,
keine Messung, keine Heilwirkung) - dieselbe Grenze wie in der App (CLAUDE.md,
Medizinprodukt-Abgrenzung).

## Alles neu bauen

```
node scripts/startseiten-bauen.js ../posturo/src/SkoliosePrototyp.tsx
node scripts/rechtstexte-bauen.js ../posturo/src/SkoliosePrototyp.tsx recht
node scripts/gemeinsam-einsetzen.js ../posturo/src/SkoliosePrototyp.tsx
```

Bilder nur, wenn sich die Store-Bilder oder das App-Symbol geändert haben:

```
python3 scripts/bilder-bauen.py ../posturo/store/bildschirmfotos ../posturo/resources/icon.png
```

## Am Tag der Apple-Freigabe

1. In `sprachen.js` `APP_STORE_LIVE = true` setzen.
2. Die drei Befehle unter „Alles neu bauen“ ausführen. Danach steht auf allen 14 Startseiten
   unter dem Einleitungssatz der Link „Posmova im App Store“ (in der jeweiligen Sprache).
   (Erledigt; seit 18.12.2026 auf allen 29 Startseiten.)

## Store-Abzeichen

Seit 19.12.2026 stehen unter dem Einleitungssatz statt des Textlinks die offiziellen Abzeichen
„Laden im App Store“ und „Jetzt bei Google Play“ in der Sprache der Seite (`storeLink` in
`sprachen.js`, Dateien in `img/badges/`, Herkunft in `img/badges/LIESMICH.md`). Sie liegen auf
der Website selbst, nichts wird von Apple oder Google nachgeladen. Eine neue Sprache braucht
`appstore-<code>.svg`, `googleplay-<code>.svg` und eine Zeile in `PLAY_TEXT`.

## Ein neues Profil (z. B. YouTube)

In `sprachen.js` unter `PROFILE` ergänzen **und** in der Datenschutzerklärung (Teil 4 in
`datenschutz.html`, Absatz „Social media“ in `startseiten-texte.js`) nennen, dann neu bauen.

## 29 Sprachen (seit 18.12.2026)

Die Webseite hat dieselben 29 Sprachen wie die App (`LANGS` in `sprachen.js`, Reihenfolge wie
`LANGUAGES` der App, Deutsch vorn). Neu waren uk, nl, sv, ro, el, da, nb, fi, cs, hu, hr, id, fa,
vi, sq. Von rechts nach links: `RTL` in `sprachen.js` (ar, fa). Anrede und Begriffe wie in der App
(CLAUDE.md der App, Abschnitt je Sprache). Die Zahl der Sprachen steht in jeder Sprache in der
Frage „Welche Sprachen?“ (`faq[7]` in `startseiten-texte.js`, Deutsch in `DE_FAQ`) - bei einer
neuen Sprache dort nachziehen.

**Eine neue Sprache:** Zeile in `LANGS`, `OG_LOCALE`, `STORE_TEXT`, `PLAY_TEXT` (`sprachen.js`), zwei Abzeichen in `img/badges/`; Block in
`startseiten-texte.js` und `T` in `startseiten-aufbau.js`; Zeile in `S` (`rechtstexte-bauen.js`);
Anführungszeichen in `quote` (`startseiten-bauen.js`); Sprache in `LANGS` von `bilder-bauen.py`
(ohne Store-Bilder in `ERSATZ`, wie fa und sq mit den englischen). In der App `FAQ_LANGS`
(domain.ts) ergänzen, sonst führt „Häufige Fragen“ auf die englische Seite. Fachlich und
sprachlich sind die neuen Seiten noch von Muttersprachlern gegenzulesen.
