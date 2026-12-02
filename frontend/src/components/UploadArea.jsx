import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image, X, FileImage } from 'lucide-react'
import { validateFile, formatFileSize } from '../utils/fileValidation'
import toast from 'react-hot-toast'

export default function UploadArea({ file, preview, onFileSelect, onClear }) {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      toast.error('Invalid file. Allowed: JPG, PNG, WEBP (max 10 MB)')
      return
    }
    if (acceptedFiles.length > 0) {
      const f = acceptedFiles[0]
      const { valid, error } = validateFile(f)
      if (!valid) {
        toast.error(error)
        return
      }
      onFileSelect(f)
    }
  }, [onFileSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/png': [], 'image/webp': [] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  if (file && preview) {
    return (
      <div className="card p-6 animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-modi-500/15 flex items-center justify-center">
              <FileImage className="w-5 h-5 text-modi-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-200 truncate max-w-[200px] sm:max-w-none">
                {file.name}
              </p>
              <p className="text-xs text-ink-400">{formatFileSize(file.size)}</p>
            </div>
          </div>
          <button
            onClick={onClear}
            className="p-2 rounded-lg text-ink-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative rounded-xl overflow-hidden bg-ink-800 border border-ink-700/40">
          <img
            src={preview}
            alt="Uploaded Modi Lipi document"
            className="w-full max-h-[400px] object-contain"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink-950/80 to-transparent p-3">
            <p className="text-xs text-ink-300 text-center">Modi Lipi Document Preview</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`card p-8 sm:p-12 cursor-pointer transition-all duration-300 group ${
        isDragActive
          ? 'border-modi-500/60 bg-modi-500/5 shadow-glow'
          : 'hover:border-ink-500/50 hover:bg-ink-900/80'
      }`}
    >
      <input {...getInputProps()} id="file-upload" />
      <div className="flex flex-col items-center gap-4 text-center">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
          isDragActive
            ? 'bg-modi-500/20 scale-110'
            : 'bg-ink-800 group-hover:bg-modi-500/10 group-hover:scale-105'
        }`}>
          {isDragActive ? (
            <Image className="w-8 h-8 text-modi-400 animate-pulse" />
          ) : (
            <Upload className="w-8 h-8 text-ink-400 group-hover:text-modi-400 transition-colors" />
          )}
        </div>
        <div>
          <p className="text-lg font-display font-semibold text-gray-200">
            {isDragActive ? 'Drop your document here' : 'Upload a Modi Lipi Document'}
          </p>
          <p className="text-sm text-ink-400 mt-1">
            Drag & drop or <span className="text-modi-400 font-medium">browse</span> to upload
          </p>
        </div>
        <div className="flex items-center gap-3 mt-1">
          {['JPG', 'PNG', 'WEBP'].map((fmt) => (
            <span key={fmt} className="px-2 py-0.5 rounded-md bg-ink-800 text-xs text-ink-400 font-mono">
              {fmt}
            </span>
          ))}
          <span className="text-xs text-ink-500">Max 10 MB</span>
        </div>
      </div>
    </div>
  )
}
