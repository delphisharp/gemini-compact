#!/usr/bin/env python3
"""Generate the GC icon set (G top-left, C bottom-right)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT_PATH = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

def lerp(a, b, t):
    return round(a + (b - a) * t)

def make_icon(size):
    S = 1024
    # diagonal gradient background
    grad = Image.new("RGB", (S, S))
    px = grad.load()
    c1 = (79, 70, 229)    # indigo
    c2 = (13, 148, 136)   # teal
    for y in range(S):
        for x in range(S):
            t = (x + y) / (2 * S - 2)
            px[x, y] = (lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t))

    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=255)

    icon = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    icon.paste(grad, (0, 0), mask)

    draw = ImageDraw.Draw(icon)
    font = ImageFont.truetype(FONT_PATH, int(S * 0.56))

    # G top-left
    g = "G"
    gb = draw.textbbox((0, 0), g, font=font)
    gw, gh = gb[2] - gb[0], gb[3] - gb[1]
    gx = int(S * 0.07) - gb[0]
    gy = int(S * 0.05) - gb[1]
    draw.text((gx, gy), g, font=font, fill=(255, 255, 255, 255))

    # C bottom-right
    c = "C"
    cb = draw.textbbox((0, 0), c, font=font)
    cw, ch = cb[2] - cb[0], cb[3] - cb[1]
    cx = S - int(S * 0.07) - cw - cb[0]
    cy = S - int(S * 0.05) - ch - cb[1]
    draw.text((cx, cy), c, font=font, fill=(255, 255, 255, 235))

    # subtle inner border for definition on dark toolbars
    draw.rounded_rectangle([2, 2, S - 3, S - 3], radius=int(S * 0.22), outline=(255, 255, 255, 46), width=10)

    return icon.resize((size, size), Image.LANCZOS)

for size in (16, 32, 48, 128):
    make_icon(size).save(ROOT / "icons" / f"icon{size}.png")

# 300x300 store logo
make_icon(300).save(ROOT / "store-assets" / "logo-300.png")
print("generated")
