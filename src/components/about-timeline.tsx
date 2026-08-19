import Reveal from "./reveal";

type Milestone = {
  year?: string;
  title?: string;
  description?: string;
};

export default function AboutTimeline({
  heading,
  milestones,
}: {
  heading?: string;
  milestones?: Milestone[];
}) {
  if (!milestones?.length) return null;

  return (
    <section className="border-t border-anthracite-line overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-off-white">
            {heading || "Our journey"}
          </h2>
        </Reveal>

        <div className="mt-12 lg:mt-4">
          {milestones.map((m, i) => {
            const reverse = i % 2 === 1;
            return (
              <Reveal key={i} delay={i * 75}>
                <div
                  className={`relative flex flex-col ${
                    reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                  } items-start lg:items-center gap-1 lg:gap-10 py-10 lg:py-14 border-b border-anthracite-line last:border-b-0`}
                >
                  {m.year && (
                    <span
                      className={`shrink-0 font-serif-display leading-none tracking-tight text-silver/25 select-none block
                        text-[clamp(4.5rem,15vw,11rem)] lg:w-2/5
                        ${reverse ? "lg:text-right" : "lg:text-left"}`}
                    >
                      {m.year}
                    </span>
                  )}
                  <div
                    className={`relative z-10 ${m.year ? "lg:w-3/5" : "w-full"} ${
                      reverse ? "lg:text-right" : ""
                    }`}
                  >
                    {m.title && (
                      <h3 className="text-3xl sm:text-4xl font-bold text-off-white tracking-tight">
                        {m.title}
                      </h3>
                    )}
                    {m.description && (
                      <p
                        className={`mt-3 text-sm text-silver leading-relaxed max-w-md ${
                          reverse ? "lg:ml-auto" : ""
                        }`}
                      >
                        {m.description}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
