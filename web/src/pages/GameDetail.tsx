import { useState, useEffect } from 'react'
import { useGamesStore } from '../stores/gamesStore'
import { useParams } from 'react-router-dom'
import { useGamesStore } from '../stores/gamesStore'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function GameDetail() {
  const { id } = useParams<{ id: string }>()
  const { getGame, getSaves, saveGame, loadGame, syncSaves } = useGamesStore()
  const game = getGame(id!)

  if (!game) return <div className="p-8 text-center text-[var(--color-fg-muted)]">Game not found</div>

  const [saveSlots, setSaveSlots] = useState<{slot: number, hasData: boolean, updated?: number}[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (game) {
      const saves = getSaves(game.id)
      const slots = Array.from({ length: game.saveSlots }, (_, i) => i + 1).map(slot => {
        const save = saves.find(s => s.slot === slot)
        return { slot, hasData: !!save, updated: save?.updatedAt }
      })
      setSaveSlots(slots)
    }
  }, [game, getSaves])

  const handleSave = async (slot: number) => {
    setLoading(true)
    // In real app, extract game state from iframe
    const payload = { timestamp: Date.now(), data: 'game-state-placeholder' }
    saveGame(game.id, slot, payload)
    await syncSaves()
    const saves = getSaves(game.id)
    const updated = Array.from({ length: game.saveSlots }, (_, i) => i + 1).map(s => {
      const save = saves.find(sv => sv.slot === s)
      return { slot: s, hasData: !!save, updated: save?.updatedAt }
    })
    setSaveSlots(updated)
    setLoading(false)
  }

  const handleLoad = async (slot: number) => {
    setLoading(true)
    const payload = loadGame(game.id, slot)
    if (payload) {
      // Post message to iframe to restore state
      const iframe = document.querySelector('iframe') as HTMLIFrameElement
      if (iframe?.contentWindow) {
        iframe.contentWindow.postMessage({ type: 'LOAD_GAME', payload }, '*')
      }
    }
    setLoading(false)
  }

  const handleClear = async (slot: number) => {
    const saves = getSaves(game.id)
    const updated = saves.filter(s => s.slot !== slot)
    useGamesStore.setState(state => ({
      saves: { ...state.saves, [game.id]: updated }
    }))
    setSaveSlots(Array.from({ length: game.saveSlots }, (_, i) => i + 1).map(s => {
      const save = updated.find(sv => sv.slot === s)
      return { slot: s, hasData: !!save, updated: save?.updatedAt }
    }))
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <h1 className="text-xl font-bold">{game.title}</h1>
          <Button variant="secondary" onClick={() => window.location.hash = '/games'}>Back</Button>
        </div>
      </div>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative">
          <iframe
            src={game.iframeUrl}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <aside className="w-72 border-l border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-4 overflow-auto">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium">Save Slots</h3>
            <Button variant="secondary" size="sm" onClick={syncSaves} disabled={loading}>
              {loading ? 'Syncing...' : 'Sync'}
            </Button>
          </div>
          <div className="space-y-2">
            {saveSlots.map(s => (
              <Card key={s.slot}>
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">Slot {s.slot}</span>
                    <span className={`w-2 h-2 rounded-full ${s.hasData ? 'bg-[var(--color-success)]' : 'bg-[var(--color-border)]'}`} />
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant={s.hasData ? 'primary' : 'secondary'} onClick={() => handleSave(s.slot)} disabled={loading}>
                      {s.hasData ? 'Update' : 'Save'}
                    </Button>
                    {s.hasData && (
                      <>
                        <Button size="sm" variant="secondary" onClick={() => handleLoad(s.slot)} disabled={loading}>Load</Button>
                        <Button size="sm" variant="danger" onClick={() => handleClear(s.slot)} disabled={loading}>Clear</Button>
                      </>
                    )}
                  </div>
                  {s.hasData && s.updated && (
                    <p className="text-xs text-[var(--color-fg-muted)] mt-1">
                      Updated: {new Date(s.updated).toLocaleString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
            <h3 className="font-medium mb-3">Leaderboard</h3>
            <p className="text-sm text-[var(--color-fg-muted)]">Top scores coming soon</p>
          </div>
        </aside>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useGamesStore } from '../stores/gamesStore'
