import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuthStore } from '../stores/authStore'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

interface PendingUser {
  id: string
  display_name: string
  created_at: string
}

interface Mirror {
  url: string
  label: string
  healthy: boolean
}

interface Flag {
  key: string
  enabled: boolean
}

interface BroadcastMsg {
  id: number
  message: string
  active: boolean
  created_at: string
}

export function Admin() {
  const { isAdminUnlocked } = useAuthStore()
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([])
  const [mirrors, setMirrors] = useState<Mirror[]>([])
  const [flags, setFlags] = useState<Flag[]>([])
  const [broadcasts, setBroadcasts] = useState<BroadcastMsg[]>([])
  const [newMirror, setNewMirror] = useState('')
  const [newFlag, setNewFlag] = useState('')
  const [broadcastMsg, setBroadcastMsg] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAll()
  }, [])

  const loadAll = async () => {
    setLoading(true)
    const [{ data: users }, { data: m }, { data: f }, { data: b }] = await Promise.all([
      supabase.from('profiles').select('id, display_name, created_at').eq('status', 'pending').order('created_at', { ascending: false }),
      supabase.from('mirrors').select('*').order('url'),
      supabase.from('feature_flags').select('*').order('key'),
      supabase.from('broadcast').select('*').order('created_at', { ascending: false })
    ])
    setPendingUsers(users || [])
    setMirrors(m || [])
    setFlags(f || [])
    setBroadcasts(b || [])
    setLoading(false)
  }

  const approveUser = async (id: string) => {
    await supabase.from('profiles').update({ status: 'approved' }).eq('id', id)
    loadAll()
  }

  const banUser = async (id: string) => {
    await supabase.from('profiles').update({ status: 'banned' }).eq('id', id)
    loadAll()
  }

  const addMirror = async () => {
    if (!newMirror.trim()) return
    const url = newMirror.trim()
    await supabase.from('mirrors').upsert({ url, label: new URL(url).hostname, healthy: true })
    setNewMirror('')
    loadAll()
  }

  const removeMirror = async (url: string) => {
    await supabase.from('mirrors').delete().eq('url', url)
    loadAll()
  }

  const toggleFlag = async (key: string, enabled: boolean) => {
    await supabase.from('feature_flags').upsert({ key, enabled: !enabled })
    loadAll()
  }

  const sendBroadcast = async () => {
    if (!broadcastMsg.trim()) return
    await supabase.from('broadcast').insert({ message: broadcastMsg.trim(), active: true })
    setBroadcastMsg('')
    loadAll()
  }

  const toggleBroadcast = async (id: number, active: boolean) => {
    await supabase.from('broadcast').update({ active: !active }).eq('id', id)
    loadAll()
  }

  if (!isAdminUnlocked) return <div className="p-8 text-center text-[var(--color-fg-muted)]">Admin access required</div>

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      
      <Card>
        <CardHeader>User Approvals ({pendingUsers.length} pending)</CardHeader>
        <CardContent>
          {pendingUsers.length === 0 ? (
            <p className="text-sm text-[var(--color-fg-muted)]">No pending users</p>
          ) : (
            <div className="space-y-2">
              {pendingUsers.map(u => (
                <div key={u.id} className="flex items-center justify-between p-3 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                  <div>
                    <p className="font-medium">{u.display_name}</p>
                    <p className="text-xs text-[var(--color-fg-muted)]">{new Date(u.created_at).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm" onClick={() => approveUser(u.id)}>Approve</Button>
                    <Button variant="danger" size="sm" onClick={() => banUser(u.id)}>Ban</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>Whitelist Manager</CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <Input value={newMirror} onChange={(e) => setNewMirror(e.target.value)} placeholder="https://example.com" className="flex-1" />
            <Button onClick={addMirror} disabled={!newMirror.trim()}>Add</Button>
          </div>
          <div className="space-y-1">
            {mirrors.map(m => (
              <div key={m.url} className="flex items-center justify-between p-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                <span className="text-sm">{m.label} <span className="text-[var(--color-fg-muted)]">({m.url})</span></span>
                <span className={`w-2 h-2 rounded-full ${m.healthy ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]'}`} />
                <Button variant="ghost" size="sm" onClick={() => removeMirror(m.url)}>Remove</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>Mirror Manager</CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-[var(--color-fg-muted)]">Mirror status from CI deployments</p>
          <div className="space-y-1">
            {mirrors.map(m => (
              <div key={m.url} className="flex items-center justify-between p-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                <span className="text-sm">{m.label} <span className="text-[var(--color-fg-muted)]">({m.url})</span></span>
                <span className={`w-2 h-2 rounded-full ${m.healthy ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]'}`} />
                <span className="text-sm">{m.healthy ? 'Healthy' : 'Down'}</span>
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--color-accent)] hover:underline">Open</a>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>Feature Flags</CardHeader>
        <CardContent className="space-y-2">
          <div className="space-y-1">
            {flags.map(f => (
              <div key={f.key} className="flex items-center justify-between p-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                <span className="text-sm font-medium">{f.key}</span>
                <Button variant={f.enabled ? 'primary' : 'secondary'} size="sm" onClick={() => toggleFlag(f.key, f.enabled)}>
                  {f.enabled ? 'ON' : 'OFF'}
                </Button>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <Input value={newFlag} onChange={(e) => setNewFlag(e.target.value)} placeholder="flag_key" className="flex-1" />
              <Button onClick={async () => {
                if (!newFlag.trim()) return
                await supabase.from('feature_flags').upsert({ key: newFlag.trim(), enabled: false })
                setNewFlag('')
                loadAll()
              }}>Add Flag</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>Broadcast</CardHeader>
        <CardContent className="space-y-2">
          <div className="flex gap-2">
            <Input value={broadcastMsg} onChange={(e) => setBroadcastMsg(e.target.value)} placeholder="Message to all users..." className="flex-1" />
            <Button onClick={sendBroadcast} disabled={!broadcastMsg.trim() || loading}>Send</Button>
          </div>
          <div className="space-y-1">
            {broadcasts.map(b => (
              <div key={b.id} className="flex items-center justify-between p-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
                <span className="text-sm flex-1">{b.message}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${b.active ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]' : 'bg-[var(--color-danger)]/20 text-[var(--color-danger)]'}`}>
                  {b.active ? 'ACTIVE' : 'INACTIVE'}
                </span>
                <Button variant="ghost" size="sm" onClick={() => toggleBroadcast(b.id, b.active)}>
                  {b.active ? 'Disable' : 'Enable'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>Audit Log</CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-fg-muted)]">Admin actions logged here (implement audit table)</p>
        </CardContent>
      </Card>
    </div>
  )
}
