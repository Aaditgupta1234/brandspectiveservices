import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgressBar } from './components/brand/MotionPrimitives';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyUsSection } from './components/sections/WhyUsSection';
import { QuickCommerceSection } from './components/sections/QuickCommerceSection';
import { SelectedWorkSection } from './components/sections/SelectedWorkSection';
import { GrowthEstimatorSection } from './components/sections/GrowthEstimatorSection';
import { CreativeRetentionSection } from './components/sections/CreativeRetentionSection';
import { PartnershipTiersSection } from './components/sections/PartnershipTiersSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { AboutSection } from './components/sections/AboutSection';
import { PlaybooksSection } from './components/sections/PlaybooksSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { EnquiryModal } from './components/lead-capture/EnquiryModal';
import { FloatingWhatsAppButton } from './components/lead-capture/FloatingWhatsAppButton';

export const App: React.FC = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenContact = (service?: string) => {
    setSelectedService(service);
    setIsEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-[#000000] text-ink-50 flex flex-col font-sans selection:bg-gold-400/25 selection:text-gold-100 antialiased">
        <ScrollProgressBar />

        {/* 01. Scroll-Spy Header Bar */}
        <Navbar onOpenContact={() => handleOpenContact()} />

        <main className="flex-1 w-full max-w-[100vw] overflow-x-clip">
          {/* 02. Pure Black Split Hero with Animated Commerce Showcase */}
          <HeroSection onOpenContact={() => handleOpenContact()} />

          {/* 03. Warm Cream Core Services Band + Deep-Dive Modals */}
          <ServicesSection onSelectService={(s) => handleOpenContact(s)} />

          {/* 04. Pure Black Why Choose Us + Agency Comparison + Cream CTA */}
          <WhyUsSection onOpenContact={() => handleOpenContact()} />

          {/* 05. Warm Cream Dedicated Quick Commerce Section */}
          <QuickCommerceSection onSelectService={(s) => handleOpenContact(s)} />

          {/* 06. Pure Black Interactive Analytics Console & Case Studies */}
          <SelectedWorkSection onOpenContact={(s) => handleOpenContact(s)} />

          {/* 07. Warm Cream Growth Potential Estimator */}
          <GrowthEstimatorSection onOpenContact={(s) => handleOpenContact(s)} />

          {/* 08. Pure Black Creative & Retention Preview Studio */}
          <CreativeRetentionSection onOpenContact={(s) => handleOpenContact(s)} />

          {/* 09. Warm Cream Partnership Scope Tiers */}
          <PartnershipTiersSection onOpenContact={(s) => handleOpenContact(s)} />

          {/* 10. Pure Black Sectors & Client Testimonials */}
          <TestimonialsSection onOpenContact={() => handleOpenContact()} />

          {/* 11. Warm Cream About Us */}
          <AboutSection onOpenContact={() => handleOpenContact()} />

          {/* 12. Pure Black Growth Playbooks Reader */}
          <PlaybooksSection onOpenContact={(s) => handleOpenContact(s)} />

          {/* 13. Warm Cream FAQ Accordion */}
          <FaqSection />

          {/* 14. Pure Black Contact & Growth Inquiry */}
          <ContactSection />
        </main>

        {/* 15. Structured Black & Gold Footer */}
        <Footer onOpenContact={() => handleOpenContact()} />

        {/* Persistent Quick-Chat WhatsApp Pill */}
        <FloatingWhatsAppButton />

        {/* Direct Quick-Inquiry Modal */}
        <EnquiryModal
          isOpen={isEnquiryOpen}
          onClose={() => setIsEnquiryOpen(false)}
          defaultService={selectedService}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
