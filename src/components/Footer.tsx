import React from 'react';
import { Mail, Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  NAV_ITEMS,
} from '../data/aivoraContent';
import { AivoraLogo } from './AivoraLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#526777]/35 bg-[#101820] pt-14 pb-24 text-[#F4F1EB] sm:py-16">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <a
              href="#home"
              aria-label="Azurpath Digital home"
              className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AAB9C1]"
            >
              <AivoraLogo variant="footer" />
            </a>
            <p className="mt-3 text-sm font-medium text-[#AAB9C1]">
              Intelligence that moves business.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-14">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[#AAB9C1] whitespace-nowrap aivora-transition hover:text-[#F4F1EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AAB9C1]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div>
              <a
                href={CONTACT_PHONE_HREF}
                className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-[#F4F1EB] whitespace-nowrap aivora-transition hover:text-[#AAB9C1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#AAB9C1]"
              >
                <Phone className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}</a><a href="mailto:andrea@azurpathdigital.com" className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#F4F1EB] whitespace-nowrap"><Mail className="h-4 w-4 text-[#AAB9C1]" aria-hidden="true" />andrea@azurpathdigital.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#526777]/30 pt-6">
          <p className="text-xs text-[#AAB9C1]/85">
            © {new Date().getFullYear()} Azurpath Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
