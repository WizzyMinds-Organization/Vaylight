import { whatsappHref } from "@/lib/site-config";
import BrowserMockup from "./BrowserMockup";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-hero-image relative overflow-hidden px-6 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:pt-28"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-off-white" />
      <div className="amber-blur -top-32 right-0 h-80 w-80 opacity-70 sm:h-[28rem] sm:w-[28rem]" />
      <div className="amber-blur-alt bottom-0 -left-24 h-64 w-64 opacity-40" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <Reveal>
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <span className="glass-card inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-warm-grey">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              AI-built websites
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-charcoal sm:text-6xl lg:text-6xl xl:text-7xl">
              Real work deserves to be found.
            </h1>
            <p className="mx-auto mt-6 max-w-md text-lg text-warm-grey sm:text-xl lg:mx-0">
              Vaylight builds fast, affordable, AI-built websites — so your
              business shows up online in days, not months.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#contact"
                className="w-full rounded-full bg-amber px-8 py-3.5 text-center text-base font-semibold text-charcoal transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Get your website now
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-charcoal transition-colors hover:bg-white/70 sm:w-auto"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-amber">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.37-.5.08-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.14.07.14.11.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.14-.28.28-.12.56.16.29.71 1.18 1.53 1.91 1.05.94 1.94 1.24 2.22 1.38.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.19-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <BrowserMockup />
        </Reveal>
      </div>
    </section>
  );
}
