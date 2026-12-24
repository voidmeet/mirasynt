"""Mirasynt logo concepts: SVG symbols, lockups and a comparison board (HTML).

Run: python3 gen.py <outdir>
"""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wordmark import outline

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts")
FONT = {
    "unbounded": f"{F}/fontsource-unbounded-5.3.1/package/files/unbounded-latin-600-normal.woff",
    "syne": f"{F}/fontsource-syne-5.3.1/package/files/syne-latin-700-normal.woff",
    "archivo": f"{F}/fontsource-archivo-5.3.1/package/files/archivo-latin-800-normal.woff",
    "funnel": f"{F}/fontsource-funnel-display-5.3.1/package/files/funnel-display-latin-700-normal.woff",
    "michroma": f"{F}/fontsource-michroma-5.3.1/package/files/michroma-latin-400-normal.woff",
}

INK = "#0A0E27"      # deep midnight (not a tinted black)
PAPER = "#FFFFFF"


# --------------------------------------------------------------------------
# Symbols. Each returns SVG inner markup for a 256x256 canvas.
# fg: main colour, ac: accent colour, bg: background (for weave knockouts)
# --------------------------------------------------------------------------
def sym_confluence(fg, ac, bg):
    # Two quarter-circle arms (r=80, centres (48,120) and (208,120)) merge into one stem.
    # The junction carries a dot in the accent: the point where everything comes together.
    w = 38
    return (
        f'<g fill="none" stroke-width="{w}" stroke-linecap="round">'
        f'<path d="M208 44 A80 80 0 0 0 128 124 V212" stroke="{fg}"/>'
        f'<path d="M48 44 A80 80 0 0 1 128 124" stroke="{ac}"/></g>'
    )


def sym_conjunction(fg, ac, bg):
    # Four quarter discs (the disciplines) in a square; the space they leave is a four-point star (Mira).
    r = 90
    q = (
        f'<path fill="{fg}" d="'
        f"M32 32 H{32 + r} A{r} {r} 0 0 1 32 {32 + r} Z "
        f"M224 32 V{32 + r} A{r} {r} 0 0 1 {224 - r} 32 Z "
        f"M224 224 H{224 - r} A{r} {r} 0 0 1 224 {224 - r} Z "
        f'M32 224 V{224 - r} A{r} {r} 0 0 1 {32 + r} 224 Z"/>'
    )
    # star = the true gap between discs of r=96, scaled to 0.78 about the centre
    star = (
        f'<path fill="{ac}" transform="translate(128 128) scale(0.78) translate(-128 -128)" d="'
        "M128 32 A96 96 0 0 0 224 128 A96 96 0 0 0 128 224 A96 96 0 0 0 32 128 A96 96 0 0 0 128 32 Z\"/>"
    )
    return q + star


def sym_weave(fg, ac, bg):
    # An M built from two halves that meet at the centre valley: you and us, joined at one point.
    w = 34
    return (
        f'<g fill="none" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round">'
        f'<path d="M212 212 V56 L128 164" stroke="{ac}"/>'
        f'<path d="M44 212 V56 L128 164" stroke="{fg}"/></g>'
    )


def sym_interlock(fg, ac, bg):
    # A square split by an S-shaped seam into two identical halves that lock together.
    right = "M128 0 H256 V256 H128 V224 A48 48 0 0 0 128 128 A48 48 0 0 1 128 32 Z"
    return (
        '<defs><clipPath id="cp-{id}"><rect x="32" y="32" width="192" height="192" rx="36"/></clipPath></defs>'
        f'<g clip-path="url(#cp-{{id}})"><rect x="32" y="32" width="192" height="192" fill="{fg}"/>'
        f'<path d="{right}" fill="{ac}"/>'
        f'<path d="M128 0 V32 A48 48 0 0 0 128 128 A48 48 0 0 1 128 224 V256" fill="none" stroke="{bg}" stroke-width="12"/></g>'
    )


def sym_pulse(fg, ac, bg):
    # Monogram for the wordmark concept: an 'm' whose stems end, and a pulsing star-dot above it.
    return (
        f'<g fill="none" stroke="{fg}" stroke-width="28" stroke-linecap="round">'
        f'<path d="M40 214 V138 A36 36 0 0 1 112 138 V214 M112 138 A36 36 0 0 1 184 138 V214"/></g>'
        f'<circle cx="212" cy="62" r="17" fill="{ac}"/>'
        f'<circle cx="212" cy="62" r="33" fill="none" stroke="{ac}" stroke-width="7"/>'
    )


# --------------------------------------------------------------------------
# Wordmarks (outlined paths)
# --------------------------------------------------------------------------
def wm(key, text, size, tracking=0.0):
    return outline(FONT[key], text, size, tracking)


def bbox(d):
    """Bounding box of an absolute SVG path (M/L/H/V/Q/C/Z), using control points."""
    xs, ys = [], []
    x = y = 0.0
    for cmd, args in re.findall(r"([MLHVQCZ])([^MLHVQCZ]*)", d):
        n = [float(v) for v in re.findall(r"-?\d*\.?\d+(?:e-?\d+)?", args)]
        if cmd == "H":
            for v in n:
                x = v; xs.append(x); ys.append(y)
        elif cmd == "V":
            for v in n:
                y = v; xs.append(x); ys.append(y)
        elif cmd != "Z":
            for i in range(0, len(n) - 1, 2):
                x, y = n[i], n[i + 1]; xs.append(x); ys.append(y)
    return min(xs), min(ys), max(xs), max(ys)


def pulse_wordmark(size, fg, ac):
    """Michroma 'mirasynt' with the i's dot replaced by a pulsing star-dot."""
    o = wm("michroma", "mirasynt", size, 0.02)
    parts = []
    for ch, x, d in o["glyphs"]:
        if ch == "i":
            # drop the tittle: the contour whose top is highest
            subs = [s for s in re.split(r"(?=M)", d) if s.strip()]
            def top(s):
                ys = [float(v) for v in re.findall(r"-?\d+\.?\d*", s)[1::2]]
                return min(ys)
            subs.sort(key=lambda s: bbox(s)[1])
            tittle = subs[0]
            x0, y0, x1, y1 = bbox(tittle)
            cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
            r = (x1 - x0) / 2
            parts.append(f'<path fill="{fg}" d="{" ".join(subs[1:])}"/>')
            parts.append(f'<circle cx="{cx:.1f}" cy="{cy - r * 0.9:.1f}" r="{r * 1.15:.1f}" fill="{ac}"/>')
            parts.append(
                f'<circle cx="{cx:.1f}" cy="{cy - r * 0.9:.1f}" r="{r * 2.3:.1f}" fill="none" stroke="{ac}" stroke-width="{r * 0.42:.1f}"/>'
            )
        else:
            parts.append(f'<path fill="{fg}" d="{d}"/>')
    return o, "".join(parts)


CONCEPTS = [
    {
        "key": "confluence",
        "name": "Confluence",
        "type": "Symbol + wordmark",
        "idea": "Two streams, one flow: the 'y' at the heart of Mirasynt drawn as a merge, where your team and ours become one line of work.",
        "why": ["Reads as a merge, a fork and the y in the name", "Strong at 16 px: two strokes, two colours", "The two streams animate together as you scroll"],
        "sym": sym_confluence,
        "font": "unbounded", "text": "mirasynt", "track": -0.01,
        "fg": INK, "ac": "#FF4D2E", "tile": "#2D3BFF", "tile_fg": "#FFFFFF", "tile_ac": "#FFD23F",
    },
    {
        "key": "conjunction",
        "name": "Conjunction",
        "type": "Negative-space symbol",
        "idea": "Four quarter-circles, four disciplines; the space they leave between them is a star. Mira is a real star whose name means 'wonderful'.",
        "why": ["Tells the name's meaning: synthesis makes the star", "Feels corporate and architectural", "Pieces can move apart and lock together on scroll"],
        "sym": sym_conjunction,
        "font": "syne", "text": "MIRASYNT", "track": 0.04,
        "fg": INK, "ac": "#FF4D2E", "tile": "#FF4D2E", "tile_fg": INK, "tile_ac": "#FFFFFF",
    },
    {
        "key": "weave",
        "name": "Meet",
        "type": "Lettermark",
        "idea": "An M made of two halves that meet in the middle: you and us, joined at a single point.",
        "why": ["Ownable M for app icons and favicons", "Two colours say 'you and us'", "The halves can slide in and meet as a page loads"],
        "sym": sym_weave,
        "font": "archivo", "text": "MIRASYNT", "track": 0.0,
        "fg": INK, "ac": "#3D5AFE", "tile": "#F2F4FF", "tile_fg": INK, "tile_ac": "#3D5AFE",
    },
    {
        "key": "interlock",
        "name": "Interlock",
        "type": "Abstract symbol",
        "idea": "One square, cut by an S for synthesis into two identical halves that only fit each other.",
        "why": ["Says 'built to work as one' literally", "Solid, stable, enterprise-ready", "Halves slide together as a page transition"],
        "sym": sym_interlock,
        "font": "funnel", "text": "mirasynt", "track": -0.02,
        "fg": INK, "ac": "#00B37E", "tile": "#00B37E", "tile_fg": INK, "tile_ac": "#FFFFFF",
    },
    {
        "key": "pulse",
        "name": "Pulse",
        "type": "Wordmark + monogram",
        "idea": "A precise, wide wordmark where the dot of the i is a pulsing star: Mira is a star that brightens and dims.",
        "why": ["The name does the work; easy to learn", "Wide technical letters feel engineered", "The pulsing dot animates naturally on the site"],
        "sym": sym_pulse,
        "font": "michroma", "text": "mirasynt", "track": 0.02,
        "fg": INK, "ac": "#FF4D2E", "tile": "#7B5CFF", "tile_fg": "#FFFFFF", "tile_ac": "#FFD23F",
    },
]


def symbol_svg(c, fg, ac, bg, size=None, uid="a"):
    inner = c["sym"](fg, ac, bg).replace("{id}", f"{c['key']}-{uid}")
    sz = f' width="{size}" height="{size}"' if size else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"{sz} role="img"><title>{c["name"]} symbol</title>{inner}</svg>'


def lockup_svg(c, fg, ac, bg, height=None, uid="l"):
    """Symbol left, wordmark right. Canvas height 256."""
    size = 120
    if c["key"] == "pulse":
        o, wpaths = pulse_wordmark(size, fg, ac)
        word = f"<g>{wpaths}</g>"
    else:
        o = wm(c["font"], c["text"], size, c["track"])
        word = f'<path fill="{fg}" d="{o["d"]}"/>'
    # vertically centre: baseline placed so x-height/cap is centred on 128
    ref = o["cap"] if c["text"].isupper() else o["xheight"]
    base = 128 + ref / 2
    sym_h = 200
    gap = 40
    wx = sym_h + gap
    width = wx + o["width"] + 24
    symbol = c["sym"](fg, ac, bg).replace("{id}", f"{c['key']}-{uid}")
    hh = f' height="{height}"' if height else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.0f} 256"{hh} role="img"><title>Mirasynt</title>'
        f'<g transform="translate(0 28) scale({sym_h / 256})">{symbol}</g>'
        f'<g transform="translate({wx} {base:.1f})">{word}</g></svg>'
    )


# write SVG masters
for c in CONCEPTS:
    open(f"{OUT}/{c['key']}-symbol-black.svg", "w").write(symbol_svg(c, "#000", "#000", "#fff"))
    open(f"{OUT}/{c['key']}-symbol-color.svg", "w").write(symbol_svg(c, c["fg"], c["ac"], "#fff"))
    open(f"{OUT}/{c['key']}-lockup-color.svg", "w").write(lockup_svg(c, c["fg"], c["ac"], "#fff"))

# --------------------------------------------------------------------------
# Board
# --------------------------------------------------------------------------
cards = []
for i, c in enumerate(CONCEPTS):
    letter = "ABCDE"[i]
    k = c["key"]
    cards.append(f"""
<section class="concept" id="concept-{k}">
  <header>
    <p class="tag">{letter}</p>
    <div>
      <h2>{c['name']}</h2>
      <p class="type">{c['type']}</p>
    </div>
  </header>
  <p class="idea">{c['idea']}</p>
  <div class="grid">
    <figure class="hero light">{symbol_svg(c, c['fg'], c['ac'], '#fff', uid='h')}</figure>
    <figure class="hero dark">{symbol_svg(c, '#fff', c['ac'], INK, uid='d')}</figure>
    <figure class="hero tile" style="background:{c['tile']}">{symbol_svg(c, c['tile_fg'], c['tile_ac'], c['tile'], uid='t')}</figure>
    <figure class="hero mono">{symbol_svg(c, '#000', '#000', '#fff', uid='m')}</figure>
  </div>
  <div class="lockups">
    <figure class="lk light">{lockup_svg(c, c['fg'], c['ac'], '#fff', uid='ll')}</figure>
    <figure class="lk dark">{lockup_svg(c, '#fff', c['ac'], INK, uid='ld')}</figure>
  </div>
  <div class="sizes">
    <span>{symbol_svg(c, c['fg'], c['ac'], '#fff', 64, uid='s64')}<small>64</small></span>
    <span>{symbol_svg(c, c['fg'], c['ac'], '#fff', 32, uid='s32')}<small>32</small></span>
    <span>{symbol_svg(c, c['fg'], c['ac'], '#fff', 16, uid='s16')}<small>16 px</small></span>
    <span class="app" style="background:{c['tile']}">{symbol_svg(c, c['tile_fg'], c['tile_ac'], c['tile'], 40, uid='app')}</span>
    <ul>{''.join(f'<li>{w}</li>' for w in c['why'])}</ul>
  </div>
</section>""")

html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mirasynt logo concepts</title>
<style>
:root{{--ink:{INK};--line:#E3E5EE;--muted:#5B6077}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:#F6F7FB;color:var(--ink);font:16px/1.5 ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif}}
.top{{background:var(--ink);color:#fff;padding:56px 24px 48px}}
.wrap{{max-width:1180px;margin:0 auto}}
.top h1{{font-size:clamp(32px,5vw,52px);line-height:1.05;margin:0 0 12px;letter-spacing:-.02em}}
.top p{{max-width:62ch;margin:0;color:#C9CDE3;font-size:17px}}
.meaning{{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}}
.meaning div{{background:#151A3A;border-radius:14px;padding:14px 18px}}
.meaning b{{display:block;font-size:20px}}
.meaning span{{color:#AEB3CF;font-size:14px}}
main{{padding:32px 24px 64px}}
.concept{{background:#fff;border-radius:24px;padding:28px;margin:0 0 28px;box-shadow:0 1px 0 var(--line)}}
.concept header{{display:flex;gap:16px;align-items:center}}
.tag{{margin:0;width:44px;height:44px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:700;font-size:18px}}
h2{{margin:0;font-size:28px;letter-spacing:-.02em;line-height:1.1}}
.type{{margin:2px 0 0;color:var(--muted);font-size:14px}}
.idea{{font-size:18px;max-width:70ch;margin:14px 0 20px}}
.grid{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}}
figure{{margin:0;border-radius:18px;display:grid;place-items:center}}
.hero{{aspect-ratio:1;padding:12%}}
.hero svg{{width:100%;height:auto}}
.light{{background:#fff;border:1px solid var(--line)}}
.dark{{background:var(--ink)}}
.mono{{background:#fff;border:1px dashed var(--line)}}
.lockups{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}}
.lk{{padding:28px 24px}}
.lk svg{{width:100%;height:auto;max-height:84px}}
.sizes{{display:flex;flex-wrap:wrap;align-items:flex-end;gap:22px;margin-top:20px}}
.sizes span{{display:flex;flex-direction:column;align-items:center;gap:6px}}
.sizes small{{color:var(--muted);font-size:13px}}
.sizes .app{{width:64px;height:64px;border-radius:16px;justify-content:center}}
.sizes ul{{margin:0 0 0 auto;padding-left:18px;color:var(--muted);font-size:15px;max-width:440px}}
@media(max-width:760px){{.grid{{grid-template-columns:repeat(2,minmax(0,1fr))}}.lockups{{grid-template-columns:1fr}}.sizes ul{{margin-left:0}}}}
</style></head><body>
<div class="top"><div class="wrap">
<h1>Mirasynt logo concepts</h1>
<p>Five directions, each built on what the name means. Every mark is tested at app-icon and favicon size, in one colour, and reversed. Pick one, or tell me what you like in each, and I'll build the full kit and the new site around it.</p>
<div class="meaning">
<div><b>Mira</b><span>Latin for "wonderful"; also a famous red star that pulses</span></div>
<div><b>synt</b><span>from synthesis: many parts made into one</span></div>
<div><b>Built to work as one</b><span>your tagline, and the brief for the mark</span></div>
</div></div></div>
<main><div class="wrap">{''.join(cards)}</div></main>
</body></html>"""
open(f"{OUT}/index.html", "w").write(html)
print("wrote", OUT)
