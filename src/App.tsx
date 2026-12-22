import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Check,
  FileCheck2,
  MapPin,
  MessageSquareReply,
  Moon,
} from 'lucide-react';
import { BrandLockup, BrandLogoMark } from './components/BrandMark';
import { BookingEmbed } from './components/BookingEmbed';
import { FaqAccordion } from './components/FaqAccordion';
import { HeroPhoneChat } from './components/HeroPhoneChat';
import { HowItWorks } from './components/HowItWorks';
import { LossCalculator } from './components/LossCalculator';
import { MarqueeSection } from './components/MarqueeSection';
import {
  ActionButton,
  FadeRise,
  ParallaxPhoto,
  WordReveal,
} from './components/MotionPrimitives';
import {
  AUDIT_OUTCOMES,
  SAMPLE_BUILDS,
  SITE,
  WHAT_CHANGES_CARDS,
} from './data/siteContent';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ChangeCardIcon: React.FC<{
  name: 'moon' | 'file-check' | 'message-square-reply';
}> = ({ name }) => {
  if (name === 'moon') {
    return <Moon className="w-7 h-7 text-[#0E1E3A]" aria-hidden="true" />;
  }
  if (name === 'file-check') {
    return <FileCheck2 className="w-7 h-7 text-[#0E1E3A]" aria-hidden="true" />;
  }
  return <MessageSquareReply className="w-7 h-7 text-[#0E1E3A]" aria-hidden="true" />;
};

export default function App() {
  const prefersReduced = useReducedMotion();
  const [closingImgFailed, setClosingImgFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F2F5FA] text-[#0E1E3A] flex flex-col">
      {/* 1. Top bar */}
      <header className="sticky top-0 z-40 w-full bg-[#0E1E3A]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-12 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FD3FF] rounded-lg"
            aria-label={`${SITE.businessName} home`}
          >
            <BrandLockup variant="on-dark" size="sm" />
          </a>

          <nav
            aria-label="Page sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#F2F5FA]/80"
          >
            <a
              href="#what-changes"
              className="hover:text-[#F2F5FA] transition-colors whitespace-nowrap shrink-0"
            >
              What changes
            </a>
            <a
              href="#sample-builds"
              className="hover:text-[#F2F5FA] transition-colors whitespace-nowrap shrink-0"
            >
              Sample builds
            </a>
            <a
              href="#estimate"
              className="hover:text-[#F2F5FA] transition-colors whitespace-nowrap shrink-0"
            >
              Your numbers
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#F2F5FA] transition-colors whitespace-nowrap shrink-0"
            >
              How it works
            </a>
            <a
              href="#questions"
              className="hover:text-[#F2F5FA] transition-colors whitespace-nowrap shrink-0"
            >
              Questions
            </a>
          </nav>

          <div className="shrink-0">
            <ActionButton label="Free audit call" size="sm" />
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* 2. Hero */}
        <section className="relative overflow-hidden bg-[#0E1E3A] text-[#F2F5FA] pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
          {/* Drifting soft glow in highlight colour */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full bg-[#8FD3FF]/15 blur-[110px] will-change-transform"
            animate={
              prefersReduced
                ? undefined
                : {
                    x: [-30, 35, -30],
                    y: [-15, 25, -15],
                    opacity: [0.55, 0.85, 0.55],
                  }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero left copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#8FD3FF] text-[#0E1E3A] text-xs sm:text-sm font-bold tracking-tight">
                For {SITE.whoWeHelp} in {SITE.city}
              </div>

              <WordReveal
                text="Stop losing late-night buyers to the next broker."
                as="h1"
                immediate
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.05]"
              />

              <p className="text-base sm:text-xl text-[#F2F5FA]/85 leading-relaxed max-w-xl">
                We set up a WhatsApp bot that answers price and possession questions the moment a buyer asks.
              </p>

              <div className="pt-1 space-y-3">
                <ActionButton label="Book a free audit call" size="lg" fullWidthOnMobile />
                <p className="text-xs sm:text-sm text-[#F2F5FA]/75 leading-relaxed">
                  Free 1:1 call. You leave with a plan to grow your {SITE.businessKindWord} with AI.
                </p>
              </div>
            </div>

            {/* Hero right phone chat */}
            <div className="lg:col-span-5">
              <HeroPhoneChat />
            </div>
          </div>
        </section>

        {/* 3. Marquee */}
        <MarqueeSection />

        {/* 4. What changes for you */}
        <section
          id="what-changes"
          className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F2F5FA]"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12 sm:mb-14">
              <WordReveal
                text="What changes for you"
                as="h2"
                className="text-3xl sm:text-5xl font-bold text-[#0E1E3A] leading-[1.08]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {WHAT_CHANGES_CARDS.map((card, idx) => (
                <FadeRise key={card.id} delay={idx * 0.08}>
                  <motion.article
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="h-full bg-white rounded-[24px] border border-[#0E1E3A]/10 p-7 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#8FD3FF] flex items-center justify-center shrink-0">
                        <ChangeCardIcon name={card.iconName} />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0E1E3A] leading-snug">
                        {card.heading}
                      </h3>
                    </div>
                    <p className="text-base text-[#0E1E3A]/80 leading-relaxed">
                      {card.body}
                    </p>
                  </motion.article>
                </FadeRise>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Sample builds */}
        <section
          id="sample-builds"
          className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#0E1E3A]/10"
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-14 sm:mb-20">
              <WordReveal
                text="See what runs for your brokerage"
                as="h2"
                className="text-3xl sm:text-5xl font-bold text-[#0E1E3A] leading-[1.08]"
              />
            </div>

            <div className="space-y-16 sm:space-y-24">
              {SAMPLE_BUILDS.map((build, idx) => {
                const photoOnRight = idx % 2 === 1;

                return (
                  <div
                    key={build.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    {/* Photo column with overlapping coded notification */}
                    <div
                      className={`lg:col-span-6 relative ${
                        photoOnRight ? 'lg:order-2' : ''
                      }`}
                    >
                      <ParallaxPhoto
                        src={build.imageSrc}
                        alt={build.imageAlt}
                        width={1200}
                        height={800}
                      />

                      <FadeRise delay={0.15}>
                        <div
                          className={`mt-4 sm:mt-0 sm:absolute sm:bottom-5 ${
                            photoOnRight ? 'sm:right-5' : 'sm:left-5'
                          } sm:max-w-[300px] bg-[#0E1E3A] text-[#F2F5FA] rounded-2xl p-4 border border-white/15 shadow-lg`}
                        >
                          <div className="flex items-center justify-between gap-3 mb-1">
                            <span className="text-xs font-bold text-[#8FD3FF] truncate">
                              {build.badgeTitle}
                            </span>
                            <span className="text-[11px] text-[#F2F5FA]/65 whitespace-nowrap shrink-0">
                              {build.badgeTime}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#F2F5FA]/90 leading-snug">
                            {build.badgeMessage}
                          </p>
                        </div>
                      </FadeRise>
                    </div>

                    {/* Text column */}
                    <FadeRise
                      delay={0.08}
                      className={`lg:col-span-6 space-y-6 ${
                        photoOnRight ? 'lg:order-1' : ''
                      }`}
                    >
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#8FD3FF] text-[#0E1E3A] text-xs font-bold tracking-tight">
                        Sample build
                      </span>

                      <h3 className="text-2xl sm:text-4xl font-bold text-[#0E1E3A] leading-tight">
                        {build.title}
                      </h3>

                      <div className="space-y-5 pt-1">
                        <div className="bg-[#F2F5FA] rounded-[24px] p-5 sm:p-6">
                          <h4 className="text-sm font-bold uppercase tracking-wider text-[#0E1E3A] mb-2">
                            What you get
                          </h4>
                          <p className="text-base text-[#0E1E3A]/80 leading-relaxed">
                            {build.whatYouGet}
                          </p>
                        </div>

                        <div className="bg-[#F2F5FA] rounded-[24px] p-5 sm:p-6">
                          <h4 className="text-sm font-bold uppercase tracking-wider text-[#0E1E3A] mb-2">
                            What changes for you
                          </h4>
                          <p className="text-base text-[#0E1E3A]/80 leading-relaxed">
                            {build.whatChanges}
                          </p>
                        </div>
                      </div>
                    </FadeRise>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Proof (Calculator) */}
        <LossCalculator />

        {/* 7. How it works */}
        <HowItWorks />

        {/* 8. Founder */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F2F5FA]">
          <div className="max-w-5xl mx-auto">
            <FadeRise>
              <div className="bg-white rounded-[24px] border border-[#0E1E3A]/10 p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
                <div className="md:col-span-5">
                  <div className="aspect-[4/5] w-full max-w-[320px] mx-auto rounded-[24px] bg-[#8FD3FF] flex items-center justify-center p-10">
                    <BrandLogoMark variant="tile" className="w-32 h-32 sm:w-36 sm:h-36" />
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0E1E3A]">
                      {SITE.founderName}
                    </h2>
                    <p className="text-base font-semibold text-[#0E1E3A]/70 mt-1">
                      Founder, {SITE.businessName}
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-[#0E1E3A]/85 leading-relaxed max-w-xl">
                    We help real estate brokers in Hyderabad answer buyer WhatsApp enquiries on price and possession right away, without adding staff.
                  </p>

                  <div className="pt-2">
                    <ActionButton
                      label={`Book a free call with ${SITE.founderName}`}
                      fullWidthOnMobile
                    />
                  </div>
                </div>
              </div>
            </FadeRise>
          </div>
        </section>

        {/* 9. Free audit call */}
        <section
          id="book-call"
          className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#F2F5FA] scroll-mt-16"
        >
          <div className="max-w-5xl mx-auto">
            <FadeRise>
              <div className="rounded-[24px] bg-[#0E1E3A] text-[#F2F5FA] p-6 sm:p-10 lg:p-12 shadow-lg">
                <div className="max-w-2xl mb-10">
                  <WordReveal
                    text="Get your AI growth plan in a free 1:1 call"
                    as="h2"
                    className="text-3xl sm:text-5xl font-bold text-white leading-[1.08]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10">
                  {AUDIT_OUTCOMES.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[24px] bg-[#172E54] border border-white/10 p-6 space-y-3"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#8FD3FF] text-[#0E1E3A] flex items-center justify-center">
                        <Check className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#F2F5FA]/80 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>

                <BookingEmbed />
              </div>
            </FadeRise>
          </div>
        </section>

        {/* 10. Questions */}
        <FaqAccordion />

        {/* 11. Closing */}
        <section className="relative overflow-hidden bg-[#0E1E3A] text-[#F2F5FA]">
          <div className="absolute inset-0">
            {!closingImgFailed && (
              <img
                src="/images/place.jpg"
                alt="Wide view inside a calm modern real estate office in Hyderabad"
                width={1200}
                height={800}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setClosingImgFailed(true)}
                className="w-full h-full object-cover"
              />
            )}
            <div
              className="absolute inset-0 bg-[#0E1E3A]/82"
              aria-hidden="true"
            />
          </div>

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center space-y-8">
            <WordReveal
              text="Keep every Hyderabad buyer talking to you."
              as="h2"
              className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] mx-auto"
            />
            <div className="flex justify-center">
              <ActionButton label="Book a free audit call" size="lg" fullWidthOnMobile />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#081326] text-[#F2F5FA] border-t border-white/10 pt-10 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <BrandLockup variant="on-dark" size="md" />
          <div className="flex items-center gap-2 text-sm text-[#F2F5FA]/75">
            <MapPin className="w-4 h-4 text-[#8FD3FF] shrink-0" aria-hidden="true" />
            <span>{SITE.city}</span>
          </div>
        </div>
      </footer>

      {/* Mobile sticky bottom CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#081326]/95 backdrop-blur-md border-t border-white/15 px-4 py-2">
        <ActionButton label="Book a free audit call" size="md" className="w-full" />
      </div>
    </div>
  );
}
