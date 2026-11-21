/** Simple text page in the site's light section style, for legal copy edited in the admin panel. */
export default function LegalPage({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  // Plain text: blank lines separate paragraphs; a line starting with "## " is a subheading.
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <section className="onlight" style={{ background: "#F7F5EA", color: "#0C2B22", padding: "110px clamp(20px, 5vw, 80px)" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "22px", fontSize: "17px", lineHeight: 1.7, color: "#263A31" }}>
        <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: "13px", letterSpacing: "0.16em", color: "#14694B" }}>{eyebrow}</div>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "clamp(38px, 5vw, 64px)", lineHeight: 1.02, letterSpacing: "-0.045em", color: "#0C2B22" }}>{title}</h1>
        {blocks.map((b, i) =>
          b.startsWith("## ") ? (
            <h2 key={i} style={{ margin: "18px 0 0", fontFamily: "var(--font-display), sans-serif", fontWeight: 700, fontSize: "24px", letterSpacing: "-0.03em", color: "#0C2B22" }}>{b.slice(3)}</h2>
          ) : (
            <p key={i} style={{ margin: 0, whiteSpace: "pre-line" }}>{b}</p>
          ),
        )}
      </div>
    </section>
  );
}
