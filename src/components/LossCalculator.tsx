import React, { useState } from 'react';
import { ActionButton, CountUpCurrency, FadeRise, WordReveal } from './MotionPrimitives';

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const LossCalculator: React.FC = () => {
  const [enquiries, setEnquiries] = useState(100);
  const [missRate, setMissRate] = useState(20);
  const [valuePerBuyer, setValuePerBuyer] = useState(10000);

  const monthlyLoss = Math.round(enquiries * (missRate / 100) * valuePerBuyer);
  const yearlyLoss = monthlyLoss * 12;

  const enquiriesPct = ((enquiries - 20) / (400 - 20)) * 100;
  const missRatePct = ((missRate - 5) / (60 - 5)) * 100;
  const valuePct = ((valuePerBuyer - 5000) / (100000 - 5000)) * 100;

  return (
    <section id="estimate" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F2F5FA]">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <WordReveal
            text="What missed buyer enquiries cost you"
            as="h2"
            className="text-3xl sm:text-5xl font-bold text-[#0E1E3A] leading-[1.08]"
          />
        </div>

        <FadeRise>
          <div className="bg-white rounded-[24px] border border-[#0E1E3A]/10 p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Sliders column */}
              <div className="lg:col-span-7 space-y-7">
                <p className="text-sm font-bold uppercase tracking-wider text-[#0E1E3A]/70">
                  Your numbers
                </p>

                {/* Slider 1 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="slider-enquiries"
                      className="text-sm sm:text-base font-semibold text-[#0E1E3A]"
                    >
                      Buyers who message you a month
                    </label>
                    <span className="text-lg sm:text-xl font-bold text-[#0E1E3A] tabular-nums shrink-0">
                      {enquiries}
                    </span>
                  </div>
                  <input
                    id="slider-enquiries"
                    type="range"
                    min={20}
                    max={400}
                    step={10}
                    value={enquiries}
                    onChange={(e) => setEnquiries(Number(e.target.value))}
                    className="broker-slider"
                    style={{
                      background: `linear-gradient(to right, #0E1E3A 0%, #0E1E3A ${enquiriesPct}%, #E2E8F0 ${enquiriesPct}%, #E2E8F0 100%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-[#0E1E3A]/60 mt-1.5 tabular-nums">
                    <span>20</span>
                    <span>400</span>
                  </div>
                </div>

                {/* Slider 2 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="slider-miss"
                      className="text-sm sm:text-base font-semibold text-[#0E1E3A]"
                    >
                      Share who move on before you reply
                    </label>
                    <span className="text-lg sm:text-xl font-bold text-[#0E1E3A] tabular-nums shrink-0">
                      {missRate}%
                    </span>
                  </div>
                  <input
                    id="slider-miss"
                    type="range"
                    min={5}
                    max={60}
                    step={5}
                    value={missRate}
                    onChange={(e) => setMissRate(Number(e.target.value))}
                    className="broker-slider"
                    style={{
                      background: `linear-gradient(to right, #0E1E3A 0%, #0E1E3A ${missRatePct}%, #E2E8F0 ${missRatePct}%, #E2E8F0 100%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-[#0E1E3A]/60 mt-1.5 tabular-nums">
                    <span>5%</span>
                    <span>60%</span>
                  </div>
                </div>

                {/* Slider 3 */}
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <label
                      htmlFor="slider-value"
                      className="text-sm sm:text-base font-semibold text-[#0E1E3A]"
                    >
                      Average value per lost buyer
                    </label>
                    <span className="text-lg sm:text-xl font-bold text-[#0E1E3A] tabular-nums shrink-0">
                      {formatINR(valuePerBuyer)}
                    </span>
                  </div>
                  <input
                    id="slider-value"
                    type="range"
                    min={5000}
                    max={100000}
                    step={5000}
                    value={valuePerBuyer}
                    onChange={(e) => setValuePerBuyer(Number(e.target.value))}
                    className="broker-slider"
                    style={{
                      background: `linear-gradient(to right, #0E1E3A 0%, #0E1E3A ${valuePct}%, #E2E8F0 ${valuePct}%, #E2E8F0 100%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-[#0E1E3A]/60 mt-1.5 tabular-nums">
                    <span>{formatINR(5000)}</span>
                    <span>{formatINR(100000)}</span>
                  </div>
                </div>
              </div>

              {/* Results column */}
              <div className="lg:col-span-5 bg-[#0E1E3A] text-[#F2F5FA] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-[#F2F5FA]/75 mb-1">
                      Estimated missed each month
                    </p>
                    <p className="font-[var(--font-display)] font-bold text-3xl sm:text-4xl text-white tracking-tight">
                      <CountUpCurrency value={monthlyLoss} />
                    </p>
                  </div>

                  <div className="h-px bg-white/15" />

                  <div>
                    <p className="text-sm text-[#F2F5FA]/75 mb-1">
                      Estimated missed each year
                    </p>
                    <p className="font-[var(--font-display)] font-bold text-3xl sm:text-5xl text-[#8FD3FF] tracking-tight">
                      <CountUpCurrency value={yearlyLoss} />
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <p className="text-sm text-[#F2F5FA]/80 leading-relaxed">
                    Your estimate. We go through it on the free audit call.
                  </p>
                  <ActionButton label="Book a free audit call" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </FadeRise>
      </div>
    </section>
  );
};
