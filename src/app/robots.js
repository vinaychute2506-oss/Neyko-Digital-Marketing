// app/robots.js — Phase 8.6.5 SEO
// File convention: Next.js 16.x generates /robots.txt at build time
// See: docs/01-app/03-api-reference/03-file-conventions/01-metadata/robots.md

export default function robots() {
  const isPreviewOrDemoNoindex =
    process.env.VERCEL_ENV === "preview" || process.env.DEMO_NOINDEX === "true";

  if (isPreviewOrDemoNoindex) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/private/"],
      },
    ],
    sitemap: "https://neyko.com/sitemap.xml",
    host: "https://neyko.com",
  };
}
