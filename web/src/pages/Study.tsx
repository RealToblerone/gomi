import { Card, CardContent } from '../components/ui/Card'

export function Study() {
  const tools = [
    { id: 'pomodoro', label: 'Pomodoro', desc: 'Configurable timer, notifications, history', icon: '⏱' },
    { id: 'grades', label: 'Grade Tracker', desc: 'Courses, assignments, GPA calculation', icon: '📊' },
    { id: 'flashcards', label: 'Flashcards', desc: 'SM-2 algorithm, spaced repetition', icon: '🃏' },
  ]

  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Study</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {tools.map(tool => (
          <Card key={tool.id} className="p-6 text-center">
            <div className="text-3xl mb-3">{tool.icon}</div>
            <h3 className="font-medium mb-1">{tool.label}</h3>
            <p className="text-sm text-[var(--color-fg-muted)]">{tool.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
