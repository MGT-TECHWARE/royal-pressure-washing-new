import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          <FadeIn className="lg:col-span-5">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-teal" />
                <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">Contact</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] text-navy leading-[1.15] mb-6">
                Get your free quote
              </h2>
              <p className="text-text-secondary text-[17px] leading-[1.75] mb-12">
                Fill out the form or give us a call and we'll get back to you with a custom quote for your property.
              </p>

              <div className="space-y-8">
                {[
                  { icon: Phone, label: "Phone", value: "(832) 428-0914", href: "tel:+18324280914" },
                  { icon: Mail, label: "Email", value: "juanpa101923@gmail.com", href: "mailto:juanpa101923@gmail.com" },
                  { icon: MapPin, label: "Service Area", value: "Humble, TX & Greater Houston area" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-teal-light rounded-sm flex items-center justify-center text-teal shrink-0">
                      <item.icon size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-text-tertiary mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-navy font-medium text-[15px] hover:text-teal transition-colors break-all">{item.value}</a>
                      ) : (
                        <p className="text-navy font-medium text-[15px]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn className="lg:col-span-7" delay={0.1}>
            <form className="bg-white p-8 md:p-10 rounded-sm border border-stone">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[13px] font-semibold text-navy mb-2 tracking-wide">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-cream border-0 rounded-sm px-4 py-3.5 text-navy placeholder-text-tertiary text-[15px] focus:outline-none focus:ring-2 focus:ring-teal/40 transition-shadow"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-[13px] font-semibold text-navy mb-2 tracking-wide">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full bg-cream border-0 rounded-sm px-4 py-3.5 text-navy placeholder-text-tertiary text-[15px] focus:outline-none focus:ring-2 focus:ring-teal/40 transition-shadow"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[13px] font-semibold text-navy mb-2 tracking-wide">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-cream border-0 rounded-sm px-4 py-3.5 text-navy placeholder-text-tertiary text-[15px] focus:outline-none focus:ring-2 focus:ring-teal/40 transition-shadow"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-[13px] font-semibold text-navy mb-2 tracking-wide">Service Needed</label>
                  <select
                    id="service"
                    defaultValue=""
                    className="w-full bg-cream border-0 rounded-sm px-4 py-3.5 text-navy text-[15px] focus:outline-none focus:ring-2 focus:ring-teal/40 transition-shadow appearance-none"
                  >
                    <option value="" disabled>Select a service</option>
                    <option value="roof">Roof Cleaning</option>
                    <option value="driveway">Driveway Cleaning</option>
                    <option value="patio">Patio & Deck</option>
                    <option value="sidewalk">Sidewalk & Walkway</option>
                    <option value="parking">Concrete Parking</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[13px] font-semibold text-navy mb-2 tracking-wide">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-cream border-0 rounded-sm px-4 py-3.5 text-navy placeholder-text-tertiary text-[15px] focus:outline-none focus:ring-2 focus:ring-teal/40 transition-shadow resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="group w-full bg-navy hover:bg-navy-light text-white font-semibold py-4 rounded-sm transition-colors duration-200 flex items-center justify-center gap-2.5 text-[15px]"
                >
                  Send Message
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};
