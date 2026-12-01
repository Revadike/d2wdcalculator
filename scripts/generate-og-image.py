#!/usr/bin/env python3
"""Render the 1200x630 OpenGraph card used for link previews.

Uses the same renderer as the damage-resist calculator's card, so the two cards
share one look. Requires Pillow and NumPy (pip install pillow numpy).
Run from anywhere: python scripts/generate-og-image.py
Output: assets/og-image.png
"""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "og-image.png"

W, H = 1200, 630
SS = 4

BG = (7, 8, 13)
MUTED = (154, 163, 184)
ACCENT = (167, 139, 250)
ACCENT_2 = (95, 208, 245)
GOLD = (231, 200, 115)

TOTAL = "+328%"
CX, CY = 930, 315


def px(value: float) -> int:
    return round(value * SS)


def load_font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    candidates = {
        "bold": ["segoeuib.ttf", "seguisb.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf"],
        "semibold": ["seguisb.ttf", "segoeuib.ttf", "DejaVuSans-Bold.ttf", "Arial Bold.ttf"],
        "regular": ["segoeui.ttf", "DejaVuSans.ttf", "Arial.ttf"],
    }[weight]
    folders = [
        Path(r"C:\Windows\Fonts"),
        Path("/usr/share/fonts/truetype/dejavu"),
        Path("/System/Library/Fonts"),
    ]
    for name in candidates:
        direct = Path(name)
        paths = [direct] if direct.is_file() else [folder / name for folder in folders]
        for path in paths:
            if path.is_file():
                return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def radial_glow(size, center, radius, color, strength, power=2.2):
    lw, lh = max(1, size[0] // 4), max(1, size[1] // 4)
    yy, xx = np.ogrid[0:lh, 0:lw]
    cx, cy = center[0] / 4, center[1] / 4
    dist = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / (radius / 4)
    alpha = np.clip(1 - dist, 0, 1) ** power * strength
    rgba = np.zeros((lh, lw, 4), dtype=np.uint8)
    rgba[..., 0], rgba[..., 1], rgba[..., 2] = color
    rgba[..., 3] = np.clip(alpha * 255, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA").resize(size, Image.BICUBIC)


def linear_gradient(size, c1, c2, angle=-35):
    lw, lh = max(1, size[0] // 4), max(1, size[1] // 4)
    yy, xx = np.mgrid[0:lh, 0:lw]
    rad = math.radians(angle)
    proj = xx * math.cos(rad) + yy * math.sin(rad)
    proj = (proj - proj.min()) / max(proj.max() - proj.min(), 1e-6)
    t = proj[..., None]
    arr = np.array(c1)[None, None, :] * (1 - t) + np.array(c2)[None, None, :] * t
    return Image.fromarray(arr.astype(np.uint8), "RGB").resize(size, Image.BICUBIC)


def gradient_mask_fill(canvas, mask, box, c1, c2, angle=-35):
    grad = linear_gradient((box[2] - box[0], box[3] - box[1]), c1, c2, angle)
    canvas.paste(grad, (box[0], box[1]), mask.crop(box))


def text_mask(size, xy, text, font):
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).text(xy, text, font=font, fill=255)
    return mask


def tracked_width(font, text, tracking):
    return sum(font.getlength(c) for c in text) + tracking * max(len(text) - 1, 0)


def draw_tracked(draw, xy, text, font, fill, tracking):
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += font.getlength(char) + tracking


def crosshair_glyph(size):
    """The favicon's crosshair, drawn as a stroke mask."""
    scale = size / 64
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    stroke = max(2, round(4.2 * scale))
    draw.ellipse((14 * scale, 15 * scale, 50 * scale, 51 * scale), outline=255, width=stroke)
    draw.ellipse((27 * scale, 28 * scale, 37 * scale, 38 * scale), fill=255)
    for x0, y0, x1, y1 in ((32, 5, 32, 18), (32, 48, 32, 61), (5, 33, 18, 33), (47, 33, 60, 33)):
        draw.line((x0 * scale, y0 * scale, x1 * scale, y1 * scale), fill=255, width=stroke)
    return mask


def main() -> None:
    canvas = Image.new("RGBA", (W * SS, H * SS), BG + (255,))
    canvas = Image.alpha_composite(canvas, radial_glow(canvas.size, (140, -90), 1000, (44, 32, 112), 0.85))
    canvas = Image.alpha_composite(canvas, radial_glow(canvas.size, (1150, -30), 900, (10, 62, 82), 0.8))
    canvas = Image.alpha_composite(canvas, radial_glow(canvas.size, (CX, CY), 460, (60, 80, 190), 0.22))

    # Fine dot grid.
    grid = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(grid)
    step, dot = px(28), max(1, px(0.9))
    for y in range(step // 2, H * SS, step):
        for x in range(step // 2, W * SS, step):
            gdraw.ellipse((x - dot, y - dot, x + dot, y + dot), fill=(255, 255, 255, 7))
    canvas = Image.alpha_composite(canvas, grid)

    # Hairline frame.
    frame = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    ImageDraw.Draw(frame).rounded_rectangle(
        (px(20), px(20), W * SS - px(20), H * SS - px(20)),
        radius=px(26), outline=(255, 255, 255, 26), width=max(1, px(1)),
    )
    canvas = Image.alpha_composite(canvas, frame)

    draw = ImageDraw.Draw(canvas)
    pad = 72

    # Brand mark.
    tile_px = px(68)
    tile = Image.new("RGBA", (tile_px, tile_px), (16, 20, 34, 240))
    tile_mask = Image.new("L", (tile_px, tile_px), 0)
    ImageDraw.Draw(tile_mask).rounded_rectangle(
        (0, 0, tile_px - 1, tile_px - 1), radius=px(18), fill=255
    )
    tile = Image.composite(tile, Image.new("RGBA", (tile_px, tile_px), (0, 0, 0, 0)), tile_mask)
    shine = linear_gradient((tile_px, tile_px), ACCENT, ACCENT_2, -40).convert("RGBA")
    shine.putalpha(34)
    shine = Image.composite(shine, Image.new("RGBA", (tile_px, tile_px), (0, 0, 0, 0)), tile_mask)
    tile = Image.alpha_composite(tile, shine)
    ImageDraw.Draw(tile).rounded_rectangle(
        (0, 0, tile_px - 1, tile_px - 1), radius=px(18), outline=(255, 255, 255, 38), width=max(1, px(1))
    )
    glyph = crosshair_glyph(tile_px)
    gradient_mask_fill(tile, glyph, (0, 0, tile_px, tile_px), ACCENT, ACCENT_2, -40)
    canvas.alpha_composite(tile, (px(pad), px(76)))

    # Copy.
    eyebrow_font = load_font("semibold", px(19))
    draw_tracked(draw, (px(pad), px(184)), "DESTINY 2  ·  PVE WEAPON DAMAGE", eyebrow_font, GOLD, px(3.6))

    title_font = load_font("bold", px(68))
    for i, line in enumerate(("Weapon Damage", "Calculator")):
        mask = text_mask(canvas.size, (px(pad), px(218) + i * px(84)), line, title_font)
        gradient_mask_fill(canvas, mask, (0, 0, W * SS, H * SS), (255, 255, 255), (220, 228, 246), -80)

    draw = ImageDraw.Draw(canvas)
    body_font = load_font("regular", px(25))
    draw.text((px(pad), px(418)), "Accurate stacking, live results.", font=body_font, fill=MUTED)

    # Feature chips.
    pill_font = load_font("semibold", px(18))
    pills = [("Perks & traits", GOLD), ("Eight combatant types", ACCENT_2), ("Shareable builds", ACCENT)]
    chrome = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    cdraw = ImageDraw.Draw(chrome)
    x = px(pad)
    y0, y1 = px(486), px(526)
    for label, dot_color in pills:
        pill_w = tracked_width(pill_font, label, 0) + px(46)
        cdraw.rounded_rectangle((x, y0, x + pill_w, y1), radius=px(20), fill=(255, 255, 255, 11),
                                outline=(255, 255, 255, 26), width=max(1, px(1)))
        cy = (y0 + y1) // 2
        cdraw.ellipse((x + px(16) - px(3.5), cy - px(3.5), x + px(16) + px(3.5), cy + px(3.5)), fill=dot_color)
        cdraw.text((x + px(30), cy), label, font=pill_font, fill=(206, 213, 228), anchor="lm")
        x += pill_w + px(12)
    canvas = Image.alpha_composite(canvas, chrome)
    draw = ImageDraw.Draw(canvas)

    # Halo behind the total, mirroring the gauge's inner glow on the resist card.
    halo_r = 190
    canvas.alpha_composite(
        radial_glow(canvas.size, (CX, CY - 40), halo_r * 2.4, (44, 56, 118), 0.5).crop(
            (px(CX - halo_r), px(CY - halo_r), px(CX + halo_r), px(CY + halo_r))
        ),
        (px(CX - halo_r), px(CY - halo_r)),
    )

    # Total increase.
    value_font = load_font("bold", px(124))
    value_mask = text_mask(canvas.size, (0, 0), TOTAL, value_font)
    value_mask = value_mask.crop(value_mask.getbbox())
    value_y = px(CY - 74)
    canvas.paste(linear_gradient((value_mask.width, value_mask.height), (255, 255, 255), (176, 218, 255), -65),
                 (px(CX) - value_mask.width // 2, value_y), value_mask)

    label_font = load_font("semibold", px(15))
    label = "BOSS DAMAGE INCREASE"
    draw = ImageDraw.Draw(canvas)
    draw_tracked(draw, (px(CX) - tracked_width(label_font, label, px(2.6)) // 2, value_y + value_mask.height + px(10)),
                 label, label_font, MUTED, px(2.6))

    # Downsample, then add a whisper of grain.
    out = canvas.convert("RGB").resize((W, H), Image.LANCZOS)
    arr = np.asarray(out).astype(np.int16)
    rng = np.random.default_rng(7)
    noise = rng.normal(0, 2.2, (H, W, 1))
    out = Image.fromarray(np.clip(arr + noise, 0, 255).astype(np.uint8), "RGB")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    out.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({out.width}x{out.height})")


if __name__ == "__main__":
    main()
