import { useParams } from 'react-router-dom'
import { useGamesStore, useSavesStore } from '../stores/gamesStore'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function GameDetail() {
  const { id } = useParams<{ id: string }>()
  const { getGame } = useGamesStore()
  const game = getGame(id!)

  if (!game) return <div className="p-8 text-center text-[var(--color-fg-muted)]">Game not found</div>

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <h1 className="text-xl font-bold">{game.title}</h1>
          <Button variant="secondary" onClick={() => window.location.hash = '/games'}>Back</Button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative">
          <iframe
            src={game.iframeUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <aside className="w-72 border-l border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 overflow-auto">
          <h3 className="font-medium mb-3">Save Slots</h3>
          <div className="space-y-2">
            {Array.from({ length: game.saveSlots }, (_, i) => i + 1).map(slot => (
              <Card key={slot}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Slot {slot}</span>
                    <Button size="sm" variant="secondary">Load</Button>
                  </div>
                  <p className="text-xs text-[var(--color-fg-muted)] mt-1">Empty</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
            <h3 className="font-medium mb-3">Leaderboard</h3>
            <p className="text-sm text-[var(--color-fg-muted)]">Top scores coming soon</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
