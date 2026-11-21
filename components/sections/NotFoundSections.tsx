import Link from "next/link";

// Converted from the AdSimplify Media design (NotFound.dc.html).
export default function NotFoundSections() {
  return (
    <>
    {/* HERO */}
    <section id="hero" style={{ position: "relative", minHeight: "640px", padding: "80px clamp(20px, 5vw, 80px) 120px", overflow: "hidden", "--hx": "0", "--hy": "0", display: "flex", alignItems: "center" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-160px", top: "-200px", width: "760px", height: "760px", transform: "translate3d(calc(var(--hx) * -46px), calc(var(--hy) * -46px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(242,233,78,0.22), rgba(242,233,78,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-220px", bottom: "-160px", width: "680px", height: "680px", transform: "translate3d(calc(var(--hx) * 34px), calc(var(--hy) * 34px), 0)", transition: "transform .4s ease-out", pointerEvents: "none" }}>
        <div className="drift" style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle, rgba(31,157,107,0.34), rgba(31,157,107,0) 64%)" }}></div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-20%", right: "-20%", bottom: "0", height: "58%", transform: "perspective(520px) rotateX(64deg)", transformOrigin: "bottom", WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 92%)", maskImage: "linear-gradient(to top, #000 10%, transparent 92%)", pointerEvents: "none" }}>
        <div className="floor" style={{ width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(126,224,176,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(126,224,176,0.2) 1px, transparent 1px)", backgroundSize: "64px 64px, 64px 64px" }}></div>
      </div>
      <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
        <div className="fade" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.14em", color: "#A9C9BC" }}>ERROR 404 · PAGE NOT FOUND</div>
        <div aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "clamp(8px, 2vw, 28px)", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(120px, 22vw, 320px)", lineHeight: "0.9", letterSpacing: "-0.06em", transform: "translate3d(calc(var(--hx) * 18px), calc(var(--hy) * 18px), 0)", transition: "transform .3s ease-out" }}><span>4</span><span className="fl1" style={{ display: "inline-flex" }}><svg viewBox="0 0 48 48" style={{ width: "0.8em", height: "0.8em" }}><circle cx="21" cy="27" r="11" fill="none" stroke="#F2E94E" strokeWidth="7"></circle><path d="M32 16 V41.5" fill="none" stroke="#F2E94E" strokeWidth="7"></path><circle cx="40" cy="9" r="5" fill="#F7F5EA"></circle></svg></span><span>4</span></div>
        <h1 style={{ margin: "0", fontFamily: "var(--font-display), sans-serif", fontWeight: "800", fontSize: "clamp(30px, 4vw, 54px)", letterSpacing: "-0.04em", lineHeight: "1.05" }}><span className="w"><span>This page got lost in the funnel.</span></span></h1>
        <p className="fade" style={{ margin: "0", maxWidth: "480px", fontSize: "18px", lineHeight: "1.6", color: "#D5E5DD" }}>{"The link may be old or mistyped. Let's get you back to something useful."}</p>
        <div className="fade" style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}><Link className="mag" href="/" style={{ background: "#F2E94E", color: "#0C2B22", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>Back to home</Link><Link className="mag" href="/contact" style={{ border: "1px solid rgba(126,224,176,0.45)", background: "rgba(126,224,176,0.06)", padding: "18px 28px", borderRadius: "999px", fontWeight: "600", fontSize: "16px" }}>Contact us</Link></div>
      </div>
    </section>
    </>
  );
}
