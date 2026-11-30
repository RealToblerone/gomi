import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Shell } from '../components/layout/Shell'
import {
  Landing, ProxyPage, Arcade, GameDetail, Movies, Music, Ports, Study,
  Settings, Admin, Mirrors, Diag, SelfTest, Gate, Login, Portal
} from '../pages'
import { useAuthStore } from '../stores/authStore'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isUnlocked } = useAuthStore()
  if (!isUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdminUnlocked } = useAuthStore()
  if (!isAdminUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}

export function AppRoutes() {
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
