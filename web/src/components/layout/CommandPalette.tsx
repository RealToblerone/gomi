import { useState, useEffect, useRef } from 'react'
import { useGamesStore } from '../../stores/gamesStore'
import { useUIStore } from '../../stores/uiStore'
import { Input } from '../ui/Input'

const commands = [
  { id: 'proxy', label: 'Open Proxy', desc: 'Navigate to proxy page', keywords: 'proxy browse web' },
  { id: 'games', label: 'Open Arcade', desc: 'Browse games', keywords: 'arcade games play' },
  { id: 'movies', label: 'Open Movies', desc: 'Watch movies', keywords: 'movies watch video' },
  { id: 'music', label: 'Open Music', desc: 'Play music', keywords: 'music audio spotify youtube' },
  { id: 'ports', label: 'Open Ports', desc: 'Discord, Spotify, Notepad, Code', keywords: 'discord spotify notepad code' },
  { id: 'study', label: 'Open Study', desc: 'Pomodoro, grades, flashcards', keywords: 'pomodoro grades flashcards' },
  { id: 'settings', label: 'Open Settings', desc: 'App settings', keywords: 'settings preferences' },
  { id: 'mirrors', label: 'View Mirrors', desc: 'Mirror status', keywords: 'mirrors status' },
  { id: 'diag', label: 'Open Diagnostics', desc: 'Network diagnostics', keywords: 'diag diagnostics network' },
  { id: 'selftest', label: 'Run Self-Test', desc: 'Full system check', keywords: 'selftest test check' },
  { id: 'theme', label: 'Toggle Theme', desc: 'Switch dark/light', keywords: 'theme dark light' },
]

function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase()
  const t = text.toLowerCase()
  let i = 0
  for (const char of t) {
    if (char === q[i]) i++
    if (i === q.length) return true
  }
  return false
}

export function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette } = useUIStore()
  const { games } = useGamesStore()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (commandPaletteOpen) {
      inputRef.current?.focus()
      setQuery('')
      setSelectedIndex(0)
    }
  }, [commandPaletteOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!commandPaletteOpen) return
      if (e.key === 'Escape') closeCommandPalette()
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(i => Math.min(i + 1, filtered.length - 1))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(i => Math.max(i - 1, 0))
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        execute(filtered[selectedIndex])
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [commandPaletteOpen, selectedIndex])

  const allItems = [
    ...commands,
    ...games.map(g => ({ id: `game:${g.id}`, label: g.title, desc: g.description, keywords: `${g.title} ${g.tags?.join(' ')}` }))
  ]

  const filtered = query
    ? allItems.filter(item => fuzzyMatch(query, `${item.label} ${item.desc} ${item.keywords}`))
    : allItems.slice(0, 8)

  const execute = (item: typeof filtered[0]) => {
    if (item.id.startsWith('game:')) {
      window.location.hash = `/games/${item.id.split(':')[1]}`
    } else if (item.id === 'theme') {
      document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    } else {
      window.location.hash = `/${item.id}`
    }
    closeCommandPalette()
  }

  if (!commandPaletteOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 animate-in fade-in duration-[120ms]">
      <div className="absolute inset-0 bg-black/50" onClick={closeCommandPalette} />
      <div className="relative w-full max-w-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--elevation-3)] overflow-hidden animate-in slide-in-from-top duration-[180ms]">
        <div className="p-3 border-b border-[var(--color-border)]">
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command... (⌘K)"
            className="bg-[var(--color-bg-overlay)]"
          />
        </div>
        <div className="max-h-96 overflow-auto">
          {filtered.length === 0 ? (
            <div className="p-4 text-center text-[var(--color-fg-muted)]">No matches</div>
          ) : (
            <ul className="p-1">
              {filtered.map((item, i) => (
                <li key={item.id}>
                  <button
                    onClick={() => execute(item)}
                    className={`w-full px-3 py-2 text-left rounded-[var(--radius-sm)] transition-colors flex items-center gap-3 ${
                      i === selectedIndex ? 'bg-[var(--color-accent)] text-[var(--color-bg)]' : 'hover:bg-[var(--color-bg-overlay)]'
                    }`}
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xs text-[var(--color-fg-muted)] flex-1 text-right">{item.desc}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="px-3 py-2 border-t border-[var(--color-border)] text-xs text-[var(--color-fg-muted)]">
          ⌘K to open • ↑↓ to navigate • Enter to execute • Esc to close
        </div>
      </div>
    </div>
  )
}
