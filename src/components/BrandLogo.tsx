import React from 'react';

interface BrandLogoProps {
  variant?: 'dark-bg' | 'light-bg';
  size?: 'nav' | 'footer' | 'preloader';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  nav: 'h-9 sm:h-11 md:h-12 w-auto',
  footer: 'h-16 sm:h-20 md:h-24 w-auto',
  preloader: 'h-28 sm:h-36 md:h-40 w-auto',
};

/**
 * Official ASCELYN Transparent Brand Logo
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'nav',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/ascelyn-logo-transparent.png"
        alt="ASCELYN"
        className={`${SIZE_CLASSES[size]} object-contain`}
      />
    </span>
  );
};
