import { useState, useRef, useCallback, useEffect } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';

interface BeforeAfterSliderProps {
  /** Legacy: single combined image (before left / after right). */
  image?: string;
  /** Preferred: separate before + after images. */
  before?: string;
  after?: string;
  label?: string;
  className?: string;
}

export const BeforeAfterSlider = ({ image, before, after, label, className = '' }: BeforeAfterSliderProps) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      update(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      update(e.touches[0].clientX);
    };
    const stop = () => { isDragging.current = false; };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stop);
    const el = containerRef.current;
    el?.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', stop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stop);
      el?.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stop);
    };
  }, [update]);

  const startDrag = (clientX: number) => {
    isDragging.current = true;
    update(clientX);
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 3));
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 3));
  };

  const useSplitImages = Boolean(before && after);
  const singleSrc = image || '';

  return (
    <div
      ref={containerRef}
      className={`ba-slider relative overflow-hidden cursor-ew-resize ${className}`}
      role="slider"
      aria-label={label ? `${label} — before and after comparison` : 'Before and after comparison'}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseDown={(e) => startDrag(e.clientX)}
      onTouchStart={(e) => startDrag(e.touches[0].clientX)}
    >
      {/* AFTER (full image, behind) */}
      {useSplitImages ? (
        <img
          src={after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      ) : (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${singleSrc})`,
            backgroundSize: '200% 100%',
            backgroundPosition: 'right center',
          }}
        />
      )}

      {/* BEFORE (clipped by slider) */}
      {useSplitImages ? (
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={before}
            alt="Before"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            backgroundImage: `url(${singleSrc})`,
            backgroundSize: '200% 100%',
            backgroundPosition: 'left center',
          }}
        />
      )}

      {/* Handle */}
      <div
        className="absolute top-0 bottom-0 z-10 flex flex-col items-center -translate-x-1/2 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="flex-1 w-[3px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" />
        <div className="w-12 h-12 rounded-full bg-white border-[3px] border-[color:var(--color-accent)] flex items-center justify-center shadow-lg shrink-0">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[color:var(--color-accent)]">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[color:var(--color-accent)]">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </div>
        <div className="flex-1 w-[3px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" />
      </div>

      {/* Labels */}
      <span className="absolute bottom-3 left-3 z-20 bg-black/60 backdrop-blur-sm text-white font-heading uppercase text-[11px] tracking-[0.15em] px-3 py-1.5 rounded pointer-events-none">
        Before
      </span>
      <span className="absolute bottom-3 right-3 z-20 bg-black/60 backdrop-blur-sm text-white font-heading uppercase text-[11px] tracking-[0.15em] px-3 py-1.5 rounded pointer-events-none">
        After
      </span>
    </div>
  );
};
