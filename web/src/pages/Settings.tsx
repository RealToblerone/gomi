import { useUIStore } from '../stores/uiStore'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function Settings() {
  const { isMobile } = useUIStore()
  const [theme, setTheme] = useUIStore()

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader>Appearance</CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Theme</p>
              <p className="text-sm text-[var(--color-fg-muted)]">Choose your preferred color scheme</p>
            </div>
            <div className="flex gap-2">
              {['dark', 'light'].map(t => (
                <Button
                  key={t}
                  variant={theme === t ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => document.documentElement.dataset.theme = t}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Proxy</CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-[var(--color-fg-muted)]">Transport settings available on the proxy page</p>
          <Button variant="secondary" size="sm" onClick={() => window.location.hash = '/proxy'}>
            Open Proxy Settings
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Panic Key</CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-[var(--color-fg-muted)]">Press Escape to instantly hide the current tab</p>
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-[var(--color-bg-overlay)] rounded text-[var(--color-fg)] border border-[var(--color-border)] text-sm">Escape</kbd>
            <span className="text-sm text-[var(--color-fg-muted)]">Default panic key</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>Tab Cloak</CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-[var(--color-fg-muted)]">Presets: Google Classroom, Drive, Docs</p>
          <Button variant="secondary" size="sm">Configure Cloak</Button>
        </CardContent>
      </Card>
    </div>
  )
}
