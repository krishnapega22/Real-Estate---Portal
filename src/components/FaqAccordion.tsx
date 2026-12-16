import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { FadeRise, WordReveal } from './MotionPrimitives';

export const FaqAccordion: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="questions" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F2F5FA]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <WordReveal
            text="Questions you might have"
            as="h2"
            className="text-3xl sm:text-5xl font-bold text-[#0E1E3A] leading-[1.08]"
          />
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <FadeRise key={item.question} delay={idx * 0.06}>
                <div className="bg-white rounded-[24px] border border-[#0E1E3A]/10 overflow-hidden shadow-sm">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E1E3A]"
                    >
                      <span className="font-[var(--font-display)] font-bold text-lg sm:text-xl text-[#0E1E3A]">
                        {item.question}
                      </span>
                      <motion.span
                        animate={prefersReduced ? undefined : { rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-10 h-10 rounded-full bg-[#8FD3FF] text-[#0E1E3A] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>
                  </h3>

                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0"
                    >
                      <p className="text-base text-[#0E1E3A]/80 leading-relaxed max-w-2xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              </FadeRise>
            );
          })}
        </div>
      </div>
    </section>
  );
};
