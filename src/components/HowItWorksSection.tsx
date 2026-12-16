import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/aivoraContent';

export const HowItWorksSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-[#AAB9C1]/35 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
              How It Works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
            >
              A disciplined three-stage path to dependable deployment.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-[1.7] text-[#526777]">
              We structure every engagement around your actual operations, moving methodically
              from workflow discovery to tailored architecture and live production reliability.
            </p>
          </div>
        </div>

        {/* Connected-node architectural connector on desktop */}
        <div
          aria-hidden="true"
          className="mt-16 hidden md:grid md:grid-cols-3 md:items-center"
        >
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <div key={step.number} className="relative flex items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold tabular-nums aivora-transition ${
                    isActive
                      ? 'border-[#101820] bg-[#101820] text-[#F4F1EB]'
                      : 'border-[#AAB9C1] bg-[#F4F1EB] text-[#526777]'
                  }`}
                >
                  {step.number}
                </div>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="h-px flex-1 bg-gradient-to-r from-[#526777]/60 to-[#AAB9C1]/50" />
                )}
              </div>
            );
          })}
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:mt-8 md:grid-cols-3 lg:gap-8">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={step.number}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex h-full w-full flex-col justify-between rounded-sm border p-8 text-left aivora-transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer ${
                    isActive
                      ? 'border-[#101820] bg-[#F4F1EB]/75'
                      : 'border-[#AAB9C1]/50 bg-white hover:border-[#526777]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-xs font-medium text-[#526777]">
                      <span className="font-display font-semibold tabular-nums text-[#101820]">
                        {step.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{step.subtitle}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#101820]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.75] text-[#526777] sm:text-[0.95rem]">
                      {step.description}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-2 border-t border-[#AAB9C1]/40 pt-5 text-xs font-medium text-[#101820]/85">
                    {step.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[#526777]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
