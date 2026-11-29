import { cacheLife, cacheTag } from "next/cache";
import defaults from "./content-defaults.json";

/**
 * Editable site content, managed in the admin panel and served by the backend
 * (GET /api/content). Cached under the "content" tag; the backend calls
 * /api/revalidate after each save so changes show up right away.
 * If the API can't be reached, the built-in defaults (the original copy) are used.
 */

export type Faq = { q: string; a: string };

export type ServiceContent = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  cardName: string;
  cardBlurb: string;
  seoTitle: string;
  serviceType: string;
  headline: { lead: string; highlight: string };
  summary: string;
  faqs: Faq[];
};

export type WorkItem = {
  id: string;
  cat: string;
  kind: string;
  line: string;
  title: string;
  bg: string;
  fg: string;
  h: number;
  image: string;
  imageAlt: string;
};

export type ProcessStep = { n: string; title: string; text: string };
export type SeoEntry = { title: string; description: string };

export type SiteContent = {
  tagline: string;
  description: string;
  footerBlurb: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  linkedinName: string;
  linkedinUrl: string;
  responseTime: string;
  budgets: string[];
};

export type Content = {
  site: SiteContent;
  services: ServiceContent[];
  process: ProcessStep[];
  work: { categories: string[]; items: WorkItem[] };
  seo: { home: SeoEntry; about: SeoEntry; work: SeoEntry; contact: SeoEntry };
  legal: { privacy: string; terms: string };
};

export const defaultContent = defaults as Content;

const API = (process.env.CONTENT_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/$/, "");

export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag("content");
  // Background refresh every 15 min and never expires; saves in the admin revalidate immediately.
  cacheLife("default");
  try {
    // Generous timeout: a sleeping API host (e.g. Render free plan) can take ~30-50 s to wake.
    const res = await fetch(`${API}/api/content`, { signal: AbortSignal.timeout(45_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { content } = (await res.json()) as { content: Partial<Content> };
    // Any missing section falls back to the default copy.
    return { ...defaultContent, ...content };
  } catch (err) {
    const message = `[content] API unavailable (${(err as Error).message})`;
    // Local development without the backend: show the built-in copy.
    if (process.env.NODE_ENV === "development") {
      console.warn(`${message}; using built-in defaults.`);
      return defaultContent;
    }
    // Production: throw so Next.js keeps serving the last good content instead of
    // caching the [PLACEHOLDER] defaults over it. If this happens during a build,
    // the build fails and the previous deployment stays live.
    throw new Error(message);
  }
}

export async function getServiceContent(slug: string) {
  return (await getContent()).services.find((s) => s.slug === slug);
}

/** Absolute URL for an image uploaded in the admin panel ("/uploads/x.jpg"). */
export const mediaUrl = (path: string) => (path ? `${API}${path}` : "");

export const whatsappHref = (s: SiteContent) => {
  const digits = s.whatsappNumber.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "/contact";
};

export const isPlaceholder = (v: string) => /\[[A-Z]/.test(v);

/** FAQs safe to publish as structured data (no unfilled [PLACEHOLDERS]). */
export const answeredFaqs = (faqs: Faq[]) => faqs.filter((f) => !isPlaceholder(f.q + f.a));
