import { useState } from 'react'
import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProxyStore } from '../stores/proxyStore'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Select } from '../components/ui/Select'

export function ProxyPage() {
  const [searchParams] = useSearchParams()
  const { mode, setMode, navigate, isLoading, currentRung, transportName, initProxy } = useProxyStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [rung, setRung] = useState(currentRung)

  useEffect(() => {
    initProxy()
  }, [])

  useEffect(() => {
    const url = searchParams.get('url')
    if (url && iframeRef.current) {
      iframeRef.current.src = url
    }
  }, [searchParams])

  const handleNavigate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const url = formData.get('url') as string
    if (url) navigate(url)
  }

  const handleRungChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const client = require('../lib/proxy-client').getProxyClient()
    client.setRung(parseInt(e.target.value))
    setRung(parseInt(e.target.value))
  }

  const rungNames = ['Epoxy/Wisp', 'Bare/Wisp', 'Bare/HTTP2', 'Direct']

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleNavigate} className="p-4 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <div className="flex gap-2 max-w-screen-2xl mx-auto mb-3">
          <input
            type="url"
            name="url"
            placeholder="Enter URL... (https://)"
            className="flex-1 px-3 py-2 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-[var(--radius-sm)] text-[var(--color-fg)] placeholder-[var(--color-fg-muted)] focus-ring"
            required
            disabled={isLoading}
          />
          <Button type="submit" variant="primary" disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Go'}
          </Button>
          <Button type="button" variant="secondary" onClick={() => window.location.hash = '/'}>
            Home
          </Button>
        </div>
        <div className="flex items-center gap-4 max-w-screen-2xl mx-auto text-sm">
          <span>Mode: {mode === 'proxy' ? '🔒 Proxy' : mode === 'passthrough' ? '⚡ Passthrough' : '🔗 Direct'}</span>
          <span>Transport: {transportName}</span>
          <select
            value={rung}
            onChange={handleRungChange}
            className="px-2 py-1 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-[var(--radius-sm)] text-[var(--color-fg)] focus-ring"
          >
            {rungNames.map((name, i) => (
              <option key={i} value={i}>{name}</option>
            ))}
          </select>
        </div>
      </form>
      <div className="flex-1 relative">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
        />
        {!searchParams.get('url') && (
          <div className="absolute inset-0 flex items-center justify-center text-[var(--color-fg-muted)]">
            <Card className="w-full max-w-md">
              <CardContent className="p-6 text-center">
                <h3 className="font-medium mb-2">No URL loaded</h3>
                <p className="text-sm mb-4">Enter a URL above to start browsing</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {['https://discord.com', 'https://youtube.com', 'https://google.com', 'https://github.com'].map(url => (
                    <Button key={url} variant="secondary" onClick={() => navigate(url)} className="text-sm">
                      {new URL(url).hostname}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
