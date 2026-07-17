import { FadeIn } from './FadeIn';

const SERVICES = [
  {
    title: 'Roof Cleaning',
    img: '/images/service-roof-cleaning.jpg',
    copy: 'Safe soft wash that destroys mold, algae, and black streaks without ever touching the integrity of your shingles.',
  },
  {
    title: 'Driveway & Concrete',
    img: '/images/service-driveway-cleaning.jpg',
    copy: 'Obliterate oil stains, tire marks, and embedded dirt. We restore concrete to a bright, welcoming finish.',
  },
  {
    title: 'Patio & Deck',
    img: '/images/service-patio-deck.jpg',
    copy: 'Restore the natural beauty of your outdoor living spaces — wood, travertine, pavers, or composite.',
  },
  {
    title: 'Sidewalks & Walkways',
    img: '/images/service-sidewalk.jpg',
    copy: 'Eliminate slippery moss and built-up dirt. Safe, welcoming pathways that frame your property.',
  },
  {
    title: 'House Soft Washing',
    img: '/images/service-house-wash.jpg',
    copy: 'Our soft wash technique uses specialized detergents to gently melt away algae and mildew without damaging siding.',
  },
  {
    title: 'Fence Cleaning',
    img: '/images/service-fence.jpg',
    copy: 'Bring wood, vinyl, or metal fences back to life. Strip away green algae, mildew, and years of weathering.',
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-[color:var(--color-surface)]">
      <div className="max-w-[1200px] w-[90%] mx-auto">

        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow mb-5">Our Services</span>
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-[color:var(--color-navy)] mt-3 mb-5">
              Our Services
            </h2>
            <p className="text-[color:var(--color-text-secondary)] text-lg leading-relaxed max-w-xl mx-auto">
              Precision cleaning tailored to every surface. From delicate siding to stubborn concrete stains,
              we have the arsenal to handle it.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div key={s.title}>
              <FadeIn delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-xl aspect-[16/12] cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/25">
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-7 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white">
                  <span className="block w-10 h-[3px] bg-[color:var(--color-accent-bright)] mb-4 transition-all duration-500 group-hover:w-20" />
                  <h3 className="font-heading uppercase text-2xl md:text-3xl font-bold leading-tight mb-2">
                    {s.title}
                  </h3>
                  <p className="text-white/85 text-sm md:text-[15px] leading-relaxed max-w-[45ch]">
                    {s.copy}
                  </p>
                </div>
              </article>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
