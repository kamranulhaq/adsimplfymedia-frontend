import type { Metadata } from "next";
import HomeSections from "@/components/sections/HomeSections";
import JsonLd from "@/components/JsonLd";
import { getContent } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const path = "/";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getContent()).seo.home;
  return { ...pageMetadata({ title, description, path }), title: { absolute: title } };
}

export default async function Page() {
  const { title, description } = (await getContent()).seo.home;
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: title, description, path })} />
      <HomeSections />
    </>
  );
}
