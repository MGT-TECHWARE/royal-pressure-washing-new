import { FadeIn } from './FadeIn';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-[color:var(--color-bg)]">
      <div className="max-w-[1200px] w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-[40%_1fr] gap-12 lg:gap-20 items-center">

        <FadeIn className="relative">
          <div className="relative">
            <img
              src="/images/about.jpg"
              alt="Royal Pressure Washing technician at work"
              className="relative z-[2] w-full aspect-[3/4] object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/images/about.png';
              }}
            />
            <div className="absolute top-5 -left-5 w-full h-full bg-[color:var(--color-accent)] z-[1]" />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div>
            <span className="eyebrow mb-5">The Crown</span>
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-[color:var(--color-navy)] mb-6 mt-3">
              Built On Grit &amp; Integrity
            </h2>
            <p className="text-[color:var(--color-text-secondary)] text-lg leading-relaxed mb-5 max-w-[62ch]">
              Your home is your biggest investment. Letting dirt, algae, and mildew take over isn't just an eyesore — it's a
              liability. At Royal Pressure Washing, we don't just spray water. We use calibrated pressure and eco-friendly
              solutions to eradicate grime at its source.
            </p>
            <p className="text-[color:var(--color-text-secondary)] text-lg leading-relaxed mb-10 max-w-[62ch]">
              We show up on time, we respect your property, and we don't leave until the job meets our relentless standards.
              That's the Royal promise.
            </p>

            <div className="flex gap-10 pt-6 border-t border-[color:var(--color-border)]">
              {[
                { num: '500+', label: 'Properties Restored' },
                { num: '5+', label: 'Years of Service' },
                { num: '100%', label: 'Satisfaction' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-heading text-4xl md:text-5xl font-bold text-[color:var(--color-accent)] leading-none">
                    {s.num}
                  </span>
                  <span className="text-xs md:text-sm uppercase tracking-wider text-[color:var(--color-text-tertiary)] mt-2">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
