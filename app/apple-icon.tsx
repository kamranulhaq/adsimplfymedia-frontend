import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0C2B22" }}>
        <svg width="128" height="128" viewBox="0 0 48 48">
          <circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7" />
          <path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7" />
          <circle cx="40" cy="9" r="5" fill="#F2E94E" />
        </svg>
      </div>
    ),
    size,
  );
}
