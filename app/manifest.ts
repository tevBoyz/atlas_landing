import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aarma",
    short_name: "Aarma",
    description: "Community safety app for The Gambia.",
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#E00020",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
