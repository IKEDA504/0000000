#!/usr/bin/env python3
"""マイクラ風の文字を透過PNGにする(要 Pillow)。

例: python3 render_text.py "ダイヤを\n発見!" out.png --size 128 --color yellow --outline
"""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

FONT = Path(__file__).resolve().parent.parent / "assets" / "x12y16pxMaruMonica.ttf"
COLORS = {
    "white": "FFFFFF", "yellow": "FFFF55", "gold": "FFAA00", "red": "FF5555",
    "green": "55FF55", "aqua": "55FFFF", "pink": "FF55FF", "gray": "AAAAAA",
}


def main():
    p = argparse.ArgumentParser()
    p.add_argument("text", help=r"改行は \n")
    p.add_argument("out")
    p.add_argument("--size", type=int, default=128, help="16の倍数")
    p.add_argument("--color", default="white", help="色名または16進(例 FFFF55)")
    p.add_argument("--outline", action="store_true", help="1ドットの黒フチを付ける")
    p.add_argument("--box", action="store_true", help="半透明の黒い帯を敷く")
    a = p.parse_args()
    if a.size < 16 or a.size % 16:
        p.error("--size は16の倍数にする(ドットが崩れるため)")

    hexa = COLORS.get(a.color, a.color).lstrip("#")
    rgb = tuple(int(hexa[i:i + 2], 16) for i in (0, 2, 4))
    shadow = tuple(c // 4 for c in rgb)
    lines = a.text.replace("\\n", "\n").split("\n")

    # 原寸16pxでアンチエイリアスなしに描き、最近傍で整数倍に拡大する
    font = ImageFont.truetype(str(FONT), 16)
    pad, step = 3, 18
    w = max(int(font.getlength(s)) for s in lines) + pad * 2 + 1
    h = step * len(lines) + pad * 2
    mask = Image.new("1", (w, h))
    d = ImageDraw.Draw(mask)
    d.fontmode = "1"
    for i, s in enumerate(lines):
        x = (w - 1 - int(font.getlength(s))) // 2
        d.text((x, pad + i * step), s, font=font, fill=1)

    img = Image.new("RGBA", (w, h), (0, 0, 0, 128 if a.box else 0))
    if a.outline:
        for dx in (-1, 0, 1, 2):
            for dy in (-1, 0, 1, 2):
                img.paste((0, 0, 0, 255), (dx, dy), mask)
    img.paste(shadow + (255,), (1, 1), mask)
    img.paste(rgb + (255,), (0, 0), mask)
    k = a.size // 16
    img.resize((w * k, h * k), Image.NEAREST).save(a.out)


if __name__ == "__main__":
    main()
