// Performance monitoring

export function mark(name: string): void {
  performance.mark(name)
}

export function measure(name: string, startMark: string, endMark?: string): number {
  try {
    performance.measure(name, startMark, endMark)
    const entries = performance.getEntriesByName(name, 'measure')
    return entries[entries.length - 1]?.duration || 0
  } catch {
    return 0
  }
}

export function getSWOverhead(): number {
  // Post to /diag via postMessage
  return 0
}
