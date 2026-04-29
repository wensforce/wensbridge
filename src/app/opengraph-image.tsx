import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/constants";

export const runtime = "edge";
export const alt     = `${COMPANY.name} — ${COMPANY.tagline}`;
export const size    = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "60px",
          background: "linear-gradient(135deg, #0A2540 0%, #1a3a5c 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 56,
            height: 56,
            background: "#C9A961",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 28,
            fontSize: 28,
            fontWeight: 700,
            color: "#0A2540",
          }}
        >
          W
        </div>

        {/* Company name */}
        <div
          style={{
            fontSize: 20,
            color: "rgba(255,255,255,0.6)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
            fontFamily: "sans-serif",
          }}
        >
          {COMPANY.name}
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.15,
            maxWidth: 800,
            marginBottom: 24,
          }}
        >
          {COMPANY.tagline}
        </div>

        {/* Descriptor */}
        <div
          style={{
            fontSize: 20,
            color: "rgba(255,255,255,0.65)",
            fontFamily: "sans-serif",
            fontWeight: 400,
            marginBottom: 40,
          }}
        >
          Real estate builder · Land advisory · Vasai · Mumbai · Pune
        </div>

        {/* Footer bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif" }}>
            MahaRERA: {COMPANY.mahaRera}
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "sans-serif" }}>
            Est. {COMPANY.yearFounded}
          </div>
          <div style={{ fontSize: 14, color: "#C9A961", fontFamily: "sans-serif", marginLeft: "auto" }}>
            wensbridge.in
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
