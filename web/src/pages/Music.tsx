import { Card, CardContent } from '../components/ui/Card'

export function Music() {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Music</h1>
      <Card>
        <CardContent className="p-8 text-center">
          <div className="text-4xl mb-4">🎵</div>
          <h3 className="font-medium mb-2">Music player coming soon</h3>
          <p className="text-sm text-[var(--color-fg-muted)]">Proxied Spotify/YouTube + local files</p>
        </CardContent>
      </Card>
    </div>
  )
}
