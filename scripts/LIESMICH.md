# Skripte der Webseite

Alle Skripte laufen aus dem Ordner der Webseite. Die App liegt daneben als `../posturo`
(Branch `main`); Texte, Rechtstexte und Bilder kommen von dort.

| Skript | erzeugt | Quelle |
|---|---|---|
| `startseiten-bauen.js` | `<sprache>/index.html` (77 Sprachen neben Deutsch) | erste 29 Sprachen: `startseiten-texte.js`, `startseiten-aufbau.js`; die 49 vom 24.12.: `startseiten-weitere.js` mit `weitere/*.txt`; für alle Kacheln, Kauftabelle, Testphase und Beschriftungen aus der App (`app-texte.js`) |
| `rechtstexte-bauen.js` | `recht/<sprache>.html` | `LEGAL_CONTENT` der App, Lizenz der Vorlesestimmen aus `src/natural-voice-licence.ts` |
| `gemeinsam-einsetzen.js` | Bausteine in `index.html`, `support.html`, `datenschutz.html`, `impressum.html` | `sprachen.js`, `startseiten-aufbau.js` |
| `bilder-bauen.py` | `img/screens/`, `img/og/`, Favicon und App-Symbole | Store-Bilder 1.8 mit der neuen Muskelfigur (Zweig `store-bilder`, reine Google-Play-Sprachen Projektordner `store-1.8/play-quellen`, Bild 1 dort aus `store-1.7/play-quellen`) und `resources/icon.png` der App |
| `pruefen.js` | nichts; meldet tote Links, Sprungmarken, vergessene Platzhalter und den alten Namen | alle Seiten |

Gemeinsame Bausteine (Symbole, Vorschau beim Teilen, Kopfzeile mit Sprachwahl, Bilderleiste,
Store-Link, Profil-Links) stehen einmal in `sprachen.js`.

Satz des Gründers und die Häufigen Fragen stehen für die **ersten 29 Sprachen**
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
node scripts/pruefen.js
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

## 78 Sprachen (seit 24.12.2026)

Die Webseite hat dieselben 78 Sprachen wie App 1.7 (`ALLE` in `sprachen.js`; `startseiten-bauen.js` bricht ab, wenn
die Liste von `LANGUAGES` der App abweicht). Adressen: `<code>/` und `recht/<code>.html`, für Traditionelles
Chinesisch `zh-Hant/`. Die Adressen in den Stores (`support.html`, `datenschutz.html`, Startseite) sind für alle
Sprachen dieselben und dürfen sich nicht ändern. Von rechts nach links: `RTL` (ar, fa, he, ur). Die Sprachwahl
sortiert lateinische Schrift nach Alphabet, danach die anderen Schriften.

**Zwei Bauarten:** Die ersten 29 Sprachen haben eigene Texte für alle Fragen. Die 49 neuen haben nur 31 eigene Zeilen
(`weitere/*.txt`, ein Block `## <code>` je Sprache, Reihenfolge = `ZEILEN` in `startseiten-weitere.js`); Rechtliches,
Gesten, Sicherung, Weitergeben und Impressum kommen aus der App. Anrede und Begriffe wie in der App. Die neuen Texte
sind noch **nicht von Muttersprachlern gegengelesen**.

**Eine neue Sprache:** Zeile in `ALLE` und `OG_LOCALE` (`sprachen.js`), Block in `weitere/`, zwei Abzeichen in
`img/badges/`, Code in `LANGS` von `bilder-bauen.py` (ohne Store-Bilder in `ERSATZ`: zeigt die englischen, zurzeit
ga uz ha yo bs zu as), Bilder nur für diese Sprache erzeugen (dritter Aufrufwert). Danach neu bauen und `pruefen.js`.
In der App die Sprache in `FAQ_LANGS` (`src/domain.ts`) ergänzen, sonst führt „Häufige Fragen“ auf die englische Seite.
**Offen:** Dort fehlen die 49 Sprachen noch (App-Repo war während der Prüfung von 1.7 gesperrt; gehört in 1.8).
