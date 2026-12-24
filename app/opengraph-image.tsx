import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const strands = [0, 1, 2, 3, 4, 5, 6, 7];

const fontDir = join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");

export default async function OgImage() {
  const [semibold, regular] = await Promise.all([
    readFile(join(fontDir, "Geist-SemiBold.ttf")),
    readFile(join(fontDir, "Geist-Regular.ttf")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F4F2ED",
          color: "#0C0C0E",
          padding: 72,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 600, letterSpacing: -1.5 }}>
          <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#0C0C0E" />
            <path d="M7 9.5c6 0 7.5 6.5 12 6.5h6M7 22.5c6 0 7.5-6.5 12-6.5" stroke="#F4F2ED" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="25" cy="16" r="2.2" fill="#FF5A1F" />
          </svg>
          mirasynt
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: -5, lineHeight: 0.95 }}>Software,</div>
          <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: -5, lineHeight: 0.95 }}>built to work</div>
          <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: -5, lineHeight: 0.95, color: "#2E3BFF" }}>as one.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: "#5E5C58" }}>
          <div style={{ display: "flex" }}>Web · Mobile · Cloud · DevOps · AI · Design</div>
          <div style={{ display: "flex", gap: 8 }}>
            {strands.map((i) => (
              <div key={i} style={{ width: 10, height: 10, borderRadius: 5, background: i === 7 ? "#FF5A1F" : "#0C0C0E" }} />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    },
  );
}
