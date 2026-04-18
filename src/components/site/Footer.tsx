import React, { useState } from 'react';
import { Github, Linkedin, MessageCircle } from 'lucide-react';

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#audit' },
];

const Footer: React.FC = () => {
  const [tooltip, setTooltip] = useState(false);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href) as HTMLElement | null;
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative pt-16 pb-8 border-t border-subtle"
      style={{ background: '#050810' }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10">
          {/* Logo */}
          <a href="#top" onClick={(e) => handleNav(e, '#top')} className="flex items-center gap-2">
            <span className="font-display font-extrabold text-2xl gradient-text leading-none">14</span>
            <span className="font-display font-semibold text-lg text-t-primary leading-none">tech Solutions</span>
          </a>

          {/* Nav */}
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="text-sm text-t-muted hover:text-t-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {[
              { Icon: Github, href: '#', label: 'GitHub' },
              { Icon: Linkedin, href: '#', label: 'LinkedIn' },
              { Icon: MessageCircle, href: '#', label: 'WhatsApp' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-lg border border-subtle flex items-center justify-center text-t-muted hover:text-t-primary hover:border-accent-x hover:-translate-y-0.5 transition-all"
                style={{ background: 'var(--bg-surface)' }}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Sub-row */}
        <div className="pt-6 border-t border-subtle flex flex-col md:flex-row items-center justify-between gap-3 text-[13px] text-t-muted">
          <div>© 2025 14tech Solutions. All rights reserved.</div>
          <div className="relative">
            Built with precision by{' '}
            <span
              onMouseEnter={() => setTooltip(true)}
              onMouseLeave={() => setTooltip(false)}
              className="text-t-secondary hover:text-t-primary font-medium cursor-help relative"
            >
              Sahil Sandh
              {tooltip && (
                <span
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg whitespace-nowrap text-[11px] font-medium animate-fade-in"
                  style={{
                    background: 'var(--bg-surface-2)',
                    borderColor: 'rgba(148,163,184,0.15)',
                    border: '1px solid rgba(148,163,184,0.15)',
                    color: 'var(--accent-hover)',
                  }}
                >
                  Lead Developer · Available for Projects
                </span>
              )}
            </span>{' '}
            — Lead Developer, 14tech Solutions
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
