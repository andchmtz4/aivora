import React, { useState } from 'react';
import { WHY_AIVORA_POINTS } from '../data/aivoraContent';

export const WhyAivoraSection: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-labelledby="why-avorine-heading"
      className="border-t border-[#AAB9C1]/35 bg-[#F4F1EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
                Why Azurpath Digital
              </p>
              <h2
                id="why-avorine-heading"
                className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
              >
                Engineered for reliability, efficiency, and lasting trust.
              </h2>
              <p className="mt-5 text-base leading-[1.7] text-[#526777]">
                Strong automation should feel calm and predictable. We measure success by how
                dependably each system supports your staff and serves your customers day
                after day.
              </p>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#AAB9C1]/55 bg-white/50">
              {!imageError ? (
                <img
                  src="/src/assets/images/aivora_system_nodes_1797391129481.jpg"
                  alt="Abstract precision geometric prisms and brushed silver spheres connected by fine steel filaments on warm ivory limestone"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center bg-[#F4F1EB] p-8"
                >
                  <svg width="160" height="120" viewBox="0 0 160 120" fill="none">
                    <line x1="25" y1="85" x2="80" y2="28" stroke="#526777" strokeWidth="1" />
                    <line x1="80" y1="28" x2="135" y2="75" stroke="#526777" strokeWidth="1" />
                    <line x1="25" y1="85" x2="135" y2="75" stroke="#AAB9C1" strokeWidth="1" />
                    <circle cx="80" cy="28" r="7" fill="#AAB9C1" />
                    <circle cx="25" cy="85" r="5" fill="#101820" />
                    <circle cx="135" cy="75" r="5" fill="#526777" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <ul className="divide-y divide-[#AAB9C1]/55 border-t border-b border-[#AAB9C1]/55">
              {WHY_AIVORA_POINTS.map((point, index) => (
                <li
                  key={point.title}
                  className="group py-7 aivora-transition"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-5">
                      <span className="mr-3 font-display text-xs font-semibold tabular-nums text-[#526777]">
                        0{index + 1}
                      </span>
                      <h3 className="inline font-display text-lg font-semibold tracking-[-0.015em] text-[#101820]">
                        {point.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-[1.75] text-[#526777] sm:col-span-7 sm:text-[0.95rem]">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
