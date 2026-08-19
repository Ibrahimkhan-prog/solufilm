import { Star } from "lucide-react";
import Reveal from "./reveal";

const TESTIMONIALS = [
  {
    name: "Placeholder review",
    quote: "This card is a placeholder for a real customer quote once Solufilm's Google reviews go live.",
  },
  {
    name: "Placeholder review",
    quote: "Real testimonials will replace this text — layout is ready to receive them as-is.",
  },
  {
    name: "Placeholder review",
    quote: "No real reviews have been added yet. This is sample content only.",
  },
];

export default function TestimonialCarousel() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible">
      {TESTIMONIALS.map((t, i) => (
        <Reveal key={i} delay={i * 80} className="min-w-[260px] sm:min-w-0">
          <div className="card-surface h-full rounded-2xl border border-anthracite-line bg-anthracite p-5">
            <div className="flex items-center justify-between">
              <div className="flex text-navy-bright" aria-hidden>
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} strokeWidth={1.5} fill="currentColor" />
                ))}
              </div>
              <span className="rounded-full border border-anthracite-line px-2 py-0.5 text-[10px] font-medium text-silver/70">
                Placeholder
              </span>
            </div>
            <p className="mt-3 text-sm text-silver leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
            <p className="mt-4 text-sm font-medium text-off-white">{t.name}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}