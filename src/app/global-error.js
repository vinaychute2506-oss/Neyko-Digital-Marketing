"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("[Global Error Boundary caught]:", error);
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: "24px",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F6F5FF",
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          color: "#10111A",
          boxSizing: "border-box"
        }}
      >
        <div
          role="alert"
          aria-live="assertive"
          style={{
            maxWidth: "480px",
            width: "100%",
            backgroundColor: "#FFFFFF",
            border: "1px solid #DDD5FF",
            borderRadius: "24px",
            padding: "36px 32px",
            boxShadow: "0 16px 45px rgba(105, 91, 180, 0.1)",
            textAlign: "center"
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#FFF1F2",
              border: "1px solid #FFE4E6",
              color: "#C00030",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "24px",
              fontWeight: "bold"
            }}
            aria-hidden="true"
          >
            !
          </div>

          <span
            style={{
              display: "block",
              fontFamily: "ui-monospace, monospace",
              fontSize: "11px",
              letterSpacing: "0.08em",
              color: "#C00030",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: "8px"
            }}
          >
            CRITICAL // ROOT EXCEPTION
          </span>

          <h1
            style={{
              fontSize: "24px",
              fontWeight: 700,
              margin: "0 0 12px",
              color: "#10111A",
              lineHeight: 1.25
            }}
          >
            Application Shell Error
          </h1>

          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#5F6475",
              margin: "0 0 28px",
              fontWeight: 400
            }}
          >
            A fundamental layout error interrupted the root application environment. You can re-initialize the application shell below.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                width: "100%",
                padding: "14px 20px",
                borderRadius: "9999px",
                backgroundColor: "#10111A",
                color: "#FFFFFF",
                border: "none",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                cursor: "pointer",
                outlineOffset: "2px",
                transition: "background 0.2s"
              }}
            >
              Re-initialize Application
            </button>

            <Link
              href="/"
              style={{
                display: "block",
                width: "100%",
                padding: "13px 20px",
                borderRadius: "9999px",
                backgroundColor: "#FFFFFF",
                color: "#10111A",
                border: "1px solid #DDD5FF",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                textDecoration: "none",
                boxSizing: "border-box",
                cursor: "pointer",
                textAlign: "center"
              }}
            >
              Reload Main Interface
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
