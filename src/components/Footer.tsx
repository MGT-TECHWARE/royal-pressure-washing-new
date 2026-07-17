import { Facebook, Instagram, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[color:var(--color-navy-deep)] text-white pt-20 pb-24 md:pb-10">
      <div className="max-w-[1200px] w-[90%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-14">
          <div className="lg:col-span-4">
            <img
              src="/images/royal-pressure-logo.webp"
              alt="Royal Pressure Washing"
              className="h-28 w-auto object-contain brightness-0 invert opacity-90 mb-5"
            />
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Treat your home like royalty. Relentless clean, unmatched integrity — serving Orlando and Central Florida.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading uppercase tracking-[0.18em] text-white/60 text-xs mb-5">Services</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">Roof Cleaning</a></li>
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">Driveway &amp; Concrete</a></li>
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">Patio &amp; Deck</a></li>
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">House Soft Washing</a></li>
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">Fence Cleaning</a></li>
              <li><a href="#services" className="hover:text-[color:var(--color-accent-bright)] transition-colors">Commercial Exterior</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading uppercase tracking-[0.18em] text-white/60 text-xs mb-5">Contact</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              <li>
                <a href="tel:+12058341801" className="inline-flex items-center gap-2 hover:text-[color:var(--color-accent-bright)] transition-colors">
                  <Phone size={14} /> (205) 834-1801
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin size={14} /> Orlando &amp; Central Florida
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading uppercase tracking-[0.18em] text-white/60 text-xs mb-5">Social</h4>
            <div className="flex gap-2">
              {[{ icon: Facebook, label: 'Facebook' }, { icon: Instagram, label: 'Instagram' }].map((s) => (
                <a
                  key={s.label}
                  href="#contact"
                  aria-label={s.label}
                  className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center text-white/60 hover:bg-[color:var(--color-accent)] hover:text-white transition-all"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/45 text-xs">
          <p>&copy; {new Date().getFullYear()} Royal Pressure Washing. All rights reserved.</p>
          <p className="font-heading uppercase tracking-[0.15em]">Relentless Clean. Unmatched Integrity.</p>
        </div>
      </div>
    </footer>
  );
};
