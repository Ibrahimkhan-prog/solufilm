import { Star } from "lucide-react";

export default function RatingBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-anthracite-line bg-anthracite/70 backdrop-blur px-3.5 py-2 ${className}`}
    >
      <div className="flex text-navy-bright" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={13} strokeWidth={1.5} fill="currentColor" />
        ))}
      </div>
      <span className="text-xs font-medium text-off-white">4.9</span>
      <span className="text-xs text-silver/70">
        · placeholder rating, live once Google reviews connect
      </span>
    </div>
  );
}