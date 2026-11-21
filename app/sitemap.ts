import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getContent } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { services } = await getContent();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/about", 0.8),
    page("/work", 0.8, "weekly"),
    page("/contact", 0.8),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
  ];
}
