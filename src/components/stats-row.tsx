import StatCounter from "./stat-counter";
import type { Dictionary } from "@/i18n/dictionary";

export default function StatsRow({
  className = "",
  dict,
}: {
  className?: string;
  dict: Dictionary;
}) {
  return (
    <div className={className}>
      <div className="grid grid-cols-3 gap-4 rounded-2xl border border-anthracite-line bg-anthracite-raised px-4 py-6 sm:px-8 sm:py-8">
        <StatCounter end={5} label={dict.about.regionsServed} />
        <StatCounter end={100} suffix="%" label={dict.about.satisfactionGoal} />
        <StatCounter end={5} label={dict.about.yearWarranty} />
      </div>
    </div>
  );
}