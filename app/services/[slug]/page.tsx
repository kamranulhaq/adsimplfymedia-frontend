import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import JsonLd from "@/components/JsonLd";
import ServicePerformanceSections from "@/components/sections/ServicePerformanceSections";
import ServiceCreativeSections from "@/components/sections/ServiceCreativeSections";
import ServiceBrandingSections from "@/components/sections/ServiceBrandingSections";
import ServiceSocialSections from "@/components/sections/ServiceSocialSections";
import ServiceWebSections from "@/components/sections/ServiceWebSections";
import ServiceUGCSections from "@/components/sections/ServiceUGCSections";
import ServiceSEOSections from "@/components/sections/ServiceSEOSections";
import ServiceWhatsAppSections from "@/components/sections/ServiceWhatsAppSections";
import { defaultContent, getServiceContent, type ServiceContent } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const bodies: Record<string, ComponentType<{ service: ServiceContent }>> = {
  "performance-marketing": ServicePerformanceSections,
  "ad-creation-creative-strategy": ServiceCreativeSections,
  "personal-branding": ServiceBrandingSections,
  "social-media-management": ServiceSocialSections,
  "website-development": ServiceWebSections,
  "ugc-video-production": ServiceUGCSections,
  seo: ServiceSEOSections,
  "whatsapp-marketing": ServiceWhatsAppSections,
};

type Props = { params: Promise<{ slug: string }> };

// The 8 service pages are fixed (each has its own designed layout).
export function generateStaticParams() {
  return defaultContent.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await getServiceContent((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.summary, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = await getServiceContent(slug);
  const Body = bodies[slug];
  if (!s || !Body) notFound();
  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: s.name, path: `/services/${s.slug}` },
        ])}
      />
      <Body service={s} />
    </>
  );
}
