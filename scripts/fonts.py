"""Builds the small font files of src/fonts from the published ones.

    pip install fonttools brotli
    npm i @vexflow-fonts/bravura @fontsource-variable/frank-ruhl-libre @fontsource/ibm-plex-sans-hebrew   (anywhere)
    python3 scripts/fonts.py <that folder>/node_modules

Music: the signs of Bravura (Steinberg, SIL OFL 1.1) that the engravers draw. The licence keeps the
name "Bravura" for the untouched font, so the cut one is called "HL Music".
Letters: Frank Ruhl Libre and IBM Plex Sans Hebrew (both SIL OFL 1.1), Hebrew and Latin only."""

import shutil
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "src" / "fonts"
# staves and brackets, barlines, clefs, meters, heads, notes and dots, stems and flags, accidentals,
# articulation, fermatas, rests, repeats, dynamics, ornaments, tuplets
RANGES = [(0xE000, 0xE00F), (0xE030, 0xE04F), (0xE050, 0xE07F), (0xE080, 0xE09F), (0xE0A0, 0xE0AF), (0xE0F4, 0xE0FC), (0xE1D0, 0xE1EF),
          (0xE210, 0xE21F), (0xE240, 0xE253), (0xE260, 0xE26F), (0xE4A0, 0xE4CF), (0xE4E0, 0xE4F7), (0xE500, 0xE50F), (0xE520, 0xE54F),
          (0xE560, 0xE56F), (0xE880, 0xE88F)]

font = TTFont(SRC / "@vexflow-fonts/bravura/bravura.otf")
opts = subset.Options(flavor="woff2", layout_features=[], notdef_outline=True, name_IDs=[0, 1, 2, 3, 4, 5, 6, 13, 14], hinting=False, desubroutinize=True)
cut = subset.Subsetter(opts)
cut.populate(unicodes=[0x20] + [c for a, b in RANGES for c in range(a, b + 1)])
cut.subset(font)
for n in font["name"].names:
    if n.nameID in (1, 3, 4, 6):
        n.string = "HLMusic" if n.nameID == 6 else "HL Music"
cff = font["CFF "].cff
cff.fontNames = ["HLMusic"]
cff.topDictIndex[0].FullName = cff.topDictIndex[0].FamilyName = "HL Music"
font.flavor = "woff2"
OUT.mkdir(exist_ok=True)
font.save(OUT / "music.woff2")

for lang in ("hebrew", "latin"):
    shutil.copy(SRC / f"@fontsource-variable/frank-ruhl-libre/files/frank-ruhl-libre-{lang}-wght-normal.woff2", OUT / f"frank-{lang}.woff2")
    for w in (400, 500, 600, 700):
        shutil.copy(SRC / f"@fontsource/ibm-plex-sans-hebrew/files/ibm-plex-sans-hebrew-{lang}-{w}-normal.woff2", OUT / f"plex-{lang}-{w}.woff2")
for f in sorted(OUT.glob("*.woff2")):
    print(f.name, f.stat().st_size)
