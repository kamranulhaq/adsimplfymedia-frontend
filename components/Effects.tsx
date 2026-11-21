"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * All of the design's pointer and scroll effects, handled by delegation so pages
 * stay server-rendered: cursor glow, hero parallax, scroll progress bar,
 * magnetic buttons (.mag), tilt cards ([data-tilt]), spotlight ([data-spot])
 * and reveal-on-scroll (.rv).
 */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glow = document.getElementById("glow");
    const bar = document.getElementById("bar");
    let raf = 0;
    let lastTilt: HTMLElement | null = null;
    let lastMag: HTMLElement | null = null;

    const setSpot = (el: HTMLElement, e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    };

    const onMove = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;

      const spot = target?.closest<HTMLElement>("[data-spot]");
      if (spot) setSpot(spot, e);

      const tilt = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (lastTilt && lastTilt !== tilt) lastTilt.style.transform = "";
      lastTilt = tilt;
      if (tilt) {
        setSpot(tilt, e);
        if (!reduce) {
          const r = tilt.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          tilt.style.transform = `rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateY(-6px)`;
        }
      }

      const mag = target?.closest<HTMLElement>(".mag") ?? null;
      if (lastMag && lastMag !== mag) lastMag.style.transform = "";
      lastMag = mag;
      if (mag && !reduce) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        mag.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
      }

      if (reduce || raf) return;
      const x = e.clientX;
      const y = e.clientY;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const hero = document.getElementById("hero");
        if (hero) {
          const r = hero.getBoundingClientRect();
          const hx = Math.max(-1.4, Math.min(1.4, ((x - r.left) / r.width) * 2 - 1));
          const hy = Math.max(-1.4, Math.min(1.4, ((y - r.top) / r.height) * 2 - 1));
          hero.style.setProperty("--hx", hx.toFixed(3));
          hero.style.setProperty("--hy", hy.toFixed(3));
        }
        if (glow) glow.style.transform = `translate3d(${x - 260}px,${y - 260}px,0)`;
      });
    };

    const onLeave = () => {
      if (lastTilt) lastTilt.style.transform = "";
      if (lastMag) lastMag.style.transform = "";
      lastTilt = lastMag = null;
    };

    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Reveal-on-scroll for the current page's .rv elements.
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js") || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
