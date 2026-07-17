import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LINKS = [
  { name: 'The Crown', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'The Evidence', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? 'h-[72px] bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
          : 'h-[96px] bg-transparent header-over-hero'}`}
    >
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between relative z-10">
        <a href="#hero" className="flex items-center">
          <img
            src="/images/royal-pressure-logo.webp"
            alt="Royal Pressure Washing"
            className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-12' : 'h-20 md:h-24'}`}
          />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {LINKS.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className={`relative font-heading uppercase tracking-[0.12em] text-sm font-medium transition-colors
                    ${scrolled ? 'text-[color:var(--color-accent)] hover:text-[color:var(--color-accent-hover)]' : 'text-white hover:text-[color:var(--color-accent-bright)]'}
                    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-[color:var(--color-accent-bright)]
                    after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-200`}
                  style={scrolled ? {} : { textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                >
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`inline-flex items-center font-heading uppercase tracking-[0.08em] text-sm px-5 py-2.5 border-2 transition-all
              ${scrolled
                ? 'bg-[color:var(--color-accent)] border-[color:var(--color-accent)] text-white hover:bg-[color:var(--color-accent-hover)] hover:border-[color:var(--color-accent-hover)]'
                : 'border-white text-white hover:bg-[color:var(--color-accent)] hover:border-[color:var(--color-accent)]'}`}
          >
            Get My Free Quote
          </a>
        </nav>

        <button
          className="md:hidden p-2 z-[102]"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen
            ? <X size={26} className="text-white" />
            : <Menu size={26} className={scrolled ? 'text-[color:var(--color-accent)]' : 'text-white'} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[98] bg-[color:var(--color-navy)] md:hidden flex flex-col items-center justify-center gap-8 px-6"
          >
            {LINKS.map((l) => (
              <a
                key={l.name}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="font-heading uppercase text-3xl tracking-wide text-white hover:text-[color:var(--color-accent-bright)] transition-colors"
              >
                {l.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-flex items-center justify-center font-heading uppercase tracking-wider px-7 py-3 bg-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-hover)] text-white"
            >
              Get My Free Quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
