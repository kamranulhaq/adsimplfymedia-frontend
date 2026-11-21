import type { Metadata } from "next";
import WorkSections from "@/components/sections/WorkSections";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const path = "/work";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getContent()).seo.work;
  return pageMetadata({ title, description, path });
}

export default async function Page() {
  const { title, description } = (await getContent()).seo.work;
  return (
    <>
      <JsonLd data={webPageJsonLd({ type: "CollectionPage", name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Work", path }])} />
      <WorkSections />
    </>
  );
}
