import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Silvia Salas",
    description: site.description,
    lang: "es-PE",
    start_url: `${site.basePath}/`,
    display: "browser",
    background_color: "#fcf9f6",
    theme_color: "#de889d",
    icons: [{ src: `${site.basePath}/icon.svg`, type: "image/svg+xml", sizes: "any" }],
  };
}
