// Matches the backend's limit in cv-backend internal/image/processor.go.
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024

const BYTES_PER_MB = 1024 * 1024

// Returns a message when the file is too large to upload, otherwise null.
export function imageSizeError(file: File): string | null {
  if (file.size <= MAX_IMAGE_BYTES) return null
  const size = (file.size / BYTES_PER_MB).toFixed(1)
  const max = MAX_IMAGE_BYTES / BYTES_PER_MB
  return `${file.name} is ${size} MB. The maximum is ${max} MB.`
}
