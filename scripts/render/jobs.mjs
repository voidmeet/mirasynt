// Writes the list of pictures for blocks.py, from the same data the site uses.
import { build } from "esbuild";

const { outputFiles } = await build({
  stdin: {
    contents: `export { PICTURES, PIECE_IDS, PIECES, outline } from "./lib/blocks/pieces"; export { services } from "./data/services"; export { teams } from "./data/roles"; export { processSteps } from "./data/content"; export { TABLES } from "./components/blocks/render";`,
    resolveDir: process.cwd(),
    loader: "ts",
  },
  bundle: true, write: false, format: "esm", jsx: "automatic", external: ["react", "react/*", "next/*"], alias: { "@": process.cwd() },
});
const { PICTURES, PIECE_IDS, PIECES, outline, services, teams, processSteps, TABLES } = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].text.replace(/^import .*$/gm, "")).toString("base64")
);

const pieces = (picture, { missing, only, color } = {}) =>
  PIECE_IDS.map((id) => {
    const [x, y, r] = PICTURES[picture].pieces[id];
    return { x, y, r, points: outline(PIECES[id].shape), color: color ?? PIECES[id].color, gap: id === missing || (only && !only.includes(id)) || undefined };
  });
/** How many piece units wide the image is, so the picture fills about two thirds of it. */
const tile = (name, picture, table, how) => {
  const { width, height } = PICTURES[picture];
  return { name, size: [1120, 840], table: TABLES[table], frame: Math.max(width / 0.72, (height / 0.75) * (4 / 3), 310), pieces: pieces(picture, how) };
};
const cut = (name, picture, wide, tall, px, how, table = "#35093A") => ({ name, clear: true, table, frame: wide, size: [px, Math.round((px * tall) / wide)], pieces: pieces(picture, how) });

const jobs = [
  ...services.map((s) => tile(s.picture, s.picture, s.practice)),
  ...processSteps.map((s, i) => tile(`step-${i + 1}`, s.picture, "plum", { only: s.show })),
  ...teams.map((t) => tile(`team-${t.id}`, t.picture, "plum", { missing: t.missing })),
  cut("m", "m", 290, 218, 1400),
  cut("m-start", "m", 290, 218, 560, { only: ["dome1", "dome2"] }, "#FFFFFF"),
  cut("m-white", "m", 290, 218, 560, undefined, "#FFFFFF"),
  cut("closing", "sorted", 290, 220, 1300, { color: "#4A1250" }, "#FFB21A"),
  ...PIECE_IDS.map((id) => ({
    name: `piece-${id}`, clear: true, table: "#35093A", frame: PIECES[id].shape === "dome" ? 150 : 92, size: [300, 300],
    pieces: [{ x: 0, y: 0, r: { wedge: 0, sq1: -10, sq2: 8, tall: 8, corner: -8 }[id] ?? 0, points: outline(PIECES[id].shape), color: PIECES[id].color }],
  })),
];
process.stdout.write(JSON.stringify(jobs));
