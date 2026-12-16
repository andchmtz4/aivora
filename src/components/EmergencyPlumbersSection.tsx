import React from 'react';
import { ExternalLink, Phone } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/aivoraContent';

const PLUMBER_DEMO_URL = 'https://los-angeles-plumbing-pros.pages.dev';

const PLUMBER_BENEFITS = [
  {
    number: '01',
    title: 'Complimentary demo website',
    description:
      'We design and build a free demo website for your plumbing company so you can review the layout, messaging, and polish firsthand with no upfront commitment.',
  },
  {
    number: '02',
    title: '24/7 lead capture chat',
    description:
      'Your demo includes a 24/7 chat that greets emergency visitors immediately and captures their name, phone number, and plumbing issue.',
  },
  {
    number: '03',
    title: 'Capture leads while you work',
    description:
      'While you are on an active job or handling after hours calls, urgent inquiries are recorded clearly so customers do not move on to a competitor.',
  },
];

export const EmergencyPlumbersSection: React.FC = () => {
  return (
    <section
      id="emergency-plumbers"
      aria-labelledby="emergency-plumbers-heading"
      className="border-t border-[#AAB9C1]/35 bg-[#F4F1EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
              For Emergency Plumbers
            </p>
            <h2
              id="emergency-plumbers-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
            >
              Complimentary demo websites for plumbing companies.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-lg font-medium leading-[1.65] text-[#101820]">
              See your business online before you commit.
            </p>
            <p className="mt-3 text-base leading-[1.75] text-[#526777]">
              We build a free demo website tailored to your emergency plumbing business,
              paired with a 24/7 chat that captures leads while you work. Preview exactly
              how your company can look and respond to urgent inquiries online before making
              any commitment.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {PLUMBER_BENEFITS.map((benefit) => (
            <article
              key={benefit.number}
              className="flex flex-col justify-between rounded-sm border border-[#AAB9C1]/55 bg-white p-8 aivora-transition hover:border-[#526777]"
            >
              <div>
                <span className="font-display text-xs font-semibold tabular-nums tracking-[0.06em] text-[#526777]">
                  {benefit.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#101820]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#526777] sm:text-[0.95rem]">
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-[#AAB9C1]/50 pt-10">
          <a
            href={PLUMBER_DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#101820] px-7 py-3.5 text-sm font-semibold text-[#F4F1EB] whitespace-nowrap shrink-0 aivora-transition hover:bg-[#526777] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
          >
            View the Plumber Demo
            <ExternalLink className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />
          </a>

          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-[#AAB9C1] bg-white px-6 py-3.5 text-sm font-medium text-[#101820] tabular-nums whitespace-nowrap shrink-0 aivora-transition hover:border-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
          >
            <Phone className="h-4 w-4 text-[#526777]" aria-hidden="true" />
            Call {CONTACT_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
};
