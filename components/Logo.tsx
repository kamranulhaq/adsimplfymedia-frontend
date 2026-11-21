/** The AdSimplify "a" mark: one circle, one line, one notification dot. */
export function LogoMark({ size = 36, blink = false }: { size?: number; blink?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="21" cy="27" r="11" fill="none" stroke="#F7F5EA" strokeWidth="7" />
      <path d="M32 16 V41.5" fill="none" stroke="#F7F5EA" strokeWidth="7" />
      <circle className={blink ? "blink" : undefined} cx="40" cy="9" r="5" fill="#F2E94E" />
    </svg>
  );
}

export function LogoLockup({ blink = false }: { blink?: boolean }) {
  return (
    <>
      <LogoMark blink={blink} />
      <span style={{ fontFamily: "var(--font-display), sans-serif", fontWeight: 800, fontSize: "21px", letterSpacing: "-0.04em" }}>
        adsimplify
      </span>
      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: "11px", letterSpacing: "0.2em", color: "#A9C9BC" }}>
        MEDIA
      </span>
    </>
  );
}
