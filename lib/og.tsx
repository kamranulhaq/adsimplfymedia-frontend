import { ImageResponse } from "next/og";
import { defaultContent } from "./content";

export const ogSize = { width: 1200, height: 630 };

/** Branded social share card (Forest background, the "a" mark, citrus accent). */
export function ogImage(eyebrow: string, headline: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "#071A14", color: "#F7F5EA", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 48 48">
            <circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7" />
            <path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7" />
            <circle cx="40" cy="9" r="5" fill="#F2E94E" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.04em" }}>adsimplify</div>
          <div style={{ fontSize: 20, letterSpacing: "0.3em", color: "#A9C9BC" }}>MEDIA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 24, letterSpacing: "0.16em", color: "#F2E94E" }}>{eyebrow.toUpperCase()}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.045em", maxWidth: 1000 }}>{headline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#A9C9BC" }}>{defaultContent.site.tagline}</div>
      </div>
    ),
    ogSize,
  );
}
