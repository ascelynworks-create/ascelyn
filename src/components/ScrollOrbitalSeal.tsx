import React from 'react';

interface ScrollOrbitalSealProps {
  className?: string;
  reverse?: boolean;
  rotateDeg?: number;
  variant?: 'dual' | 'azure' | 'violet';
}

/**
 * Geometric Azure/Violet architectural ring ornament driven by GSAP `.gsap-scroll-rotate`
 * or `.gsap-scroll-rotate-reverse` as the user scrolls past any section.
 */
export const ScrollOrbitalSeal: React.FC<ScrollOrbitalSealProps> = ({
  className = 'h-48 w-48',
  reverse = false,
  rotateDeg = 220,
  variant = 'dual',
}) => {
  const primaryStroke =
    variant === 'violet' ? '#8B5CF6' : variant === 'azure' ? '#008CFF' : '#008CFF';
  const secondaryStroke =
    variant === 'azure' ? '#38BDF8' : '#8B5CF6';

  return (
    <div
      aria-hidden="true"
      data-rotate-deg={reverse ? -Math.abs(rotateDeg) : Math.abs(rotateDeg)}
      className={`pointer-events-none select-none ${
        reverse ? 'gsap-scroll-rotate-reverse' : 'gsap-scroll-rotate'
      } ${className}`}
    >
      <svg viewBox="0 0 200 200" fill="none" className="h-full w-full">
        <circle
          cx="100"
          cy="100"
          r="92"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeDasharray="6 8"
          strokeOpacity="0.55"
        />
        <circle
          cx="100"
          cy="100"
          r="72"
          stroke={secondaryStroke}
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        <polygon
          points="100,18 158,42 182,100 158,158 100,182 42,158 18,100 42,42"
          stroke={secondaryStroke}
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <rect
          x="64"
          y="64"
          width="72"
          height="72"
          transform="rotate(45 100 100)"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <circle cx="100" cy="8" r="3" fill={primaryStroke} />
        <circle cx="192" cy="100" r="3" fill={secondaryStroke} />
        <circle cx="100" cy="192" r="3" fill={primaryStroke} />
        <circle cx="8" cy="100" r="3" fill={secondaryStroke} />
      </svg>
    </div>
  );
};
