import StatCounter from "./stat-counter";

export default function StatsRow({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-3 gap-4 rounded-2xl border border-anthracite-line bg-anthracite-raised px-4 py-6 sm:px-8 sm:py-8">
        <StatCounter end={5} label="Regions served" />
        <StatCounter end={100} suffix="%" label="Satisfaction goal" />
        <StatCounter end={5} label="Year warranty*" />
      </div>
    </div>
  );
}

