export const BUSINESS_INFO = {
  name: 'Tokuma Consults',
  director: 'Tokuma Joel',
  directorInitials: 'TJ',
  directorTitle: 'Director',
  location: 'Kampala, Uganda',
  email: 'tokumajoel@gmail.com',
  tagline: 'Clarity and compliance for Ugandan businesses.',
  demoCredit: 'Demo concept by Logicstac Studio',
} as const;

export const ASSETS = {
  advisoryCollab: '/src/assets/images/advisory_collab.jpg',
  officeConsultation: '/src/assets/images/office_consultation.jpg',
  registrationAdvisory: '/src/assets/images/registration_advisory.jpg',
  taxAdvisory: '/src/assets/images/tax_advisory.jpg',
  accountingAdvisory: '/src/assets/images/accounting_advisory.jpg',
  workspaceDesk: '/src/assets/images/workspace_desk.jpg',
} as const;

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'clarity-compliance',
    kicker: 'Clarity & Compliance for Ugandan Businesses',
    headline: 'Advisory That Helps Your Business Grow With Confidence',
    description:
      'Based in Kampala, Uganda, Tokuma Consults supports entrepreneurs, enterprises, and property owners with dependable Tax Advisory, Accounting, Business Registration, and Property & Land Services.',
    image: ASSETS.advisoryCollab,
    imageAlt: 'Business professionals reviewing compliance and accounting records on a laptop',
    objectPosition: 'object-center',
  },
  {
    id: 'structured-accounting',
    kicker: 'Disciplined Financial & Tax Governance',
    headline: 'Structured Accounting Built for Lasting Compliance',
    description:
      'We help Ugandan businesses maintain orderly books, prepare timely statutory returns, and understand their financial position clearly so leadership can make informed decisions.',
    image: ASSETS.officeConsultation,
    imageAlt: 'Professionals discussing financial organisation in a sunlit office',
    objectPosition: 'object-center',
  },
  {
    id: 'registration-property',
    kicker: 'Company Formation & Property Documentation',
    headline: 'End-to-End Registration and Land Advisory',
    description:
      'From formalising a new company to navigating land title documentation and property transactions in Uganda, we guide every step with thoroughness and transparency.',
    image: ASSETS.workspaceDesk,
    imageAlt: 'Business owner reviewing organised compliance documentation at a sunlit desk',
    objectPosition: 'object-[65%_center]',
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  overview: string;
  scope: string[];
  whoItHelps: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'tax-advisory',
    title: 'Tax Advisory',
    category: 'Statutory Compliance',
    shortDescription:
      'Practical tax planning, return preparation, and compliance support aligned with Ugandan tax regulations.',
    image: ASSETS.taxAdvisory,
    imageAlt: 'Tax advisory and statutory compliance guidance in Kampala, Uganda',
    objectPosition: 'object-top',
    overview:
      'We guide Ugandan businesses and individuals through their tax obligations with clear documentation, proactive planning, and structured filing schedules so compliance remains straightforward year-round.',
    scope: [
      'Routine tax compliance reviews and filing preparation',
      'Guidance on income tax, VAT, PAYE, and withholding obligations',
      'Advisory on tax registrations, reconciliations, and statutory correspondence',
      'Year-round planning to prevent avoidable compliance gaps',
    ],
    whoItHelps:
      'Growing companies, sole proprietors, and organisations seeking calm, dependable tax compliance across Uganda.',
  },
  {
    id: 'accounting',
    title: 'Accounting',
    category: 'Financial Clarity',
    shortDescription:
      'Orderly bookkeeping, management accounts, and financial reporting designed for clear day-to-day oversight.',
    image: ASSETS.accountingAdvisory,
    imageAlt: 'Accounting and financial reporting services for Ugandan businesses',
    objectPosition: 'object-top',
    overview:
      'Clean financial records are the foundation of sound business decisions. Tokuma Consults establishes practical bookkeeping routines and clear periodic statements tailored to how your business operates.',
    scope: [
      'Structured bookkeeping and ledger maintenance',
      'Monthly and annual financial statement preparation',
      'Bank reconciliations, expense tracking, and internal record controls',
      'Management reporting to support budgeting and operational clarity',
    ],
    whoItHelps:
      'SMEs, founders, and finance teams that need reliable, transparent accounts without administrative clutter.',
  },
  {
    id: 'business-registration',
    title: 'Business Registration',
    category: 'Entity Setup',
    shortDescription:
      'End-to-end assistance with company incorporation, statutory filings, and essential business registrations.',
    image: ASSETS.registrationAdvisory,
    imageAlt: 'Business registration and corporate filing support in Uganda',
    objectPosition: 'object-top',
    overview:
      'Starting or formalising a venture in Uganda requires accurate paperwork and clear sequencing. We assist founders through entity selection, registration filings, and ongoing statutory record upkeep.',
    scope: [
      'Name reservation and company or business name incorporation support',
      'Preparation of constitutional documents and statutory forms',
      'Post-incorporation compliance checklists and annual return filings',
      'Updates to company particulars, directorships, and business records',
    ],
    whoItHelps:
      'New founders, expanding enterprises, and local or international investors formalising operations in Kampala and across Uganda.',
  },
  {
    id: 'property-land-services',
    title: 'Property & Land Services',
    category: 'Real Estate Support',
    shortDescription:
      'Careful guidance on land documentation, title verification processes, and property transaction compliance.',
    image: ASSETS.advisoryCollab,
    imageAlt: 'Property and land documentation advisory in Kampala, Uganda',
    objectPosition: 'object-center',
    overview:
      'Property and land transactions require diligence and verified records. Tokuma Consults provides structured advisory support to help buyers, owners, and businesses manage land documentation responsibly.',
    scope: [
      'Support with land title verification and documentation due diligence',
      'Guidance through property transfer procedures and stamp duty compliance',
      'Advisory on property ownership records and lease documentation',
      'Coordinated administrative follow-up for clear, orderly transactions',
    ],
    whoItHelps:
      'Property owners, commercial investors, and businesses acquiring, transferring, or formalising land and real estate assets in Uganda.',
  },
];

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  deliverable: string;
  sceneImage: string;
  sceneAlt: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step-1',
    stepNumber: 'Step 01',
    title: 'Discovery & Scope Review',
    summary:
      'We begin with a focused conversation to understand your business structure, current compliance position, and immediate priorities across tax, accounting, registration, or property matters.',
    deliverable: 'Clear summary of requirements & recommended next steps',
    sceneImage: ASSETS.workspaceDesk,
    sceneAlt: 'Preparing initial business records at a sunlit desk',
  },
  {
    id: 'step-2',
    stepNumber: 'Step 02',
    title: 'Document Audit & Organisation',
    summary:
      'Our practice reviews existing financial records, registration certificates, tax filings, or land documentation to identify gaps early and organise everything into a clear working file.',
    deliverable: 'Structured document checklist & compliance roadmap',
    sceneImage: ASSETS.advisoryCollab,
    sceneAlt: 'Organising business compliance files together on a laptop',
  },
  {
    id: 'step-3',
    stepNumber: 'Step 03',
    title: 'Execution & Statutory Filing',
    summary:
      'We carry out the agreed accounting work, tax return preparation, registration submissions, or property documentation procedures with thorough attention to Ugandan regulatory standards.',
    deliverable: 'Completed filings, statements, or verified documentation',
    sceneImage: ASSETS.officeConsultation,
    sceneAlt: 'Reviewing completed statutory compliance deliverables',
  },
  {
    id: 'step-4',
    stepNumber: 'Step 04',
    title: 'Ongoing Clarity & Support',
    summary:
      'Beyond one-off filings, Tokuma Consults provides practical ongoing guidance so you stay ahead of statutory deadlines, maintain clean records, and operate with peace of mind.',
    deliverable: 'Recurring compliance calendar & direct director access',
    sceneImage: ASSETS.workspaceDesk,
    sceneAlt: 'Working calmly with organised compliance records at a desk',
  },
];

export interface PracticeHighlightCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt: string;
  isDirector?: boolean;
  serviceId?: string;
}

export const PRACTICE_CARDS: PracticeHighlightCard[] = [
  {
    id: 'pillar-tax',
    title: 'Tax Advisory',
    subtitle: 'Statutory Tax Compliance',
    description: 'Structured tax planning and timely filing support for Ugandan businesses.',
    image: ASSETS.taxAdvisory,
    imageAlt: 'Tax Advisory practice area at Tokuma Consults',
    serviceId: 'tax-advisory',
  },
  {
    id: 'director-tokuma-joel',
    title: 'Tokuma Joel',
    subtitle: 'Director, Tokuma Consults',
    description: 'Leading clarity and compliance advisory for businesses in Kampala, Uganda.',
    imageAlt: 'TJ monogram emblem representing Director Tokuma Joel',
    isDirector: true,
  },
  {
    id: 'pillar-accounting',
    title: 'Accounting',
    subtitle: 'Bookkeeping & Reporting',
    description: 'Accurate financial records and periodic statements for confident decisions.',
    image: ASSETS.accountingAdvisory,
    imageAlt: 'Accounting practice area at Tokuma Consults',
    serviceId: 'accounting',
  },
  {
    id: 'pillar-registration',
    title: 'Business Registration',
    subtitle: 'Company Setup & Filings',
    description: 'Guided business incorporation and statutory compliance setup in Uganda.',
    image: ASSETS.registrationAdvisory,
    imageAlt: 'Business Registration practice area at Tokuma Consults',
    serviceId: 'business-registration',
  },
  {
    id: 'pillar-property',
    title: 'Property & Land Services',
    subtitle: 'Documentation & Transfers',
    description: 'Diligent support for land title checks and property transaction compliance.',
    image: ASSETS.advisoryCollab,
    imageAlt: 'Property & Land Services practice area at Tokuma Consults',
    serviceId: 'property-land-services',
  },
];
