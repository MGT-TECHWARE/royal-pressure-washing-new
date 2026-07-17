import { motion } from 'motion/react';

const WORDS = ['Unleash', 'The', 'Royal', 'Power', 'Of'];

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center text-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Royal Pressure Washing restoring a Central Florida home"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/images/hero-bg.png';
          }}
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="relative z-10 max-w-4xl px-6 sm:px-10 w-full">
        <h1 className="font-heading uppercase text-white font-bold tracking-wide leading-[1.05] flex flex-wrap justify-center gap-x-[0.25em] gap-y-1 mb-8 text-[clamp(3rem,9vw,7rem)]">
          {WORDS.map((word, i) => (
            <span key={word + i} className="hero-word-wrap">
              <motion.span
                className="hero-word inline-block"
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
          <span className="hero-word-wrap">
            <motion.span
              className="hero-word inline-block text-[color:var(--color-accent-bright)]"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 + WORDS.length * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              Clean.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We strip away years of grime, mold, and weather damage to reveal the true beauty of your property.
          Treat your home like royalty — with Central Florida's premier pressure washing crew.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-hover)] text-white font-heading uppercase tracking-wider text-lg font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-purple-900/30"
          >
            Claim My Free Estimate
          </a>
          <a
            href="#services"
            className="relative inline-block pb-1 font-heading uppercase tracking-wider text-lg text-white
                       after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px]
                       after:bg-[color:var(--color-accent-bright)] after:scale-x-0 after:origin-right after:transition-transform after:duration-300
                       hover:after:scale-x-100 hover:after:origin-left"
          >
            See Our Methods
          </a>
        </motion.div>
      </div>
    </section>
  );
};
