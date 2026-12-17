import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clinic.name,
    short_name: clinic.shortName,
    description: "Physiotherapy & rehabilitation clinic in Sitamarhi, Bihar.",
    start_url: "/",
    lang: "en-IN",
    dir: "ltr",
    categories: ["health", "medical"],
    display: "standalone",
    background_color: "#ffffff",
    theme_color: clinic.themeColor,
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
