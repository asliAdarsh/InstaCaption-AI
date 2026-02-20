import { useState, useCallback } from 'react';

import Header        from './components/Header';
import Footer        from './components/Footer';
import ImageUpload   from './components/ImageUpload';
import CaptionDisplay from './components/CaptionDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage  from './components/ErrorMessage';

import { useCaptionGenerator } from './hooks/useCaptionGenerator';

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const { status, result, error, elapsedMs, generate, reset } = useCaptionGenerator();

  const handleFileSelected = useCallback((file) => {
    setSelectedFile(file);
    if (!file) reset();
  }, [reset]);
  const handleGenerate = useCallback(() => {
    if (selectedFile) generate(selectedFile);
  }, [selectedFile, generate]);

  const handleRetry = useCallback(() => {
    reset();
    if (selectedFile) generate(selectedFile);
  }, [selectedFile, generate, reset]);

  const isLoading  = status === 'loading';
  const isSuccess  = status === 'success';
  const isError    = status === 'error';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 pb-12">
        <section className="text-center py-10 md:py-14 animate-fade-in">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Turn images into{' '}
            <span className="gradient-text">rich stories</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Upload any photo and get a detailed, context-aware caption powered by Google Gemini AI — in seconds.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="glass rounded-2xl p-6 animate-slide-up">
            <h3 className="font-semibold text-white/80 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-primary-500/20 text-primary-400 flex items-center justify-center text-xs">1</span>
              Upload Image
            </h3>
            <ImageUpload
              onFileSelected={handleFileSelected}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              hasResult={isSuccess}
            />
          </div>

          <div className="flex flex-col">
            {status === 'idle' && (
              <div className="glass rounded-2xl p-10 flex flex-col items-center justify-center gap-4 text-center min-h-[300px] animate-fade-in">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center animate-float">
                  <svg className="w-7 h-7 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-white/30 mb-1">Caption will appear here</p>
                  <p className="text-sm text-white/20">Upload an image and click Generate</p>
                </div>
              </div>
            )}

            {isLoading && <LoadingSpinner />}

            {isError && (
              <ErrorMessage message={error} onRetry={handleRetry} />
            )}

            {isSuccess && (
              <CaptionDisplay result={result} elapsedMs={elapsedMs} />
            )}
          </div>
        </div>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: '🖼️',
      title: 'Upload any image',
      desc: 'Drag & drop or browse for a JPG, PNG, or WebP file up to 10 MB.',
    },
    {
      icon: '✨',
      title: 'AI analyzes it',
      desc: 'Gemini 1.5 Flash processes the image and understands its full context.',
    },
    {
      icon: '📝',
      title: 'Get rich captions',
      desc: 'Receive a detailed multi-sentence caption with tags, mood, and insights.',
    },
  ];

  return (
    <section className="mt-16 text-center">
      <h3 className="font-display font-bold text-2xl text-white/80 mb-8">How it works</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <div key={i} className="glass glass-hover rounded-2xl p-6 flex flex-col items-center gap-3 animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
            <div className="text-3xl">{step.icon}</div>
            <h4 className="font-semibold text-white/90">{step.title}</h4>
            <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
