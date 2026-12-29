import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageSquare, Plus, X } from 'lucide-react';
import { BUSINESS_INFO, PRACTICE_CARDS, PracticeHighlightCard } from '../data/siteData';
import { DirectorMonogramCard, SafeImage, SectionKicker } from './BrandAssets';

function ActionStack({
  card,
  onOpenInquiry,
  onSelectService,
}: {
  card: PracticeHighlightCard;
  onOpenInquiry: (topic?: string) => void;
  onSelectService: (serviceId: string) => void;
}) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="absolute right-3 bottom-3 flex flex-col items-center gap-2 z-10">
      <a
        href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
          `Inquiry — ${card.title} (${BUSINESS_INFO.name})`
        )}`}
        onClick={(e) => e.stopPropagation()}
        aria-label={`Email ${BUSINESS_INFO.email}`}
        className="w-8 h-8 rounded-full bg-white text-[#090942] hover:bg-[#090942] hover:text-white flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110"
      >
        <Mail className="w-3.5 h-3.5" />
      </a>
      <button
        type="button"
        aria-label={`Send inquiry regarding ${card.title}`}
        onClick={(e) => {
          e.stopPropagation();
          onOpenInquiry(card.isDirector ? undefined : card.title);
        }}
        className="w-8 h-8 rounded-full bg-[#090942] text-white flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 cursor-pointer"
      >
        <MessageSquare className="w-3.5 h-3.5" />
      </button>
      {card.serviceId ? (
        <button
          type="button"
          aria-label={`View ${card.title} details`}
          onClick={(e) => {
            e.stopPropagation();
            onSelectService(card.serviceId!);
          }}
          className="w-8 h-8 rounded-full bg-white text-[#090942] hover:bg-[#090942] hover:text-white flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 cursor-pointer"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      ) : (
        <button
          type="button"
          aria-label={`Jump to contact details in ${BUSINESS_INFO.location}`}
          onClick={(e) => {
            e.stopPropagation();
            scrollToContact();
          }}
          className="w-8 h-8 rounded-full bg-white text-[#090942] hover:bg-[#090942] hover:text-white flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

interface LeadershipSectionProps {
  onOpenInquiry: (topic?: string) => void;
  onSelectService: (serviceId: string) => void;
}

export function LeadershipSection({
  onOpenInquiry,
  onSelectService,
}: LeadershipSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('director-tokuma-joel');
  const [activeDot, setActiveDot] = useState<number>(0);

  const pageStartIndexes = [0, 1, 2];
  const startIdx = pageStartIndexes[activeDot] ?? 0;
  const visibleCards = PRACTICE_CARDS.slice(startIdx, startIdx + 3);

  return (
    <section
      id="practice"
      className="bg-[#D4E0FE] text-[#090942] py-20 sm:py-24 lg:py-28 border-t border-white/40"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[640px] mx-auto">
          <SectionKicker label="Leadership & Practice" tone="light" centered />
          <h2
            className="mt-3.5 font-display font-bold text-[#090942] tracking-[-0.025em] leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.7rem)' }}
          >
            Focused Guidance Led by Director {BUSINESS_INFO.director}
          </h2>
        </div>

        {/* 3-Column Card Grid matching exact outer-frame card styling */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {visibleCards.map((card) => {
            const isExpanded = expandedId === card.id;
            return (
              <div
                key={card.id}
                className="rounded-2xl p-3 bg-[#DCE6FF]/65 border border-white/65 transition-all duration-200 hover:border-white"
              >
                {/* Visual Container — TJ Monogram for Director Tokuma Joel, editorial photography for generic service pillars */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : card.id)}
                  className={`relative rounded-xl overflow-hidden aspect-[4/4.35] cursor-pointer transition-colors duration-300 ${
                    isExpanded ? 'bg-[#9B92FA]' : 'bg-[#E3ECFF]'
                  }`}
                >
                  {card.isDirector ? (
                    <DirectorMonogramCard variant="practice" expanded={isExpanded} />
                  ) : (
                    <SafeImage
                      src={card.image ?? ''}
                      alt={card.imageAlt}
                      fallbackLabel={card.title}
                      className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                        isExpanded ? 'scale-[1.03]' : 'hover:scale-[1.02]'
                      }`}
                    />
                  )}

                  {isExpanded && (
                    <>
                      {!card.isDirector && (
                        <div className="absolute inset-0 bg-[#9B92FA]/28 mix-blend-multiply pointer-events-none" />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07074D]/88 via-[#07074D]/45 to-transparent flex items-end p-4 pr-14 pointer-events-none">
                        <p className="text-xs sm:text-[13px] leading-relaxed text-white/95">
                          {card.description}
                        </p>
                      </div>
                      <ActionStack
                        card={card}
                        onOpenInquiry={onOpenInquiry}
                        onSelectService={onSelectService}
                      />
                    </>
                  )}
                </div>

                {/* Bottom Info Bar */}
                <div className="mt-3 px-2.5 py-2.5 rounded-xl bg-[#E3ECFF]/75 border border-white/55 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-[15.5px] text-[#090942] leading-snug truncate">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#454D7A] truncate mt-0.5">
                      {card.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : card.id)}
                    aria-expanded={isExpanded}
                    aria-label={
                      isExpanded
                        ? `Hide details for ${card.title}`
                        : `Show details for ${card.title}`
                    }
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090942] ${
                      isExpanded
                        ? 'bg-white border border-[#090942]/35 text-[#090942]'
                        : 'border border-[#090942]/30 text-[#090942] hover:bg-[#090942] hover:text-white'
                    }`}
                  >
                    {isExpanded ? (
                      <X className="w-3.5 h-3.5" strokeWidth={2.25} />
                    ) : (
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.25} />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Pagination Dots */}
        <div
          className="mt-9 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Practice highlights"
        >
          {pageStartIndexes.map((start, dot) => {
            const isCurrent = dot === activeDot;
            return (
              <button
                key={dot}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`View practice group ${dot + 1}`}
                onClick={() => {
                  setActiveDot(dot);
                  const centerCard = PRACTICE_CARDS[start + 1];
                  if (centerCard) setExpandedId(centerCard.id);
                }}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090942] ${
                  isCurrent
                    ? 'bg-[#090942]'
                    : 'bg-[#9BA9D8] hover:bg-[#6E7CB8]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
