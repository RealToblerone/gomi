// Fuzzy search for command palette

export function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase()
  const t = text.toLowerCase()
  let i = 0
  for (const char of t) {
    if (char === q[i]) i++
    if (i === q.length) return true
  }
  return false
}

export function fuzzyScore(query: string, text: string): number {
  const q = query.toLowerCase()
  const t = text.toLowerCase()
  let score = 0
  let lastMatch = -1
  let i = 0
  
  for (let j = 0; j < t.length && i < q.length; j++) {
    if (t[j] === q[i]) {
      if (j === lastMatch + 1) score += 2
      else score += 1
      lastMatch = j
      i++
    }
  }
  
  return i === q.length ? score : -1
}

export function fuzzySort<T>(items: T[], query: string, getText: (item: T) => string): T[] {
  return items
    .map(item => ({ item, score: fuzzyScore(query, getText(item)) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(x => x.item)
}
