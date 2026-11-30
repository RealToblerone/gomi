import { Outlet } from 'react-router-dom'
import { Dock } from './Dock'
import { Rail } from './Rail'
import { AddressBar } from './AddressBar'
import { useUIStore } from '../../stores/uiStore'

export function Shell() {
  const { isMobile, dockOpen, railOpen, toggleDock, toggleRail } = useUIStore()
  
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--color-bg)]">
      <Rail isOpen={railOpen} onClose={toggleRail} />
      <div className="flex-1 flex flex-col min-w-0">
        <AddressBar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
        <Dock isOpen={dockOpen} onClose={toggleDock} />
      </div>
    </div>
  )
}
