import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgressBar } from './components/brand/MotionPrimitives';
import { HeroSection } from './components/sections/HeroSection';
import { PlatformsSection } from './components/sections/PlatformsSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { QuickCommerceSection } from './components/sections/QuickCommerceSection';
import { SelectedWorkSection } from './components/sections/SelectedWorkSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { ShowOffSection } from './components/sections/ShowOffSection';
import { WhyUsSection } from './components/sections/WhyUsSection';
import { AboutSection } from './components/sections/AboutSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FaqSection } from './components/sections/FaqSection';
import { PreFooterCtaSection } from './components/sections/PreFooterCtaSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { EnquiryModal } from './components/lead-capture/EnquiryModal';

export const App: React.FC = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenContact = (service?: string) => {
    setSelectedService(service);
    setIsEnquiryOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-[#000000] text-ink-50 flex flex-col font-sans selection:bg-gold-400/25 selection:text-gold-100 antialiased">
      {/* Top Brushed Gold Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* 01. Pill Navigation Bar */}
      <Navbar onOpenContact={() => handleOpenContact()} />

      <main className="flex-1 w-full max-w-[100vw] overflow-x-clip">
        {/* 02. Kinetic Branded Hero & Channel Marquee */}
        <HeroSection onOpenContact={() => handleOpenContact()} />

        {/* 03. Channel Mastery Cards */}
        <PlatformsSection />

        {/* 04. Sticky Split Core Services Architecture */}
        <ServicesSection onSelectService={(s) => handleOpenContact(s)} />

        {/* 05. Dedicated Quick Commerce Section */}
        <QuickCommerceSection onSelectService={(s) => handleOpenContact(s)} />

        {/* 06. Selected Work Showcase Deck */}
        <SelectedWorkSection onOpenContact={() => handleOpenContact()} />

        {/* 07. Interactive Growth Loop */}
        <ApproachSection onOpenContact={() => handleOpenContact()} />

        {/* 08. Show-Off Section (Animated Count-Up Proof) */}
        <ShowOffSection onOpenContact={() => handleOpenContact()} />

        {/* 09. Why Choose Us (6 Pillars) */}
        <WhyUsSection />

        {/* 10. About Us */}
        <AboutSection onOpenContact={() => handleOpenContact()} />

        {/* 11. Client Perspectives */}
        <TestimonialsSection onOpenContact={() => handleOpenContact()} />

        {/* 12. Frequently Asked Questions */}
        <FaqSection />

        {/* 13. Bold Branded Pre-Footer CTA */}
        <PreFooterCtaSection onOpenContact={() => handleOpenContact()} />

        {/* 14. Contact & Growth Inquiry */}
        <ContactSection />
      </main>

      {/* 15. Structured Footer */}
      <Footer onOpenContact={() => handleOpenContact()} />

      {/* Direct Quick-Inquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
};

export default App;
