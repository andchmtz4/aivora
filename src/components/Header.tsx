import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/aivoraContent';
import { AivoraLogo } from './AivoraLogo';

interface HeaderProps {
  onBookConsultation: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBookConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onBookConsultation();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4F1EB]/92 backdrop-blur-md border-b border-[#AAB9C1]/40">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#101820] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[84px] max-w-[1240px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Final Azurpath Digital logo */}
        <a
          href="#home"
          aria-label="Azurpath Digital home"
          className="rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
        >
          <AivoraLogo variant="nav" />
        </a>

        {/* Zone 2: Minimal navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium text-[#526777]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="aivora-transition relative py-1.5 whitespace-nowrap shrink-0 hover:text-[#101820] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#101820] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Refined consultation CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden md:inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#101820] px-6 py-2.5 text-sm font-medium tracking-[-0.01em] text-[#F4F1EB] whitespace-nowrap shrink-0 aivora-transition hover:bg-[#526777] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#AAB9C1]/60 bg-white/70 text-[#101820] aivora-transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#AAB9C1]/35 bg-[#F4F1EB] px-6 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center border-b border-[#AAB9C1]/25 text-base font-medium text-[#101820] aivora-transition hover:text-[#526777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleCtaClick}
              className="flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#101820] px-5 py-3 text-sm font-medium text-[#F4F1EB] aivora-transition hover:bg-[#526777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
