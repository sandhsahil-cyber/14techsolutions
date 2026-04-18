import React, { useEffect, useState } from 'react';

const Splash: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1100);
    const t2 = setTimeout(() => setVisible(false), 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center transition-opacity duration-500"
      style={{
        background: '#0a0f1e',
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div className="flex flex-col items-center">
        <div className="flex items-baseline gap-2 animate-scale-in">
          <span
            className="font-display font-extrabold gradient-text"
            style={{ fontSize: 'clamp(60px, 10vw, 96px)', lineHeight: 1 }}
          >
            14
          </span>
          <span
            className="font-display font-semibold text-t-primary animate-fade-in"
            style={{ fontSize: 'clamp(24px, 3vw, 36px)', animationDelay: '300ms' }}
          >
            tech Solutions
          </span>
        </div>
        <div
          className="mt-6 h-px w-24 relative overflow-hidden animate-fade-in"
          style={{ animationDelay: '500ms', background: 'rgba(148,163,184,0.15)' }}
        >
          <div
            className="absolute inset-y-0 left-0 w-1/3"
            style={{
              background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
              animation: 'shimmer 1.2s ease-in-out infinite',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Splash;
