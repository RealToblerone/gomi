import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { Landing } from './pages/Landing'
import { ProxyPage } from './pages/ProxyPage'
import { Arcade } from './pages/Arcade'
import { GameDetail } from './pages/GameDetail'
import { Movies } from './pages/Movies'
import { Music } from './pages/Music'
import { Ports } from './pages/Ports'
import { Study } from './pages/Study'
import { Settings } from './pages/Settings'
import { Admin } from './pages/Admin'
import { Mirrors } from './pages/Mirrors'
import { Diag } from './pages/Diag'
import { SelfTest } from './pages/SelfTest'
import { Gate } from './pages/Gate'
import { Login } from './pages/Login'
import { Portal } from './pages/Portal'
import { useGateStore } from './stores/authStore'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isUnlocked } = useGateStore()
  if (!isUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdminUnlocked } = useGateStore()
  if (!isAdminUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/gate" element={<Gate />} />
        <Route path="/login" element={<Login />} />
        <Route path="/portal" element={<Portal />} />
        <Route path="/selftest" element={<SelfTest />} />
        <Route path="/mirrors" element={<Mirrors />} />
        <Route path="/diag" element={<Diag />} />
        <Route element={<ProtectedRoute><Shell /></ProtectedRoute>}>
          <Route path="/" element={<Landing />} />
          <Route path="/proxy" element={<ProxyPage />} />
          <Route path="/games" element={<Arcade />} />
          <Route path="/games/:id" element={<GameDetail />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/music" element={<Music />} />
          <Route path="/ports" element={<Ports />} />
          <Route path="/study" element={<Study />} />
          <Route path="/settings" element={<Settings />} />
          <Route element={<AdminRoute><Shell /></AdminRoute>}>
            <Route path="/gomi-admin" element={<Admin />} />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  )
}
