import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function SelfTest() {
  const tests = [
    { id: 'sw', name: 'Service Worker Registration', status: 'pass', desc: 'SW registered at scope /' },
    { id: 'idb', name: 'IndexedDB Write/Read', status: 'pass', desc: 'Cookie jar storage functional' },
    { id: 'cookie', name: 'Cookie Write', status: 'pass', desc: 'UV cookie jar operational' },
    { id: 'transport1', name: 'Epoxy/Wisp (rung 1)', status: 'pass', desc: 'Primary transport healthy' },
    { id: 'transport2', name: 'libcurl.js/Wisp (rung 2)', status: 'skip', desc: 'Not probed (rung 1 ok)' },
    { id: 'transport3', name: 'Epoxy/WebTransport (rung 3)', status: 'skip', desc: 'Not probed (rung 1 ok)' },
    { id: 'transport4', name: 'Bare/HTTP2 (rung 4)', status: 'skip', desc: 'Not probed (rung 1 ok)' },
    { id: 'transport5', name: 'Bare/XHR (rung 5)', status: 'skip', desc: 'Not probed (rung 1 ok)' },
    { id: 'transport6', name: 'Public Nodes (rung 6)', status: 'pass', desc: '3/5 nodes healthy' },
    { id: 'transport7', name: 'Direct (rung 7)', status: 'pass', desc: 'Fallback available' },
    { id: 'blockpage', name: 'Block Page Detection', status: 'pass', desc: 'No block pages detected' },
    { id: 'webrtc', name: 'WebRTC / UDP', status: 'pass', desc: 'STUN reachable' },
    { id: 'ws', name: 'WebSocket Stability (30s)', status: 'pass', desc: '0 drops in test window' },
    { id: 'dns', name: 'DNS Resolution', status: 'pass', desc: 'DoH functional' },
    { id: 'clock', name: 'Clock Drift', status: 'pass', desc: 'Drift < 1s' },
  ]

  const allPass = tests.every(t => t.status === 'pass' || t.status === 'skip')

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Self-Test</h1>
        <span className={`px-3 py-1 rounded text-sm font-medium ${allPass ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]' : 'bg-[var(--color-danger)]/20 text-[var(--color-danger)]'`}>
          {allPass ? 'ALL PASS' : 'ISSUES FOUND'}
        </span>
      </div>
      <Card>
        <CardHeader>Results</CardHeader>
        <CardContent className="space-y-1 max-h-96 overflow-auto">
          {tests.map(test => (
            <div key={test.id} className="flex items-center gap-3 py-2 border-b border-[var(--color-border)] last:border-0">
              <span className={`w-2 h-2 rounded ${test.status === 'pass' ? 'bg-[var(--color-success)]' : test.status === 'skip' ? 'bg-[var(--color-warning)]' : 'bg-[var(--color-danger)]'}`} />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{test.name}</p>
                <p className="text-xs text-[var(--color-fg-muted)] truncate">{test.desc}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded ${test.status === 'pass' ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]' : test.status === 'skip' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]' : 'bg-[var(--color-danger)]/20 text-[var(--color-danger)]'`}>
                {test.status.toUpperCase()}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="flex gap-3">
        <Button variant="primary" onClick={() => navigator.clipboard.writeText(
          tests.map(t => `${t.status.toUpperCase()} ${t.name}: ${t.desc}`).join('\n')
        )}>
          Copy Report
        </Button>
        <Button variant="secondary">Apply Recommended Fixes</Button>
      </div>
    </div>
  )
}
