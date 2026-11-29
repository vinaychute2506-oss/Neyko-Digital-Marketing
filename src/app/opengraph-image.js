import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "NEYKO — A.I. Tech. Growth. Everything.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const fontData = await readFile(
    join(process.cwd(), "public/fonts/geist-regular.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #F6F5FF 0%, #EDE9FE 55%, #E0E7FF 100%)",
          color: "#10111A",
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                background: "#6B7BFF",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#10111A",
              }}
            >
              NEYKO
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              letterSpacing: "0.12em",
              color: "#7234E8",
              border: "1px solid #DDD5FF",
              background: "rgba(255,255,255,0.8)",
              padding: "8px 18px",
              borderRadius: "9999px",
            }}
          >
            ONE CONNECTED GROWTH PARTNER
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#10111A",
            }}
          >
            A.I. Tech. Growth. Everything.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#5F6475",
              maxWidth: "920px",
            }}
          >
            Strategy, creative, media, technology and measurement combined into one joined-up operating model.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #DDD5FF",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#5F6475",
          }}
        >
          <span>Growth & Performance · Brand & Social · Content · Digital & Data</span>
          <span style={{ color: "#4D5EF6" }}>neyko.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
