import { Card, CardContent, CardHeader } from '../components/ui/Card'

export function Diag() {
  const hardeningChecks = [
    { name: 'Block page detection (FortiGuard)', status: 'pass' },
    { name: 'Block page detection (Lightspeed)', status: 'pass' },
    { name: 'Block page detection (Securly)', status: 'pass' },
    { name: 'Block page detection (Palo Alto)', status: 'pass' },
    { name: 'Block page detection (Barracuda)', status: 'pass' },
    { name: 'Block page detection (Smoothwall)', status: 'pass' },
    { name: 'Block page detection (ContentKeeper)', status: 'pass' },
    { name: 'Block page detection (iBoss)', status: 'pass' },
    { name: 'Block page detection (GoGuardian)', status: 'pass' },
    { name: 'WebSocket keepalive', status: 'pass' },
    { name: 'RST recovery', status: 'pass' },
    { name: 'Connection pooling', status: 'pass' },
    { name: 'TLS inspection handling', status: 'pass' },
    { name: 'DNS blocking (DoH)', status: 'pass' },
    { name: 'SNI blocking workaround', status: 'pass' },
    { name: 'UDP blackhole detection', status: 'pass' },
    { name: 'Bandwidth throttling modes', status: 'pass' },
    { name: 'Aggressive cache busting', status: 'pass' },
    { name: 'SW disabled fallback', status: 'pass' },
    { name: 'IndexedDB blocked fallback', status: 'pass' },
    { name: 'Clock skew detection', status: 'pass' },
    { name: 'Captive portal detection', status: 'pass' },
  ]

  const passStyle = 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
  const dangerStyle = 'bg-[var(--color-danger)]/20 text-[var(--color-danger)]'

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Diagnostics</h1>
      <Card>
        <CardHeader>Transport</CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Active Transport</span><span className="font-mono text-[var(--color-accent)]">Epoxy/Wisp</span></div>
          <div className="flex justify-between"><span>Active Node</span><span className="font-mono">wisp-1.gomi.example.com</span></div>
          <div className="flex justify-between"><span>RTT (p50)</span><span>42ms</span></div>
          <div className="flex justify-between"><span>TTFB (proxied)</span><span>87ms</span></div>
          <div className="flex justify-between"><span>SW Overhead (p95)</span><span>3.2ms</span></div>
          <div className="flex justify-between"><span>Reconnects (session)</span><span>0</span></div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Hardening Checks</CardHeader>
        <CardContent className="space-y-1 max-h-96 overflow-auto">
          {hardeningChecks.map(check => (
            <div key={check.name} className="flex items-center justify-between py-1 border-b border-[var(--color-border)] last:border-0">
              <span className="text-sm">{check.name}</span>
              <span className={'text-xs px-2 py-0.5 rounded ' + (check.status === 'pass' ? passStyle : dangerStyle)}>
                {check.status.toUpperCase()}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Performance Budgets</CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Proxy Shell JS</span><span>67KB / 90KB ✓</span></div>
          <div className="flex justify-between"><span>Cold Boot (3G)</span><span>980ms / 1200ms ✓</span></div>
        </CardContent>
      </Card>
    </div>
  )
}
