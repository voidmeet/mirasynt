import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { WORDMARK_LETTERS, WORDMARK_M, WORDMARK_RATIO, WORDMARK_VIEWBOX } from "@/components/brand/logo-data";
import { site } from "@/data/site";
import { PATHS, PICTURES, PIECE_IDS, PIECES } from "@/lib/blocks/pieces";

export const alt = `${site.name}. Software your business can depend on.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const m = PIECE_IDS.map((id) => {
  const [x, y, r] = PICTURES.m.pieces[id];
  return { id, d: PATHS[PIECES[id].shape], fill: PIECES[id].color, transform: `translate(${x} ${y}) rotate(${r})` };
});

export default async function OgImage() {
  const [bold, hero] = await Promise.all(["app/og-fonts/FamiljenGrotesk-Bold.woff", "app/og/hero.jpg"].map((f) => readFile(join(process.cwd(), f))));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#14031A", color: "#FFFFFF", fontFamily: "Familjen" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${hero.toString("base64")}`} width={1200} height={630} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 760, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, #14031A 30%, rgba(20,3,26,0))" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 540, height: 630, padding: "64px 0 64px 64px" }}>
          <svg width={62 * WORDMARK_RATIO} height={62} viewBox={WORDMARK_VIEWBOX}>
            <g transform={`translate(${WORDMARK_M.x} ${WORDMARK_M.y}) scale(${WORDMARK_M.scale})`}>
              {m.map((p) => <path key={p.id} d={p.d} fill={p.fill} transform={p.transform} />)}
            </g>
            <path d={WORDMARK_LETTERS} fill="#FFFFFF" fillRule="evenodd" />
          </svg>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1, letterSpacing: -2 }}>Software your business can depend on</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Familjen", data: bold, weight: 700, style: "normal" }] },
  );
}
