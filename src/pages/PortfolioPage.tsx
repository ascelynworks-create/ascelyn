import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SafeImage } from '../components/SafeImage';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';
import { usePageScrollAnimations } from '../hooks/usePageScrollAnimations';
import { getSocialLink } from '../config/agencyConfig';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const PortfolioPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const behanceLink = getSocialLink('behance');
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(() => {
    const projectId = searchParams.get('project');
    if (!projectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === projectId) || null;
  });

  usePageScrollAnimations(containerRef);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 320);
    return () => window.clearTimeout(timer);
  }, [selectedCategory]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const openProject = (project: PortfolioProject) => {
    setActiveProject(project);
    setSearchParams({ project: project.id }, { replace: true });
  };

  const closeProject = () => {
    setActiveProject(null);
    setSearchParams({}, { replace: true });
  };

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div ref={containerRef} className="overflow-x-hidden bg-[#080B12] text-white min-h-screen">
      <PageMeta
        title="Portfolio — ASCELYN Creative Digital Agency"
        description="Explore ASCELYN's curated Behance-style showcase across Branding, Social Media Designs, Graphic Design, Website Design, and Digital Campaigns."
      />

      {/* Header */}
      <section className="relative overflow-hidden pt-32 pb-12 lg:pt-40 lg:pb-16 bg-arch-grid-dark border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[340px] w-[420px] rounded-full bg-[#7C3AED]/20 blur-[130px]"
        />
        <ScrollOrbitalSeal
          className="absolute right-8 top-24 h-60 w-60 opacity-45"
          rotateDeg={260}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#A78BFA]">Portfolio</p>
              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                Selected Creative Works &amp;{' '}
                <span className="text-ascelyn-gradient">Concept Studies.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">
                A curated studio gallery spanning brand architecture, editorial web
                platforms, social design kits, and campaign art direction. Projects
                shown below are original demonstration studies created for showcase.
              </p>
            </div>

            {behanceLink && (
              <div className="shrink-0">
                <MagneticButton
                  href={behanceLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto rounded-lg border border-[#8B5CF6]/45 bg-[#0F1326] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#008CFF] hover:bg-[#171C36]"
                >
                  <span className="font-display font-bold text-[#7CC4FF]">Bē</span>
                  <span>View on Behance</span>
                  <ArrowUpRight className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                </MagneticButton>
              </div>
            )}
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter portfolio by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] ${
                    active
                      ? 'bg-ascelyn-gradient text-white shadow-[0_6px_18px_rgba(124,58,237,0.3)]'
                      : 'border border-white/15 bg-[#0F1326] text-slate-300 hover:border-[#8B5CF6]/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Behance-Inspired Asymmetric Project Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const colSpan =
                  selectedCategory === 'All'
                    ? index % 3 === 0
                      ? 'lg:col-span-7'
                      : index % 3 === 1
                        ? 'lg:col-span-5'
                        : 'lg:col-span-6'
                    : 'lg:col-span-6';

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0F1326] transition-colors ${
                      index % 2 === 0 ? 'hover:border-[#008CFF]/60' : 'hover:border-[#8B5CF6]/60'
                    } ${colSpan}`}
                  >
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8B5CF6]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080B12]">
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <span
                              className={`font-semibold ${
                                index % 2 === 0 ? 'text-[#7CC4FF]' : 'text-[#C4B5FD]'
                              }`}
                            >
                              {project.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.projectType}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {project.year}
                            </span>
                          </div>

                          <div className="mt-3 flex items-start justify-between gap-4">
                            <h2 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#7CC4FF] transition-colors">
                              {project.title}
                            </h2>
                            <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all group-hover:border-transparent group-hover:bg-ascelyn-gradient group-hover:text-white">
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-slate-300">
                            {project.summary}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
                          {project.deliverables.join(' · ')}
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#0F1326] py-20">
        <ScrollOrbitalSeal
          className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 opacity-25"
          reverse
          rotateDeg={280}
          variant="violet"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center gsap-reveal">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
            Have a Brand or Campaign in Mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Let's collaborate on an original creative system built specifically for
            your audience and market goals.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton
              to="/contact"
              className="rounded-lg bg-ascelyn-gradient px-7 py-3.5 text-base font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.32)]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Interactive Case Study Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center bg-black/85 p-3 sm:p-6 overflow-y-auto"
            onClick={closeProject}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#8B5CF6]/30 bg-[#080B12] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#080B12]/90 text-white transition-colors hover:border-[#8B5CF6] hover:bg-[#7C3AED] focus-visible:outline-2 focus-visible:outline-[#8B5CF6]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#0F1326]">
                <SafeImage
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fallbackTitle={activeProject.title}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-10 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-[#A78BFA]">
                      {activeProject.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.projectType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeProject.year}
                    </span>
                  </div>
                  <h2
                    id="modal-project-title"
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
                  >
                    {activeProject.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Creative Challenge
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Strategic Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Deliverables Scope
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      {activeProject.deliverables.map((d) => (
                        <li
                          key={d}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#008CFF]"
                            aria-hidden="true"
                          />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticButton
                    to={`/contact?service=${encodeURIComponent(
                      activeProject.category === 'Website Design'
                        ? 'Website Design and Development'
                        : activeProject.category === 'Branding' ||
                            activeProject.category === 'Graphic Design'
                          ? 'Graphic Design and Branding'
                          : activeProject.category === 'Social Media Designs'
                            ? 'Social Media Marketing'
                            : 'Digital Brand Strategy'
                    )}`}
                    className="rounded-lg bg-ascelyn-gradient px-5 py-3 text-sm font-semibold text-white"
                  >
                    <span>Start Similar Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
