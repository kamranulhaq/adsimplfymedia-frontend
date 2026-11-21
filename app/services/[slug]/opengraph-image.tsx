import { ogImage, ogSize } from "@/lib/og";
import { defaultContent, getServiceContent } from "@/lib/content";

export const alt = "AdSimplify Media service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return defaultContent.services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const s = await getServiceContent((await params).slug);
  return ogImage(s ? `Service ${s.number} · ${s.name}` : "Services", s ? `${s.headline.lead} ${s.headline.highlight}`.trim() : "Digital growth, simplified.");
}
