const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_SIZE_MB = 10
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024

export function validateFile(file) {
  if (!file) return { valid: false, error: 'No file selected.' }

  if (!ALLOWED_TYPES.includes(file.type)) {
    const ext = file.name.split('.').pop()
    return { valid: false, error: `Unsupported format ".${ext}". Allowed: JPG, PNG, WEBP.` }
  }

  if (file.size > MAX_SIZE_BYTES) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1)
    return { valid: false, error: `File too large (${sizeMB} MB). Maximum: ${MAX_SIZE_MB} MB.` }
  }

  if (file.size === 0) {
    return { valid: false, error: 'File is empty.' }
  }

  return { valid: true, error: null }
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
