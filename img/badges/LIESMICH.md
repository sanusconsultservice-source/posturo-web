# Store-Abzeichen

Offizielle Abzeichen von Apple und Google, je Sprache der Website eine Datei. Sie liegen hier,
damit kein Besuch eine Anfrage an Apple oder Google auslöst. Nicht verändern außer wie unten
beschrieben (die Richtlinien beider Firmen verbieten eigene Fassungen).

**App Store** (`appstore-<code>.svg`): schwarze Abzeichen „Download on the App Store“ aus dem
Marketing-Werkzeug von Apple (tools.applemediaservices.com), hier übernommen aus dem Spiegel
github.com/kagisearch/kite-public (`static/badges/app-store/<LAND>/black.svg`). Zuordnung:
de DE, en US, es ES, ru RU, pt PTBR, pl PL, fr FR, zh CNSC, ja JP, it IT, tr TR, ko KR, hi IN,
ar AR, uk UA, nl NL, sv SE, ro RO, el GR, da DK, nb NO, fi FI, cs CZ, hu HU, hr HR, id ID,
vi VN. **Persisch und Albanisch:** Apple hat dafür kein Abzeichen, die Dateien sind das englische.

**Google Play** (`googleplay-<code>.svg`): Abzeichen „Get it on Google Play“ aus
play.google.com/intl/en_us/badges (Stand Januar 2025), übernommen aus
github.com/pioug/google-play-badges (`svg/<sprache>.svg`). Zuordnung pt → pt-BR, zh → zh-CN,
ar → ar-SA, nb → nb-NO, sonst derselbe Code. Dort fehlt der graue Rand des Originals; er ist
vor `</svg>` wieder eingesetzt (`rect`, Strich #a6a6a6, 1,8 breit, Ecken 8).

Größe auf der Seite: 40 Punkte hoch (`BADGE_H` in `scripts/sprachen.js`), Breite aus der
`viewBox` der Datei.
