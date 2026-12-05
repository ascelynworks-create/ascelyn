import React, { useEffect, useRef, useState } from 'react';

export const CursorFollower: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const updateEnabled = () => {
      setEnabled(window.innerWidth >= 1024);
    };
    updateEnabled();
    window.addEventListener('resize', updateEnabled, { passive: true });

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isInteractive = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (ringRef.current) {
        const scale = isInteractive ? 1.45 : 1;
        ringRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isInteractive
          ? 'rgba(139, 92, 246, 0.85)'
          : 'rgba(0, 140, 255, 0.45)';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', updateEnabled);
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-cursor-follower="true"
      className="cursor-follower pointer-events-none fixed top-0 left-0 z-[90] h-9 w-9 rounded-full border border-[#008CFF]/35 transition-[border-color] duration-150 will-change-transform hidden lg:block"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    />
  );
};
