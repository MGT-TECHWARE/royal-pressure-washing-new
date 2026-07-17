import { FadeIn } from './FadeIn';

const BENEFITS = [
  {
    title: 'Curb Appeal That Turns Heads',
    copy: "The way your property looks when you pull up says everything. Soft washing strips years of buildup to reveal the exterior you actually paid for.",
  },
  {
    title: 'Your Roof Lives Longer',
    copy: "Algae and mold don't just look bad — they eat through shingles. We cut them off at the source before they take years off your roof's life.",
  },
  {
    title: 'Your Cooling Bill Drops',
    copy: "Black algae traps heat on your roof and forces your A/C to work overtime. Get rid of it and you can cut cooling costs by up to 40%.",
  },
  {
    title: "Protect What You've Built",
    copy: "You've put serious money into this property. A clean exterior isn't vanity — it's maintenance that holds your home's value and equity together.",
  },
  {
    title: 'Push Back Expensive Repairs',
    copy: "One soft-wash treatment today can add years to your roof before it needs replacing. That's thousands saved by being proactive instead of reactive.",
  },
  {
    title: 'The Industry Backs It',
    copy: "The American Roofing Manufacturers Association doesn't just allow soft washing — they actively recommend it to protect your roof and keep your warranty intact.",
  },
];

export const Benefits = () => {
  return (
    <section id="benefits" className="py-24 md:py-32 bg-[color:var(--color-bg)]">
      <div className="max-w-[1200px] w-[90%] mx-auto md:grid md:grid-cols-[300px_1fr] xl:grid-cols-[350px_1fr] md:gap-16 md:items-start">

        <FadeIn>
          <div className="mb-14 md:mb-0 md:sticky md:top-28 max-w-md">
            <span className="eyebrow mb-5">Why Soft Wash?</span>
            <h2 className="text-[clamp(2rem,4vw,3rem)] text-[color:var(--color-navy)] mt-3 mb-5 leading-[1.08]">
              Here's What It<br />Does For You.
            </h2>
            <p className="text-[color:var(--color-text-secondary)] text-base leading-relaxed">
              This isn't just a cleaning service. It's maintenance that pays you back.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col">
          {BENEFITS.map((b, i) => (
            <div key={b.title}>
              <FadeIn delay={i * 0.08}>
              <div
                className={`group flex items-start gap-6 md:gap-10 py-8 md:py-10 px-3 rounded-lg border-b border-[color:var(--color-border)]
                  ${i === 0 ? 'border-t border-[color:var(--color-border)]' : ''}
                  hover:bg-[color:var(--color-surface)] hover:border-transparent transition-colors duration-300`}
              >
                <span className="font-heading font-bold leading-none text-[color:var(--color-accent)] opacity-25 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 text-4xl md:text-6xl min-w-[60px] md:min-w-[80px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1">
                  <h3 className="font-heading uppercase text-xl md:text-2xl text-[color:var(--color-text-primary)] group-hover:text-[color:var(--color-accent)] transition-colors duration-300 mb-2">
                    {b.title}
                  </h3>
                  <p className="text-[color:var(--color-text-secondary)] leading-relaxed max-w-[55ch]">
                    {b.copy}
                  </p>
                </div>
              </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
