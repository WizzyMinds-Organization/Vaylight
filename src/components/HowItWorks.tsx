import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    description: "A quick form or WhatsApp chat — that's all we need to get started.",
  },
  {
    number: "02",
    title: "We build it",
    description: "Our AI-powered process designs and builds your site around your business.",
  },
  {
    number: "03",
    title: "You're live",
    description: "Review, approve, and go live — ready for customers to find you.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="relative overflow-hidden bg-charcoal px-6 py-24 sm:px-8 sm:py-32">
      <div className="amber-blur-alt -bottom-24 right-1/4 h-72 w-72 opacity-15" />

      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber">
            How it works
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-off-white sm:text-4xl lg:text-5xl">
            Three steps to live
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 150} className="group relative">
              <div className="glass-card-dark h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-amber font-display text-lg font-bold text-charcoal shadow-[0_0_0_0_rgba(212,162,76,0.5)] transition-shadow duration-300 group-hover:shadow-[0_0_0_8px_rgba(212,162,76,0.15)]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-off-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-off-white/60">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
