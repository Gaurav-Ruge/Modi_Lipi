import { Languages, Copy } from 'lucide-react'
import toast from 'react-hot-toast'

function TranslationCard({ title, text, details, lang }) {
  const handleCopy = () => {
    if (text) {
      navigator.clipboard.writeText(text)
      toast.success(`${title} copied!`)
    }
  }

  return (
    <div className="card-hover p-5 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            lang === 'hi' ? 'bg-indigo-500/15' : 'bg-emerald-500/15'
          }`}>
            <Languages className={`w-4 h-4 ${lang === 'hi' ? 'text-indigo-400' : 'text-emerald-400'}`} />
          </div>
          <h4 className="text-sm font-semibold text-gray-200">{title}</h4>
        </div>
        {text && (
          <button onClick={handleCopy} className="p-1.5 rounded-lg text-ink-400 hover:text-white hover:bg-ink-700 transition-colors">
            <Copy className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="p-3 rounded-xl bg-ink-800/60 border border-ink-700/30 flex-1">
        <p className={`text-sm leading-relaxed ${text ? 'text-gray-200' : 'text-ink-500 italic'}`}>
          {text || 'No translation available'}
        </p>
      </div>

      {details?.is_demo && (
        <p className="text-[10px] text-amber-400/70 mt-2 px-1">
          Demo translation — not from a neural machine translation model
        </p>
      )}
    </div>
  )
}

export default function TranslationCards({ hindiText, englishText, hindiDetails, englishDetails }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up">
      <TranslationCard title="Hindi Translation" text={hindiText} details={hindiDetails} lang="hi" />
      <TranslationCard title="English Translation" text={englishText} details={englishDetails} lang="en" />
    </div>
  )
}
