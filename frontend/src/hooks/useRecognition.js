import { useState, useCallback } from 'react'
import { recognizeImage } from '../services/api'
import toast from 'react-hot-toast'

export default function useRecognition() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [stage, setStage] = useState('')
  const [error, setError] = useState(null)

  const selectFile = useCallback((newFile) => {
    setFile(newFile)
    setResult(null)
    setError(null)
    if (newFile) {
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.readAsDataURL(newFile)
    } else {
      setPreview(null)
    }
  }, [])

  const clearFile = useCallback(() => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
    setStage('')
  }, [])

  const recognize = useCallback(async () => {
    if (!file) {
      toast.error('Please upload an image first.')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      setStage('Preprocessing document...')
      await new Promise((r) => setTimeout(r, 600))

      setStage('Recognizing Modi Lipi...')
      await new Promise((r) => setTimeout(r, 400))

      setStage('Generating translation...')
      const data = await recognizeImage(file)

      setResult(data)
      setStage('')
      toast.success('Recognition complete!')
    } catch (err) {
      const message = err.response?.data?.detail || err.message || 'Recognition failed.'
      setError(message)
      setStage('')
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }, [file])

  return {
    file, preview, result, loading, stage, error,
    selectFile, clearFile, recognize, setResult,
  }
}
