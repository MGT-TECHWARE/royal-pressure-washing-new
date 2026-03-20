import { useState } from 'react';
import { FadeIn } from './FadeIn';
import { X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Gallery = () => {
  const images = [
    {
      src: "/images/gallery-1.jpg",
      alt: "Residential driveway after professional pressure washing showing clean concrete"
    },
    {
      src: "/images/gallery-2.jpg",
      alt: "Completed exterior cleaning job on residential property"
    },
    {
      src: "/images/gallery-3.jpg",
      alt: "Before and after comparison of patio pressure washing service"
    },
    {
      src: "/images/gallery-4.jpg",
      alt: "Walkway restoration results from Royal Pressure Washing"
    }
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-teal" />
            <span className="text-teal text-[13px] font-semibold tracking-[0.2em] uppercase">Our Work</span>
          </div>
          <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] text-navy leading-[1.15] mb-12 max-w-md">
            Real results from real clients
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {images.map((image, index) => (
            <div key={index}>
              <FadeIn delay={index * 0.1}>
                <div
                  className="group relative overflow-hidden rounded-sm aspect-square cursor-pointer"
                  onClick={() => setSelectedImage(image.src)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"

                  />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/50 transition-all duration-500 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={16} className="text-navy" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-navy/95 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              src={selectedImage}
              alt="Enlarged view of completed work"
              className="max-w-full max-h-[85vh] rounded-sm"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
