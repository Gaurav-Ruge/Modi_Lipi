import { ArrowDown, FileImage, ScanLine, Type, Languages, Globe } from 'lucide-react'

const STEPS = [
  { icon: FileImage, label: 'Historical Document', desc: 'Upload Modi Lipi image', color: 'text-parchment-400' },
  { icon: ScanLine, label: 'Preprocessing', desc: 'Grayscale, denoise, enhance, binarize, deskew', color: 'text-blue-400' },
  { icon: Type, label: 'Deep Learning Recognition', desc: 'CNN / ResNet / ViT / Hybrid', color: 'text-modi-400' },
  { icon: Type, label: 'Devanagari Output', desc: 'Transliterated Marathi text', color: 'text-emerald-400' },
  { icon: Languages, label: 'Hindi Translation', desc: 'Neural machine translation', color: 'text-indigo-400' },
  { icon: Globe, label: 'English Translation', desc: 'Multilingual output', color: 'text-violet-400' },
]

export default function PipelineExplainer() {
  return (
    <div className="card p-5 animate-slide-up">
      <h3 className="section-title text-base mb-4">Research Pipeline</h3>
      <div className="space-y-1">
        {STEPS.map((step, i) => (
          <div key={i}>
            <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-ink-800/40 transition-colors">
              <div className={`w-9 h-9 rounded-xl bg-ink-800 border border-ink-700/40 flex items-center justify-center flex-shrink-0`}>
                <step.icon className={`w-4 h-4 ${step.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-200">{step.label}</p>
                <p className="text-xs text-ink-400 truncate">{step.desc}</p>
              </div>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex justify-center py-0.5">
                <ArrowDown className="w-3.5 h-3.5 text-ink-600" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
