"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { site } from "@/lib/site";

type Field = "name" | "email" | "phone" | "company" | "service" | "budget" | "details";
type Errors = Partial<Record<Field, string>>;

const fld: CSSProperties = { fontFamily: "var(--font-sans), sans-serif", fontSize: "16px", color: "#0C2B22", backgroundColor: "#FFFFFF", border: "1px solid #B9B5A3", borderRadius: "14px", padding: "14px 16px", minHeight: "52px", boxSizing: "border-box", width: "100%" };
// Room on the right for the custom arrow (drawn in globals.css).
const sel: CSSProperties = { ...fld, paddingRight: "52px" };
const lbl: CSSProperties = { fontWeight: 600, fontSize: "14px" };
const cell: CSSProperties = { display: "flex", flexDirection: "column", gap: "8px" };
const errStyle: CSSProperties = { margin: 0, fontSize: "14px", color: "#B3261E", minHeight: "18px" };

/** Same rules as the design; the backend re-checks them. */
function validate(v: Record<Field, string>): Errors {
  const er: Errors = {};
  if (!v.name) er.name = "Please enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) er.email = "Enter a valid email address.";
  if (v.phone.replace(/\D/g, "").length < 8) er.phone = "Enter a phone or WhatsApp number.";
  if (!v.service) er.service = "Choose a service.";
  if (v.details.length < 10) er.details = "Tell us a little about the project (at least 10 characters).";
  return er;
}

type Props = { services: string[]; budgets: string[]; responseTime: string; whatsappDisplay: string };

export default function ContactForm({ services, budgets, responseTime, whatsappDisplay }: Props) {
  const [err, setErr] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = new FormData(f);
    const v = Object.fromEntries(
      (["name", "email", "phone", "company", "service", "budget", "details"] as Field[]).map((k) => [k, String(data.get(k) ?? "").trim()]),
    ) as Record<Field, string>;
    const er = validate(v);
    setErr(er);
    if (Object.keys(er).length) {
      setStatus("idle");
      f.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${site.apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, website: String(data.get("website") ?? ""), page: window.location.pathname }),
      });
      if (res.status === 422) {
        const body = await res.json().catch(() => ({}));
        setErr(body.errors ?? {});
        setStatus("idle");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      f.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="fade" onSubmit={submit} noValidate style={{ background: "#F7F5EA", color: "#0C2B22", borderRadius: "32px", padding: "clamp(22px, 3.4vw, 40px)", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 40px 90px rgba(0,0,0,0.45)" }}>
      <h2 style={{ margin: "0 0 10px", fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "28px", letterSpacing: "-0.03em" }}>Start a project</h2>
      {/* Honeypot: hidden from people, filled by bots, rejected by the backend. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "4px 16px" }}>
        <div style={cell}>
          <label htmlFor="name" style={lbl}>Name</label>
          <input className="fld" id="name" name="name" type="text" autoComplete="name" aria-invalid={!!err.name} aria-describedby="name-err" style={fld} />
          <p id="name-err" role="alert" style={errStyle}>{err.name}</p>
        </div>
        <div style={cell}>
          <label htmlFor="email" style={lbl}>Email</label>
          <input className="fld" id="email" name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={!!err.email} aria-describedby="email-err" style={fld} />
          <p id="email-err" role="alert" style={errStyle}>{err.email}</p>
        </div>
        <div style={cell}>
          <label htmlFor="phone" style={lbl}>Phone / WhatsApp</label>
          <input className="fld" id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!err.phone} aria-describedby="phone-err" style={fld} />
          <p id="phone-err" role="alert" style={errStyle}>{err.phone}</p>
        </div>
        <div style={cell}>
          <label htmlFor="company" style={lbl}>Company name</label>
          <input className="fld" id="company" name="company" type="text" autoComplete="organization" aria-describedby="company-err" style={fld} />
          <p id="company-err" role="alert" style={errStyle}>{err.company}</p>
        </div>
        <div style={cell}>
          <label htmlFor="service" style={lbl}>Service required</label>
          <select className="fld" id="service" name="service" defaultValue="" aria-invalid={!!err.service} aria-describedby="service-err" style={sel}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Not sure yet</option>
          </select>
          <p id="service-err" role="alert" style={errStyle}>{err.service}</p>
        </div>
        <div style={cell}>
          <label htmlFor="budget" style={lbl}>Estimated budget</label>
          <select className="fld" id="budget" name="budget" defaultValue="" aria-describedby="budget-err" style={sel}>
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <p id="budget-err" role="alert" style={errStyle}>{err.budget}</p>
        </div>
      </div>
      <div style={cell}>
        <label htmlFor="details" style={lbl}>Project details</label>
        <textarea className="fld" id="details" name="details" rows={5} aria-invalid={!!err.details} aria-describedby="details-err" style={{ ...fld, resize: "vertical" }}></textarea>
        <p id="details-err" role="alert" style={errStyle}>{err.details}</p>
      </div>
      <button type="submit" className="mag" disabled={status === "sending"} style={{ fontFamily: "var(--font-sans), sans-serif", cursor: status === "sending" ? "wait" : "pointer", alignSelf: "flex-start", border: 0, background: "#0C2B22", color: "#F7F5EA", padding: "18px 30px", borderRadius: "999px", fontWeight: 600, fontSize: "16px", minHeight: "56px" }}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "sent" && (
        <p role="status" style={{ margin: "8px 0 0", background: "#7EE0B0", borderRadius: "14px", padding: "14px 16px", fontSize: "15px", fontWeight: 500 }}>
          Thank you. We&apos;ve received your enquiry and will reply within {responseTime}.
        </p>
      )}
      {status === "failed" && (
        <p role="alert" style={{ margin: "8px 0 0", background: "#FBE3E1", color: "#7A1A14", borderRadius: "14px", padding: "14px 16px", fontSize: "15px", fontWeight: 500 }}>
          Sorry, your enquiry couldn&apos;t be sent. Please try again, or message us on WhatsApp: {whatsappDisplay}.
        </p>
      )}
    </form>
  );
}
