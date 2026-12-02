import { Loader2 } from 'lucide-react'

export default function LoadingOverlay({ stage }) {
  return (
    <div className="card p-8 flex flex-col items-center gap-4 animate-fade-in">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-ink-700 border-t-modi-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-modi-500/20 animate-pulse-slow" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-200">{stage || 'Processing...'}</p>
        <p className="text-xs text-ink-400 mt-1">Please wait while the pipeline runs</p>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-modi-500"
            style={{
              animation: `pulse 1.4s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
