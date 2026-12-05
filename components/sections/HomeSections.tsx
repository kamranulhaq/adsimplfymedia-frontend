import Link from "next/link";
import ProcessStepper from "@/components/ProcessStepper";
import { getContent, defaultContent } from "@/lib/content";

// Converted from the AdSimplify Media design (Main.dc.html).
export default async function HomeSections() {
  const content = await getContent();
  const svc = (slug: string) => content.services.find((s) => s.slug === slug) ?? defaultContent.services.find((s) => s.slug === slug)!;
  return (
    <>
    {/* HERO */}
    <section id="hero" style={{ position: "relative", padding: "96px clamp(20px, 5vw, 80px) 140px", overflow: "hidden", "--hx": "0", "--hy": "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "-200px", width: "760px", height: "760px", transform: "translate3d(calc(var(--hx) * -46px), calc(var(--hy) * -46px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,233,78,0.30), rgba(242,233,78,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-220px", bottom: "-160px", width: "680px", height: "680px", transform: "translate3d(calc(var(--hx) * 34px), calc(var(--hy) * 34px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,157,107,0.34), rgba(31,157,107,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "0", height: "58%", transform: "perspective(520px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 92%)", maskImage: "linear-gradient(to top, #000 10%, transparent 92%)", pointerEvents: "none" }}>
        <div className="floor" style={{ width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(126,224,176,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(126,224,176,0.22) 1px, transparent 1px)", backgroundSize: "64px 64px, 64px 64px" }}></div>
      </div>
      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: "56px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div className="fade" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span className="blink" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#F2E94E" }}></span><span> DIGITAL MARKETING AGENCY  /PERFORMANCE / CREATIVE / WEB</span></div>
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(46px, 6.6vw, 96px)", lineHeight: "1", letterSpacing: "-0.05em" }}><span className="w"><span>Your</span></span>{" "}<span className="w"><span style={{ animationDelay: ".08s" }}>Digital</span></span>{" "}<span className="w"><span style={{ animationDelay: ".16s" }}>Growth,</span></span>{" "}<span className="w"><span style={{ animationDelay: ".3s", color: "#F2E94E" }}>Simplified.</span></span></h1>
          <p className="fade" style={{ margin: "0", maxWidth: "540px", fontSize: "19px", lineHeight: "1.6", color: "#D5E5DD" }}>We bring strategy, creativity, and technology together to build impactful digital experiences, strengthen brand presence, and drive measurable business growth.</p>
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "8px" }}><Link className="mag" href="/contact" style={{ background: "#F2E94E", color: "#0C2B22", padding: "19px 30px", borderRadius: "999px", fontWeight: "600", fontSize: "16px", display: "flex", alignItems: "center", gap: "10px" }}>{"Let's Grow Together "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg></Link><a className="mag" href="#services" style={{ border: "1px solid rgba(126,224,176,0.45)", background: "rgba(126,224,176,0.06)", backdropFilter: "blur(8px)", padding: "19px 30px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>Explore Our Services</a></div>
          <div className="fade" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.12em", color: "#8FB0A2", marginTop: "12px" }}>MOVE YOUR CURSOR · SCROLL TO EXPLORE ↓</div>
        </div>
        <div aria-hidden="true" className="hero-art" style={{ position: "relative", width: "min(100%, 580px)", aspectRatio: "1 / 1", margin: "0 auto", perspective: "1100px" }}>
          <div style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transform: "rotateY(calc(var(--hx) * 16deg)) rotateX(calc(var(--hy) * -16deg))", transition: "transform .25s ease-out" }}>
            <div className="spin" style={{ position: "absolute", inset: "4%", borderRadius: "50%", border: "1px solid rgba(126,224,176,0.5)" }}><span style={{ position: "absolute", left: "50%", top: "-7px", width: "14px", height: "14px", marginLeft: "-7px", borderRadius: "50%", background: "#F2E94E", boxShadow: "0 0 22px #F2E94E" }}></span></div>
            <div className="spinr" style={{ position: "absolute", inset: "17%", borderRadius: "50%", border: "1px dashed rgba(126,224,176,0.4)" }}><span style={{ position: "absolute", left: "50%", bottom: "-5px", width: "10px", height: "10px", marginLeft: "-5px", borderRadius: "50%", background: "#7EE0B0" }}></span></div>
            <div style={{ position: "absolute", inset: "29%", borderRadius: "50%", background: "radial-gradient(circle at 30% 25%, #17513F, #0C2B22 70%)", border: "1px solid rgba(126,224,176,0.4)", boxShadow: "0 0 90px rgba(242,233,78,0.35), inset 0 0 40px rgba(126,224,176,0.18)", display: "flex", alignItems: "center", justifyContent: "center", transform: "translateZ(70px)" }}><span className="ping" style={{ position: "absolute", right: "16%", top: "12%", width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #F2E94E" }}></span><span className="ping2" style={{ position: "absolute", right: "16%", top: "12%", width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #F2E94E" }}></span><svg viewBox="0 0 48 48" style={{ width: "62%", height: "62%" }}><circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7"></circle><path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7"></path><circle cx="40" cy="9" r="5" fill="#F2E94E"></circle></svg></div>
            <div style={{ position: "absolute", left: "-2%", top: "10%", width: "42%", transform: "translateZ(130px)" }}>
              <div className="fl1" style={{ background: "rgba(12,43,34,0.78)", backdropFilter: "blur(12px)", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "20px", padding: "16px", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.1em", color: "#A9C9BC" }}><span>GROWTH</span><span style={{ color: "#F2E94E" }}>LIVE</span></div>
                <svg viewBox="0 0 240 110" style={{ width: "100%", display: "block", marginTop: "8px" }}><path d="M0 100 H240 M0 60 H240 M0 20 H240" stroke="rgba(126,224,176,0.18)" strokeWidth="1"></path><path className="draw" d="M4 98 C40 94 52 74 84 72 S120 84 146 52 S196 36 236 8" fill="none" stroke="#F2E94E" strokeWidth="4" strokeLinecap="round"></path></svg>
              </div>
            </div>
            <div style={{ position: "absolute", right: "-2%", top: "20%", width: "34%", transform: "translateZ(170px)" }}>
              <div className="fl2" style={{ background: "#F2E94E", color: "#0C2B22", borderRadius: "22px", padding: "18px", boxShadow: "0 30px 70px rgba(242,233,78,0.4)", display: "flex", flexDirection: "column", gap: "22px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.1em" }}>AD CONCEPT</span><span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(18px, 2vw, 28px)", lineHeight: "1", letterSpacing: "-0.04em" }}>Less noise. More buyers.</span></div>
            </div>
            <div style={{ position: "absolute", left: "6%", bottom: "8%", transform: "translateZ(150px)" }}>
              <div className="fl3" style={{ background: "#F7F5EA", color: "#0C2B22", borderRadius: "18px 18px 18px 4px", padding: "14px 18px", fontSize: "14px", fontWeight: "600", boxShadow: "0 24px 50px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: "10px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#F2E94E" }}></span>New lead on WhatsApp</div>
            </div>
            <div style={{ position: "absolute", right: "8%", bottom: "4%", width: "22%", transform: "translateZ(110px)" }}>
              <div className="fl1" style={{ aspectRatio: "9 / 16", borderRadius: "18px", background: "linear-gradient(160deg, #7EE0B0, #1F9D6B)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}><svg width="34" height="34" viewBox="0 0 24 24" fill="#0C2B22"><path d="M7 4 L20 12 L7 20Z"></path></svg></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* MARQUEE */}
    <div className="mqwrap" aria-hidden="true" style={{ borderTop: "1px solid rgba(126,224,176,0.18)", borderBottom: "1px solid rgba(126,224,176,0.18)", overflow: "hidden", padding: "22px 0", background: "#0A2019" }}>
      <div className="mq" style={{ display: "flex", gap: "40px", width: "max-content", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "22px", letterSpacing: "-0.02em", whiteSpace: "nowrap", alignItems: "center" }}><span>Performance Marketing</span><span style={{ color: "#F2E94E" }}>●</span><span>Ad Creatives & Video Production</span><span style={{ color: "#F2E94E" }}>●</span><span>Personal Branding</span><span style={{ color: "#F2E94E" }}>●</span><span>Social Media Management</span><span style={{ color: "#F2E94E" }}>●</span><span>Web Development</span><span style={{ color: "#F2E94E" }}>●</span><span>UGC Video Production</span><span style={{ color: "#F2E94E" }}>●</span><span> SEO & Organic Growth</span><span style={{ color: "#F2E94E" }}>●</span><span>WhatsApp Marketing</span><span style={{ color: "#F2E94E" }}>●</span><span>Performance Marketing</span><span style={{ color: "#F2E94E" }}>●</span><span> Ad Creatives & Video Production </span><span style={{ color: "#F2E94E" }}>●</span><span>Personal Branding</span><span style={{ color: "#F2E94E" }}>●</span><span>Social Media</span><span style={{ color: "#F2E94E" }}>●</span><span>Web Development</span><span style={{ color: "#F2E94E" }}>●</span><span> UGC Video Production </span><span style={{ color: "#F2E94E" }}>●</span><span>SEO & Organic Growth</span><span style={{ color: "#F2E94E" }}>●</span><span>WhatsApp Marketing</span><span style={{ color: "#F2E94E" }}>●</span></div>
    </div>
    {/* INTRO */}
    <section id="about" style={{ padding: "140px clamp(20px, 5vw, 80px) 130px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "80px" }}>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "40px 80px", alignItems: "end" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.8vw, 70px)", lineHeight: "1.02", letterSpacing: "-0.045em", textWrap: "balance" }}>{"Good Marketing Shouldn't Be "}<span style={{ color: "#7EE0B0" }}>Complicated.</span></h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.65", color: "#D5E5DD" }}>{"Most brands don't need more tools, more dashboards or complicated words. They need one clear plan and a team that carries it through. AdsSimplify Media brings strategy, creativity, technology and performance together to help every campaign, every rupee and every piece of content work towards meaningful business growth."}</p>
            <a href="#process" style={{ fontWeight: "600", fontSize: "16px", color: "#F2E94E", padding: "12px 0", alignSelf: "flex-start" }}>See how we work →</a>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "62px", height: "2px", background: "rgba(126,224,176,0.25)" }}><span className="travel" style={{ position: "absolute", top: "-5px", width: "12px", height: "12px", marginLeft: "-6px", borderRadius: "50%", background: "#F2E94E", boxShadow: "0 0 20px #F2E94E" }}></span></div>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: "20px" }}>
            <div className="rv spot" data-spot="" style={{ background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "26px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="pop" style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#071A14", border: "1px solid #F2E94E", color: "#F2E94E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><path d="M12 3 V1 M12 23 V21 M3 12 H1 M23 12 H21"></path></svg></div>
              <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>01</div>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "28px", letterSpacing: "-0.03em" }}>Strategy</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>We start with your business, audience and goals. The plan comes before the first post or the first ad.</p>
            </div>
            <div className="rv spot" data-spot="" style={{ "--d": ".1s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "26px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="pop" style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#071A14", border: "1px solid #7EE0B0", color: "#7EE0B0", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5Z"></path></svg></div>
              <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>02</div>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "28px", letterSpacing: "-0.03em" }}>Creativity</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>Ideas, stories and visuals that capture attention and give your brand a message worth remembering.</p>
            </div>
            <div className="rv spot" data-spot="" style={{ "--d": ".2s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "26px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="pop" style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#071A14", border: "1px solid #F2E94E", color: "#F2E94E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M8 7 L3 12 L8 17 M16 7 L21 12 L16 17 M13.5 4 L10.5 20"></path></svg></div>
              <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>03</div>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "28px", letterSpacing: "-0.03em" }}>Technology</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}> Fast websites, reliable tracking and WhatsApp automation that help turn marketing activity into real business opportunities. </p>
            </div>
            <div className="rv spot" data-spot="" style={{ "--d": ".3s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "26px", padding: "26px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="pop" style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#F2E94E", color: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 20 H21 M5 16 L10 11 L14 14 L20 6 M15 6 H20 V11"></path></svg></div>
              <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>04</div>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "28px", letterSpacing: "-0.03em" }}>Performance</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}> We track results, test new ideas and improve campaigns to get better results from your marketing budget. </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* SERVICES */}
    <section id="services" style={{ padding: "130px clamp(20px, 5vw, 80px)", background: "#0A2019", borderTop: "1px solid rgba(126,224,176,0.14)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "24px 60px" }}>
          <h2 style={{ margin: "0", maxWidth: "780px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.8vw, 70px)", lineHeight: "1.02", letterSpacing: "-0.045em", textWrap: "balance" }}>Everything Your Brand Needs to Grow.</h2>
          <p style={{ margin: "0", maxWidth: "380px", fontSize: "17px", lineHeight: "1.6", color: "#A9C9BC" }}>Eight services, one team. Hover a card. Take one, or let them work together.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(290px, 100%), 1fr))", gap: "20px", perspective: "1400px" }}><Link className="rv spot" data-tilt="" href="/services/performance-marketing" style={{ background: "#F2E94E", color: "#0C2B22", border: "1px solid #F2E94E", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em" }}><span>01</span><span>ADS</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", padding: "10px 0" }}><span style={{ width: "100%", height: "22px", borderRadius: "6px", background: "#0C2B22" }}></span><span style={{ width: "72%", height: "22px", borderRadius: "6px", background: "#0C2B22" }}></span><span style={{ width: "46%", height: "22px", borderRadius: "6px", background: "#0C2B22" }}></span><span style={{ width: "22%", height: "22px", borderRadius: "6px", background: "#F7F5EA" }}></span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("performance-marketing").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>{svc("performance-marketing").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/ad-creation-creative-strategy" style={{ "--d": ".08s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px 28px 28px 96px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>02</span><span>CREATIVE</span></div>
  <div className="pop" aria-hidden="true" style={{ position: "relative", height: "96px" }}><span style={{ position: "absolute", left: "0", top: "10px", width: "84px", height: "84px", borderRadius: "14px", background: "#1F9D6B", transform: "rotate(-8deg)" }}></span><span style={{ position: "absolute", left: "58px", top: "0", width: "84px", height: "84px", borderRadius: "14px", background: "#F7F5EA", transform: "rotate(4deg)" }}></span><span style={{ position: "absolute", left: "118px", top: "12px", width: "84px", height: "84px", borderRadius: "14px", background: "#F2E94E", transform: "rotate(12deg)" }}></span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("ad-creation-creative-strategy").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>{svc("ad-creation-creative-strategy").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#F2E94E" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/personal-branding" style={{ "--d": ".16s", background: "#7EE0B0", color: "#0C2B22", border: "1px solid #7EE0B0", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em" }}><span>03</span><span>PERSONAL</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ width: "92px", height: "92px", borderRadius: "50%", border: "3px solid #0C2B22", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: "68px", height: "68px", borderRadius: "50%", background: "#0C2B22" }}></span></span><span style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1" }}><span style={{ height: "10px", width: "80%", borderRadius: "5px", background: "#0C2B22" }}></span><span style={{ height: "10px", width: "55%", borderRadius: "5px", background: "rgba(12,43,34,0.45)" }}></span></span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("personal-branding").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55" }}>{svc("personal-branding").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/social-media-management" style={{ "--d": ".24s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>04</span><span>SOCIAL</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px" }}><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F2E94E" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#7EE0B0" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F2E94E" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#7EE0B0" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F2E94E" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F7F5EA" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#7EE0B0" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F2E94E" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#1D4A3B" }}></span><span style={{ height: "26px", borderRadius: "6px", background: "#F7F5EA" }}></span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("social-media-management").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>{svc("social-media-management").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#F2E94E" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/website-development" style={{ background: "#F7F5EA", color: "#0C2B22", border: "1px solid #F7F5EA", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}><span>05</span><span>WEB</span></div>
  <div className="pop" aria-hidden="true" style={{ border: "2px solid #0C2B22", borderRadius: "12px", overflow: "hidden" }}>
    <div style={{ display: "flex", gap: "5px", padding: "8px", borderBottom: "2px solid #0C2B22" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0C2B22" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0C2B22" }}></span><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#0C2B22" }}></span></div>
    <div style={{ display: "flex", gap: "8px", padding: "10px", height: "52px" }}><span style={{ flex: "2", borderRadius: "6px", background: "#F2E94E" }}></span><span style={{ flex: "1", borderRadius: "6px", background: "#DDD9C8" }}></span></div>
  </div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("website-development").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#263A31" }}>{svc("website-development").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#14694B" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/ugc-video-production" style={{ "--d": ".08s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>06</span><span>VIDEO</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}><span style={{ width: "54px", height: "96px", borderRadius: "12px", background: "#1D4A3B" }}></span><span style={{ width: "62px", height: "110px", borderRadius: "12px", background: "#F2E94E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="22" height="22" viewBox="0 0 24 24" fill="#0C2B22"><path d="M7 4 L20 12 L7 20Z"></path></svg></span><span style={{ width: "54px", height: "96px", borderRadius: "12px", background: "#7EE0B0" }}></span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("ugc-video-production").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>{svc("ugc-video-production").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#F2E94E" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/seo" style={{ "--d": ".16s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "96px 28px 28px 28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "flex-end", gap: "16px", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>07</span><span>SEARCH</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "10px", border: "2px solid #F7F5EA", borderRadius: "999px", padding: "10px 16px" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F7F5EA" strokeWidth="2.4"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 L21 21"></path></svg><span style={{ height: "8px", width: "55%", borderRadius: "4px", background: "#F7F5EA" }}></span></div>
    <span style={{ height: "10px", width: "78%", borderRadius: "5px", background: "#F2E94E" }}></span>
    <span style={{ height: "10px", width: "60%", borderRadius: "5px", background: "#1D4A3B" }}></span>
  </div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("seo").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>{svc("seo").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#F2E94E" }}>{"Learn more "}<span className="go">→</span></span>
</Link><Link className="rv spot" data-tilt="" href="/services/whatsapp-marketing" style={{ "--d": ".24s", background: "#071A14", border: "1px solid #F2E94E", borderRadius: "28px", padding: "28px", minHeight: "390px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "18px" }}>
  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>08</span><span>WHATSAPP</span></div>
  <div className="pop" aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ alignSelf: "flex-start", background: "#1D4A3B", borderRadius: "16px 16px 16px 4px", padding: "10px 14px", fontSize: "13px" }}>Is this available?</span><span style={{ alignSelf: "flex-end", background: "#F2E94E", color: "#0C2B22", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", fontSize: "13px", fontWeight: "500" }}>{"Yes! Here's the link."}</span></div>
  <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "26px", lineHeight: "1.1", letterSpacing: "-0.03em" }}>{svc("whatsapp-marketing").cardName}</h3>
  <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>{svc("whatsapp-marketing").cardBlurb}</p>
  <span style={{ fontWeight: "600", fontSize: "15px", color: "#F2E94E" }}>{"Learn more "}<span className="go">→</span></span>
</Link></div>
      </div>
    </section>
    {/* WHY */}
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "130px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "56px 80px", alignItems: "start" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.8vw, 70px)", lineHeight: "1.02", letterSpacing: "-0.045em", textWrap: "balance" }}>{"More Than Marketing. A Growth "}<span style={{ color: "#14694B" }}>Partner.</span></h2>
          <div aria-hidden="true" style={{ position: "relative", width: "240px", height: "240px", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ping" style={{ position: "absolute", width: "90px", height: "90px", borderRadius: "50%", border: "2px solid #F2E94E" }}></span><span className="ping2" style={{ position: "absolute", width: "90px", height: "90px", borderRadius: "50%", border: "2px solid #F2E94E" }}></span><span className="spin" style={{ position: "absolute", inset: "0", borderRadius: "50%", border: "1px dashed #14694B" }}></span><span style={{ width: "112px", height: "112px", borderRadius: "50%", background: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="70" height="70" viewBox="0 0 48 48"><circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7"></circle><path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7"></path><circle cx="40" cy="9" r="5" fill="#F2E94E"></circle></svg></span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #0C2B22" }}>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>01</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Strategy-first approach</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>Every campaign starts with a plan tied to your business goal.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>02</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Creative thinking</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>Ideas shaped for your audience, never pulled from a template.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>03</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Data-driven decisions</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>We test, read the numbers and let results decide the next move.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>04</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Transparent communication</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>{"You always know what we're doing, what it costs and how it's going."}</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>05</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Performance-focused execution</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>Work is judged by leads, sales and growth, not by how busy it looks.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", color: "#14694B", width: "28px" }}>06</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Complete digital solutions</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>Ads, content, website, SEO and WhatsApp from one team that talks to itself.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* PROCESS */}
    <section id="process" style={{ padding: "130px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.16em", color: "#F2E94E" }}>OUR PROCESS</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.8vw, 70px)", lineHeight: "1.02", letterSpacing: "-0.045em" }}>Six steps. No mystery.</h2>
        </div>
        <ProcessStepper steps={content.process} />
      </div>
    </section>
    {/* WORK */}
    <section id="work" className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "130px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "24px 60px" }}>
          <h2 style={{ margin: "0", maxWidth: "860px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(36px, 4.8vw, 70px)", lineHeight: "1.02", letterSpacing: "-0.045em", textWrap: "balance" }}>Creativity That Makes Brands Impossible to Ignore.</h2>
          <p style={{ margin: "0", maxWidth: "340px", fontSize: "15px", lineHeight: "1.6", color: "#35493F" }}>Concept work shown below. Client projects will replace these as they go live.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "28px", alignItems: "start" }}>
          <figure className="rv tile" data-spot="" style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "520px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#F2E94E", color: "#0C2B22", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em" }}>CAMPAIGN KEY VISUAL</span><span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "64px", lineHeight: "0.95", letterSpacing: "-0.05em" }}>Big idea.<br />Small<br />words.</span></div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>Advertising Creatives</strong><span style={{ color: "#3F5A50" }}>Concept</span></figcaption>
          </figure>
          <figure className="rv tile" data-spot="" style={{ "--d": ".1s", margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "400px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#0C2B22", padding: "28px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" }}><span style={{ borderRadius: "10px", background: "#F2E94E" }}></span><span style={{ borderRadius: "10px", background: "#1D4A3B" }}></span><span style={{ borderRadius: "10px", background: "#7EE0B0" }}></span><span style={{ borderRadius: "10px", background: "#1D4A3B" }}></span><span style={{ borderRadius: "10px", background: "#F7F5EA" }}></span><span style={{ borderRadius: "10px", background: "#1D4A3B" }}></span><span style={{ borderRadius: "10px", background: "#7EE0B0" }}></span><span style={{ borderRadius: "10px", background: "#1D4A3B" }}></span><span style={{ borderRadius: "10px", background: "#F2E94E" }}></span></div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>Social Media Designs</strong><span style={{ color: "#3F5A50" }}>Concept</span></figcaption>
          </figure>
          <figure className="rv tile" data-spot="" style={{ "--d": ".2s", margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "460px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#7EE0B0", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "16px", position: "relative" }}><span style={{ position: "absolute", right: "-40px", top: "-40px", width: "300px", height: "300px", borderRadius: "50%", background: "#0C2B22" }}></span><span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "44px", lineHeight: "1", letterSpacing: "-0.04em" }}>[FOUNDER<br />NAME]</span><span style={{ fontSize: "14px", fontWeight: "500" }}>Weekly notes on building in public</span></div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>Personal Branding</strong><span style={{ color: "#3F5A50" }}>Concept</span></figcaption>
          </figure>
          <figure className="rv tile" data-spot="" style={{ margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "400px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#E9E5D2", padding: "28px 28px 0", boxSizing: "border-box", display: "flex" }}>
                <div style={{ flex: "1", background: "#F7F5EA", border: "2px solid #0C2B22", borderBottom: "0", borderRadius: "14px 14px 0 0", padding: "18px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div style={{ display: "flex", gap: "6px" }}><span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#0C2B22" }}></span><span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#0C2B22" }}></span><span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#0C2B22" }}></span></div>
                  <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "34px", lineHeight: "1", letterSpacing: "-0.04em" }}>Shop the<br />new drop.</span>
                  <span style={{ flex: "1", borderRadius: "10px 10px 0 0", background: "#F2E94E" }}></span>
                </div>
              </div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>Website Projects</strong><span style={{ color: "#3F5A50" }}>Concept</span></figcaption>
          </figure>
          <figure className="rv tile" data-spot="" style={{ "--d": ".1s", margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "520px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#071A14", padding: "32px", boxSizing: "border-box", display: "flex", gap: "14px", alignItems: "center", justifyContent: "center" }}><span style={{ width: "28%", height: "70%", borderRadius: "18px", background: "#1D4A3B" }}></span><span style={{ width: "34%", height: "88%", borderRadius: "18px", background: "#F2E94E", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="44" height="44" viewBox="0 0 24 24" fill="#0C2B22"><path d="M7 4 L20 12 L7 20Z"></path></svg></span><span style={{ width: "28%", height: "70%", borderRadius: "18px", background: "#7EE0B0" }}></span></div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>UGC Videos</strong><span style={{ color: "#3F5A50" }}>Concept</span></figcaption>
          </figure>
          <figure className="rv tile" data-spot="" style={{ "--d": ".2s", margin: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="tag" aria-hidden="true">View</span>
            <div aria-hidden="true" style={{ height: "460px", borderRadius: "28px", overflow: "hidden" }}>
              <div className="art" style={{ height: "100%", background: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center" }}><svg width="220" height="220" viewBox="0 0 48 48"><circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7"></circle><path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7"></path><circle cx="40" cy="9" r="5" fill="#F2E94E"></circle></svg></div>
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", fontSize: "15px" }}><strong style={{ fontWeight: "600" }}>Brand Identity</strong><span style={{ color: "#3F5A50" }}>AdSimplify Media</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
    {/* CTA */}
    <section id="contact" className="onlight" style={{ background: "#F2E94E", color: "#0C2B22", padding: "150px clamp(20px, 5vw, 80px)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-140px", width: "520px", height: "520px", borderRadius: "50%", border: "1px dashed #0C2B22", opacity: "0.4" }} className="spin"></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-40px", top: "-40px", width: "320px", height: "320px", borderRadius: "50%", border: "1px solid #0C2B22", opacity: "0.4" }} className="spinr"></div>
      <div className="rv" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "40px 60px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "28px", maxWidth: "940px" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(40px, 6.4vw, 100px)", lineHeight: "0.98", letterSpacing: "-0.05em", textWrap: "balance" }}>Ready to Make Your Brand the Next Big Thing?</h2>
          <p style={{ margin: "0", maxWidth: "520px", fontSize: "20px", lineHeight: "1.55" }}>{"Let's turn your ideas into a digital growth strategy that delivers."}</p>
        </div>
        <Link className="mag" href="/contact" style={{ width: "190px", height: "190px", borderRadius: "50%", background: "#0C2B22", color: "#F7F5EA", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: "600", fontSize: "17px", flexShrink: "0" }}><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg>Start a Project</Link>
      </div>
    </section>
    </>
  );
}
