import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface HeroSectionProps {
  onBookConsultation: () => void;
}

const LIVE_DEMO_URL = 'https://los-angeles-plumbing-pros.pages.dev';

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookConsultation }) => {
  const [imageError, setImageError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#101820] pt-16 pb-20 text-[#F4F1EB] sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle architectural ambient radiance strictly within brand Steel Blue / Soft Silver */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 75% 50%, rgba(82, 103, 119, 0.2) 0%, rgba(16, 24, 32, 0) 72%)',
        }}
      />

      <div className="relative mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Composition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.08em] text-[#AAB9C1]">
              Intelligent AI Systems · Customer, Sales, Voice &amp; Operations
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.75rem,5vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#F4F1EB] text-balance"
            >
              Make intelligence work for you.
            </h1>

            <p className="mt-7 max-w-[50ch] text-base leading-[1.75] text-[#AAB9C1] sm:text-[1.1rem]">
              Azurpath Digital designs practical AI systems for plumbing companies, helping teams
              respond faster to emergency inquiries, capture more leads, serve customers
              better, and remove repetitive work. Every system is built for clarity,
              reliability, and human oversight.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#F4F1EB] px-6 py-3.5 text-sm font-semibold text-[#101820] whitespace-nowrap shrink-0 aivora-transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1] cursor-pointer"
              >
                Book a Consultation
                <ArrowRight
                  className="h-4 w-4 aivora-transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={LIVE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#AAB9C1]/75 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F4F1EB] whitespace-nowrap shrink-0 aivora-transition hover:border-[#F4F1EB] hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1]"
              >
                View Live Demo
                <ExternalLink className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                className="inline-flex min-h-[50px] items-center justify-center rounded-sm border border-[#526777]/70 px-5 py-3.5 text-sm font-medium text-[#AAB9C1] whitespace-nowrap shrink-0 aivora-transition hover:border-[#AAB9C1] hover:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AAB9C1]"
              >
                Explore Solutions
              </a>
            </div>

            <div className="mt-12 border-t border-[#526777]/35 pt-6">
              <p className="text-xs font-medium tracking-[0.04em] text-[#AAB9C1]/85">
                AI Customer Support · AI Sales Automation · AI Voice Agents · Process Automation
              </p>
            </div>
          </div>

          {/* Right Centered Metallic Azurpath Digital A Mark with Fine Orbiting Rings & Silver Spheres */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto flex aspect-[4/3] w-full max-w-[580px] items-center justify-center overflow-hidden rounded-sm border border-[#526777]/45 bg-[#101820] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] lg:max-w-none">
              {/* Subtle centered radial highlight behind the metallic A mark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(170, 185, 193, 0.14) 0%, rgba(82, 103, 119, 0.08) 38%, rgba(16, 24, 32, 0) 72%)',
                }}
              />

              {/* Fine orbital rings and silver spheres orbiting around the centered A */}
              <svg
                viewBox="0 0 600 450"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <radialGradient id="heroSilverSphere" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#AAB9C1" />
                    <stop offset="100%" stopColor="#526777" />
                  </radialGradient>
                </defs>

                {/* Primary outer tilted ellipse orbit */}
                <g transform="rotate(-17 300 225)">
                  <path
                    id="aivora-orbit-1"
                    d="M 48 225 A 252 118 0 1 0 552 225 A 252 118 0 1 0 48 225 Z"
                    stroke="#AAB9C1"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  {prefersReducedMotion ? (
                    <>
                      <circle cx="96" cy="155" r="5" fill="url(#heroSilverSphere)" />
                      <circle cx="516" cy="285" r="4" fill="url(#heroSilverSphere)" />
                    </>
                  ) : (
                    <>
                      <circle r="5" fill="url(#heroSilverSphere)">
                        <animateMotion dur="28s" repeatCount="indefinite" begin="-4s">
                          <mpath href="#aivora-orbit-1" />
                        </animateMotion>
                      </circle>
                      <circle r="4" fill="url(#heroSilverSphere)">
                        <animateMotion dur="28s" repeatCount="indefinite" begin="-18s">
                          <mpath href="#aivora-orbit-1" />
                        </animateMotion>
                      </circle>
                    </>
                  )}
                </g>

                {/* Secondary cross-tilted ellipse orbit */}
                <g transform="rotate(14 300 225)">
                  <path
                    id="aivora-orbit-2"
                    d="M 78 225 A 222 96 0 1 0 522 225 A 222 96 0 1 0 78 225 Z"
                    stroke="#526777"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  {prefersReducedMotion ? (
                    <>
                      <circle cx="482" cy="166" r="4.5" fill="url(#heroSilverSphere)" />
                      <circle cx="122" cy="288" r="3.5" fill="url(#heroSilverSphere)" />
                    </>
                  ) : (
                    <>
                      <circle r="4.5" fill="url(#heroSilverSphere)">
                        <animateMotion dur="34s" repeatCount="indefinite" begin="-9s">
                          <mpath href="#aivora-orbit-2" />
                        </animateMotion>
                      </circle>
                      <circle r="3.5" fill="url(#heroSilverSphere)">
                        <animateMotion dur="34s" repeatCount="indefinite" begin="-25s">
                          <mpath href="#aivora-orbit-2" />
                        </animateMotion>
                      </circle>
                    </>
                  )}
                </g>
              </svg>

              {/* Centered light metallic/silver A mark cropped directly from the final Azurpath Digital logo */}
              {!imageError ? (
                <img
                  src="/assets/aivora-mark-hero.png"
                  alt="Light metallic silver Azurpath Digital A emblem centered within fine orbiting silver rings and spheres on a deep graphite background"
                  width={351}
                  height={266}
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="relative z-10 w-[48%] max-w-[250px] h-auto select-none object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.55)]"
                />
              ) : (
                <span className="relative z-10 font-display text-6xl font-semibold text-[#AAB9C1]">
                  A
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
