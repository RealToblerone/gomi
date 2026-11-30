import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Login() {
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!displayName || !pin || pin.length !== 4) {
      setError('Display name and 4-digit PIN required')
      return
    }
    setError('')
    setLoading(true)
    
    try {
      // Sign up with Supabase (email = display_name + pin for simplicity)
      const email = `${displayName.toLowerCase().replace(/\s+/g, '')}@gomi.local`
      const password = pin
      
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } }
      })
      
      if (signUpError) throw signUpError
      
      // Profile created by trigger, now update display_name if needed
      if (data.user) {
        await supabase.from('profiles').update({ display_name: displayName }).eq('id', data.user.id)
      }
      
      navigate('/')
    } catch (err: any) {
      setError(err.message || 'Sign up failed')
      setLoading(false)
    }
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
              disabled={loading}
            />
            <Input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              label="4-Digit PIN"
              placeholder="••••"
              maxLength={4}
              error={error}
              disabled={loading}
            />
            <Button type="submit" className="w-full" disabled={loading} size="lg">
              {loading ? 'Creating...' : 'Create'}
            </Button>
          </form>
          <Button variant="ghost" className="w-full" onClick={() => navigate('/')}>
            Skip for now
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
