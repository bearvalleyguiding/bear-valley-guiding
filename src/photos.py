"""Cuts the source photos to the sizes the pages use.
Run: python3 src/photos.py <folder holding hero, blind, waterfowl, salmon and the camp photos front, side, kitchen, table, fall>"""
import sys
from pathlib import Path
from PIL import Image
src, out = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / "site" / "img"
# output: (source, width:height, where to centre the crop 0..1 across and down, widest output)
cuts = {
    "hero-wide": ("hero", 16 / 9, .5, .5, 2400), "hero-tall": ("hero", 4 / 5, .835, .5, 1300), "hero-thumb": ("hero", 3 / 2, .9, .6, 760),
    "bear-wide": ("blind", 21 / 9, .5, .35, 2100), "bear-tall": ("blind", 4 / 5, .4, .5, 1000), "blind": ("blind", 4 / 5, .62, .5, 1000),
    "waterfowl-thumb": ("waterfowl", 3 / 2, 0, .5, 760),
    "salmon-wide": ("salmon", 21 / 9, .5, .6, 2100), "salmon-tall": ("salmon", 4 / 5, .9, .5, 1000), "salmon-thumb": ("salmon", 3 / 2, 1, .5, 760),
}
for name, (photo, ratio, cx, cy, widest) in cuts.items():
    im = Image.open(next(src.glob(photo + ".*"))).convert("RGB")
    w, h = im.size
    cw, ch = (w, round(w / ratio)) if w / h < ratio else (round(h * ratio), h)
    x, y = round((w - cw) * cx), round((h - ch) * cy)
    im = im.crop((x, y, x + cw, y + ch))
    if cw > widest:
        im = im.resize((widest, round(widest / ratio)), Image.LANCZOS)
    im.save(out / f"{name}.webp", quality=80, method=6)
    print(name, im.size, (out / f"{name}.webp").stat().st_size // 1024, "KB")

# The sunrise side of the home photo, without the bear. It sits behind the price.
im = Image.open(next(src.glob("hero.*"))).convert("RGB")
w, h = im.size
im = im.crop((0, round(h * .1), round(w * .53), round(h * .62)))
im.thumbnail((2000, 2000))
im.save(out / "lake.webp", quality=80, method=6)
print("lake", im.size)

# Real photos of the camp. Each box is left, top, right, bottom on the 1500 x 2000 originals. Nothing else is changed in them.
camp = {
    "camp-front": ("front", (0, 40, 1500, 1915), 1000),
    "camp-deck": ("side", (200, 260, 1480, 1860), 1000), "camp-kitchen": ("kitchen", (60, 130, 1480, 1905), 1000),
    "camp-table": ("table", (0, 0, 1500, 1875), 1000), "camp-fall": ("fall", (0, 430, 1500, 1630), 1400),
}
for name, (photo, box, wide) in camp.items():
    im = Image.open(next(src.glob(photo + ".*"))).convert("RGB").crop(box)
    im = im.resize((wide, round(wide * im.height / im.width)), Image.LANCZOS)
    im.save(out / f"{name}.webp", quality=68, method=6)
    print(name, im.size, (out / f"{name}.webp").stat().st_size // 1024, "KB")
