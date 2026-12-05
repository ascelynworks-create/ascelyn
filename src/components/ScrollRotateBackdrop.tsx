import React from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';

/**
 * Whole-page scroll-driven rotating architectural prism & orbital backdrop.
 * GPU-composited transform-only animation that continuously rotates as the user
 * scrolls up or down across any route.
 */
export const ScrollRotateBackdrop: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    mass: 0.55,
  });

  // Primary large orbital dial rotates +360deg over full page scroll
  const primaryRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  // Inner prism ring counter-rotates -540deg for kinetic depth
  const counterRotate = useTransform(smoothProgress, [0, 1], [0, -540]);
  // Secondary lower-left compass rotates +270deg
  const secondaryRotate = useTransform(smoothProgress, [0, 1], [0, 270]);
  // Subtle vertical drift for spatial depth
  const verticalDrift = useTransform(smoothProgress, [0, 1], ['-4%', '6%']);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
    >
      {/* Top-Right / Center-Right Primary Orbital Prism */}
      <motion.div
        style={{
          rotate: primaryRotate,
          y: verticalDrift,
          willChange: 'transform',
        }}
        className="absolute -right-28 top-[16%] h-[300px] w-[300px] sm:-right-36 sm:top-[14%] sm:h-[580px] sm:w-[580px] lg:-right-28 lg:h-[760px] lg:w-[760px] opacity-25 sm:opacity-35"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="scroll_orbit_grad_1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#008CFF" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Outer precision degree ring */}
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="url(#scroll_orbit_grad_1)"
            strokeWidth="1"
            strokeDasharray="6 10"
            strokeOpacity="0.65"
          />

          {/* Secondary solid arc ring */}
          <circle
            cx="200"
            cy="200"
            r="158"
            stroke="#008CFF"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />

          {/* Octagonal faceted wireframe */}
          <polygon
            points="200,26 323,77 374,200 323,323 200,374 77,323 26,200 77,77"
            stroke="#8B5CF6"
            strokeWidth="1"
            strokeOpacity="0.55"
          />

          {/* Cardinal tick lines */}
          <line x1="200" y1="4" x2="200" y2="26" stroke="#008CFF" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="200" y1="374" x2="200" y2="396" stroke="#8B5CF6" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="4" y1="200" x2="26" y2="200" stroke="#008CFF" strokeWidth="1.5" strokeOpacity="0.8" />
          <line x1="374" y1="200" x2="396" y2="200" stroke="#8B5CF6" strokeWidth="1.5" strokeOpacity="0.8" />

          {/* Vertex nodes */}
          <circle cx="200" cy="42" r="3.5" fill="#008CFF" />
          <circle cx="358" cy="200" r="3.5" fill="#8B5CF6" />
          <circle cx="200" cy="358" r="3.5" fill="#008CFF" />
          <circle cx="42" cy="200" r="3.5" fill="#8B5CF6" />
        </svg>
      </motion.div>

      {/* Counter-Rotating Inner Faceted Diamond Ring (nested alignment on right) */}
      <motion.div
        style={{
          rotate: counterRotate,
          y: verticalDrift,
          willChange: 'transform',
        }}
        className="absolute -right-14 top-[25%] h-[180px] w-[180px] sm:-right-12 sm:top-[26%] sm:h-[340px] sm:w-[340px] lg:right-2 lg:h-[440px] lg:w-[440px] opacity-20 sm:opacity-30"
      >
        <svg viewBox="0 0 300 300" fill="none" className="h-full w-full">
          <rect
            x="55"
            y="55"
            width="190"
            height="190"
            rx="4"
            stroke="#8B5CF6"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <rect
            x="55"
            y="55"
            width="190"
            height="190"
            rx="4"
            transform="rotate(45 150 150)"
            stroke="#008CFF"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <circle
            cx="150"
            cy="150"
            r="68"
            stroke="#7C3AED"
            strokeWidth="1"
            strokeDasharray="3 6"
            strokeOpacity="0.7"
          />
        </svg>
      </motion.div>

      {/* Bottom-Left Secondary Architectural Compass */}
      <motion.div
        style={{
          rotate: secondaryRotate,
          willChange: 'transform',
        }}
        className="absolute -bottom-24 -left-24 h-[220px] w-[220px] sm:-bottom-36 sm:-left-36 sm:h-[420px] sm:w-[420px] opacity-20 sm:opacity-30"
      >
        <svg viewBox="0 0 320 320" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="scroll_orbit_grad_2" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#008CFF" />
            </linearGradient>
          </defs>
          <circle
            cx="160"
            cy="160"
            r="146"
            stroke="url(#scroll_orbit_grad_2)"
            strokeWidth="1"
            strokeDasharray="8 8"
            strokeOpacity="0.7"
          />
          <polygon
            points="160,32 271,96 271,224 160,288 49,224 49,96"
            stroke="#008CFF"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <circle cx="160" cy="14" r="3" fill="#8B5CF6" />
          <circle cx="160" cy="306" r="3" fill="#008CFF" />
        </svg>
      </motion.div>
    </div>
  );
};
