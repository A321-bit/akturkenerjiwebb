"""Referans fotoğrafı çerçevesi (standart tasarım, Aralık 2026'da onaylandı).

Sol üstte mavi başlık kutusu (panel simgesi, "GES" sarı), altta beyaza açılan geçiş,
Aktürk Enerji logosu, turuncu büyük değer + üç satır açıklama, telefon ve
akturkenerji.com, en altta çizgi ve "kendi elektriğinizi güneşten üretin." sloganı.

Kullanım (Windows yazı tipleri gerekir: Segoe UI, Bahnschrift):
  python scripts/referans-cerceve/cerceve.py ayar.json

ayar.json örneği (çıktı girdinin yanına "<ad>-cerceveli.png" olarak yazılır):
  {
    "title": "Gölbaşı İncek 3 Villa GES Projesi",
    "big": "3×15",
    "stack": [["Hibrit GES", "mavi"], ["Lityum Bataryalı", "mavi"], ["kW", "turuncu"]],
    "files": ["C:/foto/1.jpeg", "C:/foto/2.jpeg"]
  }
"""
import json
import sys, os
from PIL import Image, ImageDraw, ImageFont

F = "C:/Windows/Fonts/"
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logo.png")
BLUE = (47, 125, 209)
ORANGE = (247, 168, 0)
ORANGE2 = (250, 190, 40)
DARK = (68, 68, 68)


def font(name, size):
    return ImageFont.truetype(F + name, int(size))


def bahn(size):
    f = ImageFont.truetype(F + "bahnschrift.ttf", int(size))
    try:
        f.set_variation_by_name("Bold Condensed")
    except Exception:
        f.set_variation_by_name(b"Bold Condensed")
    return f


def panel_icon(d, x, y, s, col=(255, 255, 255)):
    # eğik güneş paneli + güneş
    w = max(2, int(s * 0.06))
    p = [(x + s * 0.18, y + s * 0.42), (x + s * 0.82, y + s * 0.42), (x + s * 0.95, y + s * 0.92), (x + s * 0.05, y + s * 0.92)]
    d.polygon(p, outline=col, width=w)
    for t in (1 / 3, 2 / 3):
        xa = p[0][0] + (p[1][0] - p[0][0]) * t
        xb = p[3][0] + (p[2][0] - p[3][0]) * t
        d.line([(xa, p[0][1]), (xb, p[3][1])], fill=col, width=w)
    ym = (p[0][1] + p[3][1]) / 2
    d.line([((p[0][0] + p[3][0]) / 2, ym), ((p[1][0] + p[2][0]) / 2, ym)], fill=col, width=w)
    cx, cy, r = x + s * 0.78, y + s * 0.2, s * 0.11
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=w)
    import math
    for a in range(0, 360, 45):
        if 60 < a < 210:
            continue
        ra, rb = r * 1.5, r * 2.1
        d.line([(cx + ra * math.cos(math.radians(a)), cy - ra * math.sin(math.radians(a))),
                (cx + rb * math.cos(math.radians(a)), cy - rb * math.sin(math.radians(a)))], fill=col, width=w)


def phone_icon(d, x, y, s, col):
    w = max(2, int(s * 0.14))
    d.arc([x, y, x + s, y + s], 100, 260, fill=col, width=w)
    d.rounded_rectangle([x + s * 0.02, y + s * 0.05, x + s * 0.32, y + s * 0.3], radius=s * 0.06, fill=col)
    d.rounded_rectangle([x + s * 0.02, y + s * 0.7, x + s * 0.32, y + s * 0.95], radius=s * 0.06, fill=col)
    for i, rr in enumerate((0.35, 0.6)):
        d.arc([x + s * (0.55 - rr / 2) + s * 0.25, y + s * (0.3 - rr / 2), x + s * (0.55 + rr / 2) + s * 0.25, y + s * (0.3 + rr / 2)], 280, 350, fill=col, width=max(1, w // 2))


def globe_icon(d, x, y, s, col):
    w = max(2, int(s * 0.09))
    d.ellipse([x, y, x + s, y + s], outline=col, width=w)
    d.ellipse([x + s * 0.28, y, x + s * 0.72, y + s], outline=col, width=w)
    d.line([(x, y + s / 2), (x + s, y + s / 2)], fill=col, width=w)
    d.line([(x + s * 0.1, y + s * 0.27), (x + s * 0.9, y + s * 0.27)], fill=col, width=w)
    d.line([(x + s * 0.1, y + s * 0.73), (x + s * 0.9, y + s * 0.73)], fill=col, width=w)


def frame(src, out, title, big, stack):
    im = Image.open(src).convert("RGB")
    W, H = im.size
    u = W / 1280.0  # referans ölçek
    base = im.convert("RGBA")

    # alt beyaz geçiş
    grad = Image.new("L", (1, H), 0)
    y0, y1 = int(H * 0.70), int(H * 0.86)
    for y in range(H):
        if y < y0:
            a = 0
        elif y < y1:
            t = (y - y0) / (y1 - y0)
            a = int(255 * (t ** 1.4) * 0.55)
        else:
            a = int(255 * (0.55 + 0.17 * min(1, (y - y1) / (H - y1))))
        grad.putpixel((0, y), a)
    white = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    white.putalpha(grad.resize((W, H)))
    base = Image.alpha_composite(base, white)

    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    # başlık kutusu
    ft = font("segoeuib.ttf", 30 * u)
    ic = 52 * u
    bx, by, bh = 24 * u, 22 * u, 76 * u
    parts = title.split("GES")
    tw = d.textlength(title, font=ft)
    bw = 24 * u + ic + 22 * u + tw + 30 * u
    d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=6 * u, fill=BLUE + (235,))
    panel_icon(d, bx + 16 * u, by + (bh - ic) / 2, ic)
    tx = bx + 24 * u + ic + 22 * u
    ty = by + bh / 2
    for i, p in enumerate(parts):
        d.text((tx, ty), p, font=ft, fill="white", anchor="lm")
        tx += d.textlength(p, font=ft)
        if i < len(parts) - 1:
            d.text((tx, ty), "GES", font=ft, fill=(255, 196, 30), anchor="lm")
            tx += d.textlength("GES", font=ft)

    base = Image.alpha_composite(base, ov)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    # logo
    lg = Image.open(LOGO)
    lw = int(430 * u)
    lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    ov.alpha_composite(lg, (int(48 * u), int(H - 150 * u)))

    # büyük rakam + yığın
    fb = bahn(118 * u)
    nx, nbase = 540 * u, H - 66 * u
    nw = d.textlength(big, font=fb)
    num = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(num).text((nx, nbase), big, font=fb, fill="white", anchor="ls")
    g = Image.new("RGBA", (W, H))
    gd = ImageDraw.Draw(g)
    top = nbase - 100 * u
    for y in range(int(top), int(nbase) + 2):
        t = max(0, min(1, (y - top) / (100 * u)))
        c = tuple(int(ORANGE2[k] + (ORANGE[k] - ORANGE2[k]) * t) for k in range(3))
        gd.line([(nx - 5, y), (nx + nw + 5, y)], fill=c + (255,))
    ov.paste(g, (0, 0), num.split()[3])

    fs = font("segoeuib.ttf", 29 * u)
    sx = nx + nw + 14 * u
    ys = [nbase - 72 * u, nbase - 38 * u, nbase - 4 * u]
    for i, (txt, col) in enumerate(stack):
        d.text((sx, ys[i]), txt, font=fs, fill=col, anchor="ls")

    # iletişim
    fc = font("segoeuib.ttf", 27 * u)
    rx = 975 * u
    fi = font("segmdl2.ttf", 26 * u)
    d.text((rx, H - 138 * u), "\ue717", font=fi, fill=BLUE, anchor="lm")
    d.text((rx + 38 * u, H - 138 * u), "+90 312 988 0388", font=fc, fill=BLUE, anchor="lm")
    d.text((rx, H - 96 * u), "\ue774", font=fi, fill=BLUE, anchor="lm")
    d.text((rx + 38 * u, H - 96 * u), "akturk", font=fc, fill=BLUE, anchor="lm")
    d.text((rx + 38 * u + d.textlength("akturk", font=fc), H - 96 * u), "enerji", font=fc, fill=(28, 90, 165), anchor="lm")
    d.text((rx + 38 * u + d.textlength("akturkenerji", font=fc), H - 96 * u), ".com", font=fc, fill=BLUE, anchor="lm")

    # çizgi + slogan
    ly = H - 58 * u
    d.line([(40 * u, ly), (W - 40 * u, ly)], fill=(120, 160, 210, 255), width=max(2, int(3 * u)))
    f1 = font("segoeuiz.ttf", 20 * u)
    f2 = font("segoeui.ttf", 20 * u)
    d.text((48 * u, H - 26 * u), "kendi elektriğinizi", font=f1, fill=BLUE, anchor="ls")
    d.text((48 * u + d.textlength("kendi elektriğinizi ", font=f1), H - 26 * u), "güneşten üretin.", font=f2, fill=DARK, anchor="ls")

    base = Image.alpha_composite(base, ov).convert("RGB")
    base.save(out, quality=95)
    print(out)


COLORS = {"mavi": BLUE, "turuncu": ORANGE, "koyu": DARK}

if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    cfg = json.load(open(sys.argv[1], encoding="utf-8"))
    stack = [(t, COLORS.get(c, BLUE)) for t, c in cfg["stack"]]
    for f in cfg["files"]:
        out = os.path.splitext(f)[0] + "-cerceveli.png"
        frame(f, out, cfg["title"], cfg["big"], stack)
