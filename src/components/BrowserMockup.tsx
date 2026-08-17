// Abstract, generative representation of "a website" — no stock photography,
// no literal imagery. Sharp foreground card over soft blurred background
// shapes, per the brand book's depth-of-field visual language.
export default function BrowserMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md sm:max-w-lg">
      <div className="amber-blur -top-10 -right-10 h-40 w-40 opacity-80" />

      <div className="glass-card relative -rotate-2 rounded-2xl shadow-[0_30px_60px_-15px_rgba(17,17,17,0.25)] transition-transform duration-500 hover:rotate-0">
        <div className="flex items-center gap-1.5 border-b border-charcoal/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-warm-grey/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-warm-grey/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-warm-grey/30" />
          <span className="ml-3 h-2 flex-1 max-w-32 rounded-full bg-warm-grey/15" />
        </div>

        <div className="space-y-4 p-6">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-16 rounded-full bg-charcoal/80" />
            <div className="flex gap-1.5">
              <span className="h-2 w-8 rounded-full bg-warm-grey/20" />
              <span className="h-2 w-8 rounded-full bg-warm-grey/20" />
              <span className="h-2 w-8 rounded-full bg-amber/60" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <span className="block h-4 w-4/5 rounded-full bg-charcoal/85" />
            <span className="block h-4 w-3/5 rounded-full bg-charcoal/85" />
          </div>

          <span className="block h-2 w-full rounded-full bg-warm-grey/20" />
          <span className="block h-2 w-2/3 rounded-full bg-warm-grey/20" />

          <span className="mt-2 inline-block h-7 w-24 rounded-full bg-amber" />

          <div className="relative mt-4 h-28 w-full overflow-hidden rounded-xl border border-charcoal/10 bg-off-white">
            <div className="amber-blur-alt left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 opacity-90" />
          </div>
        </div>
      </div>

      <div className="glass-card absolute -bottom-6 -left-6 flex items-center gap-2 rounded-xl px-4 py-3 shadow-[0_20px_40px_-10px_rgba(17,17,17,0.2)]">
        <span className="h-2 w-2 rounded-full bg-amber" />
        <span className="text-xs font-semibold text-charcoal">Live in days</span>
      </div>
    </div>
  );
}
