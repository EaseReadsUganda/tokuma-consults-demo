import React, { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../data/siteData';
import { SafeImage, SectionKicker } from './BrandAssets';

interface ServicesSectionProps {
  onOpenService: (service: ServiceItem) => void;
}

export function ServicesSection({ onOpenService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(CORE_SERVICES[1].id);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const currentIdx = CORE_SERVICES.findIndex((s) => s.id === activeId);
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % CORE_SERVICES.length
        : (currentIdx - 1 + CORE_SERVICES.length) % CORE_SERVICES.length;
    setActiveId(CORE_SERVICES[nextIdx].id);

    if (trackRef.current) {
      const cardEl = trackRef.current.children[nextIdx] as HTMLElement | undefined;
      if (cardEl) {
        const containerLeft = trackRef.current.getBoundingClientRect().left;
        const cardLeft = cardEl.getBoundingClientRect().left;
        const offset = cardLeft - containerLeft + trackRef.current.scrollLeft - 32;
        trackRef.current.scrollTo({
          left: Math.max(0, offset),
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section
      id="services"
      className="bg-[#05054A] text-white py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-[540px]">
            <SectionKicker label="Our Services" tone="dark" />
            <h2
              className="mt-3.5 font-display font-bold text-white tracking-[-0.025em] leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.7rem)' }}
            >
              Core Advisory Services for Ugandan Businesses
            </h2>
          </div>

          {/* Circular Prev / Next Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous service"
              className="w-11 h-11 rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] text-[#05054A] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.25} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next service"
              className="w-11 h-11 rounded-full bg-[#2B2D6E] hover:bg-[#3B3E8C] text-white border border-white/10 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B92FA]"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Card Showcase */}
      <div className="mt-11 sm:mt-12 max-w-[1440px] mx-auto pl-5 sm:pl-8 lg:pl-[max(2.5rem,calc((100vw-1220px)/2+2.5rem))]">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar pr-6 sm:pr-10 pb-2 snap-x snap-mandatory"
        >
          {CORE_SERVICES.map((service) => {
            const isActive = service.id === activeId;
            return (
              <article
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                className="relative snap-start shrink-0 w-[275px] sm:w-[310px] lg:w-[345px] aspect-[3/4.05] rounded-2xl overflow-hidden bg-[#131561] cursor-pointer group select-none"
              >
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackLabel={service.title}
                  className={`w-full h-full object-cover ${
                    service.objectPosition ?? 'object-center'
                  } transition-transform duration-500 ${
                    isActive ? 'scale-[1.03]' : 'group-hover:scale-[1.03]'
                  }`}
                />

                {/* Default bottom periwinkle gradient overlay */}
                <div
                  className={`absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#968CF9] via-[#968CF9]/75 to-transparent flex items-end justify-center pb-6 px-5 text-center transition-opacity duration-300 ${
                    isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <h3 className="font-display font-semibold text-white text-[17px] leading-snug drop-shadow-sm">
                    {service.title}
                  </h3>
                </div>

                {/* Active bright periwinkle floating card overlay */}
                <div
                  className={`absolute inset-x-3.5 bottom-3.5 rounded-2xl bg-[#A399FC]/96 backdrop-blur-sm px-5 py-6 text-center text-[#070648] shadow-xl shadow-[#04043D]/35 transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <h3 className="font-display font-bold text-[18px] leading-snug text-[#070648]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#1A1D56]">
                    {service.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenService(service);
                    }}
                    className="mt-4 inline-flex items-center gap-1 font-display font-semibold text-[13.5px] text-[#070648] border-b border-[#070648]/60 hover:border-[#070648] pb-0.5 transition-opacity hover:opacity-80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#070648] rounded-sm"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.25} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
