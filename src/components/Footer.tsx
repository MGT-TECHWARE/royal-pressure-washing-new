import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-navy pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">

          <div className="lg:col-span-4">
            <div className="mb-5">
              <img
                src="/images/logo.png"
                alt="Royal Pressure Washing"
                className="h-24 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-white/35 text-[14px] leading-relaxed max-w-xs">
              Keeping Houston-area properties clean, one home at a time. Professional, reliable, and detail-oriented exterior cleaning services.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50 mb-5">Services</h4>
            <ul className="space-y-3 text-white/40 text-[14px]">
              <li><a href="#services" className="hover:text-teal transition-colors duration-200">Roof Cleaning</a></li>
              <li><a href="#services" className="hover:text-teal transition-colors duration-200">Driveway Cleaning</a></li>
              <li><a href="#services" className="hover:text-teal transition-colors duration-200">Patio & Deck</a></li>
              <li><a href="#services" className="hover:text-teal transition-colors duration-200">Sidewalk & Walkway</a></li>
              <li><a href="#services" className="hover:text-teal transition-colors duration-200">Concrete Parking</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50 mb-5">Contact</h4>
            <ul className="space-y-3 text-white/40 text-[14px]">
              <li>Humble, TX 77396</li>
              <li><a href="tel:+18324280914" className="hover:text-teal transition-colors duration-200">(832) 428-0914</a></li>
              <li><a href="mailto:juanpa101923@gmail.com" className="hover:text-teal transition-colors duration-200 break-all">juanpa101923@gmail.com</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/50 mb-5">Social</h4>
            <div className="flex gap-2">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Twitter, label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-9 h-9 bg-white/5 rounded-sm flex items-center justify-center text-white/40 hover:bg-teal hover:text-white transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-[12px]">
            &copy; {new Date().getFullYear()} Royal Pressure Washing. All rights reserved.
          </p>
          <div className="flex gap-6 text-white/25 text-[12px]">
            <a href="#" className="hover:text-white/50 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white/50 transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
