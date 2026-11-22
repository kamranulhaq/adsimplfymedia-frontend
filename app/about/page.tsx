import type { Metadata } from "next";
import AboutSections from "@/components/sections/AboutSections";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const path = "/about";




export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getContent()).seo.about;
  return pageMetadata({ title, description, path });
}

export default async function Page() {
  const { title, description } = (await getContent()).seo.about;
  return (
    <>
      <JsonLd data={webPageJsonLd({ type: "AboutPage", name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path }])} />
      <AboutSections />
    </>
  );
}
