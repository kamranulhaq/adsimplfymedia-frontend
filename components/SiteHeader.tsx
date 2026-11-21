import Link from "next/link";
import { LogoLockup } from "./Logo";
import MobileNav from "./MobileNav";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(7,26,20,0.72)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", borderBottom: "1px solid rgba(126,224,176,0.14)" }}>
      <nav aria-label="Primary" style={{ maxWidth: "1280px", margin: "0 auto", padding: "16px clamp(20px, 5vw, 80px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 32px" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }} aria-label="AdSimplify Media home">
          <LogoLockup blink />
        </Link>
        <div className="nav-desktop" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 30px", fontSize: "15px", fontWeight: 500 }}>
          {links.map((l) => (
            <Link key={l.href} className="nl" href={l.href} style={{ padding: "12px 0" }}>
              {l.label}
            </Link>
          ))}
          <Link className="mag" href="/contact" style={{ background: "#F2E94E", color: "#0C2B22", padding: "13px 22px", borderRadius: "999px", fontWeight: 600 }}>
            Let&apos;s Talk
          </Link>
        </div>
        <MobileNav links={links} />
      </nav>
    </header>
  );
}
