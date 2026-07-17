import { FadeIn } from './FadeIn';

const STATS = [
  { num: '4–6×', label: 'Longer Lasting Than Pressure Washing' },
  { num: '100%', label: 'Biodegradable, Eco-Safe Solutions' },
  { num: 'Zero', label: 'Surface Damage. Guaranteed.' },
];

export const FeelProud = () => {
  return (
    <section id="softwash" className="py-24 md:py-32 bg-[color:var(--color-navy)] text-white">
      <div className="max-w-[1200px] w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-14 lg:gap-24 items-center">

        <FadeIn>
          <div>
            <span className="eyebrow mb-5">The Royal Method</span>
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-white mt-3 mb-6 leading-[1.05]">
              Feel Proud<br />
              <span className="text-[color:var(--color-accent-bright)]">Of Your Property</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed mb-5 max-w-[56ch]">
              Pressure washing blasts the surface. Soft washing destroys the problem. We use biodegradable, low-pressure
              chemistry that works its way into every pore and crevice — killing bacteria, algae, and mold at the root,
              not just what's sitting on top.
            </p>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-[56ch]">
              Think of it like pest control for your exterior. We apply the right solution, let it do its job, and leave
              behind a residual that keeps fighting regrowth long after we're gone — up to 4–6× longer than pressure
              washing, with zero risk to a single shingle, seam, or surface.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-hover)] text-white font-heading uppercase tracking-wider text-lg font-medium transition-all duration-200 hover:-translate-y-0.5"
            >
              Get My Free Quote
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="flex flex-col gap-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="py-6 px-7 border-l-[3px] border-[color:var(--color-accent-bright)] bg-white/[0.05] hover:bg-white/[0.1] transition-colors flex flex-col gap-2"
              >
                <span className="font-heading text-4xl md:text-5xl font-bold text-[color:var(--color-accent-bright)] leading-none">
                  {s.num}
                </span>
                <span className="text-xs md:text-sm uppercase tracking-wider text-white/65">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
