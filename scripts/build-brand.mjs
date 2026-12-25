// Writes the logo kit and web icons from the same geometry the site uses.
// Usage: npm run brand
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { icon, src, symbol, tones, wordmark } from "./brand-shapes.mjs";

const { PICTURES, WORDMARK_VIEWBOX } = src;
const { width: W, height: H } = PICTURES.m;

const svg = {};
for (const n of Object.keys(tones)) {
  svg[`mirasynt-wordmark-${n}`] = wordmark(n);
  svg[`mirasynt-symbol-${n}`] = symbol(n);
}
svg["mirasynt-app-icon"] = icon(0.2);
await Promise.all(["brand/kit/svg", "brand/kit/png", "brand/kit/pdf"].map((d) => mkdir(d, { recursive: true })));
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
// Vector PDFs for printers, one logo per page, cut to the logo's edges
for (const n of Object.keys(tones)) for (const [kind, w, h] of [["wordmark", 1132, 259], ["symbol", 702, 492]]) {
  await page.setContent(`<style>@page{size:${w}px ${h}px;margin:0}body{margin:0}svg{display:block;width:${w}px;height:${h}px}</style>${svg[`mirasynt-${kind}-${n}`]}`);
  await page.pdf({ path: `brand/kit/pdf/mirasynt-${kind}-${n}.pdf`, width: `${w}px`, height: `${h}px`, printBackground: true, pageRanges: "1" });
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
