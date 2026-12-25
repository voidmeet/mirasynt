// The logo geometry and colours, read from the site's own source and drawn as SVG.
import { build } from "esbuild";

const bundle = await build({
  stdin: { contents: 'export * from "./lib/blocks/pieces"; export * from "./components/brand/logo-data"; export * from "./data/services"; export * from "./data/site"; export * from "./data/roles";', resolveDir: process.cwd(), loader: "ts" },
  bundle: true, format: "esm", write: false, tsconfig: "tsconfig.json",
});
export const src = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);
const { COLORS, PATHS, PICTURES, PIECE_IDS, PIECES, WORDMARK_LETTERS, WORDMARK_M, WORDMARK_VIEWBOX } = src;

export const tones = {
  "on-dark": { letters: "#FFFFFF", fill: (id) => PIECES[id].color },
  "on-light": { letters: COLORS.plum, fill: (id) => (id === "ball" ? COLORS.plum : PIECES[id].color) },
  plum: { letters: COLORS.plum, fill: () => COLORS.plum },
  white: { letters: "#FFFFFF", fill: () => "#FFFFFF" },
  black: { letters: "#000000", fill: () => "#000000" },
};
const open = (box, attrs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"${attrs || ""}>`;

/** The eight pieces in one arrangement. `gap` draws that piece as a dashed outline. */
export const pieces = (name, tone, gap) =>
  PIECE_IDS.map((id) => {
    const [x, y, r] = PICTURES[name].pieces[id];
    const paint = id === gap ? `fill="none" stroke="${tones[tone].letters}" stroke-width="2.5" stroke-dasharray="7 6"` : `fill="${tones[tone].fill(id)}"`;
    return `<path ${paint} transform="translate(${x} ${y}) rotate(${r})" d="${PATHS[PIECES[id].shape]}"/>`;
  }).join("");
/** One picture, cropped tight. `scale` keeps the pieces the same size from picture to picture. */
export const picture = (name, tone = "on-dark", { scale, gap, attrs = "" } = {}) => {
  const { width: w, height: h } = PICTURES[name];
  return open(`${-w / 2} ${-h / 2} ${w} ${h}`, `${scale ? ` width="${w * scale}" height="${h * scale}"` : ""} overflow="visible" ${attrs}`) + pieces(name, tone, gap) + "</svg>";
};
export const symbol = (tone, attrs) => picture("m", tone, { attrs: attrs ?? "" }).replace(' overflow="visible"', "").replace(/ +>/, ">").replace(">", "><title>Mirasynt</title>");
export const wordmark = (tone, attrs) =>
  `${open(WORDMARK_VIEWBOX, attrs)}<title>Mirasynt</title><g transform="translate(${WORDMARK_M.x} ${WORDMARK_M.y}) scale(${WORDMARK_M.scale})">${pieces("m", tone)}</g><path fill="${tones[tone].letters}" fill-rule="evenodd" d="${WORDMARK_LETTERS}"/></svg>`;
/** Square icon: the m on plum, with room to breathe. */
export const icon = (pad, r = 0) => {
  const s = PICTURES.m.width * (1 + pad * 2);
  return `${open(`${-s / 2} ${-s / 2} ${s} ${s}`)}<title>Mirasynt</title><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * r}" fill="${COLORS.plum}"/>${pieces("m", "on-dark")}</svg>`;
};
