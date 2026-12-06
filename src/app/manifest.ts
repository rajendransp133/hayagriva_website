import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Web app manifest: name and icons for "Add to home screen" on phones. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Hayagriva",
    description: `${SITE.name}, Kaikurichi, Pudukkottai. CBSE, ${SITE.classes}.`,
    start_url: "/",
    display: "browser",
    background_color: "#fbf6e1",
    theme_color: "#005f6b",
    icons: [
      { src: "/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png?v=2", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
