import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
})

export async function healthCheck() {
  const { data } = await api.get('/health')
  return data
}

export async function getModels() {
  const { data } = await api.get('/models')
  return data
}

export async function recognizeImage(file) {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post('/recognize', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function preprocessImage(file) {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post('/preprocess', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function translateText(text, targetLanguage = 'en') {
  const { data } = await api.post('/translate', {
    text,
    source_language: 'mr',
    target_language: targetLanguage,
  })
  return data
}

export async function evaluateRecognition(referenceText, hypothesisText) {
  const { data } = await api.post('/evaluate', {
    reference_text: referenceText,
    hypothesis_text: hypothesisText,
  })
  return data
}

export async function getEvaluationBenchmarks() {
  const { data } = await api.get('/evaluation/benchmarks')
  return data
}

export async function getEvaluationSampleCases() {
  const { data } = await api.get('/evaluation/sample-cases')
  return data
}

export default api
