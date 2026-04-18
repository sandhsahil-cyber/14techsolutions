import React from 'react';
import { Workflow, Layers, Cpu } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  iconBg: string;
  barGradient: string;
  title: string;
  category: string;
  body: string;
  tags: string[];
}

const SERVICES: Service[] = [
  {
    icon: <Workflow className="w-6 h-6" />,
    iconBg: 'rgba(59,130,246,0.10)',
    barGradient: 'linear-gradient(180deg,#3b82f6,#818cf8)',
    title: 'AI & n8n Automation',
    category: 'Marketing & Social Workflows',
    body:
      'We architect n8n flows that auto-capture leads from Instagram and WhatsApp, score them with AI, and push them directly into your CRM — zero human input.',
    tags: ['n8n', 'OpenAI', 'Webhooks', 'Zapier-Free'],
  },
  {
    icon: <Layers className="w-6 h-6" />,
    iconBg: 'rgba(129,140,248,0.10)',
    barGradient: 'linear-gradient(180deg,#818cf8,#a78bfa)',
    title: 'Full-Stack Platforms',
    category: 'Laravel · React · Node.js',
    body:
      'Production-grade web platforms on battle-tested stacks. Multi-tenant SaaS to internal ops tools — clean architecture, CI/CD ready, built to scale.',
    tags: ['React', 'Laravel', 'Node.js', 'PostgreSQL'],
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    iconBg: 'rgba(167,139,250,0.10)',
    barGradient: 'linear-gradient(180deg,#a78bfa,#22d3ee)',
    title: 'Custom Business CRMs',
    category: 'Digital Engine Architecture',
    body:
      'Your CRM should be a revenue engine, not a spreadsheet graveyard. We build bespoke CRM systems wired to your sales, operations, and communication stack.',
    tags: ['Custom CRM', 'AI Agents', 'API Integration', 'Real-time'],
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-16">
          <div className="font-body text-[12px] font-semibold tracking-[0.18em] uppercase text-t-muted mb-4">
            What We Build
          </div>
          <h2
            className="font-display font-semibold text-t-primary leading-[1.12]"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            Three Engines.{' '}
            <span className="gradient-text">One Ecosystem.</span>
          </h2>
          <p className="mt-5 text-t-secondary font-body text-lg leading-[1.7]">
            Every service is designed to integrate — your automation talks to your CRM,
            your CRM feeds your dashboard, your dashboard drives decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  return (
    <div
      className="group relative gradient-card border border-subtle rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent-x hover:shadow-card-hover overflow-hidden"
      style={{
        animation: `fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) both`,
        animationDelay: `${index * 120}ms`,
      }}
    >
      {/* Left accent bar */}
      <div
        className="absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500"
        style={{ background: service.barGradient }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
        style={{ background: service.iconBg, color: 'var(--accent-hover)' }}
      >
        {service.icon}
      </div>

      <div className="font-mono-brand text-[11px] tracking-[0.15em] uppercase text-t-muted mb-2">
        {service.category}
      </div>
      <h3 className="font-display font-semibold text-xl text-t-primary mb-3">
        {service.title}
      </h3>
      <p className="text-t-secondary font-body text-[15px] leading-[1.65] mb-5">
        {service.body}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {service.tags.map((t) => (
          <span
            key={t}
            className="font-mono-brand text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md"
            style={{
              background: 'rgba(129,140,248,0.10)',
              color: 'var(--accent-secondary)',
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
