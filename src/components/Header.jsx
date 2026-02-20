const provider = import.meta.env.VITE_AI_PROVIDER || 'gemini';
const providerLabels = {
  gemini: { label: 'Gemini AI', color: 'from-blue-500 to-violet-500' },
  local:  { label: 'Local LLM', color: 'from-emerald-500 to-teal-500' },
};

export default function Header() {
  const info = providerLabels[provider] || providerLabels.gemini;

  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 animate-pulse-glow" />
          <svg className="relative z-10 w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <h1 className="font-display font-bold text-xl leading-none gradient-text">
            InstaCaption
          </h1>
          <p className="text-[11px] text-white/40 font-medium tracking-wider uppercase mt-0.5">AI Vision</p>
        </div>
      </div>

      <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${info.color} animate-pulse`} />
        <span className="text-xs font-semibold text-white/70">{info.label}</span>
      </div>
    </header>
  );
}
