import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SOLUTIONS, SolutionOption } from '../data/aivoraContent';

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionOption) => void;
}

const SolutionGlyph: React.FC<{ number: string }> = ({ number }) => {
  switch (number) {
    case '01':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="#526777" strokeWidth="1.2" />
          <circle cx="14" cy="14" r="4.5" stroke="#AAB9C1" strokeWidth="1.2" />
          <circle cx="21.5" cy="6.5" r="1.75" fill="#AAB9C1" />
        </svg>
      );
    case '02':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M5 20L12.5 12.5L17 16.5L23 8" stroke="#AAB9C1" strokeWidth="1.3" />
          <path d="M18.5 8H23V12.5" stroke="#526777" strokeWidth="1.3" />
          <circle cx="12.5" cy="12.5" r="2" fill="#526777" />
        </svg>
      );
    case '03':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M6 14H8.5M11.5 9V19M14.5 6V22M17.5 10V18M20.5 14H22" stroke="#AAB9C1" strokeWidth="1.3" />
          <circle cx="14.5" cy="6" r="1.5" fill="#526777" />
        </svg>
      );
    default:
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="9" height="9" stroke="#AAB9C1" strokeWidth="1.2" />
          <rect x="14.5" y="14.5" width="9" height="9" stroke="#526777" strokeWidth="1.2" />
          <path d="M13.5 9H19V14.5" stroke="#AAB9C1" strokeWidth="1.2" />
        </svg>
      );
  }
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectSolution }) => {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="bg-[#101820] py-24 text-[#F4F1EB] sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#AAB9C1]">
              Solutions
            </p>
            <h2
              id="solutions-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F4F1EB] text-balance"
            >
              Intelligent agents built for measurable operational clarity.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.7] text-[#AAB9C1]">
              Four focused systems engineered to handle routine communication, revenue
              follow-up, voice coordination, and internal processes with precision.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.number}
              className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#526777]/45 bg-white/[0.025] p-8 sm:p-10 aivora-transition hover:-translate-y-0.5 hover:border-[#AAB9C1]/80 hover:bg-white/[0.05]"
            >
              {/* Subtle metallic silver edge highlight on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#AAB9C1]/70 to-transparent opacity-0 aivora-transition group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#526777]/35 pb-6">
                  <div className="flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#AAB9C1]">
                    <span className="font-display text-sm font-semibold tabular-nums text-[#F4F1EB]">
                      {solution.number}
                    </span>
                    <span aria-hidden="true" className="text-[#526777]">·</span>
                    <span>{solution.category}</span>
                  </div>
                  <SolutionGlyph number={solution.number} />
                </div>

                <h3 className="mt-7 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F1EB]">
                  {solution.title}
                </h3>

                <p className="mt-3 text-base font-medium leading-[1.6] text-[#F4F1EB]/90">
                  {solution.summary}
                </p>

                <p className="mt-3 text-sm leading-[1.75] text-[#AAB9C1]">
                  {solution.detail}
                </p>
              </div>

              <div className="mt-8 border-t border-[#526777]/25 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectSolution(solution.title)}
                  className="inline-flex min-h-[42px] items-center gap-2 text-sm font-medium text-[#F4F1EB] aivora-transition hover:text-[#AAB9C1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AAB9C1] cursor-pointer"
                >
                  Discuss {solution.title}
                  <ArrowUpRight
                    className="h-4 w-4 text-[#AAB9C1] aivora-transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
