/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChatWidget } from './components/ChatWidget';
import { ContactSection } from './components/ContactSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { EmergencyPlumbersSection } from './components/EmergencyPlumbersSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LostRevenueCalculator } from './components/LostRevenueCalculator';
import { SolutionsSection } from './components/SolutionsSection';
import { WhyAivoraSection } from './components/WhyAivoraSection';
import { SolutionOption } from './data/aivoraContent';

export default function App() {
  const [selectedSolution, setSelectedSolution] =
    useState<SolutionOption>('AI Customer Support');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSolution = (solution: SolutionOption) => {
    setSelectedSolution(solution);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F4F1EB] text-[#101820] flex flex-col">
      <Header onBookConsultation={scrollToContact} />

      <main id="main-content" className="flex-1">
        <HeroSection onBookConsultation={scrollToContact} />
        <AboutSection />
        <LostRevenueCalculator onBookConsultation={scrollToContact} />
        <EmergencyPlumbersSection />
        <SolutionsSection onSelectSolution={handleSelectSolution} />
        <HowItWorksSection />
        <WhyAivoraSection />
        <CtaBannerSection onBookConsultation={scrollToContact} />
        <ContactSection
          selectedSolution={selectedSolution}
          onSolutionChange={setSelectedSolution}
        />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
