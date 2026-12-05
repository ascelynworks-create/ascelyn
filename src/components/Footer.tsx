import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, Clock, ExternalLink, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { agencyConfig } from '../config/agencyConfig';
import { SERVICES_DATA } from '../data/servicesData';

const SocialIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    default:
      // Behance minimalist glyph
      return (
        <span className="font-display text-xs font-bold tracking-tight" aria-hidden="true">
          Bē
        </span>
      );
  }
};

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#080B12] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="ASCELYN Home" className="inline-block">
              <BrandLogo variant="dark-bg" size="footer" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A creative digital marketing agency crafting distinctive brand identities,
              high-converting web platforms, and strategic digital growth systems.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {agencyConfig.socialLinks.map((social, idx) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    social.isPlaceholder
                      ? `${social.label} (placeholder link)`
                      : `${social.label} — ${social.handle}`
                  }
                  title={`${social.label} — ${social.handle}`}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0F1326] text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#8B5CF6] ${
                    idx % 2 === 0 ? 'hover:border-[#008CFF]' : 'hover:border-[#8B5CF6]'
                  }`}
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-400 transition-colors hover:text-[#7CC4FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-400 transition-colors hover:text-[#C4B5FD]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Studio Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#008CFF]" aria-hidden="true" />
                <a
                  href={`mailto:${agencyConfig.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {agencyConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <a
                  href={`tel:${agencyConfig.contact.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {agencyConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#008CFF]" aria-hidden="true" />
                <span>{agencyConfig.contact.businessHours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                <span className="leading-relaxed">{agencyConfig.location.fullAddress}</span>
              </li>
              <li className="pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A78BFA] hover:text-[#008CFF] transition-colors"
                >
                  <span>Start a project inquiry</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} ASCELYN. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Contact details &amp; metrics include editable placeholders</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0F1326] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#8B5CF6] hover:text-[#C4B5FD] min-h-[40px] focus-visible:outline-2 focus-visible:outline-[#8B5CF6]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
