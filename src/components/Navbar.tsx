import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Mail, Search, Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogoMark, PillCtaButton } from './BrandAssets';
import { BUSINESS_INFO, CORE_SERVICES, PROCESS_STEPS } from '../data/siteData';

interface NavbarProps {
  onOpenInquiry: (defaultService?: string) => void;
  onSelectService: (id: string) => void;
}

type DropdownKey = 'overview' | 'services' | 'process' | null;

export function Navbar({ onOpenInquiry, onSelectService }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
        setSearchOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const query = searchQuery.trim().toLowerCase();
  const matchedServices = query
    ? CORE_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.shortDescription.toLowerCase().includes(query) ||
          s.category.toLowerCase().includes(query)
      )
    : CORE_SERVICES;

  const matchedSteps = query
    ? PROCESS_STEPS.filter(
        (step) =>
          step.title.toLowerCase().includes(query) ||
          step.summary.toLowerCase().includes(query)
      )
    : [];

  const matchesDirector =
    query.length > 0 &&
    (BUSINESS_INFO.director.toLowerCase().includes(query) ||
      'director'.includes(query) ||
      'kampala'.includes(query));

  const scrollToSection = (id: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Backdrop for mobile menu overlay so tapping outside closes cleanly */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#03032B]/60 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'pt-2.5 pb-2 px-3.5 sm:px-6' : 'pt-4 sm:pt-7 px-3.5 sm:px-6 lg:px-10'
        }`}
      >
        <div className="max-w-[1220px] mx-auto relative">
          <div
            className={`flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 rounded-full px-3.5 sm:px-6 py-2 sm:py-2.5 border transition-all duration-300 ${
              scrolled
                ? 'bg-[#07074D]/95 backdrop-blur-xl border-white/18 shadow-xl shadow-[#03032B]/30'
                : 'bg-[#1D1F5A]/60 backdrop-blur-md border-white/18 shadow-lg shadow-black/15'
            }`}
          >
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="inline-flex items-center gap-2 text-white font-display font-bold text-[17px] sm:text-xl tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B92FA] rounded-full px-0.5"
            >
              <BrandLogoMark className="w-6 h-5 sm:w-7 sm:h-5.5 text-white shrink-0" />
              <span>{BUSINESS_INFO.name}</span>
            </a>

            {/* Zone 2: Center Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7 text-[14px] font-medium text-white/90"
            >
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Home
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'overview' ? null : 'overview')}
                  aria-expanded={openDropdown === 'overview'}
                  className="inline-flex items-center gap-1 hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>About</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'overview' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'overview' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-56 rounded-2xl bg-[#0A0B52] border border-white/15 shadow-2xl p-2 text-white">
                    {[
                      { label: 'About Our Practice', target: 'about' },
                      { label: 'Our Core Services', target: 'services' },
                      { label: 'How We Work', target: 'process' },
                      { label: 'Leadership & Practice', target: 'practice' },
                      { label: 'Contact Details', target: 'contact' },
                    ].map((item) => (
                      <button
                        key={item.target}
                        type="button"
                        onClick={() => scrollToSection(item.target)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
                  aria-expanded={openDropdown === 'services'}
                  className="inline-flex items-center gap-1 hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'services' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 rounded-2xl bg-[#0A0B52] border border-white/15 shadow-2xl p-2.5 text-white">
                    {CORE_SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onSelectService(service.id);
                        }}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center justify-between text-sm font-semibold text-white group-hover:text-[#B9B2FF]">
                          <span>{service.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                        </div>
                        <p className="text-xs text-indigo-200/75 mt-0.5 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('process')}
                className="hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Process
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'process' ? null : 'process')}
                  aria-expanded={openDropdown === 'process'}
                  className="inline-flex items-center gap-1 hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Practice</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'process' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'process' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72 rounded-2xl bg-[#0A0B52] border border-white/15 shadow-2xl p-2.5 text-white">
                    <div className="px-3 py-1.5 text-[11px] font-medium text-indigo-200/60">
                      How We Engage
                    </div>
                    {PROCESS_STEPS.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => scrollToSection('process')}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="text-sm font-medium text-white">
                          {step.stepNumber} · {step.title}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="hover:text-[#B9B2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Contact
              </button>
            </nav>

            {/* Zone 3: Search + Primary CTA */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  setMobileMenuOpen(false);
                  setSearchOpen((v) => !v);
                }}
                aria-label="Search services and process steps"
                aria-expanded={searchOpen}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={2} />
              </button>

              <div className="hidden sm:block">
                <PillCtaButton size="sm" onClick={() => onOpenInquiry()}>
                  Get In Touch
                </PillCtaButton>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setMobileMenuOpen((v) => !v);
                }}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Instant Search Popover */}
          {searchOpen && (
            <div className="absolute right-0 mt-3 w-full sm:w-[400px] rounded-2xl bg-[#090A50] border border-white/15 shadow-2xl p-4 text-white z-50">
              <div className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/15">
                <Search className="w-4 h-4 text-indigo-200/80 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tax, accounting, registration, land..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-indigo-200/55 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-indigo-200/70 hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="mt-3.5 space-y-3 max-h-72 overflow-y-auto">
                {matchedServices.length > 0 && (
                  <div>
                    <div className="text-[11px] font-medium text-indigo-200/60 px-2 mb-1">
                      Services
                    </div>
                    {matchedServices.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onSelectService(s.id);
                        }}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-sm font-medium text-white">{s.title}</div>
                          <div className="text-xs text-indigo-200/70">{s.category}</div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#9B92FA] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}

                {matchedSteps.length > 0 && (
                  <div>
                    <div className="text-[11px] font-medium text-indigo-200/60 px-2 mb-1">
                      How We Work
                    </div>
                    {matchedSteps.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => scrollToSection('process')}
                        className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="text-sm font-medium text-white">
                          {step.stepNumber} · {step.title}
                        </div>
                        <div className="text-xs text-indigo-200/70 line-clamp-1">
                          {step.deliverable}
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {matchesDirector && (
                  <div>
                    <div className="text-[11px] font-medium text-indigo-200/60 px-2 mb-1">
                      Leadership
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('practice')}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-medium text-white">{BUSINESS_INFO.director}</div>
                      <div className="text-xs text-indigo-200/70">
                        {BUSINESS_INFO.directorTitle}, {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
                      </div>
                    </button>
                  </div>
                )}

                {query && matchedServices.length === 0 && matchedSteps.length === 0 && !matchesDirector && (
                  <p className="text-xs text-indigo-200/75 px-2 py-3">
                    No direct matches for &ldquo;{searchQuery}&rdquo;. Try searching tax, accounting, registration, or land.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Mobile Menu Overlay Drawer */}
          {mobileMenuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile Navigation"
              className="lg:hidden mt-2.5 rounded-3xl bg-[#090A50] border border-white/15 shadow-2xl p-4 sm:p-5 text-white max-h-[calc(100vh-5.5rem)] overflow-y-auto"
            >
              <div className="flex flex-col gap-1">
                {[
                  { label: 'Home', id: 'hero' },
                  { label: 'About Us', id: 'about' },
                  { label: 'Our Services', id: 'services' },
                  { label: 'How We Work', id: 'process' },
                  { label: 'Leadership & Practice', id: 'practice' },
                  { label: 'Contact', id: 'contact' },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="block text-left px-4 py-3 rounded-xl text-[15px] font-medium text-white/95 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                <PillCtaButton
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full justify-center"
                >
                  Get In Touch
                </PillCtaButton>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2 text-xs text-indigo-200 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#9B92FA]" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
