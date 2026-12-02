import { describe, expect, it } from 'vitest'

import { MAX_IMAGE_BYTES, imageSizeError } from './image-upload'

function fileOfSize(bytes: number, name = 'photo.jpg') {
  const file = new File([], name, { type: 'image/jpeg' })
  Object.defineProperty(file, 'size', { value: bytes })
  return file
}

describe('imageSizeError', () => {
  it('accepts a file at the limit', () => {
    expect(imageSizeError(fileOfSize(MAX_IMAGE_BYTES))).toBeNull()
  })

  it('accepts a typical phone photo', () => {
    expect(imageSizeError(fileOfSize(4 * 1024 * 1024))).toBeNull()
  })

  it('rejects a file over the limit with a readable message', () => {
    expect(imageSizeError(fileOfSize(12.34 * 1024 * 1024))).toBe(
      'photo.jpg is 12.3 MB. The maximum is 10 MB.',
    )
  })
})
