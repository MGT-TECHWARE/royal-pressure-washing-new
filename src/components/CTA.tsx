import { ArrowRight, Phone } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const CTA = () => {
  return (
    <section className="relative bg-white overflow-hidden py-16 md:py-20">

      <FadeIn>
        <div className="relative z-10 text-center max-w-2xl mx-auto px-5 sm:px-8">
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] text-navy leading-[1.15] mb-5">
            Ready to restore your property?
          </h2>
          <p className="text-text-secondary text-[17px] mb-10 leading-relaxed">
            Get your free, no-obligation quote today and see why Houston-area homeowners trust Royal Pressure Washing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group w-full sm:w-auto bg-teal hover:bg-teal-dark text-white font-semibold py-3.5 px-8 rounded-md transition-colors duration-200 flex items-center justify-center gap-2.5 text-[15px]"
            >
              Get a Free Quote
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="tel:+18324280914"
              className="w-full sm:w-auto text-text-secondary hover:text-navy font-medium py-3.5 px-4 transition-colors duration-200 flex items-center justify-center gap-2.5 text-[15px]"
            >
              <Phone size={15} />
              (832) 428-0914
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
