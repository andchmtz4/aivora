import React from 'react';

const PILLARS = [
  {
    label: '01 · Clarity',
    title: 'Practical over experimental',
    text: 'Every agent is scoped around a measurable operational need, never novelty.',
  },
  {
    label: '02 · Integration',
    title: 'Built into your stack',
    text: 'Designed to connect cleanly with your existing CRM, helpdesk, and calendars.',
  },
  {
    label: '03 · Control',
    title: 'Human-centered oversight',
    text: 'Transparent boundaries and reliable escalation paths keep your team in command.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#F4F1EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
              Introduction
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
            >
              Practical, human-centered automation engineered for daily trust.
            </h2>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <p className="text-lg leading-[1.7] text-[#101820] sm:text-[1.15rem]">
              Aivora builds intelligent AI agents for businesses that value speed, precision,
              and composure. Rather than chasing hype or bolting on disconnected tools, we
              design unified systems that remove repetitive friction across customer support,
              sales, voice, and operations.
            </p>
            <p className="text-base leading-[1.75] text-[#526777]">
              Technology works best when it operates quietly in the background. It answers
              routine requests promptly, organizes pipeline context, and escalates nuanced
              decisions to the people who know your customers best.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#AAB9C1]/55 pt-10 md:grid-cols-3 lg:gap-12">
          {PILLARS.map((pillar) => (
            <div key={pillar.title}>
              <p className="text-xs font-semibold tabular-nums tracking-[0.05em] text-[#526777]">
                {pillar.label}
              </p>
              <h3 className="mt-2.5 font-display text-lg font-semibold tracking-[-0.015em] text-[#101820]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.7] text-[#526777]">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
