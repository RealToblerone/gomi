// URL utilities for proxy

export function normalizeUrl(input: string): string {
  let url = input.trim()
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url
  }
  return url
}

export function encodeForUV(url: string): string {
  // UV encoding logic
  return encodeURIComponent(url)
}

export function isPassthroughDomain(url: string, passthroughList: string[]): boolean {
  try {
    const hostname = new URL(url).hostname.replace('www.', '')
    return passthroughList.some(d => hostname.includes(d))
  } catch {
    return false
  }
}
