import Link from "next/link";
import FaqList from "@/components/FaqList";
import type { ServiceContent } from "@/lib/content";

// Converted from the AdSimplify Media design (ServiceWhatsApp.dc.html).
export default function ServiceWhatsAppSections({ service }: { service: ServiceContent }) {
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
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span style={{ background: "#F2E94E", color: "#0C2B22", padding: "6px 12px", borderRadius: "999px" }}>SERVICE 08</span><span>WHATSAPP MARKETING</span></div>
          <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(42px, 5.6vw, 80px)", lineHeight: "1.02", letterSpacing: "-0.05em", textWrap: "balance" }}><span className="w"><span>{service.headline.lead}</span></span>{" "}<span className="w"><span style={{ animationDelay: ".15s", color: "#F2E94E" }}>{service.headline.highlight}</span></span></h1>
          <p className="fade" style={{ margin: "0", maxWidth: "540px", fontSize: "19px", lineHeight: "1.6", color: "#D5E5DD" }}>{service.summary}</p>
          <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}><Link className="mag" href="/contact" style={{ background: "#F2E94E", color: "#0C2B22", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>Start a project</Link><a className="mag" href="#offer" style={{ border: "1px solid rgba(126,224,176,0.45)", background: "rgba(126,224,176,0.06)", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>{"What's included"}</a></div>
        </div>
        <div className="fade" style={{ perspective: "1200px" }}>
          <div style={{ transform: "rotateY(calc(var(--hx) * 7deg)) rotateX(calc(var(--hy) * -7deg))", transition: "transform .25s ease-out" }}>
            <div className="spot" data-spot="" aria-hidden="true" style={{ background: "rgba(12,43,34,0.82)", backdropFilter: "blur(12px)", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "28px", padding: "26px", display: "flex", flexDirection: "column", gap: "20px", boxShadow: "0 40px 80px rgba(0,0,0,0.45)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}><span>WHATSAPP CONVERSATION</span><span style={{ border: "1px solid #2E6351", padding: "6px 10px", borderRadius: "999px" }}>ILLUSTRATIVE</span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ alignSelf: "flex-start", maxWidth: "80%", background: "#1D4A3B", borderRadius: "16px 16px 16px 4px", padding: "10px 14px", fontSize: "14px" }}>Hi, is this still available?</span>
                <span style={{ alignSelf: "flex-end", maxWidth: "80%", background: "#F2E94E", color: "#0C2B22", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", fontSize: "14px", fontWeight: "500" }}>Hi! Yes, it is. What would you like to know?</span>
                <div style={{ alignSelf: "flex-end", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "flex-end" }}><span style={{ border: "1px solid #7EE0B0", color: "#7EE0B0", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600" }}>Price</span><span style={{ border: "1px solid #7EE0B0", color: "#7EE0B0", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600" }}>Delivery</span><span style={{ border: "1px solid #7EE0B0", color: "#7EE0B0", borderRadius: "999px", padding: "8px 14px", fontSize: "13px", fontWeight: "600" }}>Talk to a person</span></div>
                <span style={{ alignSelf: "flex-start", maxWidth: "80%", background: "#1D4A3B", borderRadius: "16px 16px 16px 4px", padding: "10px 14px", fontSize: "14px" }}>Price</span>
                <span style={{ alignSelf: "flex-end", maxWidth: "80%", background: "#F2E94E", color: "#0C2B22", borderRadius: "16px 16px 4px 16px", padding: "10px 14px", fontSize: "14px", fontWeight: "500" }}>Here are the details and a link to order.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "64px" }}>
        <div className="rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "32px 80px", alignItems: "end" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>{"Leads go cold while they wait "}<span style={{ color: "#14694B" }}>for a reply</span>.</h2>
          <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#263A31" }}>With the WhatsApp Business API, replies, reminders and follow-ups can run automatically, and your team steps in when a person is needed.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>PROBLEMS WE SOLVE</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", borderTop: "2px solid #0C2B22" }}>
            <div className="rv" style={{ "--d": "0.0s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>Slow replies</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Customers message, wait, and buy elsewhere.</p>
            </div>
            <div className="rv" style={{ "--d": "0.08s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>Leads that slip through</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>No system for following up after the first chat.</p>
            </div>
            <div className="rv" style={{ "--d": "0.16s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>Manual, repetitive answers</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Your team types the same replies all day.</p>
            </div>
            <div className="rv" style={{ "--d": "0.24s", padding: "28px 24px 28px 0", borderBottom: "1px solid #D9D5C3", display: "flex", flexDirection: "column", gap: "10px" }}>
              <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "40px", color: "#14694B", lineHeight: "1" }}>×</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px" }}>No structure</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Conversations scattered across personal phones.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section id="offer" style={{ padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#F2E94E" }}>WHAT WE OFFER</div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 62px)", lineHeight: "1.04", letterSpacing: "-0.045em", textWrap: "balance" }}>Structured conversations, at scale.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "16px", perspective: "1400px" }}>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.0s", background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>01</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>WhatsApp API solutions</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>API setup, message templates and integration with your tools.</p>
          </div>
          <div className="rv spot" data-tilt="" style={{ "--d": "0.07s", background: "#7EE0B0", color: "#0C2B22", border: "1px solid #7EE0B0", borderRadius: "24px", padding: "24px", minHeight: "260px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
            <svg className="pop" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#0C2B22" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"></rect><path d="M3 15 L9 10 L13 13 L16 11 L21 15"></path></svg>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#0C2B22" }}>02</span>
            <h3 style={{ margin: "auto 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "21px", letterSpacing: "-0.02em" }}>WhatsApp-based customer communication</h3>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#0C2B22" }}>Automated replies, updates, reminders and follow-ups.</p>
          </div>
        </div>
      </div>
    </section>
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: "28px" }}>
        <div className="rv" style={{ background: "#FFFFFF", border: "1px solid #DDD9C8", borderRadius: "28px", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>LEAD FOLLOW-UP</div>
            <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: "-0.03em" }}>No enquiry left unanswered</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #0C2B22", boxSizing: "border-box", flexShrink: "0" }}></span><span style={{ flex: "1", width: "2px", background: "#D9D5C3" }}></span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingBottom: "18px" }}><strong style={{ fontSize: "16px" }}>Instant reply</strong><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#35493F" }}>A greeting and the answer to their first question.</span></div>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #0C2B22", boxSizing: "border-box", flexShrink: "0" }}></span><span style={{ flex: "1", width: "2px", background: "#D9D5C3" }}></span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingBottom: "18px" }}><strong style={{ fontSize: "16px" }}>Reminder</strong><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#35493F" }}>A nudge if the conversation goes quiet.</span></div>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #0C2B22", boxSizing: "border-box", flexShrink: "0" }}></span><span style={{ flex: "1", width: "2px", background: "#D9D5C3" }}></span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingBottom: "18px" }}><strong style={{ fontSize: "16px" }}>Offer</strong><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#35493F" }}>The next step: a quote, a link or a booking.</span></div>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><span style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#F2E94E", border: "2px solid #0C2B22", boxSizing: "border-box", flexShrink: "0" }}></span></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingBottom: "18px" }}><strong style={{ fontSize: "16px" }}>Feedback</strong><span style={{ fontSize: "15px", lineHeight: "1.5", color: "#35493F" }}>A thank-you and a request for a review.</span></div>
            </div>
          </div>
          <p style={{ margin: "auto 0 0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Timing and wording are set with you. Illustrative sequence.</p>
        </div>
        <div className="rv" style={{ "--d": ".12s", background: "#071A14", color: "#F7F5EA", borderRadius: "28px", padding: "clamp(22px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>AUTOMATED MESSAGING WORKFLOW</div>
            <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "30px", letterSpacing: "-0.03em" }}>The customer journey</h3>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>01</span>Enquiry</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>02</span>Auto-reply</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>03</span>Qualify</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "rgba(126,224,176,0.08)", color: "#F7F5EA", border: "1px solid rgba(126,224,176,0.3)", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#F2E94E" }}>04</span>Hand-off</span><span aria-hidden="true" style={{ color: "#7EE0B0", fontSize: "18px" }}>→</span><span className="chip" style={{ background: "#F2E94E", color: "#0C2B22", border: "1px solid #F2E94E", borderRadius: "14px", padding: "12px 16px", display: "flex", flexDirection: "column", gap: "2px", fontWeight: "600", fontSize: "15px" }}><span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.14em", color: "#0C2B22" }}>05</span>Follow-up</span></div>
          <p style={{ margin: "auto 0 0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>Automation handles the routine. Your team takes over the moment a conversation needs a person.</p>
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
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Map</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>List the conversations your customers have with you.</p>
            </div>
            <div className="rv" style={{ "--d": "0.1s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>2</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Set up</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>WhatsApp Business API, number and templates.</p>
            </div>
            <div className="rv" style={{ "--d": "0.2s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>3</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Automate</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Build reply flows, reminders and follow-ups.</p>
            </div>
            <div className="rv" style={{ "--d": "0.30000000000000004s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#0C2B22", border: "2px solid #F2E94E", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>4</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Connect</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Link to your forms, ads and website.</p>
            </div>
            <div className="rv" style={{ "--d": "0.4s", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#F2E94E", color: "#0C2B22", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>5</span>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px" }}>Improve</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#A9C9BC" }}>Review conversations and refine the flows.</p>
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
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#F2E94E" }}>Faster responses</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#D5E5DD" }}>Customers hear back straight away.</p>
            </div>
            <div className="rv" style={{ "--d": "0.08s", background: "#E9E5D2", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>Fewer lost leads</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Structured follow-up on every enquiry.</p>
            </div>
            <div className="rv" style={{ "--d": "0.16s", background: "#E9E5D2", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>Less manual work</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#35493F" }}>Routine messages run themselves.</p>
            </div>
            <div className="rv" style={{ "--d": "0.24s", background: "#7EE0B0", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "700", fontSize: "20px", color: "#0C2B22" }}>One organised channel</h3>
              <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: "#0C2B22" }}>All conversations in one place.</p>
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
        <h2 style={{ margin: "0", maxWidth: "860px", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(38px, 5.4vw, 84px)", lineHeight: "0.98", letterSpacing: "-0.05em", textWrap: "balance" }}>{"Let's turn chats into customers."}</h2>
        <Link className="mag" href="/contact" style={{ width: "180px", height: "180px", borderRadius: "50%", background: "#0C2B22", color: "#F7F5EA", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: "600", fontSize: "16px", flexShrink: "0" }}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F2E94E" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16"></path></svg>Start a Project</Link>
      </div>
    </section>
    </>
  );
}
