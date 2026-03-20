import { Check } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const WhyChooseUs = () => {
  const points = [
    { title: "Professional-Grade Equipment", detail: "Commercial-quality machines for every job size" },
    { title: "Safe Soft-Wash Techniques", detail: "The right pressure for every surface type" },
    { title: "Reliable & On-Time", detail: "We show up when we say we will" },
    { title: "Detail-Oriented Service", detail: "Every corner, every edge, every time" },
    { title: "Serving Greater Houston", detail: "Humble, TX and surrounding areas" },
    { title: "Fully Insured & Bonded", detail: "Complete peace of mind, guaranteed" },
  ];

  return (
    <section className="py-24 md:py-32 bg-navy overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <FadeIn className="lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-teal" />
                <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">Why Choose Us</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] text-white leading-[1.15] mb-6">
                The Royal standard of&nbsp;clean
              </h2>
              <p className="text-white/45 text-[17px] leading-[1.75] mb-10">
                We don't cut corners. Our commitment to quality and customer satisfaction
                sets us apart from the competition.
              </p>
              <a
                href="#contact"
                className="inline-block bg-teal hover:bg-teal-dark text-white font-semibold py-3 px-8 rounded-md transition-colors duration-200 text-[15px]"
              >
                Get Started
              </a>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {points.map((point) => (
                <div key={point.title} className="flex gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-teal/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={13} className="text-teal" strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-white font-medium text-[15px]">{point.title}</p>
                    <p className="text-white/35 text-[13px] mt-0.5">{point.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
