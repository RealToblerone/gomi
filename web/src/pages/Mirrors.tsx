import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'

export function Mirrors() {
  const mirrors = [
    { url: 'https://gomi.pages.dev', label: 'Cloudflare Pages', healthy: true },
    { url: 'https://gomi.netlify.app', label: 'Netlify', healthy: true },
    { url: 'https://gomi.vercel.app', label: 'Vercel', healthy: false },
  ]

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Mirrors</h1>
      <p className="text-sm text-[var(--color-fg-muted)]">Live status from CI deployments</p>
      <div className="space-y-3">
        {mirrors.map(mirror => (
          <Card key={mirror.url}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{mirror.label}</p>
                <p className="text-sm text-[var(--color-fg-muted)] truncate max-w-xs">{mirror.url}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${mirror.healthy ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]'}`} />
                <span className="text-sm">{mirror.healthy ? 'Healthy' : 'Down'}</span>
                <a href={mirror.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--color-accent)] hover:underline">Open</a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardContent className="p-4 text-center text-sm text-[var(--color-fg-muted)]">
          Also available via Gist: <a href="#" className="text-[var(--color-accent)] hover:underline">gist.github.com/...</a>
        </CardContent>
      </Card>
    </div>
  )
}
