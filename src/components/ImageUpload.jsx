import { useRef, useState, useCallback } from 'react';
import { Upload, ImageIcon, X, Sparkles } from 'lucide-react';

const MAX_SIZE_MB = 10;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];

export default function ImageUpload({ onFileSelected, onGenerate, isLoading, hasResult }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging]     = useState(false);
  const [preview, setPreview]           = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [validationError, setValidationError] = useState(null);

  const validateFile = (file) => {
    if (!file) return 'No file selected.';
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return `Unsupported format. Please upload a JPG, PNG, WebP, or GIF.`;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      return `Image too large. Max file size is ${MAX_SIZE_MB} MB.`;
    }
    return null;
  };

  const handleFile = useCallback((file) => {
    const error = validateFile(file);
    if (error) {
      setValidationError(error);
      return;
    }
    setValidationError(null);
    setSelectedFile(file);

    const objectUrl = URL.createObjectURL(file);
    setPreview(prev => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });

    onFileSelected(file);
  }, [onFileSelected]);

  const onDragOver  = (e) => { e.preventDefault(); setIsDragging(true); };
  const onDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const onDrop      = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const clearImage = (e) => {
    e.stopPropagation();
    setPreview(prev => { if (prev) URL.revokeObjectURL(prev); return null; });
    setSelectedFile(null);
    setValidationError(null);
    onFileSelected(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const formatSize = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div className="flex flex-col gap-4">
      <div
        role="button"
        tabIndex={0}
        aria-label="Image upload area"
        onClick={() => !preview && inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && !preview && inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`
          relative rounded-2xl border-2 transition-all duration-300 cursor-pointer overflow-hidden
          ${isDragging
            ? 'border-primary-400 bg-primary-500/10 scale-[1.01]'
            : preview
              ? 'border-white/10 bg-transparent cursor-default'
              : 'border-dashed border-white/15 bg-white/[0.02] hover:border-primary-500/50 hover:bg-primary-500/5'
          }
        `}
      >
        {preview ? (
          <div className="relative group">
            <img
              src={preview}
              alt="Selected preview"
              className="w-full max-h-[420px] object-contain rounded-2xl"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl flex items-center justify-center">
              <button
                onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
                className="glass px-4 py-2 rounded-xl text-sm font-medium text-white mr-2 hover:bg-white/10 transition"
              >
                Change image
              </button>
            </div>

            <div className="absolute bottom-3 left-3 glass px-3 py-1.5 rounded-lg flex items-center gap-2">
              <ImageIcon className="w-3.5 h-3.5 text-primary-300" />
              <span className="text-xs text-white/70 max-w-[180px] truncate">{selectedFile?.name}</span>
              <span className="text-xs text-white/40">{formatSize(selectedFile?.size || 0)}</span>
            </div>

            <button
              onClick={clearImage}
              aria-label="Remove image"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-red-500/80 flex items-center justify-center transition-colors duration-200"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
            <div className={`relative w-16 h-16 ${isDragging ? 'scale-110' : 'animate-float'} transition-transform duration-300`}>
              <div className={`absolute inset-0 rounded-2xl ${isDragging ? 'bg-primary-500/30' : 'bg-primary-500/15'} transition-colors`} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Upload className={`w-7 h-7 ${isDragging ? 'text-primary-300' : 'text-primary-400'}`} />
              </div>
            </div>

            <div>
              <p className="text-base font-semibold text-white/80 mb-1">
                {isDragging ? 'Release to upload' : 'Drop your image here'}
              </p>
              <p className="text-sm text-white/40">
                or{' '}
                <span className="text-primary-400 hover:text-primary-300 transition-colors font-medium">
                  browse your files
                </span>
              </p>
            </div>

            <p className="text-xs text-white/25">
              JPG, PNG, WebP, GIF — up to {MAX_SIZE_MB} MB
            </p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={ACCEPTED_TYPES.join(',')}
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>

      {validationError && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 animate-fade-in">
          <span className="text-red-400 text-sm">{validationError}</span>
        </div>
      )}

      {preview && (
        <button
          id="generate-caption-btn"
          onClick={onGenerate}
          disabled={isLoading || !selectedFile}
          className="btn-primary w-full flex items-center justify-center gap-2.5 animate-slide-up"
        >
          <Sparkles className="w-4 h-4" />
          {isLoading ? 'Generating…' : hasResult ? 'Regenerate Caption' : 'Generate Caption'}
        </button>
      )}
    </div>
  );
}
