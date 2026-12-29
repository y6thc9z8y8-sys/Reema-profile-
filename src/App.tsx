import { useState } from 'react';
import { Header } from './components/Header';
import { HeroKineticStage } from './components/HeroKineticStage';
import { MotionLabShowcase } from './components/MotionLabShowcase';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndContact } from './components/ProcessAndContact';
import { LightboxModal } from './components/LightboxModal';
import type { WorkScreen } from './data/portfolio';

export default function App() {
  const [selectedScreen, setSelectedScreen] = useState<WorkScreen | null>(null);
  const [requestedService, setRequestedService] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestService = (serviceTitle: string) => {
    setRequestedService(serviceTitle);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1E0714]">
      <Header onStartProject={scrollToContact} />

      <main>
        <HeroKineticStage onStartProject={scrollToContact} />

        <MotionLabShowcase onSelectScreen={setSelectedScreen} />

        <ServicesSection onRequestService={handleRequestService} />

        <ProcessAndContact selectedService={requestedService} />
      </main>

      <LightboxModal
        screen={selectedScreen}
        onClose={() => setSelectedScreen(null)}
        onSelect={setSelectedScreen}
      />
    </div>
  );
}
