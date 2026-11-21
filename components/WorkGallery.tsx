"use client";

import { useState } from "react";
import type { WorkItem } from "@/lib/content";

/** Our Work: category filter + project tiles (an uploaded image, or the illustrated concept card). */
export default function WorkGallery({ categories, items: all }: { categories: string[]; items: WorkItem[] }) {
  const [cur, setCur] = useState("All");
  const cats = ["All", ...categories];
  const items = all.filter((p) => cur === "All" || p.cat === cur);

  return (
    <section className="onlight" aria-label="Portfolio" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "120px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div className="rv" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px" }}>
          <div role="group" aria-label="Filter projects by category" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {cats.map((c) => {
              const on = c === cur;
              return (
                <button key={c} type="button" aria-pressed={on} onClick={() => setCur(c)} style={{ fontFamily: "var(--font-sans), sans-serif", cursor: "pointer", minHeight: "44px", padding: "10px 18px", borderRadius: "999px", fontWeight: 600, fontSize: "14px", border: "1px solid #0C2B22", background: on ? "#0C2B22" : "transparent", color: on ? "#F7F5EA" : "#0C2B22", transition: "background .3s ease, color .3s ease" }}>
                  {c}
                </button>
              );
            })}
          </div>
          <span aria-live="polite" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em", color: "#3F5A50" }}>
            {items.length} {items.length === 1 ? "PROJECT" : "PROJECTS"}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "28px", alignItems: "start" }}>
          {items.map((item, i) => {
            const title = item.title || `Concept ${String(i + 1).padStart(2, "0")}`;
            return (
              <figure key={item.id} className="tile" data-spot="" style={{ margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
                <span className="tag" aria-hidden="true">{item.title ? "View" : "Concept"}</span>
                <div style={{ height: `clamp(300px, 92vw, ${item.h}px)`, borderRadius: "28px", overflow: "hidden", background: item.bg }}>
                  {item.image ? (
                    // Uploaded via the admin panel; served by the API.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="art" src={item.image} alt={item.imageAlt || title} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  ) : (
                    <div className="art" aria-hidden="true" style={{ height: "100%", background: item.bg, color: item.fg, padding: "32px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "12px", letterSpacing: "0.14em" }}>{item.kind}</span>
                      <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "clamp(36px, 10vw, 52px)", lineHeight: 0.98, letterSpacing: "-0.05em" }}>{item.line}</span>
                    </div>
                  )}
                </div>
                <figcaption style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "15px" }}>
                  <strong style={{ fontWeight: 600 }}>{title}</strong>
                  <span style={{ color: "#3F5A50" }}>{item.cat}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
