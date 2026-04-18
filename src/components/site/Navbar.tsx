import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onCTA: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#audit' },
];

const Navbar: React.FC<NavbarProps> = ({ onCTA }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      const top = (el as HTMLElement).offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 backdrop-blur-xl border-b border-subtle'
            : 'py-5 border-b border-transparent'
        }`}
        style={{
          background: scrolled ? 'rgba(10,15,30,0.85)' : 'rgba(10,15,30,0.4)',
          boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.4)' : 'none',
          backdropFilter: 'blur(18px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNav(e, '#top')}
            className="flex items-center gap-2 group"
          >
            <span className="font-display font-extrabold text-2xl gradient-text leading-none">
              14
            </span>
            <span className="font-display font-semibold text-lg text-t-primary leading-none">
              tech
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full ml-1 animate-pulse-dot"
              style={{ background: 'var(--accent-cyan)' }}
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="text-sm font-medium text-t-secondary hover:text-t-primary transition-colors relative group"
              >
                {l.label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                  style={{ background: 'var(--accent-primary)' }}
                />
              </a>
            ))}
            <button
              onClick={onCTA}
              className="gradient-cta text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-button-cta hover:scale-[1.03] active:scale-[0.98] transition-transform flex items-center gap-2"
            >
              Get Free Audit
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-t-primary p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div
          className="fixed inset-0 z-30 md:hidden animate-fade-in"
          style={{
            background: 'rgba(10,15,30,0.97)',
            backdropFilter: 'blur(24px)',
          }}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleNav(e, l.href)}
                className="text-3xl font-display font-medium text-t-primary animate-fade-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                onCTA();
              }}
              className="gradient-cta text-white font-semibold px-8 py-4 rounded-xl shadow-button-cta mt-4"
            >
              Get Free Audit →
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
