"""Write brand/kit/guidelines.html: a self-contained identity guide with inline SVG."""
import os
import re
import sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, KIT + "/source")
import pulse  # noqa: E402

FONT = sys.argv[1] if len(sys.argv) > 1 else "michroma-latin-400-normal.woff"  # path to Michroma 400
C = pulse.COLORS


def read(name):
    s = open(f"{KIT}/svg/{name}").read()
    return re.sub(r"<title>.*?</title>", "", s)


def inline(svg, cls="", style=""):
    return svg.replace("<svg ", f'<svg class="{cls}" style="{style}" aria-hidden="true" ', 1)


wm = read("mirasynt-wordmark.svg")
wm_rev = read("mirasynt-wordmark-reversed.svg")
wm_black = read("mirasynt-wordmark-black.svg")
wm_white = read("mirasynt-wordmark-white.svg")
mono = read("mirasynt-monogram.svg")
mono_rev = read("mirasynt-monogram-reversed.svg")
app = read("mirasynt-app-icon.svg")
small_tile = read("mirasynt-small-tile.svg")
small = read("mirasynt-small.svg")

# misuse variants
wm_rev_anim = wm_rev.replace(f'<circle cx', '<circle class="pulse-star" cx', 1)
wm_rev_anim = re.sub(r'<circle (cx="[^"]+" cy="[^"]+" r="[^"]+" fill="none")', r'<circle class="pulse-ring" \1', wm_rev_anim, count=1)
wm_noring = re.sub(r"<title>.*?</title>", "", pulse.wordmark_svg(FONT, C["midnight"], C["mira"], ring=False))
wm_recolour = wm.replace(C["mira"], "#2BB673")
wm_outline = re.sub(r'fill="#070B24"', 'fill="none" stroke="#070B24" stroke-width="1.4"', wm)
wm_outline = wm_outline.replace(f'fill="{C["mira"]}"', f'fill="none" stroke="{C["mira"]}" stroke-width="1.4"')


def rgb(h):
    h = h.lstrip("#")
    return ", ".join(str(int(h[i:i + 2], 16)) for i in (0, 2, 4))


palette = [
    ("Midnight", "midnight", "The ground. Most surfaces, all long-form text on light.", "#FFFFFF"),
    ("Space", "space", "Support surface: panels and depth on Midnight.", "#FFFFFF"),
    ("Mira", "mira", "The star. The dot, primary actions, one highlight per view.", "#070B24"),
    ("Flare", "flare", "Glow only: gradients from Mira, light effects, never text.", "#070B24"),
    ("Ice", "ice", "Light surface for documents and calm sections.", "#070B24"),
    ("White", "white", "Type and the logo on dark grounds.", "#070B24"),
]
swatches = "".join(
    f'<div class="sw" style="background:{C[k]};color:{ink}"><b>{n}</b><span>{C[k]}</span><span>RGB {rgb(C[k])}</span><p>{d}</p></div>'
    for n, k, d, ink in palette
)

misuse = [
    ("Don't stretch or squash it", inline(wm, "mis", "transform:scaleX(1.45)")),
    ("Don't recolour the star", inline(wm_recolour, "mis")),
    ("Don't drop the ring at large sizes", inline(wm_noring, "mis")),
    ("Don't outline it", inline(wm_outline, "mis")),
    ("Don't add shadows or glows", inline(wm, "mis", "filter:drop-shadow(6px 8px 4px rgba(7,11,36,.45))")),
    ("Don't rotate it", inline(wm, "mis", "transform:rotate(-12deg)")),
]
misuse_html = "".join(f'<figure class="no"><div class="nobox">{s}</div><figcaption>{t}</figcaption></figure>' for t, s in misuse)

files = [
    ("svg/mirasynt-wordmark.svg", "Primary wordmark, colour"),
    ("svg/mirasynt-wordmark-reversed.svg", "Wordmark on dark"),
    ("svg/mirasynt-wordmark-black.svg · -white.svg", "One-colour wordmark"),
    ("svg/mirasynt-monogram.svg · -reversed.svg", "Monogram"),
    ("svg/mirasynt-monogram-black.svg · -white.svg", "One-colour monogram"),
    ("svg/mirasynt-app-icon.svg", "App icon"),
    ("svg/mirasynt-small*.svg", "Small-size cut, 16 to 32 px"),
    ("png/", "PNG renders: wordmark 1200 and 600 wide, monogram 512 and 256, app icon 1024 to 180"),
    ("web/", "favicon.ico, icon.svg, apple-icon.png, icon-192/512.png, site.webmanifest"),
]
files_html = "".join(f"<li><code>{f}</code><span>{d}</span></li>" for f, d in files)

html = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mirasynt logo kit</title>
<meta name="claude:search" content="The Mirasynt identity guide: the Pulse wordmark and mi monogram, where the dot of the i is a pulsing red star. Shows the logo idea, colour palette with HEX and RGB, clear space, minimum sizes, approved backgrounds, motion and misuse examples. Like a brand book or logo usage guidelines.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Michroma&family=Schibsted+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<style>
:root{{--mid:{C['midnight']};--space:{C['space']};--mira:{C['mira']};--flare:{C['flare']};--ice:{C['ice']};--white:#fff;--muted:#9AA3D1}}
*{{box-sizing:border-box;min-width:0}}
html{{scroll-padding-top:72px}}
body{{margin:0;background:var(--mid);color:var(--white);font:17px/1.6 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:clip}}
h1,h2,h3{{font-family:Michroma,"Schibsted Grotesk",sans-serif;font-weight:400;line-height:1.1;margin:0}}
h2{{font-size:clamp(26px,3.6vw,40px);margin-bottom:14px}}
h3{{font-size:18px;margin-bottom:8px}}
p{{margin:0 0 12px;max-width:66ch}}
.wrap{{max-width:1180px;margin:0 auto;padding:0 24px}}
section{{padding:88px 0}}
.light{{background:var(--ice);color:var(--mid)}}
.light p{{color:#34395E}}
.white{{background:#fff;color:var(--mid)}}
.white p{{color:#34395E}}
nav.toc{{position:sticky;top:0;z-index:5;background:rgba(7,11,36,.86);backdrop-filter:blur(10px);border-bottom:1px solid #1C2357}}
nav.toc .wrap{{display:flex;gap:6px;overflow-x:auto;padding:12px 24px}}
nav.toc a{{flex:none;color:#C7CCF0;text-decoration:none;padding:8px 14px;border-radius:999px;font-size:15px}}
nav.toc a:hover,nav.toc a:focus-visible{{background:#1A2160;color:#fff}}
:focus-visible{{outline:2px solid var(--flare);outline-offset:3px}}
/* hero */
.hero{{position:relative;min-height:88vh;display:grid;place-items:center;text-align:center;overflow:hidden;padding:96px 0}}
.hero::before{{content:"";position:absolute;inset:-20%;background:radial-gradient(circle at 50% 46%,rgba(255,77,46,.32),rgba(255,181,71,.08) 26%,transparent 52%);pointer-events:none}}
.hero .big{{width:min(860px,88vw);height:auto;position:relative}}
.hero p.lead{{margin:36px auto 0;color:#C7CCF0;font-size:clamp(17px,2vw,21px);max-width:44ch}}
.pulse-star{{transform-box:fill-box;transform-origin:center;animation:beat 2.4s ease-in-out infinite}}
.pulse-ring{{transform-box:fill-box;transform-origin:center;animation:ring 2.4s ease-out infinite}}
@keyframes beat{{0%,100%{{transform:scale(1)}}40%{{transform:scale(1.35)}}}}
@keyframes ring{{0%{{opacity:1;transform:scale(1)}}70%,100%{{opacity:0;transform:scale(1.9)}}}}
/* idea */
.idea{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:36px}}
.idea div{{background:var(--space);border-radius:22px;padding:28px}}
.idea b{{display:block;font-family:Michroma,sans-serif;font-weight:400;font-size:24px;margin-bottom:10px;color:#fff}}
.idea div p{{color:#C7CCF0;margin:0}}
.idea .star b{{color:var(--mira)}}
/* logos */
.duo{{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px;margin-top:32px}}
.panel{{border-radius:26px;display:grid;place-items:center;padding:56px 40px;min-height:300px}}
.panel svg{{width:100%;height:auto}}
.panel.mono svg{{width:min(220px,70%)}}
.duo .panel{{height:340px;min-height:0}}
@media(max-width:900px){{.duo .panel{{height:auto;min-height:220px}}}}
.p-ice{{background:#fff;border:1px solid #D7DBF5}}
.p-mid{{background:var(--mid);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}}
.p-mira{{background:var(--mira)}}
.p-space{{background:var(--space)}}
.caption{{font-size:15px;color:#5A6190;margin-top:10px}}
.icons{{display:flex;flex-wrap:wrap;gap:28px;align-items:flex-end;margin-top:28px}}
.icons figure{{margin:0;text-align:center;font-size:14px;color:#5A6190}}
.icons svg{{display:block;margin:0 auto 8px}}
/* palette */
.pal{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}}
.sw{{border-radius:22px;padding:26px;min-height:200px;display:flex;flex-direction:column;gap:2px;border:1px solid rgba(255,255,255,.12)}}
.sw b{{font-family:Michroma,sans-serif;font-weight:400;font-size:20px;margin-bottom:8px}}
.sw span{{font-variant-numeric:tabular-nums;font-size:15px}}
.sw p{{margin:auto 0 0;padding-top:14px;font-size:15px;opacity:.85}}
.ratio{{display:flex;height:22px;border-radius:999px;overflow:hidden;margin-top:22px}}
.ratio i{{display:block}}
/* clear space */
.cs{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:20px;margin-top:32px}}
.csbox{{background:#fff;border-radius:26px;padding:36px;display:grid;place-items:center}}
.csbox .zone{{position:relative;outline:2px dashed var(--mira);outline-offset:0;background:repeating-linear-gradient(45deg,rgba(255,77,46,.07) 0 8px,transparent 8px 16px)}}
.csbox .zone svg{{display:block;background:#fff}}
.sizes{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:20px}}
.sizes div{{background:#fff;border-radius:20px;padding:24px;display:flex;flex-direction:column;gap:14px;align-items:flex-start}}
.sizes b{{font-size:28px;font-family:Michroma,sans-serif;font-weight:400}}
/* backgrounds */
.bgs{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:32px}}
.bgs figure{{margin:0}}
.bgs .panel{{min-height:180px;padding:32px 24px}}
.bgs figcaption{{margin-top:10px;font-size:15px;color:#C7CCF0}}
.photo{{background:radial-gradient(circle at 30% 30%,#2A3480,transparent 60%),radial-gradient(circle at 80% 70%,#5B1E3A,transparent 55%),#0C1236}}
/* motion */
.motion{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:center;margin-top:28px}}
.stage{{background:var(--mid);border-radius:26px;aspect-ratio:4/3;display:grid;place-items:center;position:relative;overflow:hidden}}
.stage::before{{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,77,46,.25),transparent 55%)}}
.stage svg{{width:46%;position:relative}}
.steps{{list-style:none;padding:0;margin:0;display:grid;gap:12px}}
.steps li{{background:#fff;border-radius:16px;padding:16px 18px}}
.steps b{{display:block}}
/* misuse */
.nos{{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}}
.no{{margin:0}}
.nobox{{background:#fff;border-radius:22px;height:170px;display:grid;place-items:center;padding:24px 34px;position:relative;overflow:hidden;border:1px solid #D7DBF5}}
.nobox::after{{content:"";position:absolute;top:14px;right:14px;width:28px;height:28px;border-radius:50%;background:var(--mira) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 7l10 10M17 7L7 17' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") center/16px no-repeat}}
.mis{{width:78%;height:auto}}
.no figcaption{{margin-top:10px;font-weight:500}}
/* files */
.files{{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:10px}}
.files li{{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline;background:var(--space);border-radius:14px;padding:14px 18px}}
.files code{{font:14px/1.4 ui-monospace,Menlo,monospace;color:var(--flare);overflow-wrap:anywhere}}
.files span{{color:#C7CCF0;font-size:15px}}
footer{{padding:48px 0 64px;color:var(--muted);font-size:15px}}
@media(max-width:900px){{.duo,.cs,.motion{{grid-template-columns:1fr}}.pal,.nos{{grid-template-columns:repeat(2,minmax(0,1fr))}}.bgs{{grid-template-columns:repeat(2,minmax(0,1fr))}}.idea,.sizes{{grid-template-columns:1fr}}}}
@media(max-width:560px){{.pal,.nos,.bgs{{grid-template-columns:1fr}}section{{padding:64px 0}}}}
@media(prefers-reduced-motion:reduce){{.pulse-star,.pulse-ring{{animation:none}}}}
</style></head><body>

<header class="hero"><div class="wrap">
  {inline(wm_rev_anim, "big")}
  <p class="lead">The Mirasynt identity: a precise, wide wordmark with one living detail, a star that pulses.</p>
</div></header>

<nav class="toc" aria-label="Sections"><div class="wrap">
<a href="#idea">Idea</a><a href="#logo">Logo</a><a href="#colour">Colour</a><a href="#space">Clear space and sizes</a><a href="#backgrounds">Backgrounds</a><a href="#motion">Motion</a><a href="#misuse">Misuse</a><a href="#files">Files</a>
</div></nav>

<section id="idea"><div class="wrap">
  <h2>One idea: many parts, one star</h2>
  <p style="color:#C7CCF0">The name carries the whole concept. The logo keeps it simple: the name, set wide and engineered, with the dot of the i turned into a star.</p>
  <div class="idea">
    <div class="star"><b>Mira</b><p>Latin for "wonderful". Also a real red star that brightens and dims. It becomes the pulsing dot.</p></div>
    <div><b>synt</b><p>From synthesis: many parts made into one. Every discipline we offer, working as a single team.</p></div>
    <div><b>Built to work as one</b><p>The tagline. The wordmark is one continuous line of letters with one point of light.</p></div>
  </div>
</div></section>

<section id="logo" class="light"><div class="wrap">
  <h2>The logo</h2>
  <p>The wordmark is the primary logo. Use the monogram where space is square: app icons, avatars, favicons. The monogram is the m of mirasynt with the star over its last stroke, so it reads "mi", the start of mira.</p>
  <div class="duo">
    <div><div class="panel p-ice">{inline(wm)}</div><p class="caption">Primary wordmark</p></div>
    <div><div class="panel p-mid mono">{inline(mono_rev)}</div><p class="caption">Monogram</p></div>
  </div>
  <div class="duo">
    <div><div class="panel p-mid">{inline(wm_rev)}</div><p class="caption">Wordmark, reversed</p></div>
    <div><div class="panel p-ice mono">{inline(mono)}</div><p class="caption">Monogram on light</p></div>
  </div>
  <div class="icons">
    <figure>{inline(app, style="width:120px;height:120px")}App icon</figure>
    <figure>{inline(small_tile, style="width:48px;height:48px")}Small cut, 48 px</figure>
    <figure>{inline(small_tile, style="width:32px;height:32px")}32 px</figure>
    <figure>{inline(small_tile, style="width:16px;height:16px")}16 px favicon</figure>
    <figure>{inline(small, style="width:32px;height:32px")}Small cut, no tile</figure>
  </div>
  <p class="caption" style="margin-top:18px">Below 32 px use the small cut: heavier strokes, a larger dot, no ring. It is drawn on a 16 px pixel grid so the gaps in the m stay open.</p>
</div></section>

<section id="colour"><div class="wrap">
  <h2>Colour</h2>
  <p style="color:#C7CCF0">Midnight leads; Mira is the spark. Keep Mira for the star, primary actions and one highlight per view. Flare exists only as light, inside gradients and glows.</p>
  <div class="pal">{swatches}</div>
  <div class="ratio" role="img" aria-label="Suggested balance: Midnight 60%, Space 15%, Ice and White 17%, Mira 6%, Flare 2%">
    <i style="width:60%;background:{C['midnight']};box-shadow:inset 0 0 0 1px #2A3170"></i><i style="width:15%;background:{C['space']}"></i><i style="width:12%;background:{C['ice']}"></i><i style="width:5%;background:#fff"></i><i style="width:6%;background:{C['mira']}"></i><i style="width:2%;background:{C['flare']}"></i>
  </div>
  <p class="caption" style="color:#9AA3D1">Suggested balance: Midnight 60%, Space 15%, Ice and White 17%, Mira 6%, Flare 2%.</p>
</div></section>

<section id="space" class="light"><div class="wrap">
  <h2>Clear space and minimum sizes</h2>
  <p>Keep other elements out of the shaded zone. For the monogram, the clear space on every side equals the diameter of the ring. For the wordmark, it equals the height of its m.</p>
  <div class="cs">
    <div class="csbox"><div class="zone" style="padding:{73 / 256 * 180:.0f}px">{inline(mono, style="width:180px;height:180px")}</div></div>
    <div class="csbox"><div class="zone" style="padding:34px">{inline(wm, style="width:min(420px,60vw);height:auto")}</div></div>
  </div>
  <div class="sizes">
    <div><b>96 px</b>{inline(wm, style="width:96px;height:auto")}<span>Wordmark minimum width on screen</span></div>
    <div><b>24 px</b>{inline(mono, style="width:24px;height:24px")}<span>Monogram minimum size</span></div>
    <div><b>&lt; 32 px</b>{inline(small_tile, style="width:24px;height:24px")}<span>Switch to the small cut</span></div>
  </div>
</div></section>

<section id="backgrounds"><div class="wrap">
  <h2>Approved backgrounds</h2>
  <p style="color:#C7CCF0">Use the colour logo on White and Ice, and the reversed logo on Midnight and Space. On Mira, or on busy imagery, use the one-colour white version so the star does not disappear.</p>
  <div class="bgs">
    <figure><div class="panel p-ice">{inline(wm)}</div><figcaption>Colour on White or Ice</figcaption></figure>
    <figure><div class="panel p-mid">{inline(wm_rev)}</div><figcaption>Reversed on Midnight</figcaption></figure>
    <figure><div class="panel p-mira">{inline(wm_white)}</div><figcaption>One-colour white on Mira</figcaption></figure>
    <figure><div class="panel photo">{inline(wm_white)}</div><figcaption>One-colour white on imagery</figcaption></figure>
  </div>
</div></section>

<section id="motion" class="white"><div class="wrap">
  <h2>Motion</h2>
  <p>The star is the only part that moves. It beats slowly, like a star breathing, never fast enough to distract.</p>
  <div class="motion">
    <div class="stage">
      <svg viewBox="0 0 256 256" aria-label="The monogram with its pulsing star" role="img">
        <g transform="translate(-3 16)">
          <path d="{pulse.M_PATH}" fill="none" stroke="#fff" stroke-width="{pulse.STEM}" stroke-linecap="butt" stroke-linejoin="round"/>
          <circle class="pulse-ring" cx="{pulse.DOT[0]}" cy="{pulse.DOT[1]}" r="{pulse.RING_R}" fill="none" stroke="{C['mira']}" stroke-width="{pulse.RING_W}"/>
          <circle class="pulse-star" cx="{pulse.DOT[0]}" cy="{pulse.DOT[1]}" r="{pulse.DOT_R}" fill="{C['mira']}"/>
        </g>
      </svg>
    </div>
    <ol class="steps">
      <li><b>The beat</b>The dot scales from 1 to 1.35 and back, ease-in-out.</li>
      <li><b>The ring</b>On each beat the ring grows outward and fades to nothing.</li>
      <li><b>The tempo</b>One cycle takes about 2.4 seconds, looping.</li>
      <li><b>Stillness</b>When someone prefers reduced motion, the logo stays still, ring shown.</li>
    </ol>
  </div>
</div></section>

<section id="misuse" class="light"><div class="wrap">
  <h2>Please don't</h2>
  <p>The logo only works when it is left as drawn. Always use the supplied files.</p>
  <div class="nos">{misuse_html}</div>
</div></section>

<section id="files"><div class="wrap">
  <h2>Files in the kit</h2>
  <p style="color:#C7CCF0">Everything lives in <code style="color:var(--flare)">brand/kit/</code> in the website repository. The SVGs are the masters; all text is outlined, so no font is needed.</p>
  <ul class="files">{files_html}</ul>
</div></section>

<footer><div class="wrap">Mirasynt identity, version 1. The wordmark is drawn from Michroma (SIL Open Font License), outlined and modified.</div></footer>
</body></html>"""

open(f"{KIT}/guidelines.html", "w").write(html)
print("ok", len(html))
