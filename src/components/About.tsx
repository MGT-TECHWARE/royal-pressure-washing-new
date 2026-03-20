import { Shield, Award, ThumbsUp } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          <FadeIn className="lg:col-span-5">
            <div className="relative">
              <img
                src="/images/about.png"
                alt="Professional pressure washing vinyl siding on a suburban home exterior"
                className="rounded-sm w-full object-cover aspect-[3/4]"
              />
              <div className="absolute -bottom-6 right-2 sm:-right-4 md:-right-8 bg-navy px-6 py-5 rounded-sm shadow-xl">
                <p className="text-teal font-heading text-4xl">5+</p>
                <p className="text-white/60 text-xs tracking-[0.15em] uppercase mt-1 font-medium">Years of Service</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.15}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-teal" />
                <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">About Us</span>
              </div>

              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] text-navy leading-[1.15] mb-6">
                Elite-level exterior cleaning for the Greater Houston area
              </h2>

              <p className="text-text-secondary text-[17px] leading-[1.75] mb-10">
                Royal Pressure Washing combines professional-grade equipment with safe
                soft-wash techniques to restore and protect your property. From roofs and
                driveways to decks and concrete parking — we care for your home as if it were our own.
              </p>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { icon: Shield, label: "Fully Insured" },
                  { icon: Award, label: "Pro Trained" },
                  { icon: ThumbsUp, label: "Satisfaction Guaranteed" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="w-11 h-11 bg-teal-light rounded-sm flex items-center justify-center mx-auto mb-3 text-teal">
                      <item.icon size={20} strokeWidth={1.75} />
                    </div>
                    <span className="text-text-primary text-[11px] sm:text-[13px] font-medium leading-tight block">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};
