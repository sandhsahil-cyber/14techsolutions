import React from 'react';
import { Code2, Zap, Target } from 'lucide-react';

const STATS = [
  { value: '6+', label: 'Engines Shipped' },
  { value: '4', label: 'Industries Served' },
  { value: '100%', label: 'Automation Rate' },
  { value: '24/7', label: 'Systems Online' },
];

const PRINCIPLES = [
  {
    icon: <Target className="w-5 h-5" />,
    title: 'Outcome over Output',
    body: 'We only ship what drives measurable revenue or saves measurable hours. No vanity features.',
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Automation First',
    body: 'If a human has done it twice, it should be automated. That is the Digital Engine philosophy.',
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Production Craft',
    body: 'Battle-tested stacks. Clean architecture. CI/CD ready. Built to scale on day one.',
  },
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <div className="font-body text-[12px] font-semibold tracking-[0.18em] uppercase text-t-muted mb-4">
            Led By Sahil Sandh
          </div>
          <h2
            className="font-display font-semibold text-t-primary leading-[1.12] mb-6"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            A studio built on one conviction:{' '}
            <span className="gradient-text">manual work is the enemy of growth.</span>
          </h2>
          <p className="text-t-secondary font-body text-lg leading-[1.7] mb-4">
            14tech Solutions is a senior-only engineering studio specialising in
            Digital Engines — end-to-end automated systems that replace human
            bottlenecks with intelligent, always-on infrastructure.
          </p>
          <p className="text-t-secondary font-body text-lg leading-[1.7]">
            We work with founders who are tired of watching their team drown
            in repetitive work — and ready to ship infrastructure that scales
            without adding headcount.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="border border-subtle rounded-xl p-4"
                style={{ background: 'var(--bg-surface)' }}
              >
                <div className="font-display font-bold text-2xl gradient-text">
                  {s.value}
                </div>
                <div className="font-mono-brand text-[10px] uppercase tracking-wider text-t-muted mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: principles */}
        <div className="space-y-4">
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.title}
              className="gradient-card border border-subtle rounded-2xl p-6 flex gap-5 hover:border-accent-x transition-colors"
              style={{
                animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
                animationDelay: `${i * 100}ms`,
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center"
                style={{
                  background: 'rgba(59,130,246,0.10)',
                  color: 'var(--accent-hover)',
                }}
              >
                {p.icon}
              </div>
              <div>
                <div className="font-display font-semibold text-t-primary text-lg mb-1.5">
                  {p.title}
                </div>
                <p className="text-t-secondary font-body text-[15px] leading-[1.6]">
                  {p.body}
                </p>
              </div>
            </div>
          ))}

          {/* Lead developer card */}
          <div
            className="rounded-2xl p-6 border relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(129,140,248,0.08))',
              borderColor: 'rgba(59,130,246,0.35)',
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-xl text-white"
                style={{ background: 'linear-gradient(135deg,#3b82f6,#818cf8)' }}
              >
                N
              </div>
              <div>
                <div className="font-display font-semibold text-t-primary">
                  Sahil Sandh
                </div>
                <div className="font-mono-brand text-[11px] uppercase tracking-wider text-t-muted">
                  Lead Developer · 14tech Solutions
                </div>
              </div>
              <a
                href="#audit"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.querySelector('#audit') as HTMLElement | null;
                  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
                }}
                className="ml-auto text-sm font-semibold"
                style={{ color: 'var(--accent-hover)' }}
              >
                Book a call →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
