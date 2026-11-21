import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getContent, isPlaceholder } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Edited in the admin panel (Legal). Hidden from search engines while it still contains [PLACEHOLDER] text.
export async function generateMetadata(): Promise<Metadata> {
  const body = (await getContent()).legal.terms;
  return pageMetadata({
    title: "Terms and Conditions",
    description: "The terms that apply to AdSimplify Media's website and services.",
    path: "/terms",
    noIndex: !body.trim() || isPlaceholder(body),
  });
}

export default async function Page() {
  const body = (await getContent()).legal.terms;
  return <LegalPage eyebrow="LEGAL" title="Terms and Conditions" body={body} />;
}
