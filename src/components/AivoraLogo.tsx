import React from 'react';

interface AivoraLogoProps {
  variant?: 'nav' | 'footer';
  className?: string;
}

export const AivoraLogo: React.FC<AivoraLogoProps> = ({
  variant = 'nav',
  className = '',
}) => {
  const isFooter = variant === 'footer';
  const src = isFooter
    ? '/assets/avorine-logo-footer.png'
    : '/assets/avorine-logo-nav.png';
  const sizeClasses = isFooter
    ? 'h-16 w-[105px] sm:h-[68px] sm:w-[112px]'
    : 'h-12 w-[79px] sm:h-14 sm:w-[92px]';
  const wordmarkClasses = isFooter
    ? 'text-[11px] text-[#F4F1EB]'
    : 'text-[8px] text-[#0B1F3A] sm:text-[10px]';

  return (
    <span
      role="img"
      aria-label="Azurpath Digital"
      className={`block shrink-0 select-none ${sizeClasses} ${className}`}
    >
      <span className="block h-[70%] w-full overflow-hidden" aria-hidden="true">
        <img
          src={src}
          alt=""
          width={603}
          height={366}
          decoding="async"
          className="block h-auto w-full"
        />
      </span>
      <span
        aria-hidden="true"
        className={`flex h-[30%] items-start justify-center whitespace-nowrap pt-[2px] text-center font-light lowercase leading-none tracking-[0.06em] ${wordmarkClasses}`}
      >
        azurpath digital
      </span>
    </span>
  );
};
