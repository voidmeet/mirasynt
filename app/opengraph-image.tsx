import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { WORDMARK_LETTERS, WORDMARK_M, WORDMARK_RATIO, WORDMARK_VIEWBOX } from "@/components/brand/logo-data";
import { site } from "@/data/site";
import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";

export const alt = `${site.name}. Eight coloured blocks put together as the letter m.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const m = PIECE_IDS.map((id) => {
  const [x, y, r] = PICTURES.m.pieces[id];
  return { id, d: PATHS[PIECES[id].shape], fill: PIECES[id].color, transform: `translate(${x} ${y}) rotate(${r})` };
});

export default async function OgImage() {
  const bold = await readFile(join(process.cwd(), "app/og-fonts/FamiljenGrotesk-Bold.woff"));
  const { width, height } = PICTURES.m;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#430F49", color: "#FFFFFF", fontFamily: "Familjen", padding: 72, justifyContent: "space-between", alignItems: "flex-end" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", width: 470 }}>
          <svg width={70 * WORDMARK_RATIO} height={70} viewBox={WORDMARK_VIEWBOX}>
            <g transform={`translate(${WORDMARK_M.x} ${WORDMARK_M.y}) scale(${WORDMARK_M.scale})`}>
              {m.map((p) => <path key={p.id} d={p.d} fill={p.fill} transform={p.transform} />)}
            </g>
            <path d={WORDMARK_LETTERS} fill="#FFFFFF" fillRule="evenodd" />
          </svg>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 0.95, letterSpacing: -3 }}>Put it together</div>
        </div>
        <svg width={560} height={(560 * height) / width} viewBox={`${-width / 2} ${-height / 2} ${width} ${height}`}>
          {m.map((p) => <path key={p.id} d={p.d} fill={p.fill} transform={p.transform} />)}
        </svg>
      </div>
    ),
    { ...size, fonts: [{ name: "Familjen", data: bold, weight: 700, style: "normal" }] },
  );
}
