import { Card, CardContent } from '../components/ui/Card'

export function Ports() {
  const ports = [
    { id: 'discord', label: 'Discord Clone', desc: 'Channels, messages, keyboard shortcuts', icon: '💬' },
    { id: 'spotify', label: 'Spotify Clone', desc: 'Library, playlists, now playing sync', icon: '🎵' },
    { id: 'notepad', label: 'Notepad', desc: 'Markdown, auto-save, preview', icon: '📝' },
    { id: 'codepad', label: 'Code Pad', desc: 'Monaco editor, multi-file tabs', icon: '💻' },
  ]

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Ports</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ports.map(port => (
          <Card key={port.id} className="p-6 text-center">
            <div className="text-3xl mb-3">{port.icon}</div>
            <h3 className="font-medium mb-1">{port.label}</h3>
            <p className="text-sm text-[var(--color-fg-muted)]">{port.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
