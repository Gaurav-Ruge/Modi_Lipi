import { useState, useEffect, useCallback } from 'react'
import { Play, RotateCcw, Sparkles, Check, AlertTriangle, XCircle, PlusCircle, ArrowRight, BookOpen, Info } from 'lucide-react'
import { evaluateRecognition } from '../services/api'
import toast from 'react-hot-toast'

export default function EvaluationSandbox({ sampleCases = [] }) {
  const [selectedCaseId, setSelectedCaseId] = useState(sampleCases[0]?.id || 'peshwa_sanad')
  const [referenceText, setReferenceText] = useState(sampleCases[0]?.reference || 'मराठा साम्राज्याचे प्रशासकीय पत्र आणि सनद')
  const [hypothesisText, setHypothesisText] = useState(sampleCases[0]?.hypothesis || 'मराठा साम्राज्याचे प्रशासकिय पत्र आणि सनद')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const activeCase = sampleCases.find((c) => c.id === selectedCaseId)

  const executeEvaluation = useCallback(async (ref, hyp, showToast = true) => {
    if (!ref.trim() || !hyp.trim()) {
      if (showToast) toast.error('Please provide both ground-truth reference and recognized hypothesis text.')
      return
    }

    setLoading(true)
    try {
      const data = await evaluateRecognition(ref, hyp)
      if (data.success) {
        setResult(data)
        if (showToast) toast.success('Live evaluation computed!')
      }
    } catch (err) {
      console.error(err)
      if (showToast) toast.error(err.response?.data?.detail || 'Evaluation failed to execute.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Run initial evaluation on mount
  useEffect(() => {
    let isMounted = true
    async function initEval() {
      if (!referenceText.trim() || !hypothesisText.trim()) return
      setLoading(true)
      try {
        const data = await evaluateRecognition(referenceText, hypothesisText)
        if (data.success && isMounted) {
          setResult(data)
        }
      } catch (err) {
        console.error(err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    initEval()
    return () => {
      isMounted = false
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSelectCase = (caseItem) => {
    setSelectedCaseId(caseItem.id)
    setReferenceText(caseItem.reference)
    setHypothesisText(caseItem.hypothesis)
    executeEvaluation(caseItem.reference, caseItem.hypothesis, true)
  }

  const handleRunEvaluation = () => {
    executeEvaluation(referenceText, hypothesisText, true)
  }

  const handleReset = () => {
    const defaultCase = sampleCases.find((c) => c.id === selectedCaseId) || sampleCases[0]
    if (defaultCase) {
      setSelectedCaseId(defaultCase.id)
      setReferenceText(defaultCase.reference)
      setHypothesisText(defaultCase.hypothesis)
      executeEvaluation(defaultCase.reference, defaultCase.hypothesis, true)
    } else {
      setReferenceText('')
      setHypothesisText('')
      setResult(null)
    }
  }

  const metrics = result?.metrics
  const summary = result?.error_summary
  const alignment = result?.alignment || []

  return (
    <div className="space-y-6">
      {/* Sample Case Presets */}
      {sampleCases.length > 0 && (
        <div className="card p-5 border-ink-700/50">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-ink-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-modi-400" />
              Preloaded Historical Benchmark Presets
            </h4>
            <span className="text-xs text-ink-400">Click a preset to test</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {sampleCases.map((c) => {
              const isSelected = selectedCaseId === c.id
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectCase(c)}
                  className={`text-left p-3 rounded-xl border transition-all duration-200 text-xs ${
                    isSelected
                      ? 'bg-modi-500/15 border-modi-500/40 text-gray-100 shadow-glow'
                      : 'bg-ink-800/40 border-ink-700/40 text-ink-300 hover:bg-ink-800/70 hover:text-gray-200'
                  }`}
                >
                  <div className="font-semibold text-gray-100 line-clamp-1">{c.title}</div>
                  <div className="text-[11px] text-ink-400 mt-0.5">{c.document_type} ({c.century})</div>
                </button>
              )
            })}
          </div>

          {activeCase && (
            <div className="mt-4 pt-3.5 border-t border-ink-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs bg-ink-900/50 p-3 rounded-xl border border-ink-800/60">
              <div className="flex items-start gap-2 max-w-2xl">
                <Info className="w-4 h-4 text-modi-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-gray-200">{activeCase.title}: </span>
                  <span className="text-ink-300">{activeCase.description}</span>
                </div>
              </div>
              {activeCase.context_translation && (
                <div className="flex items-center gap-1.5 text-modi-300/90 shrink-0 border-l border-ink-800 md:pl-3">
                  <BookOpen className="w-3.5 h-3.5 text-modi-400 shrink-0" />
                  <span className="italic text-[11px] max-w-sm">"{activeCase.context_translation}"</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Input Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Ground Truth Reference */}
        <div className="card p-5 border-ink-700/50 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              Ground Truth Reference (Devanagari)
            </label>
            <span className="text-[11px] text-ink-400 font-mono">
              {referenceText.length} chars
            </span>
          </div>
          <textarea
            rows={4}
            value={referenceText}
            onChange={(e) => {
              setReferenceText(e.target.value)
              setSelectedCaseId('')
            }}
            placeholder="Enter actual ground truth text..."
            className="input-field text-base font-sans resize-none leading-relaxed"
          />
          <p className="text-[11px] text-ink-400">
            The validated scholarly transcription of the Modi manuscript.
          </p>
        </div>

        {/* Model Hypothesis Output */}
        <div className="card p-5 border-ink-700/50 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-modi-400 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Model Hypothesis (Predicted Text)
            </label>
            <span className="text-[11px] text-ink-400 font-mono">
              {hypothesisText.length} chars
            </span>
          </div>
          <textarea
            rows={4}
            value={hypothesisText}
            onChange={(e) => {
              setHypothesisText(e.target.value)
              setSelectedCaseId('')
            }}
            placeholder="Enter model recognition output to evaluate..."
            className="input-field text-base font-sans resize-none leading-relaxed"
          />
          <p className="text-[11px] text-ink-400">
            Output predicted by the recognition pipeline (or test OCR string).
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handleRunEvaluation}
          disabled={loading || !referenceText.trim() || !hypothesisText.trim()}
          className="btn-primary px-8 py-3.5 text-sm shadow-glow flex items-center gap-2"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Computing Metrics...
            </span>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              Execute Live Evaluation
            </>
          )}
        </button>

        <button
          onClick={handleReset}
          className="btn-secondary px-5 py-3.5 text-sm flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Preset
        </button>
      </div>

      {/* Evaluation Results Display */}
      {result && metrics && (
        <div className="space-y-6 animate-fade-in pt-4">
          {/* KPI Metrics Scoreboard */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">Accuracy</div>
              <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
                {(metrics.accuracy * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Character match</div>
            </div>

            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">CER</div>
              <div className={`text-2xl font-bold font-mono mt-1 ${metrics.cer <= 0.05 ? 'text-emerald-400' : metrics.cer <= 0.15 ? 'text-amber-400' : 'text-red-400'}`}>
                {(metrics.cer * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Char Error Rate</div>
            </div>

            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">WER</div>
              <div className={`text-2xl font-bold font-mono mt-1 ${metrics.wer <= 0.1 ? 'text-emerald-400' : metrics.wer <= 0.25 ? 'text-amber-400' : 'text-red-400'}`}>
                {(metrics.wer * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Word Error Rate</div>
            </div>

            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">Precision</div>
              <div className="text-2xl font-bold font-mono text-gray-200 mt-1">
                {(metrics.precision * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Positive relevance</div>
            </div>

            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">Recall</div>
              <div className="text-2xl font-bold font-mono text-gray-200 mt-1">
                {(metrics.recall * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Target coverage</div>
            </div>

            <div className="card p-4 text-center border-ink-700/60 bg-ink-900/60">
              <div className="text-[11px] font-semibold text-ink-400 uppercase tracking-wider">F1-Score</div>
              <div className="text-2xl font-bold font-mono text-modi-400 mt-1">
                {(metrics.f1_score * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500 mt-0.5">Harmonic mean</div>
            </div>
          </div>

          {/* Alignment Operation Statistics Breakdown */}
          {summary && (
            <div className="card p-5 border-ink-700/50">
              <h4 className="text-xs font-semibold text-ink-300 uppercase tracking-wider mb-4">
                Alignment Edit Distance Breakdown
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    Exact Matches
                  </div>
                  <div className="text-xl font-bold font-mono text-emerald-300 mt-1">
                    {summary.matches}
                  </div>
                  <div className="text-[11px] text-emerald-400/80">
                    {summary.total_operations > 0 ? ((summary.matches / summary.total_operations) * 100).toFixed(1) : 0}% of operations
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Substitutions
                  </div>
                  <div className="text-xl font-bold font-mono text-amber-300 mt-1">
                    {summary.substitutions}
                  </div>
                  <div className="text-[11px] text-amber-400/80">
                    Character misclassifications
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-400">
                    <PlusCircle className="w-3.5 h-3.5" />
                    Insertions
                  </div>
                  <div className="text-xl font-bold font-mono text-purple-300 mt-1">
                    {summary.insertions}
                  </div>
                  <div className="text-[11px] text-purple-400/80">
                    Spurious extra characters
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                    <XCircle className="w-3.5 h-3.5" />
                    Deletions
                  </div>
                  <div className="text-xl font-bold font-mono text-rose-300 mt-1">
                    {summary.deletions}
                  </div>
                  <div className="text-[11px] text-rose-400/80">
                    Unrecognized missing characters
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Visual Character-by-Character Diff Visualizer */}
          <div className="card p-5 border-ink-700/50 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-ink-300 uppercase tracking-wider flex items-center gap-2">
                Character-Level Alignment & Diff Visualizer
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-ink-800 text-ink-400">
                  {alignment.length} glyph tokens
                </span>
              </h4>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Match
                </span>
                <span className="flex items-center gap-1 text-amber-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Substitution
                </span>
                <span className="flex items-center gap-1 text-purple-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Insertion
                </span>
                <span className="flex items-center gap-1 text-rose-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Deletion
                </span>
              </div>
            </div>

            {/* Token Stream */}
            <div className="p-4 rounded-xl bg-ink-950/80 border border-ink-800 flex flex-wrap gap-1.5 items-center max-h-80 overflow-y-auto">
              {alignment.map((op, idx) => {
                if (op.type === 'match') {
                  const isSpace = op.ref_char === ' '
                  return (
                    <span
                      key={idx}
                      title={`Match: "${op.ref_char}"`}
                      className={`inline-flex items-center justify-center font-mono text-sm px-2 py-1 rounded-md border ${
                        isSpace
                          ? 'bg-ink-800/40 text-ink-500 border-ink-800 w-6'
                          : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-medium'
                      }`}
                    >
                      {isSpace ? '␣' : op.ref_char}
                    </span>
                  )
                }

                if (op.type === 'substitution') {
                  return (
                    <span
                      key={idx}
                      title={`Substitution: Ground Truth "${op.ref_char}" → Predicted "${op.hyp_char}"`}
                      className="inline-flex items-center gap-1 font-mono text-xs px-2 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold"
                    >
                      <span className="line-through opacity-70">{op.ref_char}</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>{op.hyp_char}</span>
                    </span>
                  )
                }

                if (op.type === 'deletion') {
                  return (
                    <span
                      key={idx}
                      title={`Deletion: Expected "${op.ref_char}" but missing in hypothesis`}
                      className="inline-flex items-center gap-1 font-mono text-xs px-2 py-1 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40 font-semibold"
                    >
                      <span className="line-through">{op.ref_char}</span>
                      <span className="text-[10px] opacity-75">del</span>
                    </span>
                  )
                }

                if (op.type === 'insertion') {
                  return (
                    <span
                      key={idx}
                      title={`Insertion: Spurious character "${op.hyp_char}" predicted`}
                      className="inline-flex items-center gap-1 font-mono text-xs px-2 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40 font-semibold"
                    >
                      <span>+{op.hyp_char}</span>
                    </span>
                  )
                }

                return null
              })}
            </div>

            <p className="text-[11px] text-ink-400">
              * Character alignment computed via Levenshtein dynamic programming backtrace table. Hover over any token to inspect edit operations.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
