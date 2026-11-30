import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'

export function GateGuard({ children }: { children: React.ReactNode }) {
  const { isUnlocked } = useAuthStore()
  if (!isUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { isAdminUnlocked } = useAuthStore()
  if (!isAdminUnlocked) return <Navigate to="/gate" replace />
  return <>{children}</>
}
