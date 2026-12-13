import { type FormEvent, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { ApiError } from '../../lib/adminApi'
import { useAdminAuth } from '../../lib/AdminAuthContext'

export function AdminLogin() {
  const { status, login } = useAdminAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (status === 'authenticated') {
    return <Navigate to="/admin/projects" replace />
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
      navigate('/admin/projects', { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="flex min-h-dvh flex-col items-center justify-center bg-bone-100 px-4 text-navy-900">
      <div className="w-full max-w-md rounded-[var(--radius-card)] bg-white p-8 shadow-[var(--shadow-card)]">
        <div className="flex flex-col items-center text-center">
          <span className="flex items-center rounded-xl bg-navy-900 px-3 py-2.5">
            <img src={logo} alt="" className="h-9 w-auto" />
          </span>
          <h1 className="mt-4 font-display text-2xl tracking-tight text-navy-900">Panel admin</h1>
          <p className="mt-1 text-sm text-navy-800/70">Solo para Gabriel Murillo</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            Usuario
            <input
              required
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none transition-colors focus:border-gold-500"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            Contraseña
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none transition-colors focus:border-gold-500"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-bone-100 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 disabled:opacity-60"
          >
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </div>
    </section>
  )
}
