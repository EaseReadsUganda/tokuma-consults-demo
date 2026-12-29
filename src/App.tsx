import React, { useState } from 'react';
import { CORE_SERVICES, ServiceItem } from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Footer } from './components/Footer';
import {
  FullProcessModal,
  InquiryModal,
  ServiceDetailModal,
} from './components/Modals';

export default function App() {
  const [inquiryState, setInquiryState] = useState<{
    open: boolean;
    service?: string;
  }>({ open: false });

  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [processModalOpen, setProcessModalOpen] = useState(false);

  const openInquiry = (service?: string) => {
    setInquiryState({ open: true, service });
  };

  const handleSelectServiceById = (id: string) => {
    const found = CORE_SERVICES.find((s) => s.id === id);
    if (found) setSelectedService(found);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05054A] text-[#090942]">
      <Navbar
        onOpenInquiry={(service) => openInquiry(service)}
        onSelectService={handleSelectServiceById}
      />

      <main className="flex-1">
        <HeroSection
          onOpenInquiry={() => openInquiry()}
          onSelectService={handleSelectServiceById}
        />
        <AboutSection onOpenInquiry={() => openInquiry()} />
        <ServicesSection onOpenService={(service) => setSelectedService(service)} />
        <ProcessSection onOpenFullProcess={() => setProcessModalOpen(true)} />
        <LeadershipSection
          onOpenInquiry={(topic) => openInquiry(topic)}
          onSelectService={handleSelectServiceById}
        />
      </main>

      <Footer onOpenInquiry={() => openInquiry()} />

      {inquiryState.open && (
        <InquiryModal
          initialService={inquiryState.service}
          onClose={() => setInquiryState({ open: false })}
        />
      )}

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequestConsultation={(serviceTitle) => openInquiry(serviceTitle)}
        />
      )}

      {processModalOpen && (
        <FullProcessModal
          onClose={() => setProcessModalOpen(false)}
          onRequestConsultation={() => openInquiry()}
        />
      )}
    </div>
  );
}
