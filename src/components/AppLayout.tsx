import React, { useCallback, useState } from 'react';
import Navbar from './site/Navbar';
import Hero from './site/Hero';
import ServicesSection from './site/ServicesSection';
import ProjectsSection from './site/ProjectsSection';
import AboutSection from './site/AboutSection';
import AuditSection from './site/AuditSection';
import Footer from './site/Footer';
import ProjectDetail from './site/ProjectDetail';
import CursorGlow from './site/CursorGlow';
import Splash from './site/Splash';
import type { Project } from '@/data/projects';

const AppLayout: React.FC = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  const scrollTo = useCallback((id: string) => {
    const el = document.querySelector(id) as HTMLElement | null;
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }, []);

  const goAudit = useCallback(() => scrollTo('#audit'), [scrollTo]);
  const goWork = useCallback(() => scrollTo('#work'), [scrollTo]);

  const openProject = useCallback((p: Project) => {
    setSelected(p);
  }, []);
  const closeProject = useCallback(() => setSelected(null), []);

  return (
    <div className="bg-base min-h-screen text-t-primary relative overflow-x-hidden">
      <Splash />
      <CursorGlow />
      <Navbar onCTA={goAudit} />

      <main>
        <Hero onPrimary={goWork} onSecondary={goAudit} />
        <ServicesSection />
        <ProjectsSection onSelectProject={openProject} />
        <AboutSection />
        <AuditSection />
      </main>

      <Footer />

      {selected && (
        <ProjectDetail
          project={selected}
          onClose={closeProject}
          onCTA={() => {
            closeProject();
            setTimeout(goAudit, 100);
          }}
        />
      )}
    </div>
  );
};

export default AppLayout;
