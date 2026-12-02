import PipelineExplainer from '../components/PipelineExplainer'

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h2 className="text-3xl font-display font-bold text-gray-100">
          About the Research
        </h2>
        <p className="text-ink-400">
          AI-Based Framework for Recognition, Digitization and Multilingual Translation of Historical Modi Lipi Documents
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <div className="card p-6">
            <h3 className="section-title text-xl mb-4">Research Aim</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Modi Lipi was the official script for writing Marathi from the 13th to the mid-20th century. Millions of historical documents remain inaccessible today. This research aims to develop an AI-based framework to automate the recognition, digitization, and translation of these documents, making them globally accessible.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="section-title text-xl mb-4">Deep Learning Models</h3>
            <p className="text-gray-300 text-sm mb-4">
              The framework comparatively evaluates multiple architectures:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-ink-400">
              <li><span className="text-gray-200 font-medium">Custom CNN:</span> Character-level recognition baseline</li>
              <li><span className="text-gray-200 font-medium">ResNet:</span> Transfer learning feature extraction</li>
              <li><span className="text-gray-200 font-medium">Vision Transformer (ViT):</span> Self-attention based image processing</li>
              <li><span className="text-gray-200 font-medium">CNN–Transformer Hybrid:</span> Fusing local features and sequence modeling</li>
            </ul>
            <div className="mt-4 p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs">
              Note: This is a prototype. Some models may be in development or awaiting dataset training.
            </div>
          </div>

          <div className="card p-6">
            <h3 className="section-title text-xl mb-4">Evaluation Metrics</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-ink-400">
              <li>Accuracy</li>
              <li>Precision</li>
              <li>Recall</li>
              <li>F1-score</li>
              <li>Character Error Rate (CER)</li>
              <li>Word Error Rate (WER)</li>
            </ul>
          </div>
        </div>

        <div>
          <PipelineExplainer />
        </div>
      </div>
    </div>
  )
}
