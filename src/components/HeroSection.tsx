import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';
import {
  HeroLineArt,
  HeroServiceStrip,
  PillCtaButton,
  SafeImage,
  SectionKicker,
} from './BrandAssets';

interface HeroSectionProps {
  onOpenInquiry: () => void;
  onSelectService: (id: string) => void;
}

export function HeroSection({ onOpenInquiry, onSelectService }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#05054A] text-white min-h-[660px] lg:min-h-[760px] flex items-stretch"
    >
      {/* Right-hand Hero Editorial Photograph */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] overflow-hidden">
        <SafeImage
          key={current.id}
          src={current.image}
          alt={current.imageAlt}
          fallbackLabel="Tokuma Consults"
          className={`w-full h-full object-cover ${current.objectPosition} transition-opacity duration-500`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05054A]/65 via-transparent to-black/15 pointer-events-none" />
      </div>

      {/* Diagonal Navy Geometry & Translucent Royal-Blue Accent Ribbons */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 left-0 w-[63%] bg-gradient-to-br from-[#060654] via-[#05054A] to-[#04043D]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 74% 100%, 0 100%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-[44%] w-[24%] bg-gradient-to-b from-[#2B43B8]/55 via-[#1E3299]/48 to-[#1B2B85]/55 backdrop-blur-[1px]"
          style={{
            clipPath: 'polygon(64% 0, 88% 0, 26% 100%, 2% 100%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-[41.5%] w-[21%] bg-[#3A56D4]/45"
          style={{
            clipPath: 'polygon(64% 0, 68.5% 0, 6.5% 100%, 2% 100%)',
          }}
        />
        <div
          className="absolute -top-10 -left-16 w-48 h-[120%] bg-gradient-to-b from-[#2D42B5]/35 via-[#1C2A80]/15 to-transparent rotate-[16deg]"
        />
      </div>

      {/* Subtle Vector Line Art */}
      <HeroLineArt />

      {/* Main Content Container — tuned cleanly for 390px mobile up to 1440px desktop */}
      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10 pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-14 lg:pb-16 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-8 items-center my-auto">
          {/* Left Text Stack */}
          <div className="lg:col-span-6 xl:col-span-6 max-w-[540px] min-w-0">
            <SectionKicker label={current.kicker} tone="dark" />

            <h1
              className="mt-3.5 sm:mt-4 font-display font-bold text-white tracking-[-0.026em] leading-[1.12] sm:leading-[1.09] text-balance break-words"
              style={{ fontSize: 'clamp(1.95rem, 4.3vw, 3.85rem)' }}
            >
              {current.headline}
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-base leading-[1.68] text-indigo-100/82 max-w-[490px]">
              {current.description}
            </p>

            <div className="mt-7 sm:mt-8">
              <PillCtaButton onClick={onOpenInquiry}>
                Request a Consultation
              </PillCtaButton>
            </div>

            {/* Core Practice Focus Strip */}
            <div className="mt-10 sm:mt-12 lg:mt-16 pt-2">
              <HeroServiceStrip onSelectService={onSelectService} />
            </div>
          </div>

          {/* Mobile/Tablet Hero Image Card */}
          <div className="lg:hidden relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/15 shadow-2xl">
            <SafeImage
              key={current.id}
              src={current.image}
              alt={current.imageAlt}
              fallbackLabel="Tokuma Consults"
              className={`w-full h-full object-cover ${current.objectPosition}`}
            />
            <div className="absolute bottom-4 right-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next advisory highlight"
                className="w-10 h-10 rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] text-[#05054A] flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={2.25} />
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous advisory highlight"
                className="w-10 h-10 rounded-full bg-[#090948] hover:bg-[#141566] text-white border border-white/15 flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Bottom-Right Stacked Circular Slide Arrows */}
      <div className="hidden lg:flex flex-col gap-3 absolute bottom-8 right-8 xl:right-12 z-20">
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next advisory slide"
          className="w-11 h-11 rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] text-[#05054A] flex items-center justify-center shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous advisory slide"
          className="w-11 h-11 rounded-full bg-[#080842] hover:bg-[#15176B] text-white border border-white/15 flex items-center justify-center shadow-lg shadow-black/30 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B92FA]"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
        </button>
      </div>
    </section>
  );
}
