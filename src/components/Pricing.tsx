import Reveal from "./Reveal";
import { formatINR, pricing, whatsappHref } from "@/lib/site-config";

const included = [
  "Custom AI-built site, human-reviewed before it goes live",
  "Up to 5–8 pages, tailored to your business",
  "Mobile-friendly, fast-loading design",
  "Domain, hosting, and SSL included",
  "WhatsApp / contact form built in",
  "Minor edits and support through the year",
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-charcoal px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="amber-blur -top-24 right-1/4 h-72 w-72 opacity-15" />

      <div className="relative mx-auto max-w-2xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber">
            Pricing
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-off-white sm:text-4xl lg:text-5xl">
            One simple price
          </h2>
          <p className="mx-auto mt-4 max-w-md text-off-white/60">
            No packages to compare, no hidden retainers — just what it costs
            to launch, and what it costs to stay live.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-card-dark mt-14 rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col items-center gap-6 border-b border-off-white/10 pb-8 text-center sm:flex-row sm:justify-center sm:gap-10">
              <div>
                <p className="text-sm font-medium text-off-white/50">
                  To launch
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-off-white sm:text-5xl">
                  {formatINR(pricing.buildPriceINR)}
                </p>
                <p className="mt-1 text-sm text-off-white/50">one-time</p>
              </div>

              <span className="font-display text-2xl text-amber">+</span>

              <div>
                <p className="text-sm font-medium text-off-white/50">
                  To stay live
                </p>
                <p className="mt-1 font-display text-4xl font-bold text-off-white sm:text-5xl">
                  {formatINR(pricing.hostingPriceINR)}
                </p>
                <p className="mt-1 text-sm text-off-white/50">
                  per {pricing.hostingCadence}
                </p>
              </div>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-off-white/75"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-10 block w-full rounded-full bg-amber px-8 py-3.5 text-center text-base font-semibold text-charcoal transition-transform hover:scale-[1.01]"
            >
              Get your website now
            </a>
            <p className="mt-4 text-center text-xs text-off-white/40">
              Need something larger — more pages, e-commerce, bookings? We
              quote those separately —{" "}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber hover:underline"
              >
                ask us on WhatsApp
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
