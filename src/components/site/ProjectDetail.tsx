import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import type { Project } from '@/data/projects';

interface Props {
  project: Project;
  onClose: () => void;
  onCTA: () => void;
}

const ProjectDetail: React.FC<Props> = ({ project, onClose, onCTA }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const isLive = project.status === 'Live';

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto animate-fade-in"
      style={{ background: 'rgba(10,15,30,0.92)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <div
        className="min-h-screen py-8 md:py-12 px-4 md:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-3xl mx-auto">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onClose}
              className="group flex items-center gap-2 text-t-muted hover:text-t-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Engine Room</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 rounded-lg border border-subtle flex items-center justify-center text-t-muted hover:text-t-primary hover:border-accent-x transition-all"
              style={{ background: 'var(--bg-surface)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Hero block */}
          <div className="animate-fade-up">
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span
                className="px-2.5 py-1 rounded-md font-mono-brand text-[10px] uppercase tracking-wider border"
                style={{
                  borderColor: 'rgba(59,130,246,0.35)',
                  background: 'rgba(59,130,246,0.08)',
                  color: 'var(--accent-hover)',
                }}
              >
                {project.category}
              </span>
              <span
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono-brand text-[10px] uppercase tracking-wider border border-subtle"
                style={{
                  background: 'var(--bg-surface)',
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
              </span>
            </div>

            <h1
              className="font-display font-bold text-t-primary leading-[1.05] mb-4"
              style={{ fontSize: 'clamp(36px, 5vw, 56px)', letterSpacing: '-0.02em' }}
            >
              {project.name}
            </h1>
            <p className="text-t-secondary font-body text-xl leading-[1.5] mb-6">
              {project.tagline}
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {project.tags.map((t, i) => (
                <span
                  key={t}
                  className="font-mono-brand text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-subtle animate-fade-up"
                  style={{
                    background: 'var(--bg-surface-2)',
                    color: 'var(--accent-secondary)',
                    animationDelay: `${i * 70}ms`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-10 animate-scale-in">
            <img
              src={project.image}
              alt={project.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark gradient at bottom for text legibility */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(10,15,30,0.1) 40%, rgba(10,15,30,0.85) 100%)',
              }}
            />
            {/* Project name caption at bottom */}
            <div className="absolute bottom-0 left-0 right-0 px-6 py-5 flex items-end justify-between">
              <span
                className="font-display font-bold text-2xl md:text-3xl text-white drop-shadow-lg"
              >
                {project.name}
              </span>
              <span
                className="font-mono-brand text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md"
                style={{
                  background: 'rgba(15,22,41,0.75)',
                  backdropFilter: 'blur(8px)',
                  color: 'var(--accent-cyan)',
                }}
              >
                {project.category}
              </span>
            </div>
          </div>

          {/* Outcome callout */}
          <div
            className="rounded-r-xl px-5 py-5 mb-12 border-l-4"
            style={{
              background: 'rgba(59,130,246,0.08)',
              borderColor: 'var(--accent-primary)',
            }}
          >
            <div className="font-mono-brand text-[11px] uppercase tracking-wider text-t-muted mb-1.5">
              Key Outcome
            </div>
            <div
              className="font-display font-semibold text-lg md:text-xl"
              style={{ color: 'var(--accent-emerald)' }}
            >
              {project.outcome}
            </div>
          </div>

          {/* Problem / Solution */}
          <div className="grid md:grid-cols-2 gap-5 mb-12">
            <div
              className="rounded-xl p-6 border-l-4"
              style={{
                background: 'rgba(239,68,68,0.06)',
                borderColor: 'rgba(239,68,68,0.6)',
              }}
            >
              <div className="font-mono-brand text-[11px] uppercase tracking-wider text-t-muted mb-3">
                The Problem
              </div>
              <p className="text-t-secondary font-body text-[15px] leading-[1.65]">
                {project.problem}
              </p>
            </div>
            <div
              className="rounded-xl p-6 border-l-4"
              style={{
                background: 'rgba(59,130,246,0.06)',
                borderColor: 'var(--accent-primary)',
              }}
            >
              <div
                className="font-mono-brand text-[11px] uppercase tracking-wider mb-3"
                style={{ color: 'var(--accent-hover)' }}
              >
                The Automated Solution
              </div>
              <p className="text-t-secondary font-body text-[15px] leading-[1.65]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="mb-12">
            <div className="font-mono-brand text-[11px] uppercase tracking-wider text-t-muted mb-4">
              Results Delivered
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {project.results.map((r, i) => (
                <div
                  key={i}
                  className="rounded-xl p-5 border border-subtle flex gap-3 animate-fade-up"
                  style={{
                    background: 'var(--bg-surface)',
                    animationDelay: `${i * 100}ms`,
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(52,211,153,0.15)' }}
                  >
                    <Check className="w-4 h-4" style={{ color: 'var(--accent-emerald)' }} />
                  </div>
                  <span className="text-t-primary font-body text-[15px] font-medium leading-[1.5]">
                    {r}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            className="rounded-2xl p-8 text-center max-w-md mx-auto border"
            style={{
              background: 'var(--bg-surface)',
              borderColor: 'rgba(59,130,246,0.35)',
            }}
          >
            <p className="text-t-secondary font-body text-base mb-5">
              Want this for your business?
            </p>
            <button
              onClick={onCTA}
              className="w-full gradient-cta text-white font-semibold rounded-xl py-3.5 shadow-button-cta hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
            >
              Request a Free Engine Audit
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="h-12" />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
