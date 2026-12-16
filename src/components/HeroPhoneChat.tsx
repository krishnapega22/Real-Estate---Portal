import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCheck, MessageCircle } from 'lucide-react';
import { HERO_CHAT_TABS, SITE } from '../data/siteContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const HeroPhoneChat: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(prefersReduced ? 4 : 1);

  const currentTab = HERO_CHAT_TABS[activeIndex];

  // Auto-advance tabs every 7.5s until the user taps a tab
  useEffect(() => {
    if (prefersReduced || hasInteracted) {
      return;
    }

    const tabTimer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CHAT_TABS.length);
    }, 7500);

    return () => window.clearInterval(tabTimer);
  }, [prefersReduced, hasInteracted]);

  // Sequence messages within the active tab
  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(currentTab.messages.length);
      return;
    }

    setVisibleCount(1);
    const timers: number[] = [];

    currentTab.messages.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setVisibleCount(idx + 1);
      }, idx * 1150);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [activeIndex, currentTab.messages.length, prefersReduced]);

  const handleSelectTab = (index: number) => {
    setHasInteracted(true);
    setActiveIndex(index);
  };

  return (
    <div className="w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
      {/* Interactive tabs */}
      <div
        role="tablist"
        aria-label="What we set up on WhatsApp"
        className="flex items-center gap-1.5 p-1.5 mb-3 rounded-full bg-[#172E54] border border-white/10 overflow-x-auto"
      >
        {HERO_CHAT_TABS.map((tab, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => handleSelectTab(idx)}
              className={`flex-1 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3FF] ${
                isActive
                  ? 'bg-[#8FD3FF] text-[#0E1E3A]'
                  : 'text-[#F2F5FA]/80 hover:text-[#F2F5FA]'
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Phone shell */}
      <div className="rounded-[28px] bg-[#081326] border border-white/15 p-3 shadow-2xl">
        <div className="rounded-[22px] overflow-hidden bg-[#0E1E3A] border border-white/10 flex flex-col">
          {/* Chat top bar */}
          <div className="bg-[#172E54] px-4 py-3 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#8FD3FF] text-[#0E1E3A] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F2F5FA] truncate">
                  {currentTab.contactLabel}
                </p>
                <p className="text-xs text-[#F2F5FA]/70 truncate">
                  {SITE.businessName} · WhatsApp
                </p>
              </div>
            </div>
          </div>

          {/* Chat messages fixed-height body so layout never jumps */}
          <div className="p-4 space-y-3 h-[340px] sm:h-[360px] flex flex-col justify-start overflow-y-auto bg-[#081326]/70">
            {currentTab.messages.slice(0, visibleCount).map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <motion.div
                  key={msg.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className={`flex flex-col max-w-[85%] ${
                    isBot ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                      isBot
                        ? 'bg-[#8FD3FF] text-[#0E1E3A] rounded-br-sm font-medium'
                        : 'bg-[#172E54] text-[#F2F5FA] rounded-bl-sm border border-white/10'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[10px] tabular-nums ${
                        isBot ? 'text-[#0E1E3A]/75' : 'text-[#F2F5FA]/60'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isBot && <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {!prefersReduced && visibleCount < currentTab.messages.length && (
              <div
                aria-hidden="true"
                className={`px-3.5 py-2.5 rounded-2xl text-xs w-fit ${
                  currentTab.messages[visibleCount]?.sender === 'bot'
                    ? 'self-end bg-[#8FD3FF]/25 text-[#8FD3FF]'
                    : 'self-start bg-[#172E54] text-[#F2F5FA]/70'
                }`}
              >
                Typing...
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[#F2F5FA]/70 font-medium tracking-wide">
        Example chat
      </p>
    </div>
  );
};
