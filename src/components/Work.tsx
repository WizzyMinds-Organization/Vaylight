import Reveal from "./Reveal";

// Simple placeholder previews until real client sites are ready to swap in —
// abstract/generative only, no stock photography, per the brand book.
const projects = [
  { name: "Project One", category: "Local Services" },
  { name: "Project Two", category: "Retail" },
  { name: "Project Three", category: "Hospitality" },
];

export default function Work() {
  return (
    <section id="work" className="px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-amber">
            Our work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            A few sites we&apos;ve built
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 100}>
              <div className="glass-card group h-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-15px_rgba(17,17,17,0.2)]">
                <div className="relative m-4 mb-0 space-y-2.5 rounded-xl border border-charcoal/10 bg-white p-5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-warm-grey/30" />
                    <span className="h-2 w-2 rounded-full bg-warm-grey/30" />
                    <span className="h-2 w-2 rounded-full bg-warm-grey/30" />
                  </div>
                  <span className="block h-3 w-3/5 rounded-full bg-charcoal/80" />
                  <span className="block h-2 w-full rounded-full bg-warm-grey/20" />
                  <span className="block h-2 w-4/5 rounded-full bg-warm-grey/20" />
                  <span className="mt-1 inline-block h-6 w-16 rounded-full bg-amber/70 transition-transform duration-300 group-hover:scale-105" />
                </div>

                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-warm-grey">{project.category}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
