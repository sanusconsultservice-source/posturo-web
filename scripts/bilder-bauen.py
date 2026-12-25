#!/usr/bin/env python3
"""Bilder der Webseite aus den Store-Bildern und dem App-Symbol der App erzeugen.

Aufruf (aus dem Ordner der Webseite; die App liegt daneben, Branch "store-bilder" ausgecheckt
oder die Bilder sonstwie nach ../posturo/store/bildschirmfotos gelegt):
    python3 scripts/bilder-bauen.py ../posturo/store/bildschirmfotos ../posturo/resources/icon.png

Mehrere Bilderordner mit Komma, danach wahlweise nur einzelne Sprachen (ebenfalls mit Komma):
    python3 scripts/bilder-bauen.py store-bilder/store/bildschirmfotos,store-1.8/play-quellen,store-1.7/play-quellen ../posturo/resources/icon.png fa,sq

Quelle seit 25.12.2026 die Store-Bilder 1.8 mit der neuen Muskelfigur (<sprache>-iphone-<nr>.jpg): App-Store-Sprachen
im Zweig "store-bilder", reine Google-Play-Sprachen in store-1.8/play-quellen. Dort fehlt meist Bild 1 (Skelett, seit 1.7
unveraendert), es kommt aus store-1.7/play-quellen - die Reihenfolge der Ordner zaehlt, der neueste zuerst. Sieben Sprachen
haben gar keine Store-Bilder und bekommen die englischen (ERSATZ). Das Symbol aus `main` nehmen, im Zweig "store-bilder"
liegt noch das alte.

Erzeugt:
  img/screens/<sprache>-<nr>.jpg     Bildschirme fuer die Bilderleiste der Startseiten, 400 px breit
                                     (nr = Nummer des Store-Bildes, siehe BILDER in sprachen.js)
  img/og/<sprache>.jpg               Vorschaubild beim Teilen (Facebook, WhatsApp ...), 1200 x 630
  favicon.ico, img/icon-32.png, img/apple-touch-icon.png, img/icon-192.png

Warum klein gerechnet: Die Store-Bilder sind 1320 x 2868 px und gut 200 KB gross. In der
Bilderleiste stehen sie 180 px breit; 400 px reichen auch fuer Retina, und 70 Bilder bleiben
so zusammen bei rund 3 MB statt 15 MB. JPEG statt WebP: Die Seite soll auch auf Geraeten vor iOS 14 laufen, die kein WebP koennen (die App selbst braucht seit 09.12. iOS 15).

Das Vorschaubild traegt keinen uebersetzten Text: nur das Logo-Wort und drei Bildschirme der
jeweiligen Sprache. Uebersetzter Text in einem Bild wuerde bei Arabisch, Hindi und den
CJK-Sprachen eigene Schriften und Satzregeln brauchen und bei jeder Umformulierung veralten.
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

LANGS = ['de', 'en', 'es', 'ru', 'pt', 'pl', 'fr', 'zh', 'ja', 'it', 'tr', 'ko', 'hi', 'ar',
         'uk', 'nl', 'sv', 'ro', 'el', 'da', 'nb', 'fi', 'cs', 'hu', 'hr', 'id', 'fa', 'vi', 'sq',
         'zh-Hant', 'bn', 'sr', 'bg', 'sl', 'sw', 'sk', 'ca', 'he', 'ur', 'th', 'ms', 'fil', 'lt', 'lv',
         'et', 'is', 'ga', 'uz', 'ta', 'te', 'kn', 'mr', 'gu', 'pa', 'az', 'kk', 'ha', 'yo', 'ml', 'or',
         'am', 'bs', 'gl', 'eu', 'af', 'hy', 'ka', 'zu', 'be', 'mk', 'ky', 'mn', 'ne', 'si', 'as', 'my',
         'km', 'lo']
ERSATZ = {c: 'en' for c in ('ga', 'uz', 'ha', 'yo', 'bs', 'zu', 'as')}
# Store-Bilder der Bilderleiste (wie BILDER in sprachen.js) und die drei des Vorschaubilds.
LEISTE = [7, 1, 2, 5, 8]
VORSCHAU = [1, 2, 7]
GRUEN = (15, 61, 51)  # Hintergrund des App-Symbols

src_dirs, icon_path = sys.argv[1].split(','), sys.argv[2]
NUR = sys.argv[3].split(',') if len(sys.argv) > 3 else LANGS
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
font_path = os.path.join(os.path.dirname(icon_path), '..', 'src', 'fonts', 'fraunces-latin-600-normal.woff2')
os.makedirs(os.path.join(root, 'img', 'screens'), exist_ok=True)
os.makedirs(os.path.join(root, 'img', 'og'), exist_ok=True)


def rund(im, radius):
    maske = Image.new('L', im.size, 0)
    ImageDraw.Draw(maske).rounded_rectangle([0, 0, im.size[0] - 1, im.size[1] - 1], radius, fill=255)
    im = im.convert('RGBA')
    im.putalpha(maske)
    return im


def store_bild(code, nr):
    name = f'{ERSATZ.get(code, code)}-iphone-{nr}.jpg'
    return next(p for p in (os.path.join(d, name) for d in src_dirs) if os.path.exists(p))


for code in NUR:
    bilder = {i: Image.open(store_bild(code, i)).convert('RGB') for i in LEISTE}

    # Bilderleiste
    for i, im in bilder.items():
        w = 400
        h = round(im.size[1] * w / im.size[0])
        im.resize((w, h), Image.LANCZOS).save(
            os.path.join(root, 'img', 'screens', f'{code}-{i}.jpg'), quality=78, optimize=True, progressive=True)

    # Vorschaubild: links Symbol und Wortmarke, rechts Skelett, Muskulatur und vorn der Bericht
    # (er ist das, wofuer bezahlt wird; siehe Aufgabe zur Store-Beschreibung vom 03.12.).
    og = Image.new('RGB', (1200, 630), GRUEN)
    d = ImageDraw.Draw(og)
    sym = Image.open(icon_path).convert('RGB').resize((150, 150), Image.LANCZOS)
    og.paste(rund(sym, 34), (70, 170), rund(sym, 34))
    schrift = ImageFont.truetype(font_path, 76)
    d.text((70, 350), 'POSMOVA', font=schrift, fill=(240, 246, 244))
    d.line([(74, 452), (300, 452)], fill=(95, 191, 174), width=4)
    for n, (idx, x, y) in enumerate(zip(VORSCHAU, [560, 730, 900], [70, 110, 150])):
        b = bilder[idx]
        w = 250
        h = round(b.size[1] * w / b.size[0])
        b = rund(b.resize((w, h), Image.LANCZOS), 26)
        schatten = Image.new('RGBA', (w + 60, h + 60), (0, 0, 0, 0))
        ImageDraw.Draw(schatten).rounded_rectangle([30, 36, w + 30, h + 36], 26, fill=(0, 0, 0, 120))
        schatten = schatten.filter(ImageFilter.GaussianBlur(14))
        og.paste(schatten, (x - 30, y - 30), schatten)
        og.paste(b, (x, y), b)
    og.save(os.path.join(root, 'img', 'og', f'{code}.jpg'), quality=82, optimize=True, progressive=True)

# Symbole
icon = Image.open(icon_path).convert('RGB')
icon.save(os.path.join(root, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
icon.resize((32, 32), Image.LANCZOS).save(os.path.join(root, 'img', 'icon-32.png'), optimize=True)
icon.resize((180, 180), Image.LANCZOS).save(os.path.join(root, 'img', 'apple-touch-icon.png'), optimize=True)
icon.resize((192, 192), Image.LANCZOS).save(os.path.join(root, 'img', 'icon-192.png'), optimize=True)
print('Bilder geschrieben:', len(NUR), 'Sprachen')
