import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function Portal() {
  return (
    <div className="flex h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="p-8 space-y-6">
          <svg width="64" height="64" viewBox="0 0 16 16" fill="none" className="mx-auto text-[var(--color-accent)]">
            <rect width="16" height="16" rx="2" fill="#0B0B0C"/>
            <path d="M3 5h10M3 8h10M3 11h7" stroke="#7CE3A1" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M13 11v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" stroke="#7CE3A1" strokeWidth="1.5" fill="none"/>
          </svg>
          <h1 className="text-2xl font-bold">Gomi Portal</h1>
          <p className="text-[var(--color-fg-muted)]">Self-contained offline shell — direct mode only</p>
          <div className="space-y-3 pt-4 border-t border-[var(--color-border)]">
            <p className="text-sm text-[var(--color-fg-muted)]">Proxy features unavailable in this build</p>
            <Button variant="secondary" onClick={() => window.location.href = '/'}>Open Full Version</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
