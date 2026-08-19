import Reveal from "./Reveal";
import { formatINR, pricing } from "@/lib/site-config";

const rows = [
  { label: "Timeline", agency: "4–8 weeks", vaylight: "2–5 days" },
  {
    label: "Cost",
    agency: formatINR(pricing.agencyPriceINR),
    vaylight: formatINR(pricing.buildPriceINR),
  },
  { label: "Process", agency: "Meetings, revisions, delays", vaylight: "One form, one build" },
];

export default function WhyVaylight() {
  return (
    <section className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber">
            Why Vaylight
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            The agency experience, without the agency
          </h2>
        </Reveal>

        <Reveal delay={100} className="glass-card mt-14 overflow-hidden rounded-2xl">
          <div className="grid grid-cols-3 border-b border-charcoal/10 text-sm font-semibold text-charcoal">
            <div className="px-4 py-4 sm:px-6" />
            <div className="px-4 py-4 text-center text-warm-grey sm:px-6">
              Traditional Agency
            </div>
            <div className="px-4 py-4 text-center text-amber sm:px-6">Vaylight</div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 text-sm transition-colors duration-200 hover:bg-amber/5 sm:text-base ${
                i !== rows.length - 1 ? "border-b border-charcoal/10" : ""
              }`}
            >
              <div className="px-4 py-5 font-medium text-charcoal sm:px-6">
                {row.label}
              </div>
              <div className="px-4 py-5 text-center text-warm-grey sm:px-6">
                {row.agency}
              </div>
              <div className="px-4 py-5 text-center font-semibold text-charcoal sm:px-6">
                {row.vaylight}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
