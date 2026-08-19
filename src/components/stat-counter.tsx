"use client";
import { useEffect, useRef, useState } from "react";
export default function StatCounter({
  end,
  suffix = "",
  label,
}: {
  end: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setValue(end);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [started, end]);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl sm:text-6xl font-bold text-off-white tabular-nums tracking-tight">
        {value}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs text-silver/80 uppercase tracking-wide">{label}</p>
    </div>
  );
}
