// Writes the social images, the colour file and the logo guide (web page and PDF).
// Usage: npm run brand
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { icon, picture, src, symbol, wordmark } from "./brand-shapes.mjs";

const { PATHS, PICTURES, PIECE_IDS, PIECES, WORDMARK_VIEWBOX, featuredRole, services, site } = src;
const KIT = "brand/kit";
await mkdir(`${KIT}/social`, { recursive: true });
const font = (await readFile("app/fonts/FamiljenGrotesk-Variable.woff2")).toString("base64");
const face = `@font-face{font-family:"Familjen Grotesk";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:400 700}`;

const colours = [
  // name, hex, text colour on it, which logo goes on it, use
  ["Plum", "#35093A", "#FFFFFF", "on-dark", "The main dark background, and all text on light"],
  ["White", "#FFFFFF", "#35093A", "on-light", "The main light background, and text on dark"],
  ["Pista", "#C9E265", "#35093A", "plum", "Buttons, and two of the pieces"],
  ["Rose", "#FF7FB0", "#35093A", "plum", "Two pieces, and whole sections"],
  ["Marigold", "#FFB21A", "#35093A", "plum", "Two pieces, and whole sections"],
  ["Sky", "#5CC8F2", "#35093A", "plum", "One piece, and whole sections"],
  ["Indigo", "#1E0A3A", "#FFFFFF", "on-dark", "A second dark background"],
  ["Forest", "#0E5A45", "#FFFFFF", "on-dark", "A second dark background"],
  ["Wine", "#8C1F4B", "#FFFFFF", "on-dark", "Small accents on white"],
];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
await writeFile(`${KIT}/colours.css`, `:root {\n${colours.map(([n, h]) => `  --mirasynt-${n.toLowerCase()}: ${h}; /* rgb ${rgb(h).join(" ")} */`).join("\n")}\n}\n`);

/* ---------- Social images ---------- */
const { chromium } = createRequire("/")("playwright");
const browser = await chromium.launch();
const row = (names, scale, gap) => `<div style="display:flex;align-items:flex-end;gap:${gap}px">${names.map((n) => picture(n, "on-dark", { scale, attrs: 'style="flex:none"' })).join("")}</div>`;
const cover = (size, bottom, scale, names) => `<h1 style="position:absolute;left:72px;top:60px;font-size:${size}px">Eight pieces, one team.</h1><div style="position:absolute;right:72px;bottom:${bottom}px">${row(names, scale, 44)}</div>`;
const shortNames = { "web-development": "Web", "mobile-development": "Mobile", "custom-software": "Custom software", "api-development": "APIs", "enterprise-applications": "Enterprise apps", "cloud-engineering": "Cloud", devops: "DevOps", "ai-solutions": "AI", automation: "Automation", "ui-ux-design": "Design", "digital-transformation": "Transformation", consulting: "Consulting" };
const social = [
  ["profile-picture", 1080, 1080, "#35093A", icon(0.3).replace("<svg ", '<svg width="1080" height="1080" ')],
  ["linkedin-cover", 2100, 350, "#35093A", cover(92, 48, 0.78, ["cloud", "robot", "chart", "rocket"]), 2],
  ["x-header", 1500, 500, "#35093A", cover(100, 56, 0.94, ["phone", "cloud", "robot", "chart"]), 2],
  ["facebook-cover", 1640, 624, "#35093A", `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:56px"><h1 style="font-size:100px">Eight pieces, one team.</h1>${row(["phone", "cloud", "robot", "chart"], 0.92, 56)}</div>`],
  ["post-hello", 1080, 1080, "#35093A", `<h1 style="position:absolute;left:80px;top:76px;font-size:132px">Put it together</h1><div style="position:absolute;left:80px;bottom:210px">${picture("m", "on-dark", { scale: 3.5 })}</div><div style="position:absolute;left:80px;bottom:70px;width:300px">${wordmark("white")}</div>`],
  ["post-services", 1080, 1350, "#1E0A3A", `<h1 style="position:absolute;left:80px;top:72px;font-size:100px">Twelve things we make from eight pieces</h1><div style="position:absolute;left:80px;right:80px;top:330px;display:grid;grid-template-columns:repeat(4,1fr);gap:26px 20px">${services.map((s) => `<div style="height:262px;display:flex;flex-direction:column;justify-content:flex-end;gap:16px;font-size:27px;line-height:1.05">${picture(s.picture, "on-dark", { scale: 0.68 })}<span style="height:30px;white-space:nowrap">${shortNames[s.slug]}</span></div>`).join("")}</div><div style="position:absolute;left:80px;bottom:56px;width:270px">${wordmark("on-dark")}</div>`],
  ["post-hiring", 1080, 1350, "#0E5A45", `<h1 style="position:absolute;left:80px;top:76px;font-size:132px">One piece is missing</h1><div style="position:absolute;right:90px;top:410px">${picture("robot", "on-dark", { scale: 2.05, gap: "dome1" })}</div><div style="position:absolute;left:80px;bottom:210px;width:420px;font-size:44px;line-height:1.12"><b>${featuredRole.title}</b><br><span style="font-size:34px;line-height:1.25;display:block;margin-top:18px">Remote and flexible. Write to ${site.email}</span></div><div style="position:absolute;left:80px;bottom:72px;width:300px">${wordmark("on-dark")}</div>`],
];
await Promise.all(social.map(async ([name, w, h, bg, body, k = 1]) => {
  const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k });
  await p.setContent(`<style>${face}*{margin:0;box-sizing:border-box}body{width:${w}px;height:${h}px;position:relative;overflow:hidden;background:${bg};color:#fff;font:400 32px/1.3 "Familjen Grotesk"}h1{font-weight:700;line-height:.94;letter-spacing:-.035em}svg{display:block}</style><body>${body}</body>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${KIT}/social/${name}.png` });
  await p.close();
}));

/* ---------- The guide ---------- */
const lum = (h) => { const [r, g, b] = rgb(h).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const files = { "on-dark": "on-dark", "on-light": "on-light", plum: "plum", black: "black" };
const live = (name, tone) => PIECE_IDS.map((id) => `<path data-p="${id}" fill="${tone === "on-light" && id === "ball" ? "#35093A" : PIECES[id].color}" d="${PATHS[PIECES[id].shape]}" style="transform:translate(${PICTURES[name].pieces[id][0]}px,${PICTURES[name].pieces[id][1]}px) rotate(${PICTURES[name].pieces[id][2]}deg)"/>`).join("");
const shows = [["m", "The logo"], ["phone", "Mobile"], ["globe", "Web"], ["cloud", "Cloud"], ["robot", "AI"], ["rocket", "DevOps"], ["chart", "Growth"], ["lighthouse", "Consulting"]];
const letters = [..."mirasynt"];
const single = (id, tone = "on-light") => `<svg viewBox="-58 -58 116 116" aria-hidden="true"><path fill="${tone === "on-light" && id === "ball" ? "#35093A" : PIECES[id].color}" d="${PATHS[PIECES[id].shape]}"/></svg>`;
const [bx, by, bw, bh] = WORDMARK_VIEWBOX.split(" ").map(Number);
const unit = 43 * src.WORDMARK_M.scale;
const [mw, mh] = [PICTURES.m.width, PICTURES.m.height];
const clear = (box, inner, u) => { const [x, y, w, h] = box; return `<svg viewBox="${x - u} ${y - u} ${w + 2 * u} ${h + 2 * u}" role="img" aria-label="Clear space of one square piece on every side"><rect x="${x - u}" y="${y - u}" width="${w + 2 * u}" height="${h + 2 * u}" fill="#FF7FB0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>${[[x - u, y - u], [x + w, y - u], [x - u, y + h], [x + w, y + h]].map(([a, b]) => `<rect x="${a}" y="${b}" width="${u}" height="${u}" fill="#35093A"/>`).join("")}${inner}</svg>`; };
const inside = (svg) => svg.replace(/^<svg[^>]*>(<title>.*?<\/title>)?/, "").replace("</svg>", "");
const wrongs = [
  [wordmark("on-light").replaceAll("#C9E265", "#2F6BFF").replaceAll("#FF7FB0", "#E02020"), "Don't change the colours of the pieces.", "#fff"],
  [`<svg viewBox="${WORDMARK_VIEWBOX}"><g transform="translate(-66 -39) scale(.36)">${pieceGroup("cloud")}</g><path fill="#35093A" d="${src.WORDMARK_LETTERS}"/></svg>`, "Don't swap the m for a picture. In the logo it is always the m.", "#fff"],
  [`<div style="transform:scaleY(1.9) scaleX(.8)">${wordmark("on-light")}</div>`, "Don't stretch or squeeze it.", "#fff"],
  [`<div style="filter:drop-shadow(0 6px 5px rgba(0,0,0,.55))">${wordmark("on-light")}</div>`, "Don't add shadows, outlines or glows.", "#fff"],
  [wordmark("on-dark"), "Don't put the colour logo on a bright colour. Use the plum one.", "#FFB21A"],
  [`<div style="font:700 44px/1 Georgia,serif;display:flex;align-items:center;gap:10px"><span style="width:62px">${symbol("on-light")}</span>Mirasynt</div>`, "Don't type the name next to the m. The wordmark already has both.", "#fff"],
];
function pieceGroup(name) { return inside(picture(name, "on-light")); }
const socials = [["linkedin-cover", "LinkedIn cover", "4200 × 700"], ["x-header", "X header", "3000 × 1000"], ["facebook-cover", "Facebook cover", "1640 × 624"], ["profile-picture", "Profile picture, for every account", "1080 × 1080"], ["post-hello", "First post", "1080 × 1080"], ["post-services", "Services post", "1080 × 1350"], ["post-hiring", "Hiring post", "1080 × 1350"]];

const css = `${face}
*{box-sizing:border-box;margin:0}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{font:400 18px/1.5 "Familjen Grotesk",Arial,sans-serif;color:#35093A;background:#fff;overflow-x:clip}
h1,h2,h3{font-weight:700;letter-spacing:-.03em;line-height:.98;text-wrap:balance}
h2{font-size:clamp(38px,5vw,72px)}h3{font-size:clamp(22px,2vw,28px);letter-spacing:-.02em;line-height:1.1}
p{text-wrap:pretty;max-width:38em}svg,img{display:block;max-width:100%}ul,ol{list-style:none;padding:0}button{font:inherit;color:inherit}
a{color:inherit;text-underline-offset:5px;text-decoration-thickness:2px}
:focus-visible{outline:3px solid #8C1F4B;outline-offset:3px}.dark :focus-visible{outline-color:#5CC8F2}
section,.wrap{padding:clamp(64px,8vw,120px) clamp(20px,5vw,72px)}.in{max-width:1300px;margin:0 auto}
.dark{background:#35093A;color:#fff}.lead{font-size:clamp(19px,1.7vw,24px);line-height:1.4;margin-top:20px}
.two{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:36px 72px;align-items:start}
.hero{min-height:min(100svh,900px);display:flex;flex-direction:column;justify-content:space-between;gap:56px;background:#35093A}
.hero>.in{width:100%}.hero h1{font-size:clamp(22px,2vw,28px);letter-spacing:-.01em}
.hero .mark svg{width:100%;height:auto;overflow:visible}
.hero nav{display:flex;flex-wrap:wrap;gap:6px 28px;font-weight:700}.hero nav a{padding:8px 0}
.go path[data-p]{transition:transform 1.1s cubic-bezier(.5,.02,.15,1)}
.pick{background:var(--bg);color:var(--fg);transition:background .25s}
.pick .top{display:flex;flex-wrap:wrap;gap:8px;border:0;padding:0;margin-top:32px}
.pick label{display:flex;align-items:center;gap:10px;min-height:46px;padding:0 16px 0 10px;border:2px solid color-mix(in srgb,currentColor 35%,transparent);cursor:pointer}
.pick label:has(:checked){border-color:currentColor;font-weight:700}.pick label:has(:focus-visible){outline:3px solid currentColor;outline-offset:3px}
.pick input{position:absolute;opacity:0;width:1px;height:1px}.pick i{width:24px;height:24px;background:var(--c);box-shadow:0 0 0 1px color-mix(in srgb,currentColor 40%,transparent)}
.pick .show{display:grid;grid-template-columns:minmax(0,2.6fr) minmax(0,1fr);gap:clamp(32px,7vw,110px);align-items:end;margin-top:clamp(40px,6vw,88px)}
.pick .show>div>svg{width:100%;height:auto}.pick code{display:block;margin-top:26px;font:inherit;font-weight:700;overflow-wrap:anywhere}
.tiles,.turn .pics{display:none}
.eight{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:clamp(8px,2vw,28px);margin-top:clamp(36px,5vw,64px);align-items:end}
.eight li{text-align:center;font-weight:700;font-size:clamp(28px,4.4vw,64px);line-height:1;letter-spacing:-.03em}.eight svg{width:100%;height:auto;margin-bottom:10px}
.turn{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px 72px;align-items:center;margin-top:clamp(48px,7vw,96px);background:#1E0A3A;color:#fff;padding:clamp(24px,5vw,64px)}
.turn>svg{width:100%;height:auto;max-height:440px}.turn path{transition:transform .7s cubic-bezier(.6,0,.2,1)}
.turn div div{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.turn button{min-height:46px;padding:0 18px;border:0;background:#54195A;font-weight:700;cursor:pointer}.turn button:hover{background:#6d2a74}.turn [aria-pressed=true]{background:#C9E265;color:#35093A}
.pal{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));margin-top:clamp(36px,5vw,64px)}
.pal li{padding:22px 22px 26px;min-height:230px;display:flex;flex-direction:column}.pal h3{margin-bottom:auto}.pal span{font-variant-numeric:tabular-nums}.pal p{margin-top:10px;line-height:1.3}
.big{font-weight:700;font-size:clamp(72px,14vw,210px);line-height:.85;letter-spacing:-.045em}
.rules{border-top:3px solid currentColor;margin-top:0}.rules li{border-bottom:3px solid currentColor;padding:18px 0}
.space{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(0,1fr);gap:clamp(28px,5vw,72px);align-items:end;margin-top:clamp(36px,5vw,64px)}.space svg{width:100%;height:auto}
.min{display:flex;flex-wrap:wrap;gap:28px 72px;margin-top:48px;align-items:flex-end}.min svg{margin-bottom:12px;height:auto}
.no{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 28px;margin-top:clamp(36px,5vw,64px)}
.no div.b{height:190px;display:flex;align-items:center;justify-content:center;padding:0 16%;color:#35093A;overflow:hidden}.no div.b>*{width:100%}.no div.b svg{width:100%;height:auto;overflow:visible}.no p{margin-top:12px;font-weight:700;line-height:1.3}
.soc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 24px;margin-top:clamp(36px,5vw,64px);align-items:end}.soc li:nth-child(1){grid-column:1/-1}.soc li:nth-child(2),.soc li:nth-child(3){grid-column:span 2}.soc img{width:100%;height:auto}.soc p{margin-top:12px;line-height:1.3}
.sheet{width:100%;border-collapse:collapse;margin-top:clamp(28px,4vw,48px);text-align:left}.sheet td,.sheet th{border-top:3px solid currentColor;padding:16px 24px 16px 0;vertical-align:top}.sheet tr:last-child>*{border-bottom:3px solid currentColor}.sheet th{font-weight:700;white-space:nowrap}
@media screen and (max-width:860px){.two,.turn,.pick .show,.space{grid-template-columns:minmax(0,1fr)}.pick .show>div:last-child{max-width:220px}.no{grid-template-columns:repeat(2,minmax(0,1fr))}.pal li{grid-column:span 6!important;min-height:200px}.soc{grid-template-columns:repeat(2,minmax(0,1fr))}.soc li:nth-child(-n+3){grid-column:1/-1}.space>:last-child{max-width:240px}}
@media screen and (max-width:520px){.no{grid-template-columns:minmax(0,1fr)}.pal li{grid-column:1/-1!important;min-height:150px}.pal h3{margin-bottom:28px}.sheet,.sheet tbody,.sheet tr,.sheet td,.sheet th{display:block}.sheet td{border:0!important;padding-top:0}.sheet th{padding-bottom:4px}.sheet tr:last-child th{border-bottom:0}.eight{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:32px}.eight li{font-size:44px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@page{size:1440px 900px;margin:0}
@media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{height:900px;overflow:hidden;break-after:page;display:flex;flex-direction:column;justify-content:center;padding:48px 72px!important}section:last-of-type{break-after:auto}section>.in{width:100%}.hero{justify-content:space-between;padding:72px!important}.hero nav,.pick .top,.pick .show,.scr,.turn button{display:none!important}.pick{--bg:#C9E265!important}#colour>.in{padding-inline:0!important}.pal h3{padding-bottom:14px}.tiles{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:36px;line-height:1.35}.tiles div{height:190px;display:flex;align-items:center;justify-content:center;margin-bottom:12px}.tiles svg{width:360px;height:auto}.turn{margin-top:36px;padding:32px 56px}.turn>svg{max-height:270px}.pal li{min-height:190px}.big{font-size:150px}.soc{grid-template-columns:repeat(6,minmax(0,1fr));gap:28px 22px;margin-top:32px}.soc li:nth-child(n){grid-column:span 1}.soc li:nth-child(1){grid-column:1/-1}.soc p{font-size:16px}.turn .pics{display:flex!important;align-items:flex-end;gap:28px!important}.no div.b{height:170px}.sheet td,.sheet th{padding-block:11px}}`;

const js = `(()=>{const P=${JSON.stringify(Object.fromEntries(shows.map(([n]) => [n, PICTURES[n].pieces])))},put=(r,n,dy=0)=>r.querySelectorAll("[data-p]").forEach(p=>{const[x,y,a]=n[p.dataset.p];p.style.transform="translate("+x+"px,"+(y+dy)+"px) rotate("+a+"deg)"});
const h=document.querySelector(".hero .mark");if(matchMedia("(prefers-reduced-motion: no-preference)").matches){put(h,${JSON.stringify(PICTURES.mixed.pieces)},-150);h.getBoundingClientRect();setTimeout(()=>{h.classList.add("go");put(h,P.m)},450)}
const k=document.querySelector(".pick"),L=JSON.parse(document.getElementById("logos").textContent);k.addEventListener("change",e=>{const d=e.target.dataset;k.style.setProperty("--bg",d.bg);k.style.setProperty("--fg",d.fg);k.querySelector("[data-w]").innerHTML=L[d.t][0];k.querySelector("[data-s]").innerHTML=L[d.t][1];k.querySelector("[data-wn]").textContent="mirasynt-wordmark-"+d.t;k.querySelector("[data-sn]").textContent="mirasynt-symbol-"+d.t});
const t=document.querySelector(".turn");t.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;t.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));put(t,P[b.dataset.n])})})()`;

const spans = [5, 3, 4, 4, 4, 4, 4, 4, 4];
const table = [
  ["svg/", "10 logos that stay sharp at any size. Use these on websites, in Figma and in most design tools."],
  ["png/", "The same logos with a clear background, for Word, PowerPoint, Canva and email signatures."],
  ["pdf/", "The same logos for printers and sign makers."],
  ["social/", "The profile picture, three covers and three posts."],
  ["fonts/", "Familjen Grotesk, Regular and Bold, with its licence."],
  ["colours.css", "Every colour, ready for a developer."],
  ["mirasynt-logo-guide.pdf", "This page, to send to people outside the team."],
];
const guide = (img) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>Mirasynt logo kit</title>
<meta name="claude:search" content="The Mirasynt logo kit, Eight pieces identity: the wordmark and m symbol made of eight coloured shapes, which logo file to use on each background, colours with HEX and RGB, the Familjen Grotesk typeface, clear space, smallest sizes, mistakes to avoid, and social media covers and posts.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#35093A">
<style>${css}</style></head><body>
<section class="hero dark"><div class="in"><h1>Logo kit</h1></div>
<div class="in mark"><svg viewBox="${WORDMARK_VIEWBOX}" role="img" aria-label="Mirasynt"><path fill="#fff" fill-rule="evenodd" d="${src.WORDMARK_LETTERS}"/><g transform="translate(${src.WORDMARK_M.x} ${src.WORDMARK_M.y}) scale(${src.WORDMARK_M.scale})">${live("m")}</g></svg></div>
<nav class="in" aria-label="In this guide"><a href="#which">Which logo to use</a><a href="#pieces">The eight pieces</a><a href="#colour">Colours</a><a href="#type">Type</a><a href="#space">Space and size</a><a href="#wrong">Mistakes to avoid</a><a href="#social">Social images</a><a href="#files">Files</a></nav></section>

<section class="pick" id="which" style="--bg:#C9E265;--fg:#35093A"><div class="in"><h2>Which logo do I use?</h2><p class="lead">It depends on the background.<span class="scr"> Choose one to see the right logo and the name of its file.</span></p>
<fieldset class="top"><legend style="position:absolute;clip-path:inset(50%)">Background</legend>${colours.map(([n, h, t, l]) => `<label style="--c:${h}"><input type="radio" name="bg" data-bg="${h}" data-fg="${t}" data-t="${l}"${n === "Pista" ? " checked" : ""}><i></i>${n}</label>`).join("")}<label style="--c:#fff"><input type="radio" name="bg" data-bg="#FFFFFF" data-fg="#000000" data-t="black"><i></i>One-colour print</label></fieldset>
<div class="show" aria-live="polite"><div><div data-w>${wordmark("plum")}</div><code data-wn>mirasynt-wordmark-plum</code></div><div><div data-s>${symbol("plum")}</div><code data-sn>mirasynt-symbol-plum</code></div></div>
<ul class="tiles" aria-hidden="true">${[["#35093A", "on-dark", "Plum, indigo, forest, wine"], ["#FFFFFF", "on-light", "White"], ["#FFB21A", "plum", "Pista, rose, marigold, sky"], ["#FFFFFF", "black", "One-colour print"]].map(([b, t, n]) => `<li><div style="background:${b}">${wordmark(t)}</div><b>${n}</b><br>mirasynt-wordmark-${t}<br>mirasynt-symbol-${t}</li>`).join("")}</ul>
<p style="margin-top:36px">Use the wordmark whenever people may not know the name yet. Use the symbol where the name is already nearby, such as an app icon or a profile picture.</p></div>
<script type="application/json" id="logos">${JSON.stringify(Object.fromEntries(Object.keys(files).map((t) => [t, [wordmark(t), symbol(t)]]))).replace(/</g, "\\u003c")}</script></section>

<section id="pieces"><div class="in"><div class="two"><h2>Eight letters, eight pieces</h2><p class="lead" style="margin:0">Mira comes from the Latin <i>mirari</i>, to look at in wonder. Synt comes from the Greek <i>syntithenai</i>, to put together. So the name is put together from pieces too, one for each letter.</p></div>
<ul class="eight">${PIECE_IDS.map((id, i) => `<li>${single(id)}${letters[i]}</li>`).join("")}</ul>
<div class="turn dark"><svg viewBox="-174 -150 348 300" role="img" aria-label="The eight pieces">${live("m")}</svg><div><h3>The same eight make every picture</h3><p style="margin-top:12px">Never more, never fewer, and always the same sizes and colours. In the logo they are always the m.</p><div>${shows.map(([n, t], i) => `<button type="button" data-n="${n}" aria-pressed="${!i}">${t}</button>`).join("")}</div><div class="pics" aria-hidden="true">${["phone", "cloud", "robot", "rocket"].map((n) => picture(n, "on-dark", { scale: 0.55 })).join("")}</div></div></div></div></section>

<section id="colour" style="padding-bottom:0;padding-inline:0"><div class="in" style="max-width:calc(1300px + 2 * clamp(20px,5vw,72px));padding-inline:clamp(20px,5vw,72px)"><div class="two"><h2>Colours</h2><p class="lead" style="margin:0">Start with plum or white and let the pieces bring the colour. One bright background at a time is enough.</p></div></div>
<ul class="pal">${colours.map(([n, h, t, , use], i) => `<li style="grid-column:span ${spans[i]};background:${h};color:${t}${n === "White" ? ";border-block:3px solid #35093A" : ""}"><h3>${n}</h3><span>${h}</span><span>RGB ${rgb(h).join(", ")}</span><p>${use}</p></li>`).join("")}</ul></section>

<section class="dark" id="type"><div class="in"><p class="big">Put it<br>together</p><div class="two" style="margin-top:clamp(40px,5vw,72px)"><div><h2 style="font-size:clamp(32px,3.6vw,52px)">Familjen Grotesk</h2><p class="lead">One typeface for everything. It is free for commercial use, and the files are in the kit.</p></div><ul class="rules"><li><h3>Bold for headings</h3>Set them large and close together: line height about 0.95, letter spacing −3%.</li><li><h3 style="font-weight:400">Regular for text</h3>18 px on screen, 10 pt in print, line height 1.5.</li><li><h3>No Familjen Grotesk?</h3><span style="font-family:Arial">Use Arial in email and office documents.</span></li></ul></div></div></section>

<section id="space"><div class="in"><div class="two"><h2>Give it room</h2><p class="lead" style="margin:0">Keep the space of one square piece clear on every side. Nothing else goes in the pink area.</p></div>
<div class="space">${clear([bx, by, bw, bh], inside(wordmark("on-light")), unit)}${clear([-mw / 2, -mh / 2, mw, mh], inside(symbol("on-light")), 43)}</div>
<div class="min"><div>${wordmark("on-light", ' width="80"')}<b>Smallest wordmark</b><br>80 px or 20 mm wide</div><div>${symbol("on-light", ' width="16"')}<b>Smallest symbol</b><br>16 px or 5 mm wide</div><div>${icon(0.2, 0.2).replace("<svg ", '<svg width="64" ')}<b>App icon</b><br>Always on plum</div></div></div></section>

<section id="wrong" style="background:#F3EAF4"><div class="in"><h2>Mistakes to avoid</h2><ul class="no">${wrongs.map(([s, t, b]) => `<li><div class="b" style="background:${b}" aria-hidden="true">${s}</div><p>${t}</p></li>`).join("")}</ul></div></section>

<section id="social"><div class="in"><div class="two"><h2>Social images</h2><p class="lead" style="margin:0">Ready to upload. The LinkedIn and X covers leave the lower left empty, because your profile picture sits there.</p></div><ul class="soc">${socials.map(([f, t, d]) => `<li><img src="${img(f)}" alt="${t}"${f === "profile-picture" ? ' style="border-radius:50%"' : ""}><p><b>${t}</b><br>${d} px</p></li>`).join("")}</ul></div></section>

<section class="dark" id="files"><div class="in"><h2>What is in the kit</h2><table class="sheet"><tbody>${table.map(([a, z]) => `<tr><th scope="row">${a}</th><td>${z}</td></tr>`).join("")}</tbody></table><p style="margin-top:28px">Printing? Ask for a proof first. Bright colours such as pista and rose look duller in ordinary four-colour ink.</p></div></section>
<script>${js}</script></body></html>
`;
await writeFile(`${KIT}/guide.html`, guide((f) => `social/${f}.png`));
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await page.goto(`file://${process.cwd()}/${KIT}/guide.html`);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: `${KIT}/mirasynt-logo-guide.pdf`, preferCSSPageSize: true, printBackground: true });
await browser.close();
const low = colours.filter(([, h, t]) => contrast(h, t) < 4.5).map(([n]) => n);
if (low.length) throw new Error(`Text is hard to read on: ${low}`);
console.log("social images, colours and guide written");
