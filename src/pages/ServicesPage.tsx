import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';
import { usePageScrollAnimations } from '../hooks/usePageScrollAnimations';
import { SERVICES_DATA } from '../data/servicesData';

export const ServicesPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash]);

  usePageScrollAnimations(containerRef);

  return (
    <div ref={containerRef} className="overflow-x-hidden">
      <PageMeta
        title="Services — ASCELYN Digital Marketing Agency"
        description="Explore ASCELYN's six core digital marketing services: Social Media Marketing, SEO, Web Design & Development, Branding, Content Creation, and Digital Strategy."
      />

      {/* Services Hero */}
      <section className="relative overflow-hidden bg-[#080B12] pt-32 pb-16 lg:pt-40 lg:pb-24 text-white bg-arch-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-[130px]"
        />
        <ScrollOrbitalSeal
          className="absolute right-10 top-24 h-60 w-60 opacity-45"
          rotateDeg={250}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#A78BFA]">Our Services</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
              Integrated Capabilities Built for{' '}
              <span className="text-ascelyn-gradient">Digital Growth.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300">
              Every service operates as part of a connected brand system—combining
              creative distinction with measurable commercial execution.
            </p>
          </div>

          {/* Quick Jump Anchors */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {SERVICES_DATA.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className={`inline-flex max-w-full items-center gap-2 rounded-lg border border-white/15 bg-[#0F1326] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors hover:text-white whitespace-nowrap shrink-0 min-h-[40px] ${
                  idx % 2 === 0 ? 'hover:border-[#008CFF]' : 'hover:border-[#8B5CF6]'
                }`}
              >
                <span
                  className={`font-mono tabular-nums ${
                    idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#A78BFA]'
                  }`}
                >
                  {service.index}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Light and Dark Service Sections */}
      {SERVICES_DATA.map((service, idx) => {
        const isDark = service.theme === 'dark';
        const reverseMedia = idx % 2 === 1;
        const accentHex = idx % 2 === 0 ? '#008CFF' : '#7C3AED';
        const lightAccentText = idx % 2 === 0 ? 'text-[#7CC4FF]' : 'text-[#C4B5FD]';

        return (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 py-20 lg:py-28 ${
              isDark
                ? 'bg-[#080B12] text-white border-t border-white/10'
                : 'bg-white text-[#080B12] border-t border-slate-200'
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
                {/* Media Column */}
                <div
                  className={`relative lg:col-span-6 service-reveal ${
                    reverseMedia ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ScrollOrbitalSeal
                    className={`absolute -top-8 ${
                      reverseMedia ? '-left-8' : '-right-8'
                    } h-40 w-40 opacity-40 z-0`}
                    reverse={reverseMedia}
                    rotateDeg={210}
                    variant={idx % 2 === 0 ? 'azure' : 'violet'}
                  />
                  <div
                    className={`gsap-scroll-tilt relative z-10 h-full min-h-[240px] sm:min-h-[320px] lg:min-h-[440px] overflow-hidden rounded-2xl border ${
                      isDark
                        ? 'border-[#8B5CF6]/25 bg-[#0F1326]'
                        : 'border-slate-200 bg-[#F2F5F8]'
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="gsap-parallax h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-center service-reveal ${
                    reverseMedia ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      data-rotate-deg={idx % 2 === 0 ? '180' : '-180'}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                        idx % 2 === 0 ? 'gsap-scroll-rotate' : 'gsap-scroll-rotate-reverse'
                      } ${
                        isDark
                          ? 'bg-[#0F1326] border border-white/10'
                          : 'bg-[#F2F5F8] border border-slate-200'
                      }`}
                      style={{ color: isDark ? (idx % 2 === 0 ? '#7CC4FF' : '#C4B5FD') : accentHex }}
                    >
                      <ServiceIcon iconKey={service.iconKey} className="h-5 w-5" />
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isDark ? lightAccentText : idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#7C3AED]'
                      }`}
                    >
                      Service {service.index}
                    </span>
                  </div>

                  <h2
                    className={`mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#080B12]'
                    }`}
                  >
                    {service.title}
                  </h2>

                  <p
                    className={`mt-4 text-base leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>

                  {/* What's Included */}
                  <div className="mt-7">
                    <h3
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      What This Service Includes
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-sm ${
                            isDark ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDark ? lightAccentText : idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#7C3AED]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Business Importance */}
                  <div
                    className={`mt-7 rounded-xl border p-5 ${
                      isDark
                        ? 'border-[#8B5CF6]/25 bg-[#0F1326] text-slate-300'
                        : 'border-slate-200 bg-[#F2F5F8] text-slate-700'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isDark ? lightAccentText : idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#7C3AED]'
                      }`}
                    >
                      Why It Matters for Businesses
                    </p>
                    <p className="mt-2 text-sm leading-relaxed">
                      {service.importance}
                    </p>
                  </div>

                  <div className="mt-8">
                    <MagneticButton
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="w-full sm:w-auto rounded-lg bg-ascelyn-gradient px-5 sm:px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)] transition-all"
                    >
                      <span className="truncate">Enquire About {service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
