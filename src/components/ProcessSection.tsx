import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, PROCESS_STEPS } from '../data/siteData';
import {
  DirectorMonogramAvatar,
  PillCtaButton,
  SafeImage,
  SectionKicker,
} from './BrandAssets';

interface ProcessSectionProps {
  onOpenFullProcess: () => void;
}

export function ProcessSection({ onOpenFullProcess }: ProcessSectionProps) {
  const [index, setIndex] = useState(0);
  const current = PROCESS_STEPS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  return (
    <section
      id="process"
      className="bg-[#C5D5FE] text-[#090942] py-20 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-[540px]">
            <SectionKicker label="How We Work" tone="light" />
            <h2
              className="mt-3.5 font-display font-bold text-[#090942] tracking-[-0.025em] leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.7rem)' }}
            >
              A Clear, Compliant Process From Start to Finish
            </h2>
          </div>

          <div className="shrink-0">
            <PillCtaButton size="sm" onClick={onOpenFullProcess}>
              Full Process
            </PillCtaButton>
          </div>
        </div>

        {/* 2-Column Content Split */}
        <div className="mt-11 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Frosted Light Periwinkle Process Card + Arrows */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="rounded-2xl bg-[#DCE6FF] border border-white/55 p-6 sm:p-9 shadow-sm flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#3C4473] tabular-nums">
                  <span>{current.stepNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PROCESS_STEPS.length} Stages</span>
                </div>

                <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl text-[#090942] tracking-tight">
                  {current.title}
                </h3>

                <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.68] text-[#28305E] font-normal">
                  {current.summary}
                </p>

                <p className="mt-4 text-xs sm:text-[13px] font-medium text-[#3C4473]">
                  Key focus: {current.deliverable}
                </p>
              </div>

              {/* Director Monogram Attribution + Location */}
              <div className="mt-8 pt-4 border-t border-[#090942]/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <DirectorMonogramAvatar />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-[15px] text-[#090942] truncate">
                      {BUSINESS_INFO.director}
                    </div>
                    <div className="text-xs sm:text-[13px] text-[#454D7A] truncate">
                      {BUSINESS_INFO.directorTitle}, {BUSINESS_INFO.name}
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#28305E] shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#544CE0]" />
                  <span>{BUSINESS_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Bottom-Left Navigation Arrows */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous process step"
                className="w-10 h-10 rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] text-[#05054A] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090942]"
              >
                <ChevronLeft className="w-4.5 h-4.5" strokeWidth={2.25} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next process step"
                className="w-10 h-10 rounded-full bg-[#E8EFFF] hover:bg-white text-[#090942] border border-white/70 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090942]"
              >
                <ChevronRight className="w-4.5 h-4.5" strokeWidth={2.25} />
              </button>
              <span className="ml-2 text-xs font-medium text-[#3C4473] tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(PROCESS_STEPS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Sunlit Desk Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] lg:h-full lg:aspect-auto min-h-[280px] sm:min-h-[300px] shadow-md shadow-[#090942]/10 bg-[#B8CBFD]">
              <SafeImage
                key={current.id}
                src={current.sceneImage}
                alt={current.sceneAlt}
                fallbackLabel={current.title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
