import { useMemo } from 'react'
import useRecognition from '../hooks/useRecognition'
import UploadArea from '../components/UploadArea'
import LoadingOverlay from '../components/LoadingOverlay'
import ImagePreview from '../components/ImagePreview'
import RecognizedText from '../components/RecognizedText'
import TranslationCards from '../components/TranslationCards'
import ModelInfo from '../components/ModelInfo'

export default function HomePage() {
  const {
    file, preview, result, loading, stage, error,
    selectFile, clearFile, recognize, setResult
  } = useRecognition()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl font-display font-bold text-gray-100">
          Modi Lipi AI Converter
        </h2>
        <p className="text-ink-400">
          AI-Based Recognition, Digitization and Multilingual Translation of Historical Modi Lipi Documents
        </p>
      </div>

      {/* Upload Area */}
      <div className="max-w-3xl mx-auto">
        <UploadArea
          file={file}
          preview={preview}
          onFileSelect={selectFile}
          onClear={clearFile}
        />
        
        {file && !loading && !result && (
          <div className="mt-6 flex justify-center animate-fade-in">
            <button onClick={recognize} className="btn-primary w-full sm:w-auto">
              Recognize Modi Lipi
            </button>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="max-w-xl mx-auto mt-8">
          <LoadingOverlay stage={stage} />
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="max-w-3xl mx-auto mt-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center animate-fade-in">
          <p className="text-red-400 font-medium">Error: {error}</p>
        </div>
      )}

      {/* Results Dashboard */}
      {result && !loading && (
        <div className="space-y-6 animate-fade-in mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-semibold text-gray-100">Analysis Results</h2>
            <button onClick={clearFile} className="btn-secondary">Start Over</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <ImagePreview
                originalBase64={result.original_image_base64}
                processedBase64={result.processed_image_base64}
                resolution={result.image_resolution}
              />
              <ModelInfo result={result} />
            </div>

            <div className="space-y-6">
              <RecognizedText
                text={result.recognized_text}
                mode={result.mode}
                onTextChange={(newText) => setResult({ ...result, recognized_text: newText })}
              />
              <TranslationCards
                hindiText={result.hindi_translation}
                englishText={result.english_translation}
                hindiDetails={result.hindi_details}
                englishDetails={result.english_details}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
