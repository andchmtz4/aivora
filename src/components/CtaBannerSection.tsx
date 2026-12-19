import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../data/aivoraContent';

interface CtaBannerSectionProps {
  onBookConsultation: () => void;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ onBookConsultation }) => {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#101820] py-24 text-[#F4F1EB] sm:py-28"
    >
      {/* Subtle geometric orbital arcs echoing the Azurpath Digital symbol */}
      <svg
        viewBox="0 0 1200 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="980"
          cy="180"
          rx="360"
          ry="130"
          transform="rotate(-14 980 180)"
          stroke="#526777"
          strokeWidth="1"
        />
        <ellipse
          cx="980"
          cy="180"
          rx="250"
          ry="85"
          transform="rotate(18 980 180)"
          stroke="#AAB9C1"
          strokeWidth="0.6"
        />
        <circle cx="715" cy="112" r="3" fill="#AAB9C1" />
      </svg>

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#AAB9C1]">
              Next Step
            </p>
            <h2
              id="cta-heading"
              className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F1EB] text-balance"
            >
              Ready to move your business forward?
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.75] text-[#AAB9C1]">
              Schedule a consultation to review your workflows, or call us directly to discuss
              where practical AI agents can support your operations.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#F4F1EB] px-7 py-3.5 text-sm font-semibold text-[#101820] whitespace-nowrap shrink-0 aivora-transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1] cursor-pointer"
              >
                Book a Consultation
                <ArrowRight
                  className="h-4 w-4 aivora-transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-sm border border-[#526777] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F4F1EB] tabular-nums whitespace-nowrap shrink-0 aivora-transition hover:border-[#AAB9C1] hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1]"
              >
                <Phone className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
