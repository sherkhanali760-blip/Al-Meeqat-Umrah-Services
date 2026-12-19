/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PackagesSection } from './components/PackagesSection';
import { JourneySection } from './components/JourneySection';
import { InquirySection } from './components/InquirySection';
import { Footer } from './components/Footer';
import type { UmrahPackage } from './data/umrahData';

export default function App() {
  const [prefilledMessage, setPrefilledMessage] = useState('');
  const [prefillVersion, setPrefillVersion] = useState(0);

  const handleSelectPackage = (pkg: UmrahPackage) => {
    setPrefilledMessage(
      `Assalamu Alaikum, I would like to inquire about the "${pkg.title}" (${pkg.duration}, starting from ${pkg.priceFrom} per pilgrim). Please share upcoming departure dates and availability.`
    );
    setPrefillVersion((prev) => prev + 1);
    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9F7] text-[#141E1B]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <JourneySection />
        <InquirySection
          prefilledMessage={prefilledMessage}
          prefillVersion={prefillVersion}
        />
      </main>
      <Footer />
    </div>
  );
}
