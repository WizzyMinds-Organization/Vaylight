import Reveal from "./Reveal";

export default function Problem() {
  return (
    <section className="bg-problem-image relative overflow-hidden px-6 py-24 sm:py-32">
      <div className="absolute inset-0 bg-deep-charcoal/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,10,10,0.55),rgba(10,10,10,0.85))]" />

      <Reveal className="relative mx-auto max-w-3xl text-center">
        <p className="font-display text-3xl font-semibold leading-snug tracking-tight text-off-white sm:text-4xl lg:text-5xl">
          You do great work. But if people can&apos;t find you online,{" "}
          <span className="text-amber">it doesn&apos;t matter.</span>
        </p>
      </Reveal>
    </section>
  );
}
