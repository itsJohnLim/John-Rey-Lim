import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection, type ProjectItem } from './components/ProjectsSection';
import { MySelfSection } from './components/MySelfSection';
import { MySelfModal } from './components/MySelfModal';
import { ContactModal } from './components/ContactModal';
import { ProjectModal } from './components/ProjectModal';
import {
  MediaLightboxModal,
  type ProjectMediaPreview,
} from './components/MediaLightboxModal';
import { Preloader } from './components/Preloader';
import { ScrollBackgroundVideo } from './components/ScrollBackgroundVideo';
import { AmbientMusic } from './components/AmbientMusic';
import { BackToTopButton } from './components/BackToTopButton';
import { initLivingPortrait } from './lib/livingPortraitEngine';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [mySelfOpen, setMySelfOpen] = useState(false);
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
    <div className="relative min-h-screen" style={{ overflowX: 'clip' }}>
      <ScrollBackgroundVideo />
      <Preloader onComplete={() => setIntroDone(true)} />
      <main className="relative z-10">
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onOpenMySelf={() => setMySelfOpen(true)}
          introDone={introDone}
        />
        <AboutSection onOpenContact={() => setContactOpen(true)} />
        <MarqueeSection />
        <ServicesSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onSelectMedia={handleSelectMedia}
        />
        <MySelfSection onOpenMySelf={() => setMySelfOpen(true)} />
      </main>

      <footer className="relative z-10 border-t border-[#D7E2EA]/12 bg-[#0C0C0C]/40 px-5 pt-8 pb-16 text-center backdrop-blur-[2px] sm:px-8 sm:pt-10 sm:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-1.5">
          <p className="text-xs font-normal tracking-wide text-[#D7E2EA]/75 sm:text-sm">
            © 2026 John Rey Lim. All rights reserved.
          </p>
          <p className="text-xs font-light tracking-wider text-[#D7E2EA]/50 sm:text-sm">
            Designed with creativity &amp; passion.
          </p>
        </div>
      </footer>

      <AmbientMusic />
      <BackToTopButton
        onOpenMySelf={() => setMySelfOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      <MySelfModal open={mySelfOpen} onClose={() => setMySelfOpen(false)} />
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
    </div>
  );
}
