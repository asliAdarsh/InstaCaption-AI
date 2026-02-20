
import { AlertTriangle } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  const isApiKeyError = message?.includes('API key') || message?.includes('VITE_GEMINI');
  const isNetworkError = message?.includes('LM Studio') || message?.includes('localhost') || message?.includes('fetch');

  return (
    <div className="glass rounded-2xl p-8 animate-fade-in border border-red-500/20">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-red-500/15 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7 text-red-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white text-lg mb-2">Something went wrong</h3>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">{message}</p>
        </div>

        {isApiKeyError && (
          <div className="w-full rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-left">
            <p className="text-amber-300 text-xs font-semibold mb-1">💡 Fix: Set your API Key</p>
            <p className="text-amber-200/60 text-xs font-mono">
              Copy <code className="bg-white/5 px-1 rounded">.env.example</code> → <code className="bg-white/5 px-1 rounded">.env</code>
              <br/>and set <code className="bg-white/5 px-1 rounded">VITE_GEMINI_API_KEY</code>
            </p>
          </div>
        )}

        {isNetworkError && (
          <div className="w-full rounded-xl bg-amber-500/10 border border-amber-500/20 p-4 text-left">
            <p className="text-amber-300 text-xs font-semibold mb-1">💡 Fix: Start LM Studio Server</p>
            <p className="text-amber-200/60 text-xs leading-relaxed">
              1. Open <strong className="text-amber-300">LM Studio</strong> → <em>Local Server</em> tab<br/>
              2. Load <strong className="text-amber-300">Gemma 3 4B</strong> and click <em>Start Server</em><br/>
              3. Check <code className="bg-white/5 px-1 rounded">VITE_LOCAL_MODEL_NAME</code> matches the model ID in LM Studio
            </p>
          </div>
        )}

        {onRetry && (
          <button onClick={onRetry} className="btn-ghost mt-2">
            Try again
          </button>
        )}
      </div>
    </div>
  );
}
