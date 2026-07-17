import { Phone } from 'lucide-react';

export const StickyMobileCTA = () => {
  return (
    <a
      href="tel:+12058341801"
      className="fixed bottom-0 left-0 right-0 z-[90] md:hidden flex items-center justify-center gap-2 py-4 bg-[color:var(--color-accent)] text-white font-heading uppercase tracking-[0.08em] text-lg shadow-[0_-4px_10px_rgba(0,0,0,0.1)]"
      aria-label="Call Royal Pressure Washing"
    >
      <Phone size={20} className="animate-pulse" />
      Call (205) 834-1801
    </a>
  );
};
