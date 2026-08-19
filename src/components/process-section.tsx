import { Ruler, FileCheck, Wrench, Sun } from "lucide-react";
import Reveal from "./reveal";

const STEPS = [
  {
    number: "01",
    icon: Ruler,
    title: "We measure on-site",
    body: "Every window is measured in person, so the film fits exactly — no guesswork from photos or phone descriptions.",
  },
  {
    number: "02",
    icon: FileCheck,
    title: "We recommend the right film",
    body: "Not every window needs the same variant. We match film to size, orientation and sun exposure.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "We install — no windows replaced",
    body: "Film is applied directly to your existing glass. No demolition, no new windows, minimal disruption.",
  },
  {
    number: "04",
    icon: Sun,
    title: "You get a cooler, calmer room",
    body: "Less heat, less glare, more privacy — the difference is noticeable from the first sunny day.",
  },
];

export default function ProcessSection() {
  return (
    <section className="border-t border-anthracite-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 lg:py-16">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tight text-off-white max-w-md">
            How it works
          </h2>
        </Reveal>

        <div className="mt-12 relative">
          <div
            className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-anthracite-line"
            aria-hidden
          />
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map(({ number, icon: Icon, title, body }, i) => (
              <Reveal key={number} delay={i * 80}>
                <div className="relative">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-2">
                    <span className="text-5xl lg:text-6xl font-bold text-navy-bright/35 font-display leading-none">
                      {number}
                    </span>
                    <Icon size={20} strokeWidth={1.5} className="text-navy-bright" aria-hidden />
                  </div>
                  <h3 className="mt-3 font-medium text-off-white">{title}</h3>
                  <p className="mt-1.5 text-sm text-silver leading-relaxed">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}