"""Outline text into SVG path data with real shaping (kerning) — no live <text>.

outline(font_path, text, size, tracking=0) -> dict(d, width, ascent, descent, glyphs=[(char, x, d)])
Coordinates: baseline at y=0, y grows downward (SVG), x starts at 0.
"""
import io
from functools import lru_cache

import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen


@lru_cache(maxsize=None)
def _load(font_path):
    data = open(font_path, "rb").read()
    tt = TTFont(io.BytesIO(data))
    # HarfBuzz needs sfnt bytes; re-save decompressed WOFF as TTF/OTF in memory.
    tt.flavor = None
    buf = io.BytesIO()
    tt.save(buf)
    raw = buf.getvalue()
    tt = TTFont(io.BytesIO(raw))
    face = hb.Face(raw)
    font = hb.Font(face)
    return tt, font, tt["head"].unitsPerEm


def outline(font_path, text, size, tracking=0.0):
    tt, font, upem = _load(font_path)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": False})
    gs = tt.getGlyphSet()
    order = tt.getGlyphOrder()
    scale = size / upem
    x = 0.0
    parts, glyphs = [], []
    for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        name = order[info.codepoint]
        pen = SVGPathPen(gs)
        # flip y, scale, translate to pen position
        tpen = TransformPen(pen, (scale, 0, 0, -scale, x + pos.x_offset * scale, -pos.y_offset * scale))
        gs[name].draw(tpen)
        d = pen.getCommands()
        parts.append(d)
        glyphs.append((text[info.cluster], round(x, 2), d))
        x += pos.x_advance * scale + (tracking * size if i < len(buf.glyph_infos) - 1 else 0)
    os2 = tt["OS/2"]
    return {
        "d": " ".join(parts),
        "width": round(x, 2),
        "ascent": os2.sTypoAscender * scale,
        "descent": -os2.sTypoDescender * scale,
        "xheight": getattr(os2, "sxHeight", 0) * scale,
        "cap": getattr(os2, "sCapHeight", 0) * scale,
        "glyphs": glyphs,
    }
