import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Admin() {
  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <Card>
        <CardHeader>User Approvals</CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-fg-muted)] mb-4">No pending users</p>
          <Button variant="secondary" size="sm">Refresh</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Whitelist Manager</CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-[var(--color-fg-muted)]">Manage passthrough/proxy domains</p>
          <Input placeholder="Add domain..." />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Mirror Manager</CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-fg-muted)] mb-4">Mirror status from CI</p>
          <Button variant="secondary" size="sm" onClick={() => window.location.hash = '/mirrors'}>View Mirrors</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Feature Flags</CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-fg-muted)] mb-4">No flags configured</p>
          <Button variant="secondary" size="sm">Add Flag</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Broadcast</CardHeader>
        <CardContent className="space-y-2">
          <Input placeholder="Message to all users..." />
          <Button variant="primary" size="sm">Send</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Audit Log</CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--color-fg-muted)]">No actions logged yet</p>
        </CardContent>
      </Card>
    </div>
  )
}
