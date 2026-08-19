"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Respect reduced-motion: skip Lenis entirely, native scroll applies.
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1, // subtle glide — not slow-motion
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // ease-out cubic
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Intercept in-page anchor clicks (e.g. "See how it works") so they
    // scroll smoothly through Lenis instead of jumping natively, which
    // would otherwise fight with Lenis's hijacked scroll position.
    function handleAnchorClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest("a[href^='#'], a[href^='/#']");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      const id = href.split("#")[1];
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80 }); // offset accounts for sticky header height
    }
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
    };
  }, []);

  return null;
}