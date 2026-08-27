import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import { getFaqItems } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "FAQ | Solufilm",
  description: "Common questions about window film installation with Solufilm.",
};

export const revalidate = 60;

const FALLBACK_FAQS = [
  {
    _id: "fallback-1",
    question: "How is the film applied?",
    answer: "The film is applied directly to the inside surface of your existing glass, similar to a large laminate or sticker. Your windows aren't replaced or removed.",
  },
  {
    _id: "fallback-2",
    question: "Do you have different film for different windows?",
    answer: "Yes. Window size, orientation and sun exposure all affect which film variant makes sense, so we measure each window on site before recommending one.",
  },
  {
    _id: "fallback-3",
    question: "What's the warranty on installation?",
    answer: "Every Solufilm installation comes with a 5-year warranty.",
  },
  {
    _id: "fallback-4",
    question: "Does the film work on all types of glass?",
    answer: "It works on single, double and triple glazing. It does not work on original dipped or tinted glass - that type of glass isn't compatible with the film.",
  },
  {
    _id: "fallback-5",
    question: "How does the film protect privacy?",
    answer: "The film is reflective, which creates one-way visibility: under typical daylight conditions, people outside have difficulty seeing into your home, while your view out stays clear from the inside.",
  },
  {
    _id: "fallback-6",
    question: "Do you have reviews?",
    answer: "Not yet - Solufilm's Google Business profile isn't live yet, so there are no reviews to display. Once it's live, real reviews will be added to the Gallery page.",
  },
  {
    _id: "fallback-7",
    question: "How long has Solufilm been in business?",
    answer: "Solufilm has been operating since 2024.",
  },
  {
    _id: "fallback-8",
    question: "Can I see pricing on the site?",
    answer: "We don't publish prices, since they depend on your specific windows. Submit a quote request and we'll follow up with pricing tailored to your measurements.",
  },
  {
    _id: "fallback-9",
    question: "What areas do you serve?",
    answer: "Rive-Nord, Rive-Sud, Montreal, Laval and the Laurentides.",
  },
  {
    _id: "fallback-10",
    question: "I don't know my exact window measurements - can I still request a quote?",
    answer: "Yes - use the \"Just request a callback\" option on the quote page and a member of our team will follow up to go over your windows directly.",
  },
];

export default async function FaqPage() {
  const items = await getFaqItems();
  const faqs = items.length > 0 ? items : FALLBACK_FAQS;

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-sm font-medium text-navy-bright tracking-wide uppercase">
          FAQ
        </p>
        <h1 className="mt-3 text-5xl sm:text-6xl font-bold tracking-tight leading-[0.98] text-off-white">
          Frequently asked questions
        </h1>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-10 divide-y divide-anthracite-line rounded-2xl border border-anthracite-line bg-anthracite-raised">
          {faqs.map((item) => (
            <details key={item._id} className="group p-5 sm:p-6">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-off-white font-medium">
                {item.question}
                <span className="text-silver transition-transform group-open:rotate-45 shrink-0">+</span>
              </summary>
              <p className="mt-3 text-sm text-silver leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

