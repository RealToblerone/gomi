import { useState, useRef, useEffect } from 'react'
import { useProxyStore } from '../../stores/proxyStore'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

const PASSTHROUGH_DOMAINS = [
  'xbox.com', 'play.geforcenow.com', 'luna.amazon.com',
  'discord.com', 'open.spotify.com', 'music.youtube.com',
  'youtube.com', 'twitch.tv'
]

export function AddressBar() {
  const { mode, setMode, navigate, isLoading } = useProxyStore()
  const [input, setInput] = useState('')
  const [showModeSelect, setShowModeSelect] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const selectRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === '/' && document.activeElement === document.body) {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        setShowModeSelect(false)
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setShowModeSelect(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    let url = input.trim()
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url
    }
    navigate(url)
    setInput('')
  }

  const isPassthrough = PASSTHROUGH_DOMAINS.some(d => input.includes(d))

  return (
    <form onSubmit={handleSubmit} className="fixed top-0 left-0 right-0 z-30 bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)] px-3 py-2 md:relative md:px-6">
      <div className="flex items-center gap-2 max-w-screen-2xl mx-auto">
        <div className="relative flex-1">
          <Input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter URL or search... (⌘K to focus)"
            className="pr-10"
            disabled={isLoading}
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-[var(--color-border)] border-t-[var(--color-accent)] rounded-full animate-spin" />
          )}
        </div>
        <div className="relative" ref={selectRef}>
          <Button
            variant="secondary"
            size="sm"
            type="button"
            onClick={() => setShowModeSelect(!showModeSelect)}
            className="whitespace-nowrap"
          >
            {mode === 'proxy' ? '🔒 Proxy' : mode === 'passthrough' ? '⚡ Passthrough' : '🔗 Direct'}
          </Button>
          {showModeSelect && (
            <div className="absolute bottom-full left-0 mb-1 p-1 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--elevation-2)] flex flex-col gap-1 min-w-[140px]">
              {(['proxy', 'passthrough', 'direct'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setShowModeSelect(false); }}
                  className={`px-3 py-2 text-sm rounded-[var(--radius-sm)] text-left transition-colors ${mode === m ? 'bg-[var(--color-accent)] text-[var(--color-bg)]' : 'hover:bg-[var(--color-bg-overlay)]'}`}
                >
                  {m === 'proxy' && '🔒 Proxy'}
                  {m === 'passthrough' && '⚡ Passthrough'}
                  {m === 'direct' && '🔗 Direct'}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button type="submit" variant="primary" size="sm" disabled={isLoading || !input.trim()}>
          Go
        </Button>
        {isPassthrough && (
          <span className="text-xs text-[var(--color-warning)] px-2">⚠ Cookies needed for login</span>
        )}
      </div>
    </form>
  )
}
