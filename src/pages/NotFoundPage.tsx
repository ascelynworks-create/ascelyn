import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden flex min-h-[82vh] items-center justify-center bg-[#080B12] px-4 pt-24 pb-20 text-white bg-arch-grid-dark">
      <PageMeta
        title="404 — Page Not Found | ASCELYN"
        description="The page you requested could not be found on ASCELYN."
      />
      <ScrollOrbitalSeal
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 opacity-30"
        rotateDeg={240}
        variant="dual"
      />
      <div className="relative z-10 max-w-lg text-center">
        <p className="font-mono text-sm font-semibold text-[#A78BFA] tabular-nums">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          This Page Does <span className="text-ascelyn-gradient">Not Exist.</span>
        </h1>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">
          The route you navigated to may have moved or been mistyped. Return to the
          homepage or connect with our studio directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            to="/"
            className="rounded-lg bg-ascelyn-gradient px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </MagneticButton>
          <MagneticButton
            to="/contact"
            className="rounded-lg border border-[#8B5CF6]/45 bg-[#0F1326] px-6 py-3 text-sm font-semibold text-white hover:border-[#008CFF]"
          >
            <span>Contact Us</span>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
};
