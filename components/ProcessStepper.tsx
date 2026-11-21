"use client";

import { useEffect, useRef, useState } from "react";

type Step = { n: string; title: string; text: string };

/** Home "Our process" card: auto-advances, pauses on hover, steps pick on hover/click. */
export default function ProcessStepper({ steps }: { steps: Step[] }) {
  const [step, setStep] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!paused.current) setStep((s) => (s + 1) % steps.length);
    }, 3400);
    return () => clearInterval(t);
  }, [steps.length]);

  const cur = steps[step];

  return (
    <div className="rv" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} style={{ background: "#0C2B22", border: "1px solid rgba(126,224,176,0.2)", borderRadius: "32px", padding: "clamp(24px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: "40px" }}>
      <div aria-live="polite" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "32px 64px", alignItems: "end", minHeight: "220px" }}>
        <div aria-hidden="true" style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "clamp(120px, 16vw, 220px)", lineHeight: 0.82, letterSpacing: "-0.06em", color: "#F2E94E" }}>{cur.n}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#A9C9BC" }}>STEP {cur.n} OF {String(steps.length).padStart(2, "0")}</div>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "clamp(34px, 4vw, 56px)", letterSpacing: "-0.04em", lineHeight: 1 }}>{cur.title}</h3>
          <p style={{ margin: 0, fontSize: "19px", lineHeight: 1.55, color: "#D5E5DD", maxWidth: "460px" }}>{cur.text}</p>
        </div>
      </div>
      <div aria-hidden="true" style={{ height: "4px", borderRadius: "2px", background: "rgba(126,224,176,0.18)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(((step + 1) / steps.length) * 100).toFixed(2)}%`, background: "#F2E94E", borderRadius: "2px", transition: "width .7s cubic-bezier(.2,.8,.2,1)" }}></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(96px, 100%), 1fr))", gap: "10px" }}>
        {steps.map((s, i) => {
          const on = i === step;
          return (
            <button key={s.n} type="button" aria-pressed={on} onClick={() => setStep(i)} onMouseEnter={() => setStep(i)} style={{ fontFamily: "var(--font-sans), sans-serif", textAlign: "left", cursor: "pointer", minHeight: "64px", padding: "14px 16px", borderRadius: "16px", border: `1px solid ${on ? "#F2E94E" : "rgba(126,224,176,0.25)"}`, background: on ? "#F2E94E" : "rgba(126,224,176,0.06)", color: on ? "#0C2B22" : "#F7F5EA", display: "flex", flexDirection: "column", gap: "4px", transition: "background .35s ease, color .35s ease, border-color .35s ease" }}>
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.12em" }}>{s.n}</span>
              <span style={{ fontWeight: 600, fontSize: "16px" }}>{s.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
