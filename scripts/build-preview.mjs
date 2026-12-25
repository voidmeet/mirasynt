// Bundles preview/entry.ts (the site's motion code without Next.js) into one browser script.
// Usage: node scripts/build-preview.mjs <outfile>
import { build } from "esbuild";

const outfile = process.argv[2] || "preview-dist/preview.js";
await build({
  entryPoints: ["preview/entry.ts"],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2020",
  outfile,
  logLevel: "info",
});
