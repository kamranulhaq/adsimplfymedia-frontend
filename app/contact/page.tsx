import type { Metadata } from "next";
import ContactSections from "@/components/sections/ContactSections";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { breadcrumbJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";

const path = "/contact";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getContent()).seo.contact;
  return pageMetadata({ title, description, path });
}

export default async function Page() {
  const { title, description } = (await getContent()).seo.contact;
  return (
    <>
      <JsonLd data={webPageJsonLd({ type: "ContactPage", name: title, description, path })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path }])} />
      <ContactSections />
    </>
  );
}
