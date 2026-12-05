import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Target,
  Layers,
  Cpu,
  TrendingUp,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroCanvas3D } from '../components/HeroCanvas3D';
import { MagneticButton } from '../components/MagneticButton';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';
import { usePageScrollAnimations } from '../hooks/usePageScrollAnimations';
import { AGENCY_IMAGES } from '../data/assets';
import { SERVICES_DATA } from '../data/servicesData';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { STATS_DATA } from '../data/statsData';

const WHY_ASCELYN_PILLARS = [
  {
    index: '01',
    title: 'Creative-First Approach',
    description:
      'We lead with unmistakable visual identity and editorial storytelling so your brand commands attention before a single word is read.',
    icon: Sparkles,
  },
  {
    index: '02',
    title: 'Strategic Thinking',
    description:
      'Every campaign, page layout, and content calendar maps directly to audience psychology and commercial positioning.',
    icon: Target,
  },
  {
    index: '03',
    title: 'Consistent Brand Identity',
    description:
      'Unified typography, color discipline, and messaging across web, search, print, and social channels build lasting recognition.',
    icon: Layers,
  },
  {
    index: '04',
    title: 'Modern Technology',
    description:
      'High-speed web engineering, interactive 3D and motion systems, clean analytics, and structured SEO architecture.',
    icon: Cpu,
  },
  {
    index: '05',
    title: 'Result-Oriented Digital Solutions',
    description:
      'Designed around real lead capture, search visibility, and compounding brand equity—not vanity metrics.',
    icon: TrendingUp,
  },
];

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome);

  usePageScrollAnimations(pageRef);

  return (
    <div ref={pageRef} className="overflow-x-hidden">
      <PageMeta
        title="ASCELYN — Digital Marketing Agency & Creative Brand Studio"
        description="We turn ideas into digital impact. ASCELYN builds distinctive brands through creative strategy, web design, branding, SEO, and digital marketing."
      />

      {/* B. HERO SECTION */}
      <section className="relative flex min-h-[90svh] sm:min-h-screen items-center bg-[#080B12] pt-24 pb-16 sm:pt-28 sm:pb-20 text-white">
        <HeroCanvas3D />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 sm:mb-5 text-xs sm:text-sm font-medium tracking-wide text-[#A78BFA]"
            >
              Creative Digital Marketing Agency
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.125rem] sm:text-5xl lg:text-[4rem] font-extrabold leading-[1.08] sm:leading-[1.06] tracking-tight text-white text-balance"
            >
              WE TURN IDEAS INTO{' '}
              <span className="text-ascelyn-gradient">DIGITAL IMPACT.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-lg leading-relaxed text-slate-300"
            >
              Building distinctive brands through creative strategy, powerful design and
              intelligent digital marketing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <MagneticButton
                to="/portfolio"
                className="w-full sm:w-auto rounded-lg bg-ascelyn-gradient px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_28px_rgba(124,58,237,0.35)] transition-all"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                to="/contact"
                className="w-full sm:w-auto rounded-lg border border-[#8B5CF6]/45 bg-[#0F1326]/80 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors hover:border-[#008CFF] hover:bg-[#171C36]"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="h-4 w-4 text-[#7CC4FF]" aria-hidden="true" />
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* C. ABOUT PREVIEW */}
      <section
        id="about-preview"
        className="bg-white text-[#080B12] py-20 lg:py-28 bg-arch-grid-light"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gsap-reveal">
              <p className="text-sm font-semibold text-[#7C3AED]">About Ascelyn</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080B12] text-balance">
                CREATIVITY MEETS{' '}
                <span className="text-ascelyn-gradient">STRATEGY.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600">
                ASCELYN is a creative digital marketing agency built for ambitious
                businesses ready to establish an unmistakable digital identity. We unite
                brand design, web engineering, and growth marketing into cohesive systems
                that capture attention and convert it into lasting trust.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Rather than treating design and marketing as separate silos, our studio
                aligns every visual frame, headline, and campaign around measurable
                brand momentum.
              </p>
              <div className="mt-8">
                <MagneticButton
                  to="/about"
                  className="rounded-lg bg-ascelyn-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,140,255,0.22)] transition-all"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>

            <div className="relative lg:col-span-6 gsap-reveal">
              <ScrollOrbitalSeal
                className="absolute -top-10 -right-10 h-44 w-44 opacity-50 z-0"
                rotateDeg={240}
                variant="violet"
              />
              <div className="gsap-scroll-tilt relative z-10 h-full min-h-[240px] sm:min-h-[340px] lg:min-h-[440px] overflow-hidden rounded-2xl border border-[#7C3AED]/20 bg-[#0F1326]">
                <SafeImage
                  src={AGENCY_IMAGES.studioCollab}
                  alt="ASCELYN strategists and designers collaborating over brand architecture in studio"
                  fallbackTitle="ASCELYN Creative Studio"
                  className="gsap-parallax h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. SERVICES PREVIEW */}
      <section className="relative overflow-hidden bg-[#F2F5F8] text-[#080B12] py-20 lg:py-28 border-t border-slate-200/80">
        <ScrollOrbitalSeal
          className="absolute -left-20 top-12 h-56 w-56 opacity-35"
          reverse
          rotateDeg={200}
          variant="azure"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gsap-reveal">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#008CFF]">Capabilities</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080B12] text-balance">
                Six Disciplines. One Unified Growth Engine.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED] hover:text-[#008CFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, index) => {
              const useViolet = index % 2 === 1;
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className={`group gsap-reveal flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(124,58,237,0.12)] focus-visible:outline-2 focus-visible:outline-[#7C3AED] ${
                    useViolet ? 'hover:border-[#7C3AED]/60' : 'hover:border-[#008CFF]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        data-rotate-deg={useViolet ? '-180' : '180'}
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                          useViolet
                            ? 'gsap-scroll-rotate-reverse bg-[#7C3AED]/10 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white'
                            : 'gsap-scroll-rotate bg-[#008CFF]/10 text-[#008CFF] group-hover:bg-[#008CFF] group-hover:text-white'
                        }`}
                      >
                        <ServiceIcon iconKey={service.iconKey} className="h-5 w-5" />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          useViolet ? 'text-[#7C3AED]' : 'text-[#008CFF]'
                        }`}
                      >
                        {service.index}
                      </span>
                    </div>

                    <h3
                      className={`mt-6 font-display text-xl font-bold text-[#080B12] transition-colors ${
                        useViolet ? 'group-hover:text-[#7C3AED]' : 'group-hover:text-[#008CFF]'
                      }`}
                    >
                      {service.shortTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 text-xs font-semibold text-[#080B12]">
                    <span className="text-slate-500">{service.outcomeFocus}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        useViolet ? 'text-[#7C3AED]' : 'text-[#008CFF]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. CREATIVE SHOWCASE */}
      <section className="relative overflow-hidden bg-[#080B12] text-white py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#7C3AED]/15 blur-[140px]"
        />
        <ScrollOrbitalSeal
          className="absolute right-8 top-12 h-52 w-52 opacity-40"
          rotateDeg={260}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 gsap-reveal">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#A78BFA]">Creative Showcase</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
                Selected Concept Works Across Brand, Web &amp; Campaign.
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7CC4FF] hover:text-[#A78BFA] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View full portfolio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {featuredProjects.map((project, idx) => {
              const spanClass =
                idx === 0 || idx === 3 || idx === 4
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';
              const isVioletAccent = idx % 2 === 1;
              return (
                <Link
                  key={project.id}
                  to={`/portfolio?project=${project.id}`}
                  className={`group gsap-reveal relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1326] transition-colors ${
                    isVioletAccent ? 'hover:border-[#8B5CF6]/60' : 'hover:border-[#008CFF]/60'
                  } ${spanClass} focus-visible:outline-2 focus-visible:outline-[#8B5CF6]`}
                >
                  <div className="aspect-[16/10] lg:aspect-auto lg:h-[290px] xl:h-[320px] w-full shrink-0 overflow-hidden">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span
                        className={`font-semibold ${
                          isVioletAccent ? 'text-[#C4B5FD]' : 'text-[#7CC4FF]'
                        }`}
                      >
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Concept Showcase</span>
                    </div>
                    <div className="mt-2 flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#7CC4FF] transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 shrink-0 text-slate-400 group-hover:text-[#A78BFA] transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. WHY CHOOSE ASCELYN? */}
      <section className="relative overflow-hidden bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="relative lg:col-span-5 gsap-reveal">
              <p className="text-sm font-semibold text-[#7C3AED]">The Difference</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#080B12]">
                WHY <span className="text-ascelyn-gradient">ASCELYN?</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Great digital marketing refuses to choose between taste and performance.
                We structure our agency around five foundational standards that protect
                your brand equity while accelerating growth.
              </p>
              <div className="mt-10 hidden lg:block">
                <ScrollOrbitalSeal
                  className="h-44 w-44 opacity-55"
                  reverse
                  rotateDeg={270}
                  variant="dual"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
              {WHY_ASCELYN_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const useViolet = idx % 2 === 1;
                return (
                  <div
                    key={pillar.index}
                    className="gsap-reveal py-6 sm:py-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
                  >
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          useViolet ? 'text-[#7C3AED]' : 'text-[#008CFF]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <div
                        data-rotate-deg={useViolet ? '-160' : '160'}
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                          useViolet
                            ? 'gsap-scroll-rotate-reverse bg-[#7C3AED]/10 text-[#7C3AED]'
                            : 'gsap-scroll-rotate bg-[#008CFF]/10 text-[#008CFF]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#080B12]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* G. ANIMATED STATISTICS */}
      <section className="relative overflow-hidden bg-[#0F1326] text-white py-20 lg:py-24 border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-[360px] w-[520px] rounded-full bg-[#008CFF]/15 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 gsap-reveal">
            <div>
              <p className="text-sm font-semibold text-[#7CC4FF]">
                Studio Benchmarks
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Agency Capacity &amp; Target Metrics
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Demonstration placeholder figures — editable in src/data/statsData.ts
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS_DATA.map((stat, idx) => (
              <div
                key={stat.id}
                className={`gsap-reveal rounded-2xl border bg-[#080B12] p-7 ${
                  idx % 2 === 0 ? 'border-[#008CFF]/30' : 'border-[#8B5CF6]/35'
                }`}
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-ascelyn-gradient">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="mt-3 font-display text-base font-semibold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080B12] py-24 lg:py-32 text-white border-t border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[35%] top-1/2 h-[380px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#008CFF]/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[65%] top-1/2 h-[380px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/22 blur-[130px]"
        />
        <ScrollOrbitalSeal
          className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-30"
          rotateDeg={320}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center gsap-reveal">
          <p className="text-sm font-semibold text-[#A78BFA]">Start a Project</p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
            READY TO MAKE YOUR BRAND{' '}
            <span className="text-ascelyn-gradient">UNFORGETTABLE?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            Tell us where your brand is heading. We will assemble the creative
            direction, technology, and digital strategy to get you there.
          </p>
          <div className="mt-10 flex justify-center">
            <MagneticButton
              to="/contact"
              className="rounded-lg bg-ascelyn-gradient px-8 py-4 text-base font-semibold text-white shadow-[0_12px_32px_rgba(124,58,237,0.38)] transition-all"
            >
              <span>Let's Connect</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};
