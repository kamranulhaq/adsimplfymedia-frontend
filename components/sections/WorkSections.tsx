import Link from "next/link";
import WorkGallery from "@/components/WorkGallery";
import { getContent, mediaUrl } from "@/lib/content";

// Converted from the AdSimplify Media design (Work.dc.html).
export default async function WorkSections() {
  const { work } = await getContent();
  const items = work.items.map((i) => ({ ...i, image: mediaUrl(i.image) }));
  return (
    <>
    {/* HERO */}
    <section id="hero" style={{ position: "relative", padding: "110px clamp(20px, 5vw, 80px) 130px", overflow: "hidden", "--hx": "0", "--hy": "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "-200px", width: "760px", height: "760px", transform: "translate3d(calc(var(--hx) * -46px), calc(var(--hy) * -46px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,233,78,0.22), rgba(242,233,78,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-220px", bottom: "-160px", width: "680px", height: "680px", transform: "translate3d(calc(var(--hx) * 34px), calc(var(--hy) * 34px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,157,107,0.34), rgba(31,157,107,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "0", height: "58%", transform: "perspective(520px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 92%)", maskImage: "linear-gradient(to top, #000 10%, transparent 92%)", pointerEvents: "none" }}>
        <div className="floor" style={{ width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(126,224,176,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(126,224,176,0.2) 1px, transparent 1px)", backgroundSize: "64px 64px, 64px 64px" }}></div>
      </div>
      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
        <div className="fade" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span className="blink" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#F2E94E" }}></span><span>OUR WORK</span></div>
        <h1 style={{ margin: "0", maxWidth: "1100px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(46px, 7vw, 108px)", lineHeight: "1", letterSpacing: "-0.05em" }}><span className="w"><span>Creativity That Makes Brands</span></span>{" "}<span className="w"><span style={{ animationDelay: ".15s", color: "#F2E94E" }}>Impossible to Ignore.</span></span></h1>
        <p className="fade" style={{ margin: "0", maxWidth: "620px", fontSize: "20px", lineHeight: "1.6", color: "#D5E5DD" }}>Everything on this page is concept work made to show how we think. Real client projects will replace these as they go live.</p>
      </div>
    </section>
    <WorkGallery categories={work.categories} items={items} />
    <section style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        {/* TEMPORARILY HIDDEN: CASE STUDY TEMPLATE
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>CASE STUDY LAYOUT · TEMPLATE</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>How each project will be told.</h2>
        </div>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "32px 56px", alignItems: "start" }}>
          <div className="spot" data-spot="" aria-hidden="true" style={{ minHeight: "520px", borderRadius: "32px", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>PROJECT VISUAL — PLACEHOLDER</span>
            <div className="fl1" style={{ alignSelf: "center", width: "60%", aspectRatio: "4 / 5", borderRadius: "22px", background: "#F2E94E", color: "#0C2B22", padding: "22px", boxSizing: "border-box", display: "flex", alignItems: "flex-end", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(22px, 2.6vw, 36px)", lineHeight: "1", letterSpacing: "-0.04em" }}>Your project here.</div>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>[CLIENT NAME] · [YEAR]</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #7EE0B0" }}>
            <div style={{ padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "34px", letterSpacing: "-0.03em" }}>[CLIENT NAME]</h3>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#F2E94E" }}>PROJECT OVERVIEW</span>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>[What the client does and what they asked for.]</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#F2E94E" }}>CHALLENGE</span>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>[The problem that had to be solved.]</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#F2E94E" }}>STRATEGY</span>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>[The thinking and the plan.]</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#F2E94E" }}>CREATIVE EXECUTION</span>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>[What was made: campaigns, designs, videos, pages.]</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "20px 0", borderBottom: "1px solid rgba(126,224,176,0.2)" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#F2E94E" }}>RESULTS</span>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>[RESULTS — add real, verified numbers only.]</p>
            </div>
          </div>
        </div>
        */}
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>OUR CREATIVE PROCESS</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>01</span>Brief</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>02</span>Research</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>03</span>Concept</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>04</span>Design</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>05</span>Review</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F2E94E", color: "#0C2B22", border: "1px solid #F2E94E", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#0C2B22" }}>06</span>Deliver</span></div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F2E94E", color: "#0C2B22", padding: "130px clamp(20px, 5vw, 80px)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" className="spin" style={{ position: "absolute", right: "-140px", top: "-140px", width: "520px", height: "520px", borderRadius: "50%", border: "1px dashed #0C2B22", opacity: "0.4" }}></div>
      <div className="rv" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "32px 60px" }}>
        <h2 style={{ margin: "0", maxWidth: "860px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(38px, 5.4vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.05em", textWrap: "balance" }}>Want your brand in this portfolio?</h2>
        <Link className="mag" href="/contact" style={{ width: "180px", height: "180px", borderRadius: "50%", background: "#0C2B22", color: "#F7F5EA", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: "600", fontSize: "16px", flexShrink: "0" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg>Start a Project</Link>
      </div>
    </section>
    </>
  );
}
