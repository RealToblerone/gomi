import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Login() {
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!displayName || !pin || pin.length !== 4) {
      setError('Display name and 4-digit PIN required')
      return
    }
    // In production: sign up with Supabase
    navigate('/')
  }

  return (
    <div className="flex h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <h2 className="text-xl font-bold">Create Identity</h2>
          <p className="text-sm text-[var(--color-fg-muted)]">Optional — needed for saves, leaderboards, cookie sync</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              label="Display Name"
              placeholder="Your name"
              error={error}
            />
            <Input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              label="4-Digit PIN"
              placeholder="••••"
              maxLength={4}
              error={error}
            />
            <Button type="submit" className="w-full" size="lg">Create</Button>
          </form>
          <Button variant="ghost" className="w-full" onClick={() => navigate('/')}>
            Skip for now
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
