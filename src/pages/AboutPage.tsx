import React, { useRef, useState } from 'react';
import { ArrowRight, Compass, Eye, Target, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';
import { usePageScrollAnimations } from '../hooks/usePageScrollAnimations';
import { AGENCY_IMAGES } from '../data/assets';
import { CORE_VALUES, WORKING_PROCESS } from '../data/aboutData';

export const AboutPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  usePageScrollAnimations(containerRef);

  const activeProcess = WORKING_PROCESS[activeStepIndex];

  return (
    <div ref={containerRef} className="overflow-x-hidden">
      <PageMeta
        title="About Us — ASCELYN Digital Marketing Agency"
        description="Discover ASCELYN's story, mission, vision, core values, creative approach, and 5-step working process: Discover, Strategize, Create, Execute, Grow."
      />

      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-[#080B12] pt-32 pb-20 lg:pt-40 lg:pb-28 text-white bg-arch-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-[360px] w-[360px] rounded-full bg-[#7C3AED]/20 blur-[130px]"
        />
        <ScrollOrbitalSeal
          className="absolute right-8 top-24 h-64 w-64 opacity-45"
          rotateDeg={260}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold text-[#A78BFA]">About ASCELYN</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
              BEHIND EVERY GREAT BRAND IS A{' '}
              <span className="text-ascelyn-gradient">GREAT IDEA.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              ASCELYN is an independent digital marketing and creative brand agency
              founded on a simple conviction: clarity of idea paired with disciplined
              execution is the ultimate competitive advantage.
            </p>
          </div>
        </div>
      </section>

      {/* 2 & 3. Introduction + Our Story */}
      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 about-reveal">
              <div className="h-full min-h-[240px] sm:min-h-[340px] overflow-hidden rounded-2xl border border-[#7C3AED]/20 bg-[#0F1326]">
                <SafeImage
                  src={AGENCY_IMAGES.studioCollab}
                  alt="ASCELYN creative leadership reviewing brand identity layouts"
                  fallbackTitle="ASCELYN Brand Studio"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center about-reveal">
              <p className="text-sm font-semibold text-[#008CFF]">Our Story</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080B12] text-balance">
                Built to Bridge Design Studios and Performance Agencies.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Too often, growing businesses face an uncomfortable split: traditional
                branding studios craft beautiful visuals with no growth plan, while
                performance agencies chase short-term clicks with generic templates.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                ASCELYN was conceived to eliminate that divide. We bring brand
                architects, web engineers, visual designers, and search strategists to
                the same table—building digital ecosystems where creative resonance and
                measurable demand reinforce one another.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision */}
      <section className="bg-[#F2F5F8] text-[#080B12] py-20 lg:py-24 border-t border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="about-reveal rounded-2xl border border-[#008CFF]/25 bg-white p-8 sm:p-10">
              <div
                data-rotate-deg="180"
                className="gsap-scroll-rotate inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#008CFF]/10 text-[#008CFF]"
              >
                <Target className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#080B12]">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                To empower ambitious organizations to articulate who they are with
                confidence—translating bold ideas into cohesive visual identities,
                modern web platforms, and intelligent marketing engines that drive
                sustained commercial impact.
              </p>
            </div>

            <div className="about-reveal rounded-2xl border border-[#8B5CF6]/35 bg-[#0F1326] p-8 sm:p-10 text-white">
              <div
                data-rotate-deg="-180"
                className="gsap-scroll-rotate-reverse inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/25 text-[#C4B5FD]"
              >
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                To set the benchmark for modern digital agency craft—where technology,
                aesthetic restraint, and strategic rigor combine to build brands that
                audiences remember, trust, and choose first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Core Values */}
      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14 about-reveal">
            <p className="text-sm font-semibold text-[#7C3AED]">Principles</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080B12]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.index}
                className={`about-reveal rounded-2xl border bg-[#F2F5F8]/70 p-7 ${
                  idx % 2 === 0 ? 'border-[#008CFF]/25' : 'border-[#7C3AED]/25'
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#7C3AED]'
                  }`}
                >
                  {val.index}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#080B12]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Our Creative Approach */}
      <section className="bg-[#0F1326] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 about-reveal">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Our Creative Approach</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Purposeful Restraint Over Visual Noise.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                In a landscape saturated with interchangeable templates and fleeting
                trends, restraint is a superpower. We strip away superfluous clutter so
                typography, product craft, and clear positioning carry the message.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-slate-200">
                {[
                  'Research before aesthetics—understanding category codes before breaking them',
                  'Modular design systems built for cross-channel consistency',
                  'Motion and 3D interactions engineered purely to clarify meaning and delight',
                ].map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        idx % 2 === 0 ? 'text-[#008CFF]' : 'text-[#A78BFA]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative lg:col-span-6 about-reveal">
              <ScrollOrbitalSeal
                className="absolute -bottom-10 -right-10 h-44 w-44 opacity-50 z-0"
                reverse
                rotateDeg={240}
                variant="violet"
              />
              <div className="gsap-scroll-tilt relative z-10 overflow-hidden rounded-2xl border border-[#8B5CF6]/30 bg-[#080B12]">
                <SafeImage
                  src={AGENCY_IMAGES.seoStrategy}
                  alt="Refracting geometric prism representing ASCELYN analytical creative approach"
                  fallbackTitle="Creative Approach"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Working Process: Discover -> Strategize -> Create -> Execute -> Grow */}
      <section className="bg-white text-[#080B12] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 about-reveal">
            <p className="text-sm font-semibold text-[#008CFF]">Methodology</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#080B12]">
              Our Working Process
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Five structured phases guiding every engagement from first question to
              compounding growth.
            </p>
          </div>

          {/* Interactive Step Selector */}
          <div
            role="tablist"
            aria-label="Working Process Phases"
            className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8"
          >
            {WORKING_PROCESS.map((item, idx) => {
              const selected = idx === activeStepIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#7C3AED] ${
                    idx === WORKING_PROCESS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    selected
                      ? 'border-transparent bg-ascelyn-gradient text-white shadow-[0_8px_24px_rgba(124,58,237,0.28)]'
                      : 'border-slate-200 bg-[#F2F5F8]/70 text-[#080B12] hover:border-[#7C3AED]/40'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? 'text-white/85' : 'text-[#7C3AED]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="mt-1 font-display text-base font-bold">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          <div
            role="tabpanel"
            className="rounded-2xl border border-[#7C3AED]/20 bg-[#F2F5F8] p-8 sm:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-sm font-medium text-[#7C3AED]">
                  <span className="font-mono tabular-nums">{activeProcess.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProcess.subtitle}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#080B12]">
                  {activeProcess.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {activeProcess.description}
                </p>
              </div>
              <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Key Phase Outputs
                </p>
                <ul className="mt-4 space-y-3">
                  {activeProcess.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#080B12]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#008CFF]"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="bg-[#080B12] py-20 lg:py-24 text-white border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center about-reveal">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            Let's Build Your Next Chapter Together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Ready to pair strategic clarity with distinctive creative execution? Start
            a conversation with our team.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton
              to="/contact"
              className="rounded-lg bg-ascelyn-gradient px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_rgba(124,58,237,0.35)]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
};
