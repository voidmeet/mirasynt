# Regenerating the Mirasynt logo kit

The wordmark is Michroma (OFL), outlined to paths, so the SVGs need no installed font.
To regenerate the SVG masters, get Michroma from `npm pack @fontsource/michroma`, unpack it, then run:

```bash
pip install fonttools brotli uharfbuzz
python3 pulse.py --font package/files/michroma-latin-400-normal.woff --out ../svg
```

`pulse.py` holds the geometry (monogram, small-size cut, wordmark) and the colour system;
`wordmark.py` turns text into outlined, kerned SVG paths.
To rebuild `../guidelines.html`: `python3 guidelines.py package/files/michroma-latin-400-normal.woff`.
