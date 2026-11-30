import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

// Pomodoro Timer
function Pomodoro() {
  const [time, setTime] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [mode, setMode] = useState<'work' | 'break'>('work')
  const [workTime, setWorkTime] = useState(25)
  const [breakTime, setBreakTime] = useState(5)
  const [sessions, setSessions] = useState<number>(0)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (running) {
      interval = setInterval(() => {
        setTime(t => {
          if (t <= 1) {
            setRunning(false)
            if (mode === 'work') {
              setMode('break')
              setTime(breakTime * 60)
              setSessions(s => s + 1)
              if (Notification.permission === 'granted') {
                new Notification('Pomodoro', { body: 'Work session complete! Take a break.' })
              }
            } else {
              setMode('work')
              setTime(workTime * 60)
              if (Notification.permission === 'granted') {
                new Notification('Pomodoro', { body: 'Break over! Back to work.' })
              }
            }
            return mode === 'work' ? workTime * 60 : breakTime * 60
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [running, mode, workTime, breakTime])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const toggle = () => {
    if (!running && Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setRunning(!running)
  }

  return (
    <Card>
      <CardHeader>Pomodoro Timer</CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center">
          <span className="text-5xl font-mono tabular-nums">{formatTime(time)}</span>
        </div>
        <div className="flex gap-2 justify-center">
          <Button variant={running ? 'secondary' : 'primary'} size="lg" onClick={toggle} className="w-24">
            {running ? 'Pause' : 'Start'}
          </Button>
          <Button variant="ghost" onClick={() => { setRunning(false); setTime(mode === 'work' ? workTime * 60 : breakTime * 60); setMode('work'); }}>Reset</Button>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Input label="Work (min)" type="number" value={workTime} onChange={(e) => { setWorkTime(Number(e.target.value)); if (!running && mode === 'work') setTime(Number(e.target.value) * 60); }} />
          <Input label="Break (min)" type="number" value={breakTime} onChange={(e) => { setBreakTime(Number(e.target.value)); if (!running && mode === 'break') setTime(Number(e.target.value) * 60); }} />
        </div>
        <p className="text-sm text-[var(--color-fg-muted)] text-center">Completed sessions: {sessions}</p>
      </CardContent>
    </Card>
  )
}

// Grade Tracker
function GradeTracker() {
  const [courses, setCourses] = useState<Array<{id: string, name: string, grade: string, weight: number, assignments: Array<{name: string, score: number, max: number}>}>>([
    { id: '1', name: 'Math', grade: '', weight: 1, assignments: [] },
    { id: '2', name: 'Science', grade: '', weight: 1, assignments: [] },
  ])
  const [showAdd, setShowAdd] = useState(false)
  const [newCourse, setNewCourse] = useState({ name: '', weight: 1 })

  const addCourse = () => {
    if (!newCourse.name.trim()) return
    setCourses([...courses, { id: Date.now().toString(), name: newCourse.name, grade: '', weight: newCourse.weight, assignments: [] }])
    setNewCourse({ name: '', weight: 1 })
    setShowAdd(false)
  }

  const calcGPA = () => {
    const valid = courses.filter(c => c.grade)
    if (valid.length === 0) return 0
    const sum = valid.reduce((a, c) => a + parseFloat(c.grade) * c.weight, 0)
    const w = valid.reduce((a, c) => a + c.weight, 0)
    return (sum / w).toFixed(2)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <span>Grade Tracker</span>
          <span className="text-xl font-bold text-[var(--color-accent)]">GPA: {calcGPA()}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {courses.map(course => (
            <div key={course.id} className="p-3 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)] space-y-2">
              <div className="flex items-center gap-2">
                <Input value={course.name} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, name: e.target.value } : c))} className="flex-1" placeholder="Course name" />
                <Input type="number" step="0.1" min="0.1" max="5" value={course.weight} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, weight: Number(e.target.value) } : c))} className="w-20" placeholder="Weight" />
                <Input value={course.grade} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, grade: e.target.value } : c))} className="w-20" placeholder="Grade (e.g. 3.7)" />
              </div>
              <div className="flex gap-2">
                <span className="text-sm font-medium">Assignments:</span>
                {course.assignments.map((a, i) => (
                  <div key={i} className="flex gap-1 text-sm">
                    <Input value={a.name} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, assignments: c.assignments.map((as, j) => j === i ? { ...as, name: e.target.value } : as) } : c))} className="w-24" placeholder="Name" />
                    <Input type="number" value={a.score} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, assignments: c.assignments.map((as, j) => j === i ? { ...as, score: Number(e.target.value) } : as) } : c))} className="w-16" placeholder="Score" />
                    <span>/</span>
                    <Input type="number" value={a.max} onChange={(e) => setCourses(courses.map(c => c.id === course.id ? { ...c, assignments: c.assignments.map((as, j) => j === i ? { ...as, max: Number(e.target.value) } : as) } : c))} className="w-16" placeholder="Max" />
                    <Button variant="ghost" size="sm" onClick={() => setCourses(courses.map(c => c.id === course.id ? { ...c, assignments: c.assignments.filter((_, j) => j !== i) } : c))}>×</Button>
                  </div>
                ))}
                <Button variant="ghost" size="sm" onClick={() => setCourses(courses.map(c => c.id === course.id ? { ...c, assignments: [...c.assignments, { name: '', score: 0, max: 100 }] } : c))}>+ Assignment</Button>
              </div>
            </div>
          ))}
        </div>
        <Button variant="secondary" onClick={() => setShowAdd(true)}>+ Add Course</Button>
      </CardContent>
    </Card>
  )
}

// Flashcards (SM-2)
interface Flashcard {
  id: string
  front: string
  back: string
  easeFactor: number
  interval: number
  repetitions: number
  nextReview: number
  lastReview: number
}

function Flashcards() {
  const [cards, setCards] = useState<Flashcard[]>([])
  const [showAdd, setShowAdd] = useState(false)
  const [newFront, setNewFront] = useState('')
  const [newBack, setNewBack] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showBack, setShowBack] = useState(false)
  const [filter, setFilter] = useState<'all' | 'due' | 'new'>('all')

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return
    const now = Date.now()
    setCards([...cards, { id: Date.now().toString(), front: newFront, back: newBack, easeFactor: 2.5, interval: 0, repetitions: 0, nextReview: now, lastReview: 0 }])
    setNewFront('')
    setNewBack('')
    setShowAdd(false)
  }

  const reviewCard = (quality: 0 | 1 | 2 | 3 | 4 | 5) => {
    const card = cards[currentIndex]
    let { easeFactor, interval, repetitions } = card
    const now = Date.now()

    if (quality < 3) {
      repetitions = 0
      interval = 1
    } else {
      if (repetitions === 0) interval = 1
      else if (repetitions === 1) interval = 6
      else interval = Math.round(interval * easeFactor)
      repetitions++
    }

    easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))

    const updated = {
      ...card,
      easeFactor,
      interval,
      repetitions,
      nextReview: now + interval * 24 * 60 * 60 * 1000,
      lastReview: now,
    }

    setCards(cards.map(c => c.id === card.id ? updated : c))
    setShowBack(false)
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const dueCards = cards.filter(c => c.nextReview <= Date.now())
  const newCards = cards.filter(c => c.repetitions === 0)
  const displayCards = filter === 'due' ? dueCards : filter === 'new' ? newCards : cards

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <span>Flashcards (SM-2)</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value as any)} className="px-2 py-1 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)] text-sm">
            <option value="all">All ({cards.length})</option>
            <option value="due">Due ({dueCards.length})</option>
            <option value="new">New ({newCards.length})</option>
          </select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {displayCards.length === 0 ? (
          <div className="text-center py-8 text-[var(--color-fg-muted)]">
            {filter === 'due' ? 'No cards due for review' : filter === 'new' ? 'No new cards' : 'No cards yet'}
            <Button variant="secondary" className="mt-4" onClick={() => setShowAdd(true)}>Add Card</Button>
          </div>
        ) : (
          <div>
            <div className="text-center mb-4">
              <p className="text-sm text-[var(--color-fg-muted)]">Card {displayCards.indexOf(cards[currentIndex]) + 1} of {displayCards.length}</p>
            </div>
            <div className="aspect-video bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] p-8 flex items-center justify-center relative overflow-hidden">
              {!showBack ? (
                <div className="text-center">
                  <p className="text-2xl font-medium">{displayCards[currentIndex]?.front}</p>
                  <Button variant="primary" className="mt-4" onClick={() => setShowBack(true)}>Show Answer</Button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-2xl font-medium text-[var(--color-accent)]">{displayCards[currentIndex]?.back}</p>
                  <div className="flex gap-2 justify-center mt-4">
                    <Button variant="danger" size="sm" onClick={() => reviewCard(0)}>Again</Button>
                    <Button variant="danger" size="sm" onClick={() => reviewCard(1)}>Hard</Button>
                    <Button variant="secondary" size="sm" onClick={() => reviewCard(3)}>Good</Button>
                    <Button variant="primary" size="sm" onClick={() => reviewCard(5)}>Easy</Button>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2 justify-center">
              <Button variant="secondary" size="sm" onClick={() => { if (currentIndex > 0) setCurrentIndex(currentIndex - 1); setShowBack(false); }}>← Prev</Button>
              <Button variant="secondary" size="sm" onClick={() => { if (currentIndex < displayCards.length - 1) setCurrentIndex(currentIndex + 1); setShowBack(false); }}>Next →</Button>
            </div>
          </div>
        )}
        <div className="pt-4 border-t border-[var(--color-border)]">
          <Button variant="secondary" onClick={() => setShowAdd(true)}>+ Add Card</Button>
        </div>
        {showAdd && (
          <div className="space-y-2 p-4 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)]">
            <Input value={newFront} onChange={(e) => setNewFront(e.target.value)} label="Front (Question)" placeholder="What is the capital of France?" />
            <Input value={newBack} onChange={(e) => setNewBack(e.target.value)} label="Back (Answer)" placeholder="Paris" />
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => { setShowAdd(false); setNewFront(''); setNewBack(''); }}>Cancel</Button>
              <Button variant="primary" onClick={addCard}>Add Card</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function Study() {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Study</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <Pomodoro />
        <GradeTracker />
        <Flashcards />
      </div>
    </div>
  )
}
