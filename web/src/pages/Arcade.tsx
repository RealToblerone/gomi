import { useGamesStore } from '../stores/gamesStore'
import { Card, CardContent } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'
import { Button } from '../components/ui/Button'

export function Arcade() {
  const { games } = useGamesStore()

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Arcade</h1>
        <Button variant="secondary" size="sm">Add Game</Button>
      </div>
      {games.length === 0 ? (
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-4xl mb-4">🎮</div>
            <h3 className="font-medium mb-2">No games installed</h3>
            <p className="text-sm text-[var(--color-fg-muted)] mb-4">Add games to the manifest to get started</p>
            <Button variant="secondary" size="sm">Configure Manifest</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {games.map(game => (
            <Card key={game.id} className="group">
              <div className="aspect-video bg-[var(--color-bg-overlay)] relative overflow-hidden">
                {game.thumbnail ? (
                  <img src={game.thumbnail} alt={game.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--color-fg-muted)]">🎮</div>
                )}
              </div>
              <CardContent className="p-3">
                <h3 className="font-medium truncate">{game.title}</h3>
                <p className="text-xs text-[var(--color-fg-muted)] truncate">{game.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-[var(--color-fg-muted)]">{game.tags.slice(0, 2).join(', ')}</span>
                  <Button size="sm" onClick={() => window.location.hash = `/games/${game.id}`}>Play</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
