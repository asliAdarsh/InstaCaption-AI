const STAGES = [
  'Analyzing image contents…',
  'Identifying subjects and context…',
  'Generating detailed caption…',
  'Polishing the description…',
];

export default function LoadingSpinner() {
  return (
    <div className="glass rounded-2xl p-10 flex flex-col items-center gap-6 animate-fade-in">
      <div className="relative w-20 h-20">
        <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 80 80">
          <circle
            cx="40" cy="40" r="36"
            fill="none"
            stroke="url(#spinGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="60 165"
          />
          <defs>
            <linearGradient id="spinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4d7fff" />
              <stop offset="100%" stopColor="#ff58b8" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute inset-3 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center animate-pulse">
          <svg className="w-7 h-7 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <p className="font-semibold text-white/90 text-lg mb-1">AI is thinking…</p>
        <TypewriterStages stages={STAGES} />
      </div>

      <div className="w-full max-w-sm space-y-3 mt-2">
        <div className="skeleton h-4 w-full rounded-full" />
        <div className="skeleton h-4 w-5/6 rounded-full" />
        <div className="skeleton h-4 w-4/6 rounded-full" />
      </div>
    </div>
  );
}


function TypewriterStages({ stages }) {
  const [index, setIndex] = React.useState(0);
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setTimeout(() => {
        setIndex(prev => (prev + 1) % stages.length);
        setVisible(true);
      }, 300);
    };
    const timer = setInterval(cycle, 2200);
    return () => clearInterval(timer);
  }, [stages.length]);

  return (
    <p
      className="text-sm text-white/50 transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {stages[index]}
    </p>
  );
}

import React from 'react';
