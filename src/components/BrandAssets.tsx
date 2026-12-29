import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, Calculator, FileCheck2, MapPinned } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function BrandLogoMark({
  className = 'w-6 h-6',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 3.5L2 12L8.5 20.5L10.8 18.2L6.2 12L10.8 5.8L8.5 3.5Z" fill={color} />
      <path d="M16 1.5L11.2 12L16 22.5L20.8 12L16 1.5Z" fill={color} />
      <path d="M23.5 3.5L21.2 5.8L25.8 12L21.2 18.2L23.5 20.5L30 12L23.5 3.5Z" fill={color} />
    </svg>
  );
}

export function SectionKicker({
  label,
  tone = 'light',
  centered = false,
}: {
  label: string;
  tone?: 'light' | 'dark';
  centered?: boolean;
}) {
  const isDarkSurface = tone === 'dark';
  return (
    <div
      className={`inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-wide ${
        centered ? 'justify-center' : ''
      } ${isDarkSurface ? 'text-white/90' : 'text-[#090942]'}`}
    >
      <BrandLogoMark
        className="w-4 h-3.5 shrink-0"
        color={isDarkSurface ? '#FFFFFF' : '#090942'}
      />
      <span>{label}</span>
    </div>
  );
}

export function PillCtaButton({
  children,
  onClick,
  size = 'md',
  className = '',
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  size?: 'sm' | 'md';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const isSmall = size === 'sm';
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] active:scale-[0.99] text-[#070648] font-display font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 max-w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#05054A] ${
        isSmall
          ? 'pl-1.5 pr-4 py-1.5 gap-2.5 text-xs sm:text-[13px]'
          : 'pl-2 pr-5 py-2 gap-3 text-sm'
      } ${className}`}
    >
      <span
        className={`flex items-center justify-center rounded-full bg-white text-[#070648] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
          isSmall ? 'w-7 h-7' : 'w-8 h-8'
        }`}
      >
        <ArrowRight className={isSmall ? 'w-3.5 h-3.5' : 'w-4 h-4'} strokeWidth={2.25} />
      </span>
      <span className="truncate">{children}</span>
    </button>
  );
}

export function DirectorMonogramCard({
  variant = 'about',
  expanded = false,
}: {
  variant?: 'about' | 'practice';
  expanded?: boolean;
}) {
  const isPracticeExpanded = variant === 'practice' && expanded;
  const isAbout = variant === 'about';

  return (
    <div
      role="img"
      aria-label={`${BUSINESS_INFO.directorInitials} monogram for ${BUSINESS_INFO.director}, ${BUSINESS_INFO.directorTitle} at ${BUSINESS_INFO.name}`}
      className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-center select-none transition-colors duration-300 ${
        isAbout
          ? 'bg-gradient-to-br from-[#1C237D] via-[#0F135E] to-[#06064A]'
          : isPracticeExpanded
          ? 'bg-gradient-to-br from-[#A69DFA] via-[#9B92FA] to-[#7D73EC]'
          : 'bg-gradient-to-br from-[#E4ECFF] via-[#D3DFFE] to-[#BCCBFC]'
      }`}
    >
      {/* Subtle architectural diagonal geometry echoing the Hero split */}
      <svg
        viewBox="0 0 320 360"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M210 -20 L340 -20 L190 380 L60 380 Z"
          fill={isAbout ? '#3A56D4' : isPracticeExpanded ? '#FFFFFF' : '#090942'}
          fillOpacity={isAbout ? '0.16' : isPracticeExpanded ? '0.12' : '0.04'}
        />
        <line
          x1="200"
          y1="-10"
          x2="48"
          y2="370"
          stroke={isAbout ? '#9B92FA' : isPracticeExpanded ? '#FFFFFF' : '#090942'}
          strokeOpacity={isAbout ? '0.28' : isPracticeExpanded ? '0.32' : '0.1'}
          strokeWidth="1.2"
        />
        <circle
          cx="160"
          cy={isAbout ? '138' : '152'}
          r="92"
          stroke={isAbout ? '#9B92FA' : isPracticeExpanded ? '#FFFFFF' : '#090942'}
          strokeOpacity={isAbout ? '0.18' : isPracticeExpanded ? '0.26' : '0.1'}
          strokeWidth="1"
          strokeDasharray="4 5"
        />
      </svg>

      {/* Monogram Medallion */}
      <div
        className={`relative z-10 flex flex-col items-center ${
          isAbout ? '-mt-8' : isPracticeExpanded ? '-mt-10' : ''
        }`}
      >
        <div
          className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center border shadow-lg transition-all duration-300 ${
            isAbout
              ? 'bg-[#090B54]/85 border-[#9B92FA]/45 text-white shadow-[#03032B]/40'
              : isPracticeExpanded
              ? 'bg-[#090942] border-white/30 text-white shadow-[#090942]/25'
              : 'bg-white/85 border-[#090942]/15 text-[#090942] shadow-[#090942]/10'
          }`}
        >
          <BrandLogoMark
            className="w-5 h-4 mb-1"
            color={isAbout || isPracticeExpanded ? '#9B92FA' : '#5E55E0'}
          />
          <span className="font-display font-bold text-3xl sm:text-[34px] leading-none tracking-[-0.04em]">
            {BUSINESS_INFO.directorInitials}
          </span>
        </div>

        <span
          className={`mt-3 text-[11px] font-medium tracking-[0.14em] uppercase ${
            isAbout
              ? 'text-indigo-200/80'
              : isPracticeExpanded
              ? 'text-[#070648]/85'
              : 'text-[#31396B]'
          }`}
        >
          {BUSINESS_INFO.location}
        </span>
      </div>
    </div>
  );
}

export function DirectorMonogramAvatar() {
  return (
    <div
      role="img"
      aria-label={`${BUSINESS_INFO.directorInitials} monogram for ${BUSINESS_INFO.director}`}
      className="w-11 h-11 rounded-full shrink-0 bg-[#090942] text-white ring-2 ring-white/85 flex items-center justify-center font-display font-bold text-sm tracking-tight shadow-sm"
    >
      {BUSINESS_INFO.directorInitials}
    </div>
  );
}

export function HeroServiceStrip({
  onSelectService,
}: {
  onSelectService?: (serviceId: string) => void;
}) {
  const pillars = [
    { id: 'tax-advisory', label: 'Tax Advisory', icon: FileCheck2 },
    { id: 'accounting', label: 'Accounting', icon: Calculator },
    { id: 'business-registration', label: 'Registration', icon: Building2 },
    { id: 'property-land-services', label: 'Property & Land', icon: MapPinned },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-3 text-white/95">
      {pillars.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectService?.(item.id)}
            className="inline-flex items-center gap-2 opacity-90 hover:opacity-100 hover:text-[#C7C1FF] transition-colors cursor-pointer"
          >
            <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#9B92FA] shrink-0" strokeWidth={2} />
            <span className="font-display font-semibold text-xs sm:text-sm tracking-tight whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function CircularSealBadge({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Explore Tokuma Consults services"
      className="group relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#090942]/20 bg-[#C5D5FE]/50 hover:bg-[#B8CBFD] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#090942]"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow p-1.5"
        aria-hidden="true"
      >
        <defs>
          <path
            id="tokumaSealCirclePath"
            d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
          />
        </defs>
        <text
          fill="#1B2358"
          fontSize="8.8"
          fontWeight="600"
          letterSpacing="2.1"
          className="font-display uppercase"
        >
          <textPath href="#tokumaSealCirclePath" startOffset="0%">
            CLARITY &amp; COMPLIANCE • TOKUMA •
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto w-11 h-11 rounded-full border border-[#090942]/18 flex items-center justify-center text-[#090942] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#090942] group-hover:text-white">
        <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
      </span>
    </button>
  );
}

export function HeroLineArt() {
  return (
    <>
      <svg
        viewBox="0 0 96 114"
        fill="none"
        className="pointer-events-none select-none hidden lg:block absolute top-24 left-[44%] w-20 h-24 text-indigo-300/20 -rotate-12"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="84" height="102" rx="12" stroke="currentColor" strokeWidth="2" />
        <rect x="18" y="18" width="60" height="22" rx="5" stroke="currentColor" strokeWidth="1.8" />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={18 + col * 22}
              y={50 + row * 17}
              width="14"
              height="11"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          ))
        )}
      </svg>

      <svg
        viewBox="0 0 110 96"
        fill="none"
        className="pointer-events-none select-none hidden sm:block absolute bottom-20 left-3 lg:left-6 w-24 h-20 text-indigo-300/20"
        aria-hidden="true"
      >
        <rect x="14" y="10" width="54" height="72" rx="8" stroke="currentColor" strokeWidth="1.7" />
        <line x1="25" y1="28" x2="57" y2="28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="25" y1="40" x2="57" y2="40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="25" y1="52" x2="45" y2="52" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="72" cy="64" r="18" stroke="currentColor" strokeWidth="1.7" />
        <path d="M64 64L69.5 69.5L80 58.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Tokuma Consults',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161B68] via-[#262D8F] to-[#4A49B8] text-white/90 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandLogoMark className="w-9 h-7 mb-2 text-[#9B92FA]" />
        <span className="font-display text-xs font-medium tracking-wide opacity-80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
