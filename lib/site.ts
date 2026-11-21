/**
 * Fixed site settings. Editable copy and contact details live in the admin panel
 * (see lib/content.ts).
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "AdSimplify Media",
  shortName: "AdSimplify",
  url: siteUrl,
  locale: "en_US",
  /** Separate backend for the contact form and content (see /backend). */
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000").replace(/\/$/, ""),
};
