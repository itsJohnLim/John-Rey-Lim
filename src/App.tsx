import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection, type ProjectItem } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import {
  MediaLightboxModal,
  type ProjectMediaPreview,
} from './components/MediaLightboxModal';
import { Preloader } from './components/Preloader';
import { initLivingPortrait } from './lib/livingPortraitEngine';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<ProjectMediaPreview | null>(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    initLivingPortrait();
  }, []);

  const handleSelectMedia = (project: ProjectItem, index: number) => {
    setSelectedMedia({ project, index });
  };

  return (
    <main className="min-h-screen bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <Preloader onComplete={() => setIntroDone(true)} />
      <HeroSection onOpenContact={() => setContactOpen(true)} introDone={introDone} />
      <AboutSection onOpenContact={() => setContactOpen(true)} />
      <MarqueeSection />
      <ServicesSection />
      <ProjectsSection
        onSelectProject={setSelectedProject}
        onSelectMedia={handleSelectMedia}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={() => setContactOpen(true)}
        onSelectMedia={handleSelectMedia}
        disableEscape={Boolean(selectedMedia)}
      />
      <MediaLightboxModal
        preview={selectedMedia}
        onClose={() => setSelectedMedia(null)}
        onChangeIndex={(nextIndex) =>
          setSelectedMedia((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </main>
  );
}
