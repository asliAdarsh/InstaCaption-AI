export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto py-8 px-6 text-center text-white/25 text-sm">
      <div className="flex flex-col items-center gap-2">
        <p>
          Built with{' '}
          <span className="text-accent-400">♥</span>
          {' '}using React + Google Gemini AI
        </p>
        <p className="text-xs text-white/15">
          InstaCaption AI — Upload any image, get instant detailed captions.
        </p>
      </div>
    </footer>
  );
}
