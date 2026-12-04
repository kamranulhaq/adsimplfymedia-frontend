import Link from "next/link";

// Converted from the AdSimplify Media design (About.dc.html).
export default function AboutSections() {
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
        <div className="fade" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span className="blink" style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#F2E94E" }}></span><span>ABOUT ADSIMPLIFY MEDIA</span></div>
        <h1 style={{ margin: "0", maxWidth: "1100px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(46px, 7vw, 108px)", lineHeight: "1", letterSpacing: "-0.05em" }}><span className="w"><span>We Make Digital Growth</span></span>{" "}<span className="w"><span style={{ animationDelay: ".15s", color: "#F2E94E" }}>Simpler.</span></span></h1>
        <p className="fade" style={{ margin: "0", maxWidth: "620px", fontSize: "20px", lineHeight: "1.6", color: "#D5E5DD" }}>AdSimplify Media helps businesses simplify their digital growth through strategic advertising, creative storytelling, powerful branding, and modern digital experiences.</p>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "48px 80px", alignItems: "start" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>OUR STORY</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>{"Why we started, in our "}<span style={{ color: "#14694B" }}>own words.</span></h2>
        </div>
        <div className="rv" style={{ "--d": ".1s", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ border: "2px dashed #14694B", borderRadius: "22px", padding: "26px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#14694B" }}></span>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#263A31" }}>"We started AdsSimplify Media with a simple belief: growing a business online shouldn't be complicated.

Too often, businesses have to manage different people for advertising, creative work, websites and digital marketing — without a clear strategy connecting it all.

We wanted to bring these pieces together under one roof. A team that understands your business, creates with purpose and focuses on results that matter.

Today, AdsSimplify Media helps businesses build a stronger digital presence through strategic advertising, creative storytelling and modern digital solutions.

Our goal is simple: make digital growth clearer, smarter and more effective for every business we work with."</p>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#263A31" }}>[]</p>
          </div>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#263A31" }}></p>
        </div>
      </div>
    </section>
    <section style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>WHAT GUIDES US</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>Mission, vision, philosophy.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "20px", perspective: "1400px" }}>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.0s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px", padding: "30px", minHeight: "320px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>OUR MISSION</span></div>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.08", letterSpacing: "-0.03em" }}>Make digital growth simple.</h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>To help businesses grow through strategic advertising, creative storytelling, powerful branding and modern digital experiences, without the confusion.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.1s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px", padding: "30px", minHeight: "320px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>OUR VISION</span><span style={{ border: "1px solid #2E6351", padding: "4px 8px", borderRadius: "999px" }}>DRAFT — EDIT</span></div>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.08", letterSpacing: "-0.03em" }}>Growth that any business can follow.</h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>A market where every business, whatever its size, understands its marketing and can see it working.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.2s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "28px", padding: "30px", minHeight: "320px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>OUR PHILOSOPHY</span><span style={{ border: "1px solid #2E6351", padding: "4px 8px", borderRadius: "999px" }}>DRAFT — EDIT</span></div>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "30px", lineHeight: "1.08", letterSpacing: "-0.03em" }}>Simplify first. Then amplify.</h3>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#D5E5DD" }}>Get the message, the audience and the plan clear before spending on reach. Clarity is what makes scale pay off.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "56px 80px", alignItems: "start" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>{"What makes us "}<span style={{ color: "#14694B" }}>different.</span></h2>
          <div aria-hidden="true" style={{ position: "relative", width: "220px", height: "220px", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="ping" style={{ position: "absolute", width: "90px", height: "90px", borderRadius: "50%", border: "2px solid #14694B" }}></span><span className="spin" style={{ position: "absolute", inset: "0", borderRadius: "50%", border: "1px dashed #14694B" }}></span><span style={{ width: "108px", height: "108px", borderRadius: "50%", background: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center" }}><svg viewBox="0 0 48 48" style={{ width: "66px", height: "66px" }}><circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7"></circle><path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7"></path><circle cx="40" cy="9" r="5" fill="#F2E94E"></circle></svg></span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", borderTop: "2px solid #0C2B22" }}>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#14694B", width: "28px" }}>01</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Strategy before spend</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>We plan first, so budget follows a reason.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#14694B", width: "28px" }}>02</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Creative and performance in one team</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>The people making your ads talk to the people measuring them.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#14694B", width: "28px" }}>03</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Plain-language reporting</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>You get answers, not dashboards to decode.</p>
            </div>
          </div>
          <div className="rv row" style={{ display: "flex", gap: "24px", alignItems: "baseline", padding: "26px 0", borderBottom: "1px solid #D9D5C3" }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#14694B", width: "28px" }}>04</span>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "24px", letterSpacing: "-0.02em" }}>Everything under one roof</h3>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#35493F" }}>Ads, content, websites, SEO and WhatsApp, working from the same plan.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "32px 80px", alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>OUR APPROACH</div>
            <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>Creative earns attention. Performance proves it worked.</h2>
          </div>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#D5E5DD" }}>We treat them as one loop. Creative gives campaigns something worth testing, and performance data tells the creative team what to make next.</p>
        </div>
        <div className="rv" style={{ background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "32px", padding: "clamp(24px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "28px" }}>
          <div className="fl1" style={{ width: "220px", height: "220px", borderRadius: "50%", background: "#7EE0B0", color: "#0C2B22", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", textAlign: "center" }}><strong style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px", letterSpacing: "-0.03em" }}>Creative</strong><span style={{ fontSize: "14px" }}>Ideas, stories, design</span></div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "center", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#D5E5DD" }}><span style={{ display: "flex", alignItems: "center", gap: "10px" }}>{"IDEAS TO TEST "}<span aria-hidden="true" style={{ color: "#F2E94E", fontSize: "22px" }}>→</span></span><span style={{ display: "flex", alignItems: "center", gap: "10px" }}><span aria-hidden="true" style={{ color: "#F2E94E", fontSize: "22px" }}>←</span>{" DATA TO LEARN FROM"}</span></div>
          <div className="fl2" style={{ width: "220px", height: "220px", borderRadius: "50%", background: "#F2E94E", color: "#0C2B22", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "6px", textAlign: "center" }}><strong style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "28px", letterSpacing: "-0.03em" }}>Performance</strong><span style={{ fontSize: "14px" }}>Targeting, testing, results</span></div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F2E94E", color: "#0C2B22", padding: "130px clamp(20px, 5vw, 80px)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" className="spin" style={{ position: "absolute", right: "-140px", top: "-140px", width: "520px", height: "520px", borderRadius: "50%", border: "1px dashed #0C2B22", opacity: "0.4" }}></div>
      <div className="rv" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "32px 60px" }}>
        <h2 style={{ margin: "0", maxWidth: "860px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(38px, 5.4vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.05em", textWrap: "balance" }}>{"Want to see how we'd simplify your growth?"}</h2>
        <Link className="mag" href="/contact" style={{ width: "180px", height: "180px", borderRadius: "50%", background: "#0C2B22", color: "#F7F5EA", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: "600", fontSize: "16px", flexShrink: "0" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg>{"Let's Talk"}</Link>
      </div>
    </section>
    </>
  );
}
