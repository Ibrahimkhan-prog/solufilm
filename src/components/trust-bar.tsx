import { SERVICE_AREAS } from "@/lib/site";

export default function TrustBar({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-silver/90 ${className}`}>
      <span className="text-off-white/80">Serving</span>
      {SERVICE_AREAS.map((area, i) => (
        <span key={area} className="flex items-center gap-2.5">
          {i > 0 && <span className="text-silver/40" aria-hidden>·</span>}
          {area}
        </span>
      ))}
    </div>
  );
}
