import { Eye } from 'lucide-react'
import { useState } from 'react'

export default function ImagePreview({ originalBase64, processedBase64, resolution }) {
  const [view, setView] = useState('side')

  const originalSrc = originalBase64 ? `data:image/png;base64,${originalBase64}` : null
  const processedSrc = processedBase64 ? `data:image/png;base64,${processedBase64}` : null

  if (!originalSrc) return null

  return (
    <div className="card p-5 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-modi-400" />
          <h3 className="section-title text-base">Document Comparison</h3>
        </div>
        <div className="flex items-center gap-1 bg-ink-800 rounded-lg p-0.5">
          {[
            { key: 'side', label: 'Side by Side' },
            { key: 'original', label: 'Original' },
            { key: 'processed', label: 'Processed' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setView(key)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                view === key
                  ? 'bg-modi-500/20 text-modi-400'
                  : 'text-ink-400 hover:text-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {resolution && (
        <p className="text-xs text-ink-400 mb-3">Original Resolution: {resolution}</p>
      )}

      <div className={`grid gap-4 ${view === 'side' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
        {(view === 'side' || view === 'original') && originalSrc && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-ink-400 uppercase tracking-wider">Original</p>
            <div className="rounded-xl overflow-hidden bg-ink-800 border border-ink-700/40">
              <img src={originalSrc} alt="Original document" className="w-full max-h-[300px] object-contain" />
            </div>
          </div>
        )}
        {(view === 'side' || view === 'processed') && processedSrc && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-ink-400 uppercase tracking-wider">Preprocessed</p>
            <div className="rounded-xl overflow-hidden bg-ink-800 border border-ink-700/40">
              <img src={processedSrc} alt="Preprocessed document" className="w-full max-h-[300px] object-contain" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
