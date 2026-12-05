import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies unified whole-page scroll-driven rotation and rotational reveal
 * animations inside any page container using GSAP ScrollTrigger.
 *
 * Classes supported:
 * - `.gsap-reveal` / `.about-reveal` / `.service-reveal`: Smooth vertical + subtle tilt settle
 * - `.gsap-scroll-rotate`: Continuous clockwise scroll-scrubbed rotation (180deg–360deg)
 * - `.gsap-scroll-rotate-reverse`: Continuous counter-clockwise scroll-scrubbed rotation
 * - `.gsap-scroll-tilt`: Subtle scroll-scrubbed frame tilt (-3deg to +3deg)
 * - `.gsap-parallax`: Subtle vertical parallax offset on media
 */
export function usePageScrollAnimations(
  containerRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Subtle rotational entrance reveal for content blocks and cards
      gsap.utils
        .toArray<HTMLElement>('.gsap-reveal, .about-reveal, .service-reveal')
        .forEach((el, idx) => {
          const startTilt = idx % 2 === 0 ? -1.8 : 1.8;
          gsap.fromTo(
            el,
            { y: 28, opacity: 0, rotate: startTilt, scale: 0.985 },
            {
              y: 0,
              opacity: 1,
              rotate: 0,
              scale: 1,
              duration: 0.78,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

      // 2. Continuous clockwise scroll-scrubbed rotation
      gsap.utils.toArray<HTMLElement>('.gsap-scroll-rotate').forEach((el) => {
        const degAttr = Number(el.dataset.rotateDeg || '180');
        gsap.fromTo(
          el,
          { rotate: 0 },
          {
            rotate: degAttr,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      // 3. Continuous counter-clockwise scroll-scrubbed rotation
      gsap.utils.toArray<HTMLElement>('.gsap-scroll-rotate-reverse').forEach((el) => {
        const degAttr = Number(el.dataset.rotateDeg || '-180');
        gsap.fromTo(
          el,
          { rotate: 0 },
          {
            rotate: degAttr,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      // 4. Subtle scroll-scrubbed rotational tilt for media/showcase containers
      gsap.utils.toArray<HTMLElement>('.gsap-scroll-tilt').forEach((el, idx) => {
        const fromTilt = idx % 2 === 0 ? -2.4 : 2.4;
        const toTilt = idx % 2 === 0 ? 2.4 : -2.4;
        gsap.fromTo(
          el,
          { rotate: fromTilt },
          {
            rotate: toTilt,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      // 5. Media vertical parallax
      gsap.utils.toArray<HTMLElement>('.gsap-parallax').forEach((el) => {
        gsap.to(el, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, containerRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 280);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
