import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  onClick: (p: Project) => void;
  index: number;
}

const ProjectCard: React.FC<Props> = ({ project, onClick, index }) => {
  const isLive = project.status === 'Live';
  return (
    <button
      onClick={() => onClick(project)}
      className="group relative text-left gradient-card border border-subtle rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-glow hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      style={{
        animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Image area */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Gradient overlay so text is readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,15,30,0.15) 0%, rgba(10,15,30,0.7) 70%, var(--bg-surface) 100%)',
          }}
        />
        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-md font-mono-brand text-[10px] uppercase tracking-wider"
          style={{
            background: 'rgba(26,34,64,0.85)',
            color: 'var(--text-secondary)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {project.category}
        </div>

        {/* Status */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono-brand text-[10px] uppercase tracking-wider"
          style={{
            background: 'rgba(26,34,64,0.85)',
            backdropFilter: 'blur(8px)',
            color: isLive ? 'var(--accent-emerald)' : 'var(--text-muted)',
          }}
        >
          {isLive && (
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ background: 'var(--accent-cyan)' }}
            />
          )}
          {project.status}
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <div className="font-mono-brand text-[10px] uppercase tracking-wider text-t-muted mb-2">
          {project.tagline}
        </div>
        <div
          className="font-display font-semibold text-[15px] mb-3"
          style={{ color: 'var(--accent-emerald)' }}
        >
          {project.outcome}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="font-mono-brand text-[10px] uppercase tracking-wider px-2 py-0.5 rounded"
              style={{
                background: 'var(--bg-surface-3)',
                color: 'var(--text-muted)',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <div
          className="flex items-center gap-1.5 text-sm font-medium"
          style={{ color: 'var(--accent-hover)' }}
        >
          Deep Dive
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </button>
  );
};

export default ProjectCard;
