import { FadeIn } from './FadeIn';
import { BeforeAfterSlider } from './BeforeAfterSlider';

const PAIRS = [
  { label: 'Driveway Revival',      before: '/images/ba-driveway-before.jpg', after: '/images/ba-driveway-after.jpg' },
  { label: 'Full Exterior Clean',   before: '/images/ba-house-before.jpg',    after: '/images/ba-house-after.jpg'    },
  { label: 'Roof Soft Wash',        before: '/images/ba-roof-before.jpg',     after: '/images/ba-roof-after.jpg'     },
  { label: 'Patio Deep Clean',      before: '/images/ba-patio-before.jpg',    after: '/images/ba-patio-after.jpg'    },
  { label: 'Fence Restoration',     before: '/images/ba-fence-before.jpg',    after: '/images/ba-fence-after.jpg'    },
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-[color:var(--color-bg)]">
      <div className="max-w-[1200px] w-[90%] mx-auto">

        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-14">
            <div>
              <span className="eyebrow mb-4">Real Results</span>
              <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-[color:var(--color-navy)] mt-3">
                The Evidence
              </h2>
            </div>
            <p className="text-[color:var(--color-text-secondary)] max-w-xs italic">
              Drag the slider to see the transformation. Real jobs, real results.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PAIRS.map((p, i) => (
            <div key={p.label} className={i === 0 ? 'md:col-span-2' : ''}>
            <FadeIn delay={i * 0.1}>
              <div className="bg-white rounded-lg overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-shadow duration-300">
                <BeforeAfterSlider
                  before={p.before}
                  after={p.after}
                  label={p.label}
                  className={i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'}
                />
                <div className="flex items-center justify-between px-6 py-4">
                  <h3 className="font-heading uppercase text-lg md:text-xl text-[color:var(--color-navy)]">
                    {p.label}
                  </h3>
                  <span className="text-xs md:text-sm italic text-[color:var(--color-text-tertiary)]">
                    Drag to compare
                  </span>
                </div>
              </div>
            </FadeIn>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
