import { Navigate, Outlet } from 'react-router-dom'
import { useAdminAuth } from '../../lib/AdminAuthContext'

export function RequireAdmin() {
  const { status } = useAdminAuth()

  if (status === 'checking') {
    return <p className="py-20 text-center text-sm text-bone-100/70">Verificando sesión…</p>
  }

  if (status === 'anonymous') {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
