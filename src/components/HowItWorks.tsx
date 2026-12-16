import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/siteContent';
import { FadeRise, WordReveal } from './MotionPrimitives';

export const HowItWorks: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'center 45%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#0E1E3A] text-[#F2F5FA]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <WordReveal
            text="How it works for you"
            as="h2"
            className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]"
          />
        </div>

        <div className="relative">
          {/* Desktop horizontal connecting line */}
          <div
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-1 bg-white/15 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              className="h-full w-full bg-[#8FD3FF] origin-left will-change-transform"
              style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScale }}
            />
          </div>

          {/* Mobile vertical connecting line */}
          <div
            className="md:hidden absolute top-10 bottom-10 left-7 w-1 bg-white/15 rounded-full overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              className="w-full h-full bg-[#8FD3FF] origin-top will-change-transform"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScale }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <FadeRise key={item.step} delay={idx * 0.1}>
                <div className="relative flex md:flex-col items-start gap-5 md:gap-6">
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-[#8FD3FF] text-[#0E1E3A] font-[var(--font-display)] font-bold text-xl flex items-center justify-center shrink-0 shadow-md">
                    {item.step}
                  </div>
                  <div className="flex-1 w-full bg-[#172E54] border border-white/10 rounded-[24px] p-6 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F2F5FA]/80 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </FadeRise>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
