import { useState } from 'react'
import { useMediaStore } from '../../stores/mediaStore'
import { Button } from '../ui/Button'

export function Dock({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { currentTrack, isPlaying, play, pause, next, previous, volume, setVolume } = useMediaStore()
  const [showVolume, setShowVolume] = useState(false)

  if (!isOpen) return null

  const handlePlay = () => {
    if (currentTrack) play(currentTrack)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--color-bg-elevated)] border-t border-[var(--color-border)] shadow-[var(--elevation-3)] animate-in slide-in-from-bottom duration-[180ms] ease-out md:relative md:shadow-none md:border-t-0 md:animate-none">
      <div className="flex items-center gap-4 p-3 max-w-screen-2xl mx-auto">
        {currentTrack ? (
          <>
            <div className="w-12 h-12 rounded-[var(--radius-sm)] bg-[var(--color-bg-overlay)] flex-shrink-0">
              {currentTrack.artwork ? (
                <img src={currentTrack.artwork} alt="" className="w-full h-full object-cover rounded-[var(--radius-sm)]" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[var(--color-fg-muted)]">♪</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentTrack.title}</p>
              <p className="text-xs text-[var(--color-fg-muted)] truncate">{currentTrack.artist}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={previous} aria-label="Previous">⏮</Button>
              <Button variant="primary" size="md" onClick={isPlaying ? pause : handlePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
                {isPlaying ? '⏸' : '▶'}
              </Button>
              <Button variant="ghost" size="sm" onClick={next} aria-label="Next">⏭</Button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--color-fg-muted)]">0:00</span>
              <div className="flex-1 max-w-xs h-1 bg-[var(--color-bg-overlay)] rounded-full relative">
                <div className="h-full bg-[var(--color-accent)] rounded-full" style={{ width: '0%' }} />
              </div>
              <span className="text-xs text-[var(--color-fg-muted)]">-:--</span>
            </div>
            <div className="relative">
              <Button variant="ghost" size="sm" onClick={() => setShowVolume(!showVolume)} aria-label="Volume">🔊</Button>
              {showVolume && (
                <div className="absolute bottom-full right-0 mb-1 p-2 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--elevation-2)]">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-24 h-2 accent-[var(--color-accent)]"
                    aria-label="Volume"
                  />
                </div>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close dock">×</Button>
          </>
        ) : (
          <div className="flex items-center justify-center py-4 text-[var(--color-fg-muted)]">
            No track playing
          </div>
        )}
      </div>
    </div>
  )
}
