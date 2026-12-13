import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { adminApi, clearToken, getToken, setToken } from './adminApi'

interface AdminAuthState {
  status: 'checking' | 'authenticated' | 'anonymous'
  username: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AdminAuthContext = createContext<AdminAuthState | null>(null)

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AdminAuthState['status']>('checking')
  const [username, setUsername] = useState<string | null>(null)

  useEffect(() => {
    if (!getToken()) {
      setStatus('anonymous')
      return
    }
    adminApi
      .me()
      .then((res) => {
        setUsername(res.username)
        setStatus('authenticated')
      })
      .catch(() => {
        clearToken()
        setStatus('anonymous')
      })
  }, [])

  const login = useCallback(async (user: string, password: string) => {
    const res = await adminApi.login(user, password)
    setToken(res.access_token)
    setUsername(user)
    setStatus('authenticated')
  }, [])

  const logout = useCallback(() => {
    clearToken()
    setUsername(null)
    setStatus('anonymous')
  }, [])

  return (
    <AdminAuthContext.Provider value={{ status, username, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth(): AdminAuthState {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth debe usarse dentro de AdminAuthProvider')
  return ctx
}
