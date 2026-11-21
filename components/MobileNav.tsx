"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const noopSubscribe = () => () => {};

/**
 * Phone/tablet navigation: a menu button that opens a full-screen panel.
 * The panel is portaled to <body> because the header's backdrop-filter would
 * otherwise become its containing block (wrong position and hit-testing).
 */
export default function MobileNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  // Remember which page the menu was opened on: navigating away closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((typeof next === "function" ? next(open) : next) ? pathname : null);
  // true only in the browser (the portal needs document.body)
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    root.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const panel = (
    <div
      id="mobile-menu"
      hidden={!open}
      style={{ position: "fixed", inset: 0, zIndex: 19, background: "#071A14", padding: "calc(var(--header-h) + 8px) clamp(20px, 5vw, 80px) 32px", overflowY: "auto", overscrollBehavior: "contain" }}
    >
      <nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column" }}>
        {links.map((l) => {
          const current = l.href === pathname;
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={current ? "page" : undefined}
              style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "32px", letterSpacing: "-0.04em", padding: "14px 0", borderBottom: "1px solid rgba(126,224,176,0.14)", color: current ? "#F2E94E" : undefined }}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <Link href="/contact" onClick={() => setOpen(false)} style={{ marginTop: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", background: "#F2E94E", color: "#0C2B22", padding: "18px 28px", borderRadius: "999px", fontWeight: 600, fontSize: "17px" }}>
        Let&apos;s Talk
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 19 L19 5 M8 5 H19 V16" /></svg>
      </Link>
    </div>
  );

  return (
    <div className="nav-mobile" style={{ alignItems: "center", gap: "10px" }}>
      <Link className="nav-mobile-cta" href="/contact" style={{ background: "#F2E94E", color: "#0C2B22", padding: "0 18px", borderRadius: "999px", fontWeight: 600, fontSize: "15px", height: "44px", alignItems: "center" }}>
        Let&apos;s Talk
      </Link>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        style={{ width: "44px", height: "44px", borderRadius: "50%", border: "1px solid rgba(126,224,176,0.35)", background: "rgba(126,224,176,0.06)", color: "#F7F5EA", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 0 }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6 L18 18 M18 6 L6 18" /> : <path d="M4 7 H20 M4 12 H20 M4 17 H20" />}
        </svg>
      </button>
      {mounted && createPortal(panel, document.body)}
    </div>
  );
}
