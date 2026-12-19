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
    ? 'h-16 sm:h-[68px] w-auto'
    : 'h-12 sm:h-14 w-auto';

  return (
    <img
      src={src}
      alt=""
      width={603}
      height={366}
      decoding="async"
      className={`block select-none object-contain shrink-0 ${sizeClasses} ${className}`}
    />
  );
};
