import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Gate() {
  const navigate = useNavigate()
  const { setGateToken } = useAuthStore()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [locked, setLocked] = useState(false)
  const [retryAfter, setRetryAfter] = useState(0)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    // Simulate RPC call to verify_gate
    // In production: const { data } = await supabase.rpc('verify_gate', { pwd: password })
    await new Promise(r => setTimeout(r, 500))
    
    // Mock success for demo
    const token = 'mock-gate-token-' + Date.now()
    setGateToken(token)
    navigate('/')
  }

  return (
    <div className="flex h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <svg width="48" height="48" viewBox="0 0 16 16" fill="none" className="mx-auto mb-4 text-[var(--color-accent)]">
            <rect width="16" height="16" rx="2" fill="#0B0B0C"/>
            <path d="M3 5h10M3 8h10M3 11h7" stroke="#7CE3A1" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M13 11v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" stroke="#7CE3A1" strokeWidth="1.5" fill="none"/>
          </svg>
          <h2 className="text-xl font-bold">Gomi</h2>
          <p className="text-sm text-[var(--color-fg-muted)]">down the chute</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {locked && (
            <div className="p-3 bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30 rounded-[var(--radius-sm)] text-center text-sm">
              Too many attempts. Try again in {retryAfter}s.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              label="Shared Password"
              placeholder="Enter password"
              error={error}
              disabled={locked || loading}
              autoFocus
            />
            <Button type="submit" className="w-full" disabled={locked || loading} size="lg">
              {loading ? 'Verifying...' : 'Unlock'}
            </Button>
          </form>
          <p className="text-xs text-center text-[var(--color-fg-muted)]">
            Ask the admin for the shared password. Admin panel at <code className="text-[var(--color-accent)]">/gomi-admin</code>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
