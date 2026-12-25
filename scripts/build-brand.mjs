// Writes the logo kit and web icons from the same geometry the site uses.
// Usage: npm run brand
import { mkdir, writeFile } from "node:fs/promises";
import { build } from "esbuild";
import { createRequire } from "node:module";

const bundle = await build({
  stdin: { contents: 'export * from "./lib/blocks/pieces"; export * from "./components/brand/logo-data";', resolveDir: process.cwd(), loader: "ts" },
  bundle: true, format: "esm", write: false,
});
const { COLORS, PATHS, PICTURES, PIECE_IDS, PIECES, WORDMARK_LETTERS, WORDMARK_M, WORDMARK_VIEWBOX } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);

const { width: W, height: H, pieces } = PICTURES.m;
const tones = {
  "on-dark": { letters: "#FFFFFF", fill: (id) => PIECES[id].color },
  "on-light": { letters: COLORS.plum, fill: (id) => (id === "ball" ? COLORS.plum : PIECES[id].color) },
  plum: { letters: COLORS.plum, fill: () => COLORS.plum },
  white: { letters: "#FFFFFF", fill: () => "#FFFFFF" },
  black: { letters: "#000000", fill: () => "#000000" },
};
const m = (fill) => PIECE_IDS.map((id) => `<path fill="${fill(id)}" transform="translate(${pieces[id][0]} ${pieces[id][1]}) rotate(${pieces[id][2]})" d="${PATHS[PIECES[id].shape]}"/>`).join("");
const symbol = (t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-W / 2} ${-H / 2} ${W} ${H}"><title>Mirasynt</title>${m(t.fill)}</svg>`;
const word = (t) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}"><title>Mirasynt</title><g transform="translate(${WORDMARK_M.x} ${WORDMARK_M.y}) scale(${WORDMARK_M.scale})">${m(t.fill)}</g><path fill="${t.letters}" fill-rule="evenodd" d="${WORDMARK_LETTERS}"/></svg>`;
/** Square icon: the m on plum, with room to breathe. */
const icon = (pad, r = 0) => {
  const s = W * (1 + pad * 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-s / 2} ${-s / 2} ${s} ${s}"><title>Mirasynt</title><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * r}" fill="${COLORS.plum}"/>${m(tones["on-dark"].fill)}</svg>`;
};

const svg = {};
for (const [n, t] of Object.entries(tones)) {
  svg[`mirasynt-wordmark-${n}`] = word(t);
  svg[`mirasynt-symbol-${n}`] = symbol(t);
}
svg["mirasynt-app-icon"] = icon(0.2);
await Promise.all(["brand/kit/svg", "brand/kit/png"].map((d) => mkdir(d, { recursive: true })));
for (const [n, s] of Object.entries(svg)) await writeFile(`brand/kit/svg/${n}.svg`, s);
await writeFile("app/icon.svg", icon(0.09, 0.16));
await writeFile("public/icon.svg", icon(0.09, 0.16));

const { chromium } = createRequire("/")("playwright");
const browser = await chromium.launch();
const page = await browser.newPage();
const png = async (s, w, h, path) => {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<body style="margin:0">${s.replace("<svg ", `<svg width="${w}" height="${h}" style="display:block" `)}</body>`);
  return page.screenshot({ omitBackground: true, ...(path ? { path } : {}) });
};
const [, , ww, wh] = WORDMARK_VIEWBOX.split(" ").map(Number);
for (const n of Object.keys(tones)) {
  await png(svg[`mirasynt-wordmark-${n}`], 1600, Math.round((1600 * wh) / ww), `brand/kit/png/mirasynt-wordmark-${n}.png`);
  await png(svg[`mirasynt-symbol-${n}`], 1024, Math.round((1024 * H) / W), `brand/kit/png/mirasynt-symbol-${n}.png`);
}
await png(icon(0.2), 1024, 1024, "brand/kit/png/mirasynt-app-icon-1024.png");
await png(icon(0.2), 512, 512, "public/icon-512.png");
await png(icon(0.2), 192, 192, "public/icon-192.png");
await png(icon(0.16), 180, 180, "app/apple-icon.png");
// favicon.ico holding 16, 32 and 48 pixel PNGs
const sizes = [16, 32, 48];
const imgs = [];
for (const s of sizes) imgs.push(await png(icon(0.07, 0.14), s, s));
await browser.close();
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let at = head.length;
imgs.forEach((b, i) => {
  const o = 6 + i * 16;
  head[o] = head[o + 1] = sizes[i];
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(b.length, o + 8);
  head.writeUInt32LE(at, o + 12);
  at += b.length;
});
await writeFile("app/favicon.ico", Buffer.concat([head, ...imgs]));
console.log("logo kit and icons written");
