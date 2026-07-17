import { FadeIn } from './FadeIn';

const CARDS = [
  {
    tag: 'House Washing',
    title: "Mold & Algae Don't Get a Second Chance",
    img: '/images/detail-house-wash.jpg',
    copy:
      "Those streaks creeping up your siding aren't cosmetic — they're working their way into the material and racking up future repair costs. We use low-pressure soft washing with eco-friendly solutions to strip it all clean, down to the surface, without leaving a mark on your siding or a dead plant in your yard. Your home leaves looking like it was just built.",
  },
  {
    tag: 'Roof Cleaning',
    title: 'Pressure Washing a Roof Is How You Buy a New One',
    img: '/images/detail-roof.jpg',
    copy:
      "High pressure strips granules off shingles, breaks the seal between layers, and scatters algae and mold across new areas. We don't do that. Our low-pressure treatment targets the biology causing the streaks and buildup — without touching your shingles' integrity or voiding your warranty.",
  },
  {
    tag: 'Driveway & Patio',
    title: "Oil Stains & Rust Don't Have to Be Permanent",
    img: '/images/detail-driveway.jpg',
    copy:
      "A clean driveway and patio do more for your curb appeal than most homeowners expect — especially if you're getting ready to sell. We use eco-friendly solutions that treat and sanitize concrete and stone surfaces, pulling out the stains a basic hose-down never touches.",
  },
  {
    tag: 'Pool Decks & Patios',
    title: 'Bring Your Backyard Back to Life',
    img: '/images/detail-patio.jpg',
    copy:
      "Slippery algae on a pool deck is a liability — and ugly buildup on travertine or pavers kills the whole vibe of your backyard. We clean it properly so your outdoor space is ready for the next barbecue, pool party, or quiet Sunday morning.",
  },
  {
    tag: 'Commercial Exterior',
    title: 'Your Building Is Talking Before Anyone Walks In',
    img: '/images/detail-commercial.jpg',
    copy:
      "A dirty facade, grimy windows, or stained parking lot says something about your business — and it's usually not what you want. We bring the same low-pressure, eco-friendly soft-wash approach to commercial properties so your exterior reflects the standard you hold inside.",
    wide: true,
  },
];

export const ServiceDetails = () => {
  return (
    <section id="service-details" className="py-24 md:py-32 bg-[color:var(--color-navy-deep)] text-white">
      <div className="max-w-[1200px] w-[90%] mx-auto">

        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow mb-5">The Full Breakdown</span>
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-white mt-3 mb-5 leading-[1.05]">
              Every Surface.<br />Handled.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto">
              Every surface has a story. Here's how we handle each one.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CARDS.map((c, i) => (
            <div key={c.title} className={c.wide ? 'md:col-span-2' : ''}>
              <FadeIn delay={i * 0.1}>
              <article
                className={`group bg-white/[0.05] hover:bg-white/[0.08] overflow-hidden transition-all duration-300 hover:-translate-y-1
                  ${c.wide ? 'md:flex md:flex-row' : 'flex flex-col'}`}
              >
                <div className={`overflow-hidden bg-[color:var(--color-surface)]
                  ${c.wide ? 'md:w-1/2 md:min-h-[320px]' : 'aspect-[16/9]'}`}>
                  <img
                    src={c.img}
                    alt={c.tag}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    loading="lazy"
                  />
                </div>
                <div className={`p-8 md:p-10 ${c.wide ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
                  <span className="font-heading uppercase text-xs tracking-[0.18em] text-[color:var(--color-accent-bright)] block mb-3">
                    {c.tag}
                  </span>
                  <h3 className="font-heading uppercase text-2xl md:text-3xl text-white leading-tight mb-4">
                    {c.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {c.copy}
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
