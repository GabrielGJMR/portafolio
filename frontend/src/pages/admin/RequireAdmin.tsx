import { Navigate, Outlet } from 'react-router-dom'
import { Loader } from '../../components/ui/Loader'
import { useAdminAuth } from '../../lib/AdminAuthContext'

export function RequireAdmin() {
  const { status } = useAdminAuth()

  if (status === 'checking') {
    return <Loader fullPage label="Verificando sesión…" />
  }

  if (status === 'anonymous') {
    return <Navigate to="/admin/login" replace />
  }

  return <Outlet />
}
