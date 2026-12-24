"""Mirasynt 'Pulse' identity: monogram, small-size cut, wordmark and colour system.

Usage:
    python3 pulse.py --font /path/to/michroma-latin-400-normal.woff --out ../svg

Monogram: a Michroma-style squared 'm' whose last stem carries the pulsing star-dot, so it reads 'mi' (mira).
Wordmark: Michroma 'mirasynt', outlined to paths, with the i's dot replaced by the same star-dot and ring.
Small cut: for 16-32 px; no ring, heavier stems, larger dot.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wordmark import outline  # noqa: E402

COLORS = {
    "midnight": "#070B24",  # dominant: deep space blue
    "space": "#121A4A",     # support surface
    "mira": "#FF4D2E",      # accent: the red giant
    "flare": "#FFB547",     # star glow, gradients and highlights only
    "ice": "#E9ECFF",       # light surface
    "white": "#FFFFFF",
}

# ---- primary monogram (256 grid) -----------------------------------------
STEM = 30
M_PATH = (
    "M40 208 V96 "
    "M40 136 Q40 96 80 96 Q120 96 120 136 V208 "
    "M120 136 Q120 96 160 96 Q200 96 200 136 V208"
)
DOT = (200, 46)
DOT_R = 17
RING_R = 33
RING_W = 7

# ---- small-size cut (16-32 px) --------------------------------------------
# Drawn on a 16 px pixel grid (1 px = 16 units): 2 px stems, 2 px counters, 3 px dot, 1 px gap above the stem.
S_STEM = 32
S_PATH = (
    "M64 208 V96 "
    "M64 144 Q64 112 96 112 Q128 112 128 144 V208 "
    "M128 144 Q128 112 160 112 Q192 112 192 144 V208"
)
S_DOT = (200, 56)
S_DOT_R = 24


def monogram(fg, ac, ring=True, dx=-3, dy=16, scale=1.0):
    ring_el = (
        f'<circle cx="{DOT[0]}" cy="{DOT[1]}" r="{RING_R}" fill="none" stroke="{ac}" stroke-width="{RING_W}"/>'
        if ring else ""
    )
    return (
        f'<g transform="translate(128 128) scale({scale}) translate({-128 + dx} {-128 + dy})">'
        f'<path d="{M_PATH}" fill="none" stroke="{fg}" stroke-width="{STEM}" stroke-linecap="butt" stroke-linejoin="round"/>'
        f'<circle cx="{DOT[0]}" cy="{DOT[1]}" r="{DOT_R}" fill="{ac}"/>{ring_el}</g>'
    )


def small_cut(fg, ac, scale=1.0, dx=0, dy=0):
    return (
        f'<g transform="translate(128 128) scale({scale}) translate({-128 + dx} {-128 + dy})">'
        f'<path d="{S_PATH}" fill="none" stroke="{fg}" stroke-width="{S_STEM}" stroke-linecap="butt" stroke-linejoin="round"/>'
        f'<circle cx="{S_DOT[0]}" cy="{S_DOT[1]}" r="{S_DOT_R}" fill="{ac}"/></g>'
    )


def bbox(d):
    """Bounding box of an absolute SVG path (M/L/H/V/Q/C/Z), using control points."""
    xs, ys = [], []
    x = y = 0.0
    for cmd, args in re.findall(r"([MLHVQCZ])([^MLHVQCZ]*)", d):
        n = [float(v) for v in re.findall(r"-?\d*\.?\d+(?:e-?\d+)?", args)]
        if cmd == "H":
            for v in n:
                x = v
                xs.append(x); ys.append(y)
        elif cmd == "V":
            for v in n:
                y = v
                xs.append(x); ys.append(y)
        elif cmd != "Z":
            for i in range(0, len(n) - 1, 2):
                x, y = n[i], n[i + 1]
                xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def wordmark(font, size, fg, ac, ring=True, tracking=0.02):
    """Return (svg inner markup, width, top, bottom) with the baseline at y=0."""
    o = outline(font, "mirasynt", size, tracking)
    parts = []
    top = 0.0
    for ch, _x, d in o["glyphs"]:
        if ch == "i":
            subs = [s for s in re.split(r"(?=M)", d) if s.strip()]
            subs.sort(key=lambda s: bbox(s)[1])
            x0, y0, x1, _ = bbox(subs[0])
            cx = (x0 + x1) / 2
            stem_w = x1 - x0
            cy = y0 + stem_w * 0.2
            r = stem_w * 0.62
            parts.append(f'<path fill="{fg}" d="{" ".join(subs[1:])}"/>')
            parts.append(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" fill="{ac}"/>')
            if ring:
                rr = r * 1.95
                parts.append(
                    f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{rr:.2f}" fill="none" stroke="{ac}" stroke-width="{r * 0.4:.2f}"/>'
                )
                top = min(top, cy - rr - r * 0.2)
            else:
                top = min(top, cy - r)
        else:
            parts.append(f'<path fill="{fg}" d="{d}"/>')
    return "".join(parts), o["width"], top, o["descent"]


def svg(view, inner, title="Mirasynt"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" role="img"><title>{title}</title>{inner}</svg>'


def wordmark_svg(font, fg, ac, ring=True, pad=8):
    inner, w, top, bottom = wordmark(font, 120, fg, ac, ring)
    y0 = top - pad
    h = (bottom + pad) - y0
    return svg(f"-{pad} {y0:.1f} {w + 2 * pad:.1f} {h:.1f}", inner, "Mirasynt")


def monogram_svg(fg, ac, ring=True, bg=None, radius=56):
    back = f'<rect width="256" height="256" rx="{radius}" fill="{bg}"/>' if bg else ""
    return svg("0 0 256 256", back + monogram(fg, ac, ring, scale=0.74 if bg else 1.0), "Mirasynt monogram")


def small_svg(fg, ac, bg=None, radius=60):
    back = f'<rect width="256" height="256" rx="{radius}" fill="{bg}"/>' if bg else ""
    return svg("0 0 256 256", back + small_cut(fg, ac), "Mirasynt")


def build(font, out):
    C = COLORS
    os.makedirs(out, exist_ok=True)
    files = {
        "mirasynt-wordmark.svg": wordmark_svg(font, C["midnight"], C["mira"]),
        "mirasynt-wordmark-reversed.svg": wordmark_svg(font, C["white"], C["mira"]),
        "mirasynt-wordmark-black.svg": wordmark_svg(font, "#000000", "#000000"),
        "mirasynt-wordmark-white.svg": wordmark_svg(font, "#FFFFFF", "#FFFFFF"),
        "mirasynt-monogram.svg": monogram_svg(C["midnight"], C["mira"]),
        "mirasynt-monogram-reversed.svg": monogram_svg(C["white"], C["mira"]),
        "mirasynt-monogram-black.svg": monogram_svg("#000000", "#000000"),
        "mirasynt-monogram-white.svg": monogram_svg("#FFFFFF", "#FFFFFF"),
        "mirasynt-app-icon.svg": monogram_svg(C["white"], C["mira"], bg=C["midnight"]),
        "mirasynt-small.svg": small_svg(C["midnight"], C["mira"]),
        "mirasynt-small-reversed.svg": small_svg(C["white"], C["mira"]),
        "mirasynt-small-tile.svg": small_svg(C["white"], C["mira"], bg=C["midnight"]),
    }
    for name, data in files.items():
        with open(os.path.join(out, name), "w") as fh:
            fh.write(data)
    return files


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--font", required=True, help="Michroma 400 .woff/.ttf")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    print("\n".join(build(a.font, a.out)))
