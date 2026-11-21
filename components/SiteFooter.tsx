import Link from "next/link";
import { LogoLockup } from "./Logo";
import { getContent, whatsappHref } from "@/lib/content";

const label = { fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.16em", color: "#A9C9BC", marginBottom: "10px" } as const;
const item = { padding: "8px 0" } as const;
const legal = { minHeight: "44px", display: "inline-flex", alignItems: "center" } as const;
const col = { display: "flex", flexDirection: "column", gap: "4px", fontSize: "15px" } as const;

// Prerendered with the build; refreshed on each deploy.
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export default async function SiteFooter() {
  const { site, services } = await getContent();
  const whatsappUrl = whatsappHref(site);
  return (
    <footer className="site-footer" style={{ padding: "96px clamp(20px, 5vw, 80px) 40px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="ft-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "48px 40px" }}>
          <div className="ft-brand" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <LogoLockup />
            </div>
            <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.6, color: "#A9C9BC", maxWidth: "300px" }}>{site.footerBlurb}</p>
            <p style={{ margin: 0, fontFamily: "var(--font-display), sans-serif", fontWeight: 700, fontSize: "15px", color: "#F2E94E" }}>{site.tagline}</p>
          </div>
          <nav aria-label="Explore" style={col}>
            <div style={label}>EXPLORE</div>
            <Link href="/" style={item}>Home</Link>
            <Link href="/about" style={item}>About</Link>
            <Link href="/#services" style={item}>Services</Link>
            <Link href="/work" style={item}>Our Work</Link>
            <Link href="/contact" style={item}>Contact</Link>
          </nav>
          <nav aria-label="Services" style={col}>
            <div style={label}>SERVICES</div>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} style={item}>
                {s.shortName}
              </Link>
            ))}
          </nav>
          <div style={col}>
            <div style={label}>CONTACT</div>
            {!site.email || site.email.startsWith("[") ? <span style={item}>{site.email}</span> : <a href={`mailto:${site.email}`} style={item}>{site.email}</a>}
            <a href={whatsappUrl} style={item}>WhatsApp: {site.whatsappDisplay}</a>
            {site.instagramUrl ? <a href={site.instagramUrl} rel="me noopener" target="_blank" style={item}>Instagram: {site.instagramHandle}</a> : <span style={item}>Instagram: {site.instagramHandle}</span>}
            {site.linkedinUrl ? <a href={site.linkedinUrl} rel="me noopener" target="_blank" style={item}>LinkedIn: {site.linkedinName}</a> : <span style={item}>LinkedIn: {site.linkedinName}</span>}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px 32px", paddingTop: "28px", borderTop: "1px solid rgba(126,224,176,0.18)", fontSize: "14px", color: "#A9C9BC" }}>
          <span>© <Year /> AdSimplify Media. All rights reserved.</span>
          <div style={{ display: "flex", gap: "28px" }}>
            <Link href="/privacy-policy" style={legal}>Privacy Policy</Link>
            <Link href="/terms" style={legal}>Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
