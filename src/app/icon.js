import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FFFFFF",
          borderRadius: "7px",
        }}
      >
        <svg viewBox="0 0 100 100" width="24" height="24">
          <defs>
            <linearGradient id="neykoIconGrad" x1="8%" y1="10%" x2="92%" y2="85%">
              <stop offset="0%" stopColor="#00D2FF" />
              <stop offset="50%" stopColor="#2E7BFF" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <path
            d="M8 92 L8 8 L27 24 L15 24 L15 35 L85 76 L85 24 L73 24 L92 8 L92 92 L15 51 L15 86 Z"
            fill="url(#neykoIconGrad)"
          />
          <path d="M29 35 L42 36 L45 41 L33 41 Z" fill="url(#neykoIconGrad)" />
          <path d="M71 35 L58 36 L55 41 L67 41 Z" fill="url(#neykoIconGrad)" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
