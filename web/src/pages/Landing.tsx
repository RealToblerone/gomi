import { CommandPalette } from '../components/layout/CommandPalette'
import { useUIStore } from '../stores/uiStore'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function Landing() {
  const { openCommandPalette } = useUIStore()

  return (
    <div className="flex h-full items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <svg width="64" height="64" viewBox="0 0 16 16" fill="none" className="mx-auto text-[var(--color-accent)]">
            <rect width="16" height="16" rx="2" fill="#0B0B0C"/>
            <path d="M3 5h10M3 8h10M3 11h7" stroke="#7CE3A1" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M13 11v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" stroke="#7CE3A1" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">Gomi</h1>
        <p className="text-[var(--color-fg-muted)] text-lg mb-8">down the chute</p>
        <div className="grid gap-4 md:grid-cols-2 mb-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Proxy</h3>
              <p className="text-sm text-[var(--color-fg-muted)] mb-4">Browse any site through UV + Epoxy transport</p>
              <Button onClick={() => window.location.hash = '/proxy'}>Open Proxy</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Arcade</h3>
              <p className="text-sm text-[var(--color-fg-muted)] mb-4">HTML5 games with cloud saves</p>
              <Button onClick={() => window.location.hash = '/games'}>Play Games</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Media</h3>
              <p className="text-sm text-[var(--color-fg-muted)] mb-4">Movies, music, watch parties</p>
              <Button onClick={() => window.location.hash = '/movies'}>Watch & Listen</Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Ports</h3>
              <p className="text-sm text-[var(--color-fg-muted)] mb-4">Discord, Spotify, Notepad, Code</p>
              <Button onClick={() => window.location.hash = '/ports'}>Open Ports</Button>
            </CardContent>
          </Card>
        </div>
        <p className="text-xs text-[var(--color-fg-muted)]">
          Press <kbd className="px-1.5 py-0.5 bg-[var(--color-bg-overlay)] rounded text-[var(--color-fg)] border border-[var(--color-border)]">⌘K</kbd> for command palette
        </p>
      </div>
      <CommandPalette />
    </div>
  )
}
