import Reveal from "./Reveal";
import { formatINR, pricing } from "@/lib/site-config";

const features = [
  {
    title: "Fast",
    description: "Your website goes live in days, not months.",
    detail: "Most sites go live within 3–5 business days of kickoff.",
    icon: <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />,
  },
  {
    title: "Affordable",
    description: "Agency-quality design without the agency price tag.",
    detail: `${formatINR(pricing.buildPriceINR)} to launch, ${formatINR(
      pricing.hostingPriceINR
    )}/year to stay live — nothing hidden.`,
    icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  },
  {
    title: "AI-Built",
    description: "Built with AI for speed, tuned by us for quality.",
    detail: "Every site is human-reviewed before it goes live.",
    icon: <path d="M12 2 14.5 9 22 12l-7.5 3L12 22l-2.5-7L2 12l7.5-3L12 2Z" />,
  },
];

export default function WhatWeDo() {
  return (
    <section className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber">
            What we do
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Built to get you online, fast
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 100}>
              <div className="glass-card group relative h-full overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-15px_rgba(17,17,17,0.2)]">
                <span className="absolute right-5 top-5 font-display text-xs font-semibold text-charcoal/20 transition-colors duration-300 group-hover:text-amber/50">
                  0{i + 1}
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber/15 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-amber/25">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 text-amber"
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-charcoal">
                  {feature.title}
                </h3>
                <p className="mt-2 text-warm-grey">{feature.description}</p>

                <p className="mt-0 max-h-0 overflow-hidden text-sm text-charcoal/70 opacity-0 transition-all duration-300 group-hover:mt-3 group-hover:max-h-12 group-hover:opacity-100">
                  {feature.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
