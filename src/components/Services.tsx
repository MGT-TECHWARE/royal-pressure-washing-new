import { Home, Droplets, Footprints, Warehouse, Sparkles, ParkingSquare } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Roof Cleaning",
      description: "Safe soft wash that removes mold, algae, and dark streaks without damaging your shingles."
    },
    {
      icon: Droplets,
      title: "Driveway Cleaning",
      description: "Remove oil stains, tire marks, and years of grime. Instantly boost your curb appeal."
    },
    {
      icon: Sparkles,
      title: "Patio & Deck",
      description: "Restore the natural beauty of your outdoor living spaces — wood, stone, or composite."
    },
    {
      icon: Footprints,
      title: "Sidewalk & Walkway",
      description: "Eliminate slippery moss and built-up dirt. Safe and welcoming pathways, guaranteed."
    },
    {
      icon: ParkingSquare,
      title: "Concrete Parking",
      description: "Professional cleaning for parking lots and concrete surfaces. Keep your property looking its best."
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div className="max-w-lg">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-teal" />
                <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">Services</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] text-navy leading-[1.15]">
                The right solution for every surface
              </h2>
            </div>
            <p className="text-text-secondary max-w-sm text-[15px] leading-relaxed md:text-right">
              We match pressure, technique, and cleaning agents to your specific surface for a deep clean without damage.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone rounded-sm overflow-hidden">
          {services.map((service, index) => (
            <div key={index}>
              <FadeIn delay={index * 0.08}>
                <div className="group bg-white p-8 md:p-10 h-full hover:bg-cream transition-colors duration-300">
                  <div className="w-10 h-10 rounded-sm bg-teal-light flex items-center justify-center mb-6 text-teal group-hover:bg-teal group-hover:text-white transition-colors duration-300">
                    <service.icon size={20} strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-sans font-bold text-navy mb-2 tracking-tight">{service.title}</h3>
                  <p className="text-text-secondary text-[15px] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
