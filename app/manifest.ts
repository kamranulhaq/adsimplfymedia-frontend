import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getContent } from "@/lib/content";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { site: copy } = await getContent();
  return {
    name: site.name,
    short_name: site.shortName,
    description: copy.description,
    start_url: "/",
    display: "standalone",
    background_color: "#071A14",
    theme_color: "#071A14",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
