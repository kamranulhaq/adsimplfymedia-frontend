import { site } from "@/lib/site";
import { answeredFaqs, getContent } from "@/lib/content";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI answer engines.
export async function GET() {
  const { site: copy, services, process } = await getContent();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${copy.description} ${copy.tagline}`,
    "",
    "## Pages",
    `- [Home](${site.url}/): Overview of services, approach and process.`,
    `- [About](${site.url}/about): Mission, vision, philosophy and what makes the agency different.`,
    `- [Our Work](${site.url}/work): Portfolio across ads, social, branding, web, UGC and identity.`,
    `- [Contact](${site.url}/contact): Start a project or chat on WhatsApp.`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.summary}`),
    "",
    "## Process",
    process.map((p) => p.title).join(", ") + ".",
  ];
  for (const s of services) {
    const faqs = answeredFaqs(s.faqs);
    if (!faqs.length) continue;
    lines.push("", `## ${s.name}: FAQ`);
    for (const f of faqs) lines.push(`- **${f.q}** ${f.a}`);
  }
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
