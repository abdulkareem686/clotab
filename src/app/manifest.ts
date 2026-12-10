import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Clotab — International Web Development Agency",
    short_name: "Clotab",
    description:
      "Clotab builds fast, accessible and distinctive websites and web applications for businesses that have outgrown templates.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F9FF",
    theme_color: "#F8F9FF",
    icons: [
      {
        src: "/icons/clotab-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/clotab-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
