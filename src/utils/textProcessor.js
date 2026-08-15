/**
 * Split text into chunks for speed reading
 * @param {string} text - The full text to split
 * @param {number} chunkSize - Number of words per chunk
 * @returns {string[]} Array of text chunks
 */
export function splitTextIntoChunks(text, chunkSize = 1) {
  if (!text || text.trim().length === 0) return []

  // Clean up text: remove extra whitespace and normalize
  const cleanText = text
    .replace(/\s+/g, ' ')
    .trim()

  // Split into words
  const words = cleanText.split(' ')

  // Group into chunks
  const chunks = []
  for (let i = 0; i < words.length; i += chunkSize) {
    const chunk = words.slice(i, i + chunkSize).join(' ')
    if (chunk.trim()) {
      chunks.push(chunk)
    }
  }

  return chunks
}

/**
 * Calculate reading time for text
 * @param {string} text - The text to analyze
 * @param {number} wpm - Words per minute reading speed
 * @returns {number} Time in minutes
 */
export function calculateReadingTime(text, wpm = 250) {
  const words = text.split(/\s+/).length
  return Math.ceil(words / wpm)
}
