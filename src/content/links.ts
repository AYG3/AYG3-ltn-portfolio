export function safeWebLink(value?: string) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (['https:', 'http:', 'mailto:'].includes(url.protocol)) return url.href
  } catch {
    return undefined
  }
}
