import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { BrandLogoMark, PillCtaButton } from './BrandAssets';

interface FooterProps {
  onOpenInquiry: () => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#05054A] text-white border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('hero');
              }}
              className="inline-flex items-center gap-2.5 font-display font-bold text-2xl tracking-tight text-white"
            >
              <BrandLogoMark className="w-7 h-5.5 text-white" />
              <span>{BUSINESS_INFO.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-indigo-100/75 max-w-sm">
              {BUSINESS_INFO.tagline} Providing Tax Advisory, Accounting, Business Registration,
              and Property &amp; Land Services in {BUSINESS_INFO.location}.
            </p>
            <div className="mt-6">
              <PillCtaButton size="sm" onClick={onOpenInquiry}>
                Request a Consultation
              </PillCtaButton>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-indigo-200/75">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'About Us', id: 'about' },
                { label: 'Our Services', id: 'services' },
                { label: 'How We Work', id: 'process' },
                { label: 'Leadership & Practice', id: 'practice' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-sm text-white">Contact</h3>
            <div className="mt-4 space-y-2.5 text-sm text-indigo-200/75">
              <p className="text-white/95 font-medium">
                {BUSINESS_INFO.directorTitle}: {BUSINESS_INFO.director}
              </p>
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#9B92FA] shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
              <div>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center gap-2 text-white/95 hover:text-[#B9B2FF] transition-colors underline underline-offset-4"
                >
                  <Mail className="w-4 h-4 text-[#9B92FA] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-indigo-200/60">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="text-indigo-200/70">{BUSINESS_INFO.demoCredit}</p>
        </div>
      </div>
    </footer>
  );
}
