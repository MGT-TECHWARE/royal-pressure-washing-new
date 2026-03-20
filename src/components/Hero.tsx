import { ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-end overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt="Professional pressure washing a residential driveway"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/30" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pb-20 md:pb-28 pt-32 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-teal" />
            <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">
              Humble, TX &amp; Greater Houston
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] font-heading text-white leading-[1.1] mb-6">
            Pressure washing that restores&nbsp;
            <span className="italic text-gold">& protects.</span>
          </h1>

          <p className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed font-light">
            Roofs, driveways, patios, decks, sidewalks, and concrete parking.
            Fully insured. Satisfaction guaranteed. Serving Greater Houston.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 mb-16">
            <a
              href="#contact"
              className="group bg-teal hover:bg-teal-dark text-white font-semibold py-3.5 px-8 rounded-md transition-colors duration-200 flex items-center gap-3 text-[15px]"
            >
              Get a Free Quote
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="tel:+18324280914"
              className="text-white/50 hover:text-white font-medium py-3.5 px-2 transition-colors duration-200 flex items-center gap-2.5 text-[15px]"
            >
              <Phone size={16} />
              (832) 428-0914
            </a>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-3 gap-px max-w-md">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "500+", label: "Properties Cleaned" },
              { value: "100%", label: "Satisfaction Rate" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
                className={`${i > 0 ? 'border-l border-white/10 pl-3 sm:pl-6' : ''}`}
              >
                <p className="text-2xl md:text-3xl font-heading text-white">{stat.value}</p>
                <p className="text-[10px] sm:text-[11px] text-white/40 tracking-wide uppercase mt-1 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
