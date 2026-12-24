import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { WORDMARK_DOT, WORDMARK_PATH, WORDMARK_RING, WORDMARK_VIEWBOX } from "@/components/brand/logo-data";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const fontDir = join(process.cwd(), "app/og-fonts");

export default async function OgImage() {
  const [michroma, schibsted] = await Promise.all([
    readFile(join(fontDir, "Michroma-Regular.woff")),
    readFile(join(fontDir, "SchibstedGrotesk-500.woff")),
  ]);
  const [, , vbw, vbh] = WORDMARK_VIEWBOX.split(" ").map(Number);
  const wmWidth = 360;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#070B24", color: "#F4F5FF", fontFamily: "Schibsted" }}>
        {/* the star */}
        <div
          style={{
            position: "absolute",
            right: -170,
            top: -120,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle at center, #FFD38A 0%, #FFB547 12%, #FF4D2E 30%, rgba(255,77,46,0.35) 48%, rgba(7,11,36,0) 70%)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%", position: "relative" }}>
          <svg width={wmWidth} height={(wmWidth * vbh) / vbw} viewBox={WORDMARK_VIEWBOX}>
            <path d={WORDMARK_PATH} fill="#F4F5FF" />
            <circle cx={WORDMARK_RING.cx} cy={WORDMARK_RING.cy} r={WORDMARK_RING.r} fill="none" stroke="#FF4D2E" strokeWidth={WORDMARK_RING.width} />
            <circle cx={WORDMARK_DOT.cx} cy={WORDMARK_DOT.cy} r={WORDMARK_DOT.r} fill="#FF4D2E" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Michroma", fontSize: 78, lineHeight: 1.08, letterSpacing: -1, maxWidth: 820 }}>Built to work as one.</div>
            <div style={{ marginTop: 28, fontSize: 30, color: "#A9B0D6" }}>Web · Mobile · Cloud · DevOps · AI · Design</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Michroma", data: michroma, weight: 400, style: "normal" },
        { name: "Schibsted", data: schibsted, weight: 500, style: "normal" },
      ],
    },
  );
}
