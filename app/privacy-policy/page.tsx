import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getContent, isPlaceholder } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Edited in the admin panel (Legal). Hidden from search engines while it still contains [PLACEHOLDER] text.
export async function generateMetadata(): Promise<Metadata> {
  const body = (await getContent()).legal.privacy;
  return pageMetadata({
    title: "Privacy Policy",
    description: "How AdSimplify Media collects, uses and protects personal information.",
    path: "/privacy-policy",
    noIndex: !body.trim() || isPlaceholder(body),
  });
}

export default async function Page() {
  const body = (await getContent()).legal.privacy;
  return <LegalPage eyebrow="LEGAL" title="Privacy Policy" body={body} />;
}
