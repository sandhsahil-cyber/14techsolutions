import React, { useEffect, useState } from 'react';
import { ArrowRight, Activity, Cpu, Zap } from 'lucide-react';

interface HeroProps {
  onPrimary: () => void;
  onSecondary: () => void;
}

// Count-up hook
function useCountUp(target: number, duration = 1600, start = true) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const startTime = performance.now();
    const tick = (t: number) => {
      const elapsed = t - startTime;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

const Hero: React.FC<HeroProps> = ({ onPrimary, onSecondary }) => {
  const leads = useCountUp(2847);
  const hours = useCountUp(94.2);
  const uptime = useCountUp(99.8);
  const revenue = useCountUp(84.2);

  const headline = 'Transforming Manual Work into'.split(' ');
  const highlight = 'Digital High-Performance.'.split(' ');

  return (
    <section
      id="top"
      className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden gradient-hero"
    >
      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Ambient blobs */}
      <div
        className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full blur-3xl opacity-40 pointer-events-none animate-float-slow"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.35), transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-35 pointer-events-none animate-float-slower"
        style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.30), transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left column */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-8 animate-fade-in"
            style={{
              borderColor: 'rgba(59,130,246,0.35)',
              background: 'rgba(59,130,246,0.08)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
              style={{ background: 'var(--accent-cyan)' }}
            />
            <span
              className="text-[11px] font-semibold tracking-[0.18em] uppercase"
              style={{ color: 'var(--accent-hover)' }}
            >
              Digital Engine Studio
            </span>
          </div>

          <h1
            className="font-display font-bold text-t-primary leading-[1.05] tracking-tight"
            style={{ fontSize: 'clamp(38px, 6vw, 68px)', letterSpacing: '-0.02em' }}
          >
            {headline.map((w, i) => (
              <span
                key={`a-${i}`}
                className="inline-block animate-word-in mr-[0.25em]"
                style={{ animationDelay: `${i * 55}ms` }}
              >
                {w}
              </span>
            ))}
            <br />
            {highlight.map((w, i) => (
              <span
                key={`b-${i}`}
                className="inline-block animate-word-in mr-[0.25em] gradient-text"
                style={{ animationDelay: `${(headline.length + i) * 55}ms` }}
              >
                {w}
              </span>
            ))}
          </h1>

          <p
            className="mt-7 text-t-secondary font-body text-lg leading-[1.7] max-w-xl animate-fade-up"
            style={{ animationDelay: '700ms' }}
          >
            Specialising in n8n automation, full-stack ecosystems, and AI-driven
            Digital Engines that replace human bottlenecks with intelligent systems.
          </p>

          <div
            className="mt-9 flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: '850ms' }}
          >
            <button
              onClick={onPrimary}
              className="gradient-cta text-white font-semibold px-6 py-3.5 rounded-xl shadow-button-cta hover:scale-[1.03] active:scale-[0.98] transition-transform flex items-center gap-2"
            >
              View Our Work
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onSecondary}
              className="font-semibold px-6 py-3.5 rounded-xl border border-default-x text-t-primary hover:border-accent-x transition-colors"
              style={{ background: 'rgba(15,22,41,0.6)' }}
            >
              Request Free Audit
            </button>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-t-muted font-body animate-fade-up"
            style={{ animationDelay: '1000ms' }}
          >
            <span>6 Products Shipped</span>
            <span className="opacity-60">·</span>
            <span>4 Industries</span>
            <span className="opacity-60">·</span>
            <span>100% Automated</span>
          </div>
        </div>

        {/* Right: Dashboard mockup */}
        <div
          className="relative animate-scale-in"
          style={{ animationDelay: '400ms' }}
        >
          <div
            className="relative rounded-2xl border border-subtle shadow-card-x overflow-hidden"
            style={{ background: 'var(--bg-surface)' }}
          >
            {/* Header bar */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b border-subtle"
              style={{ background: 'var(--bg-surface-2)' }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="font-mono-brand text-[11px] text-t-muted ml-3">
                engine.dashboard
              </span>
              <div className="ml-auto flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
                  style={{ background: 'var(--accent-cyan)' }}
                />
                <span
                  className="text-[10px] font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  Live
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="p-5 grid grid-cols-2 gap-3">
              <MetricCard
                label="Leads Processed"
                value={leads.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                tone="emerald"
              />
              <MetricCard
                label="Hours Saved"
                value={`${hours.toFixed(1)}h`}
                tone="cyan"
              />
              <MetricCard
                label="Uptime"
                value={`${uptime.toFixed(1)}%`}
                tone="primary"
              />
              <MetricCard
                label="Revenue Automated"
                value={`$${revenue.toFixed(1)}K`}
                tone="gradient"
              />
            </div>

            {/* Mini chart */}
            <div className="px-5 pb-5">
              <div className="rounded-xl p-4 border border-subtle" style={{ background: 'var(--bg-surface-2)' }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-brand text-[11px] text-t-muted uppercase tracking-wider">
                    Pipeline · 7d
                  </span>
                  <span className="text-[11px] accent-emerald font-semibold">+24.6%</span>
                </div>
                <div className="flex items-end gap-1.5 h-20">
                  {[30, 45, 38, 62, 55, 78, 92].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm"
                      style={{
                        height: `${h}%`,
                        background:
                          i === 6
                            ? 'linear-gradient(180deg,#22d3ee,#3b82f6)'
                            : 'linear-gradient(180deg,rgba(59,130,246,0.45),rgba(59,130,246,0.12))',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <FloatingBadge label="n8n" color="secondary" className="-top-4 -right-4 animate-float-slow" icon={<Zap className="w-3.5 h-3.5" />} />
          <FloatingBadge label="AI" color="violet" className="top-1/2 -left-6 animate-float-slower hidden sm:flex" icon={<Cpu className="w-3.5 h-3.5" />} />
          <FloatingBadge label="API" color="cyan" className="-bottom-4 right-8 animate-float-slowest" icon={<Activity className="w-3.5 h-3.5" />} />
        </div>
      </div>
    </section>
  );
};

const MetricCard: React.FC<{ label: string; value: string; tone: 'emerald' | 'cyan' | 'primary' | 'gradient' }> = ({
  label,
  value,
  tone,
}) => {
  const colorMap: Record<string, string> = {
    emerald: 'var(--accent-emerald)',
    cyan: 'var(--accent-cyan)',
    primary: 'var(--accent-primary)',
    gradient: '',
  };
  return (
    <div
      className="rounded-xl p-3.5 border border-subtle"
      style={{ background: 'var(--bg-surface-2)' }}
    >
      <div className="font-mono-brand text-[10px] text-t-muted uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div
        className={`font-display font-bold text-2xl ${tone === 'gradient' ? 'gradient-text' : ''}`}
        style={tone === 'gradient' ? {} : { color: colorMap[tone] }}
      >
        {value}
      </div>
    </div>
  );
};

const FloatingBadge: React.FC<{
  label: string;
  color: 'secondary' | 'violet' | 'cyan';
  className?: string;
  icon?: React.ReactNode;
}> = ({ label, color, className = '', icon }) => {
  const colorMap = {
    secondary: 'var(--accent-secondary)',
    violet: 'var(--accent-violet)',
    cyan: 'var(--accent-cyan)',
  };
  return (
    <div
      className={`absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-card-x ${className}`}
      style={{
        background: 'var(--bg-surface-3)',
        borderColor: 'rgba(59,130,246,0.35)',
        color: colorMap[color],
      }}
    >
      {icon}
      <span className="font-mono-brand text-[11px] font-semibold uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
};

export default Hero;
