import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, ImageIcon } from 'lucide-react';
import { SITE } from '../data/siteContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface WordRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return (
      <Tag className={className} style={{ textWrap: 'balance' }}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            initial={immediate ? { opacity: 1, y: 0 } : { opacity: 0, y: '105%' }}
            {...(immediate
              ? { animate: { opacity: 1, y: 0 } }
              : {
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.55,
              delay: immediate ? 0 : Math.min(index * 0.045, 0.4),
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

interface FadeRiseProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const FadeRise: React.FC<FadeRiseProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
};

interface ActionButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  fullWidthOnMobile?: boolean;
  external?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label = 'Book a free audit call',
  size = 'md',
  className = '',
  fullWidthOnMobile = false,
  external = false,
}) => {
  const prefersReduced = useReducedMotion();

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-xs sm:text-sm min-h-[38px]'
      : size === 'lg'
        ? 'px-7 py-4 text-base min-h-[52px]'
        : 'px-6 py-3.5 text-sm sm:text-base min-h-[46px]';

  return (
    <motion.a
      href={external ? SITE.bookingUrl : '#book-call'}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      whileHover={prefersReduced ? undefined : { y: -2 }}
      whileTap={prefersReduced ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#8FD3FF] text-[#0E1E3A] font-semibold tracking-tight whitespace-nowrap shrink-0 shadow-sm hover:bg-[#a6ddff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3FF] transition-colors ${sizeClasses} ${fullWidthOnMobile ? 'w-full sm:w-auto' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </motion.a>
  );
};

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export const ParallaxPhoto: React.FC<ParallaxPhotoProps> = ({
  src,
  alt,
  width = 1200,
  height = 800,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-14, 14]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[24px] bg-[#172E54] ${className}`}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="w-full h-full"
      >
        <motion.div style={{ y }} className="w-full h-full will-change-transform">
          {imgFailed ? (
            <div className="aspect-[3/2] w-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0E1E3A] to-[#172E54] text-[#F2F5FA] p-6 text-center">
              <ImageIcon className="w-8 h-8 text-[#8FD3FF]" aria-hidden="true" />
              <p className="text-sm opacity-80 max-w-xs">{alt}</p>
            </div>
          ) : (
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-auto aspect-[3/2] object-cover block scale-[1.06]"
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

interface CountUpCurrencyProps {
  value: number;
  className?: string;
}

export const CountUpCurrency: React.FC<CountUpCurrencyProps> = ({
  value,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const controls = animate(currentRef.current, value, {
      duration: 0.45,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplay(rounded);
      },
    });

    return () => controls.stop();
  }, [value, prefersReduced]);

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(display);

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
};
