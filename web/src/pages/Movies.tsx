import { Card, CardContent } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'

export function Movies() {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Movies</h1>
      <Card>
        <CardContent className="p-8 text-center">
          <div className="text-4xl mb-4">🎬</div>
          <h3 className="font-medium mb-2">Movies coming soon</h3>
          <p className="text-sm text-[var(--color-fg-muted)]">Proxied player with provider fallback chain</p>
        </CardContent>
      </Card>
    </div>
  )
}
