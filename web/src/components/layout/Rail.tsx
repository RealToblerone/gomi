import { NavLink } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useUIStore } from '../../stores/uiStore'

const navItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/proxy', label: 'Proxy', icon: '🌐' },
  { path: '/games', label: 'Arcade', icon: '🎮' },
  { path: '/movies', label: 'Movies', icon: '🎬' },
  { path: '/music', label: 'Music', icon: '🎵' },
  { path: '/ports', label: 'Ports', icon: '📱' },
  { path: '/study', label: 'Study', icon: '📚' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
]

export function Rail({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { isMobile } = useUIStore()

  if (isMobile && !isOpen) return null

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-full bg-[var(--color-bg-elevated)] border-r border-[var(--color-border)] transition-transform duration-[180ms] ease-out md:relative md:translate-x-0 ${isMobile ? 'w-64 -translate-x-full' : 'w-56'} ${isMobile && isOpen ? 'translate-x-0' : ''}`}
      aria-label="Navigation"
    >
      <div className="flex flex-col h-full p-3">
        <div className="flex items-center gap-2 px-2 py-3">
          <svg width="24" height="24" viewBox="0 0 16 16" fill="none" className="text-[var(--color-accent)]">
            <rect width="16" height="16" rx="2" fill="#0B0B0C"/>
            <path d="M3 5h10M3 8h10M3 11h7" stroke="#7CE3A1" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M13 11v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" stroke="#7CE3A1" strokeWidth="1.5" fill="none"/>
          </svg>
          <span className="font-medium text-lg">Gomi</span>
        </div>
        <nav className="flex-1 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-[var(--radius-sm)] text-sm transition-colors duration-[120ms] ${
                  isActive
                    ? 'bg-[var(--color-accent)] text-[var(--color-bg)]'
                    : 'text-[var(--color-fg-muted)] hover:bg-[var(--color-bg-overlay)] hover:text-[var(--color-fg)]'
                }`
              }
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        {isMobile && (
          <Button variant="ghost" size="sm" onClick={onClose} className="w-full justify-start">
            Close menu
          </Button>
        )}
      </div>
    </aside>
  )
}
