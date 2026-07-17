import { FadeIn } from './FadeIn';

export const CTA = () => {
  return (
    <section className="py-20 md:py-24 bg-[color:var(--color-bg)]">
      <FadeIn>
        <div className="max-w-3xl mx-auto text-center px-6 sm:px-10">
          <span className="eyebrow mb-5">Treat Your Home Like Royalty</span>
          <h2 className="text-[clamp(2rem,4vw,3rem)] text-[color:var(--color-navy)] mt-3 mb-5 leading-[1.1]">
            Ready To Restore Your Property?
          </h2>
          <p className="text-[color:var(--color-text-secondary)] text-lg leading-relaxed mb-8">
            Contact Royal Pressure Washing today for your free estimate.
            Orlando, FL &amp; Central Florida's premier exterior cleaning team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-hover)] text-white font-heading uppercase tracking-wider text-lg font-medium transition-all hover:-translate-y-0.5 shadow-lg shadow-purple-900/25"
            >
              Get a Free Quote
            </a>
            <a
              href="tel:+12058341801"
              className="relative inline-block pb-1 font-heading uppercase tracking-wider text-lg text-[color:var(--color-navy)]
                         after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px]
                         after:bg-[color:var(--color-accent)] after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300"
            >
              (205) 834-1801
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
