import { Cpu, Clock, ImageIcon, Layers, AlertCircle, CheckCircle2 } from 'lucide-react'

export default function ModelInfo({ result }) {
  if (!result) return null

  const {
    mode, model, confidence, processing_time,
    image_resolution, preprocessing, details
  } = result

  const prepSteps = preprocessing ? Object.entries(preprocessing) : []

  return (
    <div className="card p-5 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="w-4 h-4 text-modi-400" />
        <h3 className="section-title text-base">Processing Information</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        {/* Recognition Mode */}
        <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30">
          <p className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">Recognition Mode</p>
          <span className={mode === 'demo' ? 'badge-demo' : 'badge-real'}>
            {mode === 'demo' ? 'Demo Mode' : 'Real Model'}
          </span>
        </div>

        {/* Model */}
        <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30">
          <p className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">Model</p>
          <p className="text-sm font-medium text-gray-200 truncate">{model}</p>
        </div>

        {/* Confidence */}
        <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30">
          <p className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">Confidence</p>
          <p className="text-sm font-medium text-gray-200">
            {confidence != null ? `${(confidence * 100).toFixed(1)}%` : (
              <span className="text-ink-500 text-xs">Unavailable</span>
            )}
          </p>
        </div>

        {/* Processing Time */}
        <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30">
          <p className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">Processing Time</p>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-ink-400" />
            <p className="text-sm font-mono text-gray-200">{processing_time}s</p>
          </div>
        </div>

        {/* Resolution */}
        <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30">
          <p className="text-[10px] uppercase tracking-wider text-ink-400 mb-1">Image Resolution</p>
          <div className="flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-ink-400" />
            <p className="text-sm font-mono text-gray-200">{image_resolution || '—'}</p>
          </div>
        </div>
      </div>

      {/* Preprocessing Steps */}
      {prepSteps.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-3.5 h-3.5 text-ink-400" />
            <p className="text-xs font-medium text-ink-400 uppercase tracking-wider">Preprocessing Applied</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {prepSteps.map(([step, enabled]) => (
              <span
                key={step}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                  enabled
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-ink-800 text-ink-500 border border-ink-700/30'
                }`}
              >
                {enabled ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <AlertCircle className="w-3 h-3" />
                )}
                {step.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Demo disclaimer */}
      {details?.disclaimer && (
        <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-400">{details.disclaimer}</p>
        </div>
      )}
    </div>
  )
}
