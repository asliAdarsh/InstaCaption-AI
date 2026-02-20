import { useState } from 'react';
import { Copy, Check, Clock, Tag, Info, Smile } from 'lucide-react';

const MOOD_COLORS = {
  Serene:      'text-sky-300 bg-sky-400/10 border-sky-400/20',
  Vibrant:     'text-yellow-300 bg-yellow-400/10 border-yellow-400/20',
  Melancholic: 'text-indigo-300 bg-indigo-400/10 border-indigo-400/20',
  Joyful:      'text-green-300 bg-green-400/10 border-green-400/20',
  Dramatic:    'text-red-300 bg-red-400/10 border-red-400/20',
  Mysterious:  'text-purple-300 bg-purple-400/10 border-purple-400/20',
  Peaceful:    'text-teal-300 bg-teal-400/10 border-teal-400/20',
};

const getMoodStyle = (mood) =>
  MOOD_COLORS[mood] || 'text-primary-300 bg-primary-400/10 border-primary-400/20';

export default function CaptionDisplay({ result, elapsedMs }) {
  const [copied, setCopied] = useState(false);

  if (!result) return null;

  const { title, caption, tags = [], mood, details = {} } = result;

  const handleCopy = async () => {
    const text = `${title}\n\n${caption}\n\nTags: ${tags.join(', ')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-4 animate-slide-up">
      <div className="glass rounded-2xl p-6 gap-4 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-accent-400" />
              <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider">Caption</span>
            </div>
            <h2 className="font-display font-bold text-xl text-white leading-snug">
              {title}
            </h2>
          </div>

          <button
            id="copy-caption-btn"
            onClick={handleCopy}
            aria-label="Copy caption"
            className={`
              flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium
              transition-all duration-200
              ${copied
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'glass-hover text-white/50 hover:text-white border border-transparent'
              }
            `}
          >
            {copied
              ? <><Check className="w-3.5 h-3.5" /> Copied!</>
              : <><Copy className="w-3.5 h-3.5" /> Copy</>
            }
          </button>
        </div>

        <AnimatedCaption text={caption} />

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tags.map((tag, i) => (
              <span key={i} className="tag-pill flex items-center gap-1">
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MetaCard icon={<Smile className="w-4 h-4" />} label="Mood">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getMoodStyle(mood)}`}>
            {mood || 'Unknown'}
          </span>
        </MetaCard>

        {details.subjects && (
          <MetaCard icon={<Info className="w-4 h-4 text-accent-400" />} label="Subjects" className="sm:col-span-2">
            <p className="text-xs text-white/60 leading-relaxed">{details.subjects}</p>
            {details.setting && (
              <p className="text-xs text-white/40 mt-1">📍 {details.setting}</p>
            )}
            {details.style && (
              <p className="text-xs text-white/40 mt-0.5">🎨 {details.style}</p>
            )}
          </MetaCard>
        )}

        {elapsedMs > 0 && (
          <MetaCard icon={<Clock className="w-4 h-4 text-white/30" />} label="Generated in">
            <span className="text-sm font-semibold text-white/70">
              {elapsedMs < 1000 ? `${elapsedMs}ms` : `${(elapsedMs / 1000).toFixed(1)}s`}
            </span>
          </MetaCard>
        )}
      </div>
    </div>
  );
}

function MetaCard({ icon, label, children, className = '' }) {
  return (
    <div className={`glass rounded-xl p-4 flex flex-col gap-2 ${className}`}>
      <div className="flex items-center gap-1.5">
        <span className="text-white/30">{icon}</span>
        <span className="text-xs font-semibold text-white/40 uppercase tracking-wider">{label}</span>
      </div>
      {children}
    </div>
  );
}

function AnimatedCaption({ text }) {
  const words = text?.split(' ') || [];
  return (
    <p className="text-white/75 leading-relaxed text-sm">
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block animate-fade-in opacity-0"
          style={{ animationDelay: `${Math.min(i * 35, 1200)}ms`, animationFillMode: 'forwards' }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
}
