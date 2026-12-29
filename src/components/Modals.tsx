import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  PROCESS_STEPS,
  ServiceItem,
} from '../data/siteData';
import { BrandLogoMark, PillCtaButton, SafeImage } from './BrandAssets';

function ModalBackdrop({
  onClose,
  children,
  titleId,
}: {
  onClose: () => void;
  children: React.ReactNode;
  titleId: string;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03032B]/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function InquiryModal({
  initialService,
  onClose,
}: {
  initialService?: string;
  onClose: () => void;
}) {
  const validInitial =
    CORE_SERVICES.find((s) => s.title === initialService)?.title ??
    CORE_SERVICES[0].title;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(validInitial);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const buildMailtoHref = () => {
    const subject = `Consultation Inquiry: ${service} — ${BUSINESS_INFO.name}`;
    const bodyLines = [
      `Hello ${BUSINESS_INFO.director},`,
      '',
      `Name: ${name || 'Prospective Client'}`,
      email ? `Email: ${email}` : null,
      company ? `Business/Organisation: ${company}` : null,
      `Service Needed: ${service}`,
      notes ? `\nDetails:\n${notes}` : null,
    ].filter(Boolean);
    return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <ModalBackdrop onClose={onClose} titleId="inquiry-modal-title">
      <div className="rounded-3xl bg-[#07074D] text-white border border-white/15 shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs text-[#B9B2FF] font-medium">
              <BrandLogoMark className="w-4 h-3.5 text-[#9B92FA]" />
              <span>{BUSINESS_INFO.name}</span>
            </div>
            <h3
              id="inquiry-modal-title"
              className="mt-2 font-display font-bold text-2xl text-white tracking-tight"
            >
              {submitted ? 'Inquiry Ready to Send' : 'Get In Touch With Our Practice'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="w-14 h-14 rounded-full bg-[#9B92FA]/20 text-[#9B92FA] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <p className="mt-4 text-base text-white font-medium">
                Thank you, {name}. Your inquiry for{' '}
                <span className="text-[#B9B2FF]">{service}</span> is prepared for{' '}
                {BUSINESS_INFO.director}.
              </p>
              <p className="mt-2 text-sm text-indigo-200/75">
                Send it directly via email to{' '}
                <a
                  href={buildMailtoHref()}
                  className="text-white underline underline-offset-2"
                >
                  {BUSINESS_INFO.email}
                </a>
                .
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9B92FA] hover:bg-[#8A7FF6] text-[#070648] font-display font-semibold px-5 py-2.5 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email to {BUSINESS_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-indigo-200 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-500/15 border border-rose-400/35 px-4 py-2.5 text-sm text-rose-200"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tc-name" className="block text-xs font-medium text-indigo-200 mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="tc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/45 focus:outline-none focus:border-[#9B92FA]"
                  />
                </div>
                <div>
                  <label htmlFor="tc-email" className="block text-xs font-medium text-indigo-200 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="tc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.ug"
                    className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/45 focus:outline-none focus:border-[#9B92FA]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tc-company" className="block text-xs font-medium text-indigo-200 mb-1.5">
                    Business / Organisation (Optional)
                  </label>
                  <input
                    id="tc-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your business name"
                    className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/45 focus:outline-none focus:border-[#9B92FA]"
                  />
                </div>
                <div>
                  <label htmlFor="tc-service" className="block text-xs font-medium text-indigo-200 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="tc-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl bg-[#0D0F66] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#9B92FA]"
                  >
                    {CORE_SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="tc-notes" className="block text-xs font-medium text-indigo-200 mb-1.5">
                  How Can We Help? (Optional)
                </label>
                <textarea
                  id="tc-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share brief context on your tax, accounting, registration, or land documentation needs..."
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/45 focus:outline-none focus:border-[#9B92FA] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1 text-xs text-indigo-200/80">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-white underline underline-offset-2"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#9B92FA]" />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9B92FA]" />
                    <span>{BUSINESS_INFO.location}</span>
                  </span>
                </div>
                <PillCtaButton type="submit">Send Inquiry</PillCtaButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function ServiceDetailModal({
  service,
  onClose,
  onRequestConsultation,
}: {
  service: ServiceItem;
  onClose: () => void;
  onRequestConsultation: (serviceTitle: string) => void;
}) {
  return (
    <ModalBackdrop onClose={onClose} titleId="service-detail-modal-title">
      <div className="rounded-3xl bg-[#07074D] text-white border border-white/15 shadow-2xl overflow-hidden">
        <div className="relative h-52 sm:h-60 overflow-hidden bg-[#131561]">
          <SafeImage
            src={service.image}
            alt={service.imageAlt}
            fallbackLabel={service.title}
            className={`w-full h-full object-cover ${service.objectPosition ?? 'object-center'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07074D] via-[#07074D]/55 to-black/20" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#05054A]/80 hover:bg-[#05054A] border border-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <div className="flex items-center gap-2 text-xs text-[#C7C1FF] font-medium">
              <span>{service.category}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_INFO.location}</span>
            </div>
            <h3
              id="service-detail-modal-title"
              className="mt-1.5 font-display font-bold text-2xl sm:text-[26px] text-white leading-tight"
            >
              {service.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h4 className="font-display font-semibold text-sm text-white">Overview</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/80">{service.overview}</p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm text-white">Key Areas Covered</h4>
            <ul className="mt-2 space-y-2">
              {service.scope.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-indigo-100/85">
                  <CheckCircle2 className="w-4 h-4 text-[#9B92FA] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm text-white">Who This Supports</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/80">
              {service.whoItHelps}
            </p>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-indigo-200 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <PillCtaButton
              size="sm"
              onClick={() => {
                onClose();
                onRequestConsultation(service.title);
              }}
            >
              Inquire About {service.title}
            </PillCtaButton>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}

export function FullProcessModal({
  onClose,
  onRequestConsultation,
}: {
  onClose: () => void;
  onRequestConsultation: () => void;
}) {
  return (
    <ModalBackdrop onClose={onClose} titleId="full-process-modal-title">
      <div className="rounded-3xl bg-[#C5D5FE] text-[#090942] border border-white/60 shadow-2xl overflow-hidden">
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#090942]/10 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#28305E] font-medium">
              <span>{BUSINESS_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span>{BUSINESS_INFO.location}</span>
            </div>
            <h3
              id="full-process-modal-title"
              className="mt-1 font-display font-bold text-2xl text-[#090942]"
            >
              How We Work
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close process overview"
            className="w-9 h-9 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#090942] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-4 max-h-[68vh] overflow-y-auto">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.id}
              className="rounded-2xl bg-[#DCE6FF] border border-white/60 p-5"
            >
              <div className="text-xs font-semibold text-[#454D7A] tabular-nums">
                {step.stepNumber}
              </div>
              <h4 className="mt-1 font-display font-bold text-base text-[#090942]">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#28305E]">
                {step.summary}
              </p>
              <p className="mt-3 text-xs font-medium text-[#3C4473]">
                Deliverable: {step.deliverable}
              </p>
            </div>
          ))}

          <div className="pt-2 flex justify-end">
            <PillCtaButton
              size="sm"
              onClick={() => {
                onClose();
                onRequestConsultation();
              }}
            >
              Start a Conversation
            </PillCtaButton>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}
