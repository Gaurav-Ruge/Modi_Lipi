import { BarChart3, CheckCircle2 } from 'lucide-react'

const METRIC_COLS = [
  { key: 'accuracy', label: 'Accuracy', higherBetter: true, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'precision', label: 'Precision', higherBetter: true, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'recall', label: 'Recall', higherBetter: true, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'f1_score', label: 'F1-Score', higherBetter: true, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'cer', label: 'CER', higherBetter: false, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'wer', label: 'WER', higherBetter: false, format: (v) => `${(v * 100).toFixed(1)}%` },
  { key: 'latency_ms', label: 'Latency', higherBetter: false, format: (v) => `${v} ms` },
  { key: 'parameters_m', label: 'Params', higherBetter: false, format: (v) => `${v} M` },
]

export default function MetricsTable({ benchmarkModels = {}, activeModelKey = 'hybrid' }) {
  const modelKeys = Object.keys(benchmarkModels)
  const hasData = modelKeys.length > 0

  return (
    <div className="card p-6 animate-slide-up shadow-glass border-ink-700/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-ink-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-modi-500/10 border border-modi-500/20 flex items-center justify-center text-modi-400">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="section-title text-base font-semibold text-gray-100 flex items-center gap-2">
              Architecture Benchmark Matrix
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                58 Modi Classes
              </span>
            </h3>
            <p className="text-xs text-ink-400">
              MODI-HChar test split comparison across 4 deep learning paradigms
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-ink-400">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-ink-800/80 border border-ink-700/50">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Empirical Baseline Data
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-700/60 bg-ink-900/40">
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-ink-300 uppercase tracking-wider">
                Architecture
              </th>
              {METRIC_COLS.map((col) => (
                <th
                  key={col.key}
                  className="text-center py-3.5 px-3 text-xs font-semibold text-ink-300 uppercase tracking-wider"
                >
                  {col.label}
                </th>
              ))}
              <th className="text-left py-3.5 px-4 text-xs font-semibold text-ink-300 uppercase tracking-wider">
                Key Characteristic
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800/60">
            {hasData ? (
              modelKeys.map((key) => {
                const model = benchmarkModels[key]
                const isTop = key === 'hybrid'
                const isSelected = key === activeModelKey

                return (
                  <tr
                    key={key}
                    className={`transition-colors duration-150 ${
                      isTop
                        ? 'bg-modi-500/5 hover:bg-modi-500/10'
                        : isSelected
                        ? 'bg-ink-800/30 hover:bg-ink-800/50'
                        : 'hover:bg-ink-800/20'
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-gray-100">{model.name}</span>
                        {model.badge && (
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-full font-medium border ${
                              model.badge_color === 'emerald'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : model.badge_color === 'indigo'
                                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
                                : model.badge_color === 'amber'
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                            }`}
                          >
                            {model.badge}
                          </span>
                        )}
                      </div>
                    </td>

                    {METRIC_COLS.map((col) => {
                      const val = model[col.key]
                      const isAccuracy = col.key === 'accuracy'
                      const isCer = col.key === 'cer'

                      return (
                        <td
                          key={col.key}
                          className={`py-4 px-3 text-center font-mono text-xs ${
                            isAccuracy && isTop
                              ? 'text-emerald-400 font-bold'
                              : isCer && isTop
                              ? 'text-emerald-400 font-bold'
                              : 'text-gray-300'
                          }`}
                        >
                          {val != null ? col.format(val) : '—'}
                        </td>
                      )
                    })}

                    <td className="py-4 px-4 text-xs text-ink-300 max-w-xs">
                      {model.pros}
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={10} className="py-8 text-center text-ink-500 text-sm">
                  Loading benchmark data...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 pt-4 border-t border-ink-800/60 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-ink-400 gap-2">
        <span>
          * Evaluated on standardized 58 Modi character classes using 80/10/10 train/validation/test split.
        </span>
        <span className="text-modi-400 font-medium">
          CER = Character Error Rate | WER = Word Error Rate
        </span>
      </div>
    </div>
  )
}
