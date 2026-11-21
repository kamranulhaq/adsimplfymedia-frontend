import { getContent, whatsappHref } from "@/lib/content";
import ContactForm from "@/components/ContactForm";

// Converted from the AdSimplify Media design (Contact.dc.html).
export default async function ContactSections() {
  const content = await getContent();
  const site = { ...content.site, whatsappUrl: whatsappHref(content.site) };
  return (
    <>
    {/* HERO */}
    <section id="hero" style={{ position: "relative", padding: "96px clamp(20px, 5vw, 80px) 130px", overflow: "hidden", "--hx": "0", "--hy": "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "-200px", width: "760px", height: "760px", transform: "translate3d(calc(var(--hx) * -46px), calc(var(--hy) * -46px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,233,78,0.22), rgba(242,233,78,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-220px", bottom: "-160px", width: "680px", height: "680px", transform: "translate3d(calc(var(--hx) * 34px), calc(var(--hy) * 34px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,157,107,0.34), rgba(31,157,107,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "0", height: "58%", transform: "perspective(520px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 92%)", maskImage: "linear-gradient(to top, #000 10%, transparent 92%)", pointerEvents: "none" }}>
        <div className="floor" style={{ width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(126,224,176,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(126,224,176,0.2) 1px, transparent 1px)", backgroundSize: "64px 64px, 64px 64px" }}></div>
      </div>
      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "56px 72px", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div className="fade" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span className="blink" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#F2E94E" }}></span><span>CONTACT</span></div>
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(44px, 6vw, 88px)", lineHeight: "1", letterSpacing: "-0.05em" }}><span className="w"><span>{"Let's Build Something"}</span></span>{" "}<span className="w"><span style={{ animationDelay: ".15s", color: "#F2E94E" }}>That Grows.</span></span></h1>
          <p className="fade" style={{ margin: "0", maxWidth: "500px", fontSize: "19px", lineHeight: "1.6", color: "#D5E5DD" }}>{"Tell us about your business and what you want to achieve. We'll come back with a clear next step."}</p>
          <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "8px" }}>
            <a className="mag" href={site.whatsappUrl} style={{ alignSelf: "flex-start", background: "#F2E94E", color: "#0C2B22", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px", display: "flex", alignItems: "center", gap: "10px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 20 L5.5 15.5 A8 8 0 1 1 8.5 18.5 Z"></path></svg>{"Chat on WhatsApp — "}{site.whatsappDisplay}</a>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", borderTop: "1px solid rgba(126,224,176,0.25)", paddingTop: "18px", marginTop: "10px", fontSize: "16px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>EMAIL</span><span>{site.email}</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", borderTop: "1px solid rgba(126,224,176,0.25)", paddingTop: "18px", fontSize: "16px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>SOCIAL</span><span>{"Instagram: "}{site.instagramHandle}{" · LinkedIn: "}{site.linkedinName}</span></div>
          </div>
        </div>
        <ContactForm services={content.services.map((s) => s.name)} budgets={content.site.budgets} responseTime={content.site.responseTime} whatsappDisplay={content.site.whatsappDisplay} />
      </div>
    </section>
    </>
  );
}
