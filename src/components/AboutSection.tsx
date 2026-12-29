import React from 'react';
import { ASSETS, BUSINESS_INFO } from '../data/siteData';
import {
  CircularSealBadge,
  DirectorMonogramCard,
  PillCtaButton,
  SafeImage,
  SectionKicker,
} from './BrandAssets';

interface AboutSectionProps {
  onOpenInquiry: () => void;
}

export function AboutSection({ onOpenInquiry }: AboutSectionProps) {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="bg-[#C5D5FE] text-[#090942] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Kicker, Heading & Collaboration Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <SectionKicker label={`About ${BUSINESS_INFO.name}`} tone="light" />

            <h2
              className="mt-3.5 font-display font-bold text-[#090942] tracking-[-0.025em] leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.75rem)' }}
            >
              Clarity and Compliance for Ugandan Businesses
            </h2>

            <div className="mt-8 lg:mt-10 rounded-2xl overflow-hidden aspect-[4/3.15] shadow-md shadow-[#090942]/8 bg-[#B8CBFD]">
              <SafeImage
                src={ASSETS.officeConsultation}
                alt="Advisory discussion supporting Ugandan businesses"
                fallbackLabel={BUSINESS_INFO.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Asymmetric Editorial Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between lg:pt-10">
            {/* Upper 2-subcolumn row: Intro + Seal on Left, Location + TJ Monogram Card on Right */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
              {/* Sub-column 1: Intro Paragraph + Rotating Circular Seal */}
              <div className="sm:col-span-7 flex flex-col justify-between gap-8 sm:pt-4">
                <p className="text-[15px] sm:text-base leading-[1.68] text-[#28305E]">
                  At {BUSINESS_INFO.name}, we help business owners and organisations in{' '}
                  {BUSINESS_INFO.location} navigate tax obligations, accounting standards, company
                  registration, and property documentation with straightforward, reliable guidance.
                </p>

                <div className="flex justify-center py-1">
                  <CircularSealBadge onClick={scrollToServices} />
                </div>
              </div>

              {/* Sub-column 2: Location Lockup + Non-Face TJ Monogram Card for Director Tokuma Joel */}
              <div className="sm:col-span-5 flex flex-col gap-5">
                <div className="flex items-center gap-3.5">
                  <span className="font-display font-bold text-3xl sm:text-[34px] leading-none tracking-tight text-[#090942]">
                    Kampala
                  </span>
                  <div className="text-xs sm:text-[13px] font-medium leading-[1.35] text-[#28305E]">
                    <div>Uganda</div>
                    <div>Advisory Practice</div>
                  </div>
                </div>

                {/* Director Tokuma Joel Monogram Card (non-face visual keeping exact card geometry) */}
                <div className="relative rounded-2xl overflow-hidden aspect-[1/1.05] shadow-md shadow-[#090942]/15 bg-[#0A0C56]">
                  <DirectorMonogramCard variant="about" />
                  <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#05054A] via-[#070752]/85 to-transparent flex flex-col items-center justify-end pb-4 px-4 text-center">
                    <div className="font-display font-semibold text-white text-base leading-tight">
                      {BUSINESS_INFO.director}
                    </div>
                    <div className="text-xs text-indigo-200/90 mt-1">
                      {BUSINESS_INFO.directorTitle}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Paragraph & CTA */}
            <div className="mt-8 sm:mt-10 pt-2">
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#28305E]">
                Whether you are registering a new enterprise, organising monthly books, planning
                for statutory tax compliance, or managing land and property paperwork, our practice
                focuses on accurate records, clear communication, and practical follow-through.
              </p>

              <div className="mt-7">
                <PillCtaButton onClick={onOpenInquiry}>
                  Get Started Today
                </PillCtaButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
