import React, { useRef, useState } from 'react';
import { useAnimationFrame, useReducedMotion } from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/siteContent';

interface MarqueeTrackProps {
  items: string[];
  direction: 'left' | 'right';
  isSlowed: boolean;
  variant: 'primary' | 'secondary';
}

const MarqueeTrack: React.FC<MarqueeTrackProps> = ({
  items,
  direction,
  isSlowed,
  variant,
}) => {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useAnimationFrame((_, delta) => {
    if (prefersReduced || !trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const basePxPerSec = variant === 'primary' ? 52 : 38;
    const speedMultiplier = isSlowed ? 0.28 : 1;
    const step = (basePxPerSec * speedMultiplier * delta) / 1000;

    if (direction === 'left') {
      offsetRef.current -= step;
      if (offsetRef.current <= -halfWidth) {
        offsetRef.current += halfWidth;
      }
    } else {
      offsetRef.current += step;
      if (offsetRef.current >= 0) {
        offsetRef.current -= halfWidth;
      }
    }

    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  });

  if (prefersReduced) {
    return (
      <div className="px-4 py-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {items.map((item, idx) => (
          <React.Fragment key={item}>
            <span
              className={
                variant === 'primary'
                  ? 'font-[var(--font-display)] font-bold text-xl sm:text-3xl text-white tracking-tight'
                  : 'font-[var(--font-sans)] text-xs sm:text-sm uppercase tracking-[0.22em] text-[#F2F5FA]/60 font-semibold'
              }
            >
              {item}
            </span>
            {idx < items.length - 1 && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FD3FF] shrink-0" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  // Repeat items enough times for seamless infinite wrapping across wide screens
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden">
      <div
        ref={trackRef}
        className="flex items-center w-max will-change-transform"
        style={{
          transform: direction === 'right' ? 'translate3d(-50%, 0, 0)' : 'translate3d(0, 0, 0)',
        }}
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span
              className={
                variant === 'primary'
                  ? 'font-[var(--font-display)] font-bold text-2xl sm:text-4xl text-white tracking-tight px-5 sm:px-7 whitespace-nowrap'
                  : 'font-[var(--font-sans)] text-xs sm:text-base uppercase tracking-[0.22em] text-[#F2F5FA]/60 font-semibold px-4 sm:px-6 whitespace-nowrap'
              }
            >
              {item}
            </span>
            <span
              className="w-2 h-2 rounded-full bg-[#8FD3FF] shrink-0"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  const [isSlowed, setIsSlowed] = useState(false);

  return (
    <section
      aria-label="What we set up"
      onMouseEnter={() => setIsSlowed(true)}
      onMouseLeave={() => setIsSlowed(false)}
      className="w-full bg-[#081326] border-y border-white/10 py-6 sm:py-8 overflow-hidden select-none"
    >
      <div className="space-y-4 sm:space-y-5">
        <MarqueeTrack
          items={MARQUEE_ROW_ONE}
          direction="left"
          isSlowed={isSlowed}
          variant="primary"
        />
        <MarqueeTrack
          items={MARQUEE_ROW_TWO}
          direction="right"
          isSlowed={isSlowed}
          variant="secondary"
        />
      </div>
    </section>
  );
};
