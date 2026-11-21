import Link from "next/link";
import FaqList from "@/components/FaqList";
import type { ServiceContent } from "@/lib/content";

// Converted from the AdSimplify Media design (ServiceCreative.dc.html).
export default function ServiceCreativeSections({ service }: { service: ServiceContent }) {
  return (
    <>
    {/* HERO */}
    <section id="hero" style={{ position: "relative", padding: "88px clamp(20px, 5vw, 80px) 120px", overflow: "hidden", "--hx": "0", "--hy": "0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "-200px", width: "760px", height: "760px", transform: "translate3d(calc(var(--hx) * -46px), calc(var(--hy) * -46px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,233,78,0.22), rgba(242,233,78,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-220px", bottom: "-160px", width: "680px", height: "680px", transform: "translate3d(calc(var(--hx) * 34px), calc(var(--hy) * 34px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,157,107,0.34), rgba(31,157,107,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "0", height: "58%", transform: "perspective(520px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 92%)", maskImage: "linear-gradient(to top, #000 10%, transparent 92%)", pointerEvents: "none" }}>
        <div className="floor" style={{ width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(126,224,176,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(126,224,176,0.2) 1px, transparent 1px)", backgroundSize: "64px 64px, 64px 64px" }}></div>
      </div>
      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: "56px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span style={{ background: "#F2E94E", color: "#0C2B22", padding: "6px 12px", borderRadius: "999px" }}>SERVICE 02</span><span>CREATIVE STRATEGY</span></div>
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(42px, 5.6vw, 80px)", lineHeight: "1.02", letterSpacing: "-0.05em", textWrap: "balance" }}><span className="w"><span>{service.headline.lead}</span></span>{" "}<span className="w"><span style={{ animationDelay: ".15s", color: "#F2E94E" }}>{service.headline.highlight}</span></span></h1>
          <p className="fade" style={{ margin: "0", maxWidth: "540px", fontSize: "19px", lineHeight: "1.6", color: "#D5E5DD" }}>{service.summary}</p>
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><Link className="mag" href="/contact" style={{ background: "#F2E94E", color: "#0C2B22", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>Start a project</Link><a className="mag" href="#offer" style={{ border: "1px solid rgba(126,224,176,0.45)", background: "rgba(126,224,176,0.06)", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>{"What's included"}</a></div>
        </div>
        <div className="fade" style={{ perspective: "1200px" }}>
          <div style={{ transform: "rotateY(calc(var(--hx) * 7deg)) rotateX(calc(var(--hy) * -7deg))", transition: "transform .25s ease-out" }}>
            <div className="spot" data-spot="" aria-hidden="true" style={{ background: "rgba(12,43,34,0.82)", backdropFilter: "blur(12px)", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "28px", padding: "26px", display: "flex", flexDirection: "column", gap: "20px", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>AD CONCEPTS</span><span style={{ border: "1px solid #2E6351", padding: "6px 10px", borderRadius: "999px" }}>ILLUSTRATIVE</span></div>
              <div style={{ position: "relative", height: "300px" }}>
                <div className="pop" style={{ position: "absolute", left: "2%", top: "8%", width: "44%", height: "84%", borderRadius: "20px", background: "#7EE0B0", color: "#0C2B22", padding: "18px", boxSizing: "border-box", transform: "rotate(-8deg)", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em" }}>CONCEPT A</span><strong style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(18px, 2vw, 28px)", lineHeight: "1", letterSpacing: "-0.04em" }}>Say less.</strong></div>
                <div className="pop" style={{ position: "absolute", left: "28%", top: "8%", width: "44%", height: "84%", borderRadius: "20px", background: "#F7F5EA", color: "#0C2B22", padding: "18px", boxSizing: "border-box", transform: "rotate(2deg)", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em" }}>CONCEPT B</span><strong style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(18px, 2vw, 28px)", lineHeight: "1", letterSpacing: "-0.04em" }}>Mean more.</strong></div>
                <div className="pop" style={{ position: "absolute", left: "54%", top: "8%", width: "44%", height: "84%", borderRadius: "20px", background: "#F2E94E", color: "#0C2B22", padding: "18px", boxSizing: "border-box", transform: "rotate(9deg)", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em" }}>CONCEPT C</span><strong style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(18px, 2vw, 28px)", lineHeight: "1", letterSpacing: "-0.04em" }}>Get noticed.</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "32px 80px", alignItems: "end" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>{"A good-looking ad with the wrong message is still "}<span style={{ color: "#14694B" }}>the wrong ad</span>.</h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#263A31" }}>{"Strategic creativity means the idea comes from your audience and your position in the market, not from what's trending this week."}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>PROBLEMS WE SOLVE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", borderTop: "2px solid #0C2B22" }}>
            <div className="rv" style={{ "--d": "0.0s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>{"Ads that look like everyone else's"}</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Your category has a template. Buyers scroll straight past it.</p>
            </div>
            <div className="rv" style={{ "--d": "0.08s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>No clear message</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Each post says something different, so nothing sticks.</p>
            </div>
            <div className="rv" style={{ "--d": "0.16s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>Guessing what customers want</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Creative decisions made on opinion, without audience research.</p>
            </div>
            <div className="rv" style={{ "--d": "0.24s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>Running out of ideas</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>The same creative reused until it stops working.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="offer" style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>WHAT WE OFFER</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>From positioning to finished ads.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "16px", perspective: "1400px" }}>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.0s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>01</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>Brand positioning</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>What you stand for and why someone should choose you.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.07s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"></rect><path d="M3 15 L9 10 L13 13 L16 11 L21 15"></path></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>02</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>Audience research</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>Who buys, what they care about and the words they use.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.14s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="1.8" aria-hidden="true"><path d="M4 6 H20 M4 12 H20 M4 18 H13"></path><circle cx="17" cy="18" r="2"></circle></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>03</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>Competitor analysis</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>What others in your space are saying, and the gap they leave.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.21000000000000002s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="1.8" aria-hidden="true"><path d="M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5Z"></path></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>04</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>Advertising message strategy</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>One core message, adapted for each audience and stage.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.28s", background: "#7EE0B0", color: "#0C2B22", border: "1px solid #7EE0B0", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0C2B22" strokeWidth="1.8" aria-hidden="true"><path d="M3 20 H21 M5 16 L10 11 L14 14 L20 6 M15 6 H20 V11"></path></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#0C2B22" }}>05</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>Ad creatives and concepts</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#0C2B22" }}>Campaign ideas, scripts, statics and video concepts ready to produce.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: "28px" }}>
        <div className="rv" style={{ background: "#FFFFFF", border: "1px solid #DDD9C8", borderRadius: "28px", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>CREATIVE STRATEGY WORKFLOW</div>
            <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: "-0.03em" }}>From research to finished creative</h3>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}><span className="chip" style={{ background: "#F7F5EA", color: "#0C2B22", border: "1px solid #D9D5C3", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#14694B" }}>01</span>Research</span><span aria-hidden="true" style={{ color: "#14694B", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F7F5EA", color: "#0C2B22", border: "1px solid #D9D5C3", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#14694B" }}>02</span>Positioning</span><span aria-hidden="true" style={{ color: "#14694B", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F7F5EA", color: "#0C2B22", border: "1px solid #D9D5C3", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#14694B" }}>03</span>Message</span><span aria-hidden="true" style={{ color: "#14694B", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F7F5EA", color: "#0C2B22", border: "1px solid #D9D5C3", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#14694B" }}>04</span>Concepts</span><span aria-hidden="true" style={{ color: "#14694B", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F2E94E", color: "#0C2B22", border: "1px solid #F2E94E", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#0C2B22" }}>05</span>Creatives</span></div>
          <p style={{ margin: "auto 0 0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Each step is agreed with you before the next begins, so the final creative never comes as a surprise.</p>
        </div>
        <div className="rv" style={{ "--d": ".12s", background: "#071A14", color: "#F7F5EA", borderRadius: "28px", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>COMPETITOR POSITIONING</div>
            <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: "-0.03em" }}>Find the open space</h3>
          </div>
          <div style={{ position: "relative", aspectRatio: "16 / 10", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "16px", backgroundImage: "linear-gradient(rgba(126,224,176,0.3), rgba(126,224,176,0.3)), linear-gradient(rgba(126,224,176,0.3), rgba(126,224,176,0.3))", backgroundSize: "100% 1px, 1px 100%", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}><span style={{ position: "absolute", left: "10px", top: "50%", fontFamily: "var(--font-mono), monospace", fontSize: "10px", letterSpacing: "0.14em", color: "#8FB0A2", marginTop: "6px" }}>RATIONAL</span><span style={{ position: "absolute", right: "10px", top: "50%", fontFamily: "var(--font-mono), monospace", fontSize: "10px", letterSpacing: "0.14em", color: "#8FB0A2", marginTop: "6px" }}>EMOTIONAL</span><span style={{ position: "absolute", left: "50%", top: "8px", fontFamily: "var(--font-mono), monospace", fontSize: "10px", letterSpacing: "0.14em", color: "#8FB0A2", marginLeft: "8px" }}>PREMIUM</span><span style={{ position: "absolute", left: "50%", bottom: "8px", fontFamily: "var(--font-mono), monospace", fontSize: "10px", letterSpacing: "0.14em", color: "#8FB0A2", marginLeft: "8px" }}>BUDGET</span><span style={{ position: "absolute", left: "24%", top: "30%", transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#2E6351", border: "1px solid #7EE0B0" }}></span><span style={{ fontSize: "13px", color: "#A9C9BC" }}>Competitor A</span></span><span style={{ position: "absolute", left: "30%", top: "70%", transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#2E6351", border: "1px solid #7EE0B0" }}></span><span style={{ fontSize: "13px", color: "#A9C9BC" }}>Competitor B</span></span><span style={{ position: "absolute", left: "42%", top: "44%", transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#2E6351", border: "1px solid #7EE0B0" }}></span><span style={{ fontSize: "13px", color: "#A9C9BC" }}>Competitor C</span></span><span style={{ position: "absolute", left: "76%", top: "26%", transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: "8px" }}><span style={{ position: "relative", width: "22px", height: "22px", borderRadius: "50%", background: "#F2E94E" }}><span className="ping" style={{ position: "absolute", inset: "0", borderRadius: "50%", border: "2px solid #F2E94E" }}></span></span><strong style={{ fontSize: "14px", color: "#F2E94E" }}>You</strong></span></div>
          <p style={{ margin: "auto 0 0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>We plot where competitors sit, then position your brand where the audience is underserved. Illustrative map.</p>
        </div>
      </div>
    </section>
    <section style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>OUR APPROACH</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>How we work, step by step.</h2>
        </div>
        <div style={{ position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "31px", height: "2px", background: "rgba(126,224,176,0.25)" }}><span className="travel" style={{ position: "absolute", top: "-5px", width: "12px", height: "12px", marginLeft: "-6px", borderRadius: "50%", background: "#F2E94E", boxShadow: "0 0 20px #F2E94E" }}></span></div>
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))", gap: "36px 20px" }}>
            <div className="rv" style={{ "--d": "0.0s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>1</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Listen</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Interviews, reviews and data to learn how buyers think.</p>
            </div>
            <div className="rv" style={{ "--d": "0.1s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>2</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Position</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Define the one thing your brand should own.</p>
            </div>
            <div className="rv" style={{ "--d": "0.2s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>3</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Concept</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Develop campaign ideas and present them as concept boards.</p>
            </div>
            <div className="rv" style={{ "--d": "0.30000000000000004s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>4</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Produce</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Design and write the final ad creatives.</p>
            </div>
            <div className="rv" style={{ "--d": "0.4s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#F2E94E", color: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>5</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Learn</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Feed performance data back into the next round.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "64px 80px", alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          <h2 className="rv" style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>What you get out of it.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "16px" }}>
            <div className="rv" style={{ "--d": "0.0s", background: "#0C2B22", color: "#F7F5EA", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#F2E94E" }}>Memorable campaigns</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>Advertising with an idea behind it.</p>
            </div>
            <div className="rv" style={{ "--d": "0.08s", background: "#E9E5D2", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>A consistent message</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Every ad sounds like the same brand.</p>
            </div>
            <div className="rv" style={{ "--d": "0.16s", background: "#E9E5D2", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>Stronger ad performance</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Better creative gives campaigns more to work with.</p>
            </div>
            <div className="rv" style={{ "--d": "0.24s", background: "#7EE0B0", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>A reusable playbook</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#0C2B22" }}>Positioning and messaging you can use everywhere.</p>
            </div>
          </div>
        </div>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#3F5A50" }}>FREQUENTLY ASKED</div>
          <FaqList faqs={service.faqs} />
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F2E94E", color: "#0C2B22", padding: "130px clamp(20px, 5vw, 80px)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" className="spin" style={{ position: "absolute", right: "-140px", top: "-140px", width: "520px", height: "520px", borderRadius: "50%", border: "1px dashed #0C2B22", opacity: "0.4" }}></div>
      <div className="rv" style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "32px 60px" }}>
        <h2 style={{ margin: "0", maxWidth: "860px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(38px, 5.4vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.05em", textWrap: "balance" }}>{"Let's give your ads something worth saying."}</h2>
        <Link className="mag" href="/contact" style={{ width: "180px", height: "180px", borderRadius: "50%", background: "#0C2B22", color: "#F7F5EA", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: "600", fontSize: "16px", flexShrink: "0" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg>Start a Project</Link>
      </div>
    </section>
    </>
  );
}
