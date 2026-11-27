import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS } from './data/portfolioData';
import PillNavbar from './components/PillNavbar';
import HeroCover from './components/HeroCover';
import ProfileSection from './components/ProfileSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import InternshipSection from './components/InternshipSection';
import OrganizationSection from './components/OrganizationSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import ThankYouFooter from './components/ThankYouFooter';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('cover');
  const [lightboxState, setLightboxState] = useState(null);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      setActiveSection(sectionId);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveFromScroll = () => {
      const offset = 150;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  const handleOpenLightbox = useCallback((items, index = 0) => {
    setLightboxState({ items, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleChangeLightboxIndex = useCallback((newIndex) => {
    setLightboxState((prev) => (prev ? { ...prev, index: newIndex } : null));
  }, []);

  return (
    <div className="page-shell">
      <PillNavbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroCover onNavigate={scrollToSection} />
        <ProfileSection onOpenLightbox={handleOpenLightbox} />
        <EducationSection onOpenLightbox={handleOpenLightbox} />
        <SkillsSection />
        <InternshipSection onOpenLightbox={handleOpenLightbox} />
        <OrganizationSection onOpenLightbox={handleOpenLightbox} />
        <ProjectsSection onOpenLightbox={handleOpenLightbox} />
        <CertificatesSection onOpenLightbox={handleOpenLightbox} />
      </main>

      <ThankYouFooter onNavigate={scrollToSection} />

      <LightboxModal
        state={lightboxState}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </div>
  );
}
