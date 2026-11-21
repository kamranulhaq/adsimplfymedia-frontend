import type { Faq } from "@/lib/content";

export type { Faq };

/** FAQ accordion from the service pages; native <details>, so it works without JS. */
export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div>
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} style={{ borderBottom: "1px solid #D9D5C3", padding: "22px 0" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", fontFamily: "var(--font-display), sans-serif", fontWeight: 700, fontSize: "19px", minHeight: "44px" }}>
            {f.q}
            <span className="plus" aria-hidden="true" style={{ fontSize: "28px", fontWeight: 400, color: "#14694B" }}>+</span>
          </summary>
          <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: 1.6, color: "#35493F" }}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
