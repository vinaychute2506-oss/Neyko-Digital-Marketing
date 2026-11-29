export default function manifest() {
  return {
    name: "NEYKO — A.I. Tech. Growth. Everything.",
    short_name: "NEYKO",
    description:
      "One connected growth partner combining strategy, creative, media, technology and measurement.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F5FF",
    theme_color: "#6B7BFF",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
