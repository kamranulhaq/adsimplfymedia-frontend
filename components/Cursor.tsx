"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, summary, select, label, [role='button']";
const TEXT_INPUT = "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, [contenteditable='true']";

/** True for an opaque, light background colour such as citrus or ivory. */
function isBright(color: string) {
  const m = color.match(/[\d.]+/g);
  if (!m || m.length < 3 || (m[3] !== undefined && Number(m[3]) < 0.5)) return false;
  const [r, g, b] = m.map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 160;
}

/**
 * Futuristic cursor: the brand's citrus "notification dot" plus a trailing HUD ring.
 * Mouse/trackpad only — touch devices keep their native behaviour.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const d = dot.current!;
    const r = ring.current!;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, visible = false;

    const loop = () => {
      // Ring eases toward the pointer; the dot is exact.
      const k = reduce ? 1 : 0.2;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const setState = (t: Element | null) => {
      const el = t instanceof Element ? t : null;
      const text = !!el?.closest(TEXT_INPUT);
      const tile = !!el?.closest(".tile");
      const target = text ? null : el?.closest(INTERACTIVE) ?? null;
      root.classList.toggle("cursor-hover", !!target);
      // Citrus/ivory buttons: switch the reticle to dark so it stays visible.
      root.classList.toggle("cursor-bright", !!target && isBright(getComputedStyle(target).backgroundColor));
      root.classList.toggle("cursor-hidden", text || tile);
      root.classList.toggle("cursor-light", !!el?.closest(".onlight"));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      // A native drag (e.g. of a link) can swallow pointerup; no buttons held means not pressed.
      if (e.buttons === 0) root.classList.remove("cursor-down");
      if (!visible) {
        visible = true;
        rx = x; ry = y;
        root.classList.add("cursor-on");
      }
      setState(e.target as Element);
      kick();
    };
    const onDown = () => root.classList.add("cursor-down");
    const onUp = () => root.classList.remove("cursor-down");
    const onLeave = () => { visible = false; root.classList.remove("cursor-on"); };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("dragend", onUp);
    root.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("dragend", onUp);
      root.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      root.classList.remove("has-cursor", "cursor-on", "cursor-hover", "cursor-bright", "cursor-hidden", "cursor-light", "cursor-down");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cur-ring" aria-hidden="true">
        <svg className="cur-hud" viewBox="0 0 64 64">
          <circle className="cur-arc" cx="32" cy="32" r="22" />
          <path className="cur-ticks" d="M32 4 V12 M32 52 V60 M4 32 H12 M52 32 H60" />
        </svg>
      </div>
      <div ref={dot} className="cur-dot" aria-hidden="true"></div>
    </>
  );
}
