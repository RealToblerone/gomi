import { useState } from 'react'
import { useMediaStore } from '../stores/mediaStore'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Music() {
  const { currentTrack, queue, isPlaying, volume, play, pause, next, previous, setVolume, togglePlay, addToQueue, clearQueue, setCurrentTime, currentTime, duration, setRate, playbackRate } = useMediaStore()
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')

  const handleAdd = () => {
    if (!url.trim()) return
    const track: any = {
      id: `track-${Date.now()}`,
      title: title.trim() || new URL(url).hostname,
      artist: artist.trim() || 'Unknown',
      src: url,
      type: 'proxied',
    }
    addToQueue(track)
    if (!currentTrack) play(track)
    setUrl('')
    setTitle('')
    setArtist('')
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    const track: any = {
      id: `local-${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      artist: 'Local file',
      src: objectUrl,
      type: 'local',
    }
    addToQueue(track)
    if (!currentTrack) play(track)
  }

  return (
    <div className="p-6 max-w-screen-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Music</h1>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex gap-2">
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Audio URL (YouTube, Spotify, direct MP3...)" className="flex-1" />
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-40" />
            <Input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist" className="w-40" />
            <Button onClick={handleAdd} variant="primary">Add</Button>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-[var(--color-fg-muted)]">Or upload local file:</label>
            <input type="file" accept="audio/*" onChange={handleFile} className="text-sm" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              {currentTrack ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-[var(--radius-sm)] bg-[var(--color-bg-overlay)] flex-shrink-0">
                      {currentTrack.artwork ? (
                        <img src={currentTrack.artwork} alt="" className="w-full h-full object-cover rounded-[var(--radius-sm)]" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--color-fg-muted)] text-2xl">♪</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{currentTrack.title}</h3>
                      <p className="text-sm text-[var(--color-fg-muted)]">{currentTrack.artist}</p>
                      <p className="text-xs text-[var(--color-fg-muted)]">{currentTrack.type === 'local' ? '📁 Local' : '🌐 Proxied'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={previous}>⏮</Button>
                    <Button variant="primary" size="lg" onClick={isPlaying ? pause : togglePlay}>
                      {isPlaying ? '⏸' : '▶'}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={next}>⏭</Button>
                    <Button variant="ghost" size="sm" onClick={clearQueue}>✕</Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--color-fg-muted)] w-10 text-right">{Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')}</span>
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      onChange={(e) => setCurrentTime(Number(e.target.value))}
                      className="flex-1 h-2 accent-[var(--color-accent)]"
                    />
                    <span className="text-xs text-[var(--color-fg-muted)] w-10">{Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, '0')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--color-fg-muted)]">Vol</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-32 h-2 accent-[var(--color-accent)]"
                    />
                    <span className="text-xs text-[var(--color-fg-muted)]">Rate</span>
                    <select value={playbackRate} onChange={(e) => setRate(Number(e.target.value))} className="px-2 py-1 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-sm)] text-sm">
                      <option value={0.5}>0.5x</option>
                      <option value={0.75}>0.75x</option>
                      <option value={1}>1x</option>
                      <option value={1.25}>1.25x</option>
                      <option value={1.5}>1.5x</option>
                      <option value={2}>2x</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-[var(--color-fg-muted)]">
                  <p className="text-xl mb-2">♪</p>
                  <p>No track playing</p>
                </div>
              )}
            </div>
            <div>
              <h3 className="font-medium mb-3">Queue ({queue.length})</h3>
              <div className="max-h-64 overflow-auto space-y-2">
                {queue.length === 0 ? (
                  <p className="text-sm text-[var(--color-fg-muted)]">Queue empty</p>
                ) : (
                  queue.map((track, i) => (
                    <div key={track.id} className={`flex items-center gap-3 p-2 rounded-[var(--radius-sm)] ${i === queue.findIndex(t => t.id === currentTrack?.id) ? 'bg-[var(--color-accent)]/10' : 'bg-[var(--color-bg-elevated)]'} border border-[var(--color-border)]`}>
                      <span className="text-xs text-[var(--color-fg-muted)] w-6">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{track.title}</p>
                        <p className="text-xs text-[var(--color-fg-muted)] truncate">{track.artist}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => play(track)}>Play</Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <input type="file" accept="audio/*" style={{ display: 'none' }} id="music-file-input" />
    </div>
  )
}
