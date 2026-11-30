import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Kevin Sorani - Teaching humans what to actually do with AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#161618",
          color: "#F4F0EA",
          padding: "64px 72px",
          fontFamily: "Georgia, Times New Roman, serif",
          border: "12px solid #2563EB",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#93C5FD",
          }}
        >
          <span>Kevin Sorani</span>
          <span>Gothenburg, Sweden</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#F4F0EA",
              maxWidth: 960,
            }}
          >
            Teaching humans what to actually do with AI.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#D4D4D8",
              maxWidth: 920,
            }}
          >
            Hands-on AI workshops, custom workflows, and background AI agents for small Swedish teams. Built inside or alongside tools you already pay for.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #3A3A40",
            paddingTop: 24,
            fontSize: 20,
            color: "#34D399",
          }}
        >
          <span>+20% brokerage revenue · 6 hrs/day ops saved · 130,000 SEK/yr CRM replaced</span>
          <span style={{ color: "#F4F0EA" }}>kevinsorani.se</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
