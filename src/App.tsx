/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import VideosSection from './components/VideosSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ReelLightboxModal from './components/ReelLightboxModal';
import type { VideoReelItem } from './data/portfolioData';

export default function App() {
  const [activeReel, setActiveReel] = useState<VideoReelItem | null>(null);
  const [selectedService, setSelectedService] = useState<string>('Promotion Ads');

  const handleBookService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050409] text-zinc-100">
      <Header />

      <main>
        <HeroSection onOpenReel={setActiveReel} />
        <AboutSection />
        <SkillsSection />
        <VideosSection onOpenReel={setActiveReel} />
        <ProjectsSection />
        <ServicesSection onSelectService={handleBookService} />
        <ExperienceSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <ReelLightboxModal reel={activeReel} onClose={() => setActiveReel(null)} />
    </div>
  );
}
