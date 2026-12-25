"""PNGs from blocks.py to the WebP files the site serves: python pack.py <pngdir> public/render"""
import os, sys
import numpy as np
from PIL import Image


def soften(im):
    """Cut-outs: fade the shadow out before the edge of the image, and give it the brand's dark plum."""
    a = np.asarray(im).astype(float)
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w] + 0.5
    edge = np.minimum(np.minimum(x, w - x) / w, np.minimum(y, h - y) / h) / 0.13
    ramp = np.clip(edge, 0, 1) ** 2 * (3 - 2 * np.clip(edge, 0, 1))
    solid = a[..., 3] > 248
    a[..., 3] = np.where(solid, a[..., 3], a[..., 3] * ramp)
    shade = (a[..., :3].max(-1) < 60) & ~solid
    a[shade, :3] = (31, 4, 35)
    return Image.fromarray(a.round().astype("uint8"), "RGBA")


src, dst = sys.argv[1:]
os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    im = Image.open(os.path.join(src, f))
    name = f[:-4]
    if im.mode == "RGBA":
        im = soften(im)
    im.save(f"{dst}/{name}.webp", quality=90, method=6, alpha_quality=95)
    if im.mode == "RGB":
        im.resize((560, 420), Image.LANCZOS).save(f"{dst}/{name}-s.webp", quality=88, method=6)
