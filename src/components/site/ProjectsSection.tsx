import React, { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { PROJECTS, type Project } from '@/data/projects';
import ProjectCard from './ProjectCard';

interface Props {
  onSelectProject: (p: Project) => void;
}

const ProjectsSection: React.FC<Props> = ({ onSelectProject }) => {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? PROJECTS : PROJECTS.slice(0, 3);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="font-body text-[12px] font-semibold tracking-[0.18em] uppercase text-t-muted mb-4">
              Case Studies
            </div>
            <h2
              className="font-display font-semibold text-t-primary leading-[1.12]"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
            >
              The <span className="gradient-text">Engine Room.</span>
            </h2>
            <p className="mt-5 text-t-secondary font-body text-lg leading-[1.7]">
              Real products. Real automation. Real results.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono-brand text-[11px] uppercase tracking-wider text-t-muted">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ background: 'var(--accent-cyan)' }}
            />
            {PROJECTS.filter((p) => p.status === 'Live').length} Engines Live
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              onClick={onSelectProject}
              index={expanded && i >= 3 ? i - 3 : i}
            />
          ))}
        </div>

        <div className="flex flex-col items-center mt-12">
          {!expanded ? (
            <button
              onClick={() => setExpanded(true)}
              className="group flex items-center gap-2 border border-default-x text-t-secondary hover:text-t-primary hover:border-accent-x rounded-xl px-7 py-3.5 transition-all"
              style={{ background: 'rgba(15,22,41,0.5)' }}
            >
              <span className="font-medium text-sm">Expand the Engine</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          ) : (
            <div
              className="flex items-center gap-2 text-[13px] text-t-muted animate-fade-in"
            >
              <Check className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} />
              All {PROJECTS.length} Engines Loaded
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
