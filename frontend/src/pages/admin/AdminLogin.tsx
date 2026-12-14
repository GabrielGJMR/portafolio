import { type FormEvent, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { NeuralCanvas } from '../../components/ui/NeuralCanvas'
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
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-navy-900 px-4 text-bone-100">
      <NeuralCanvas variant="dark" className="fixed inset-0 z-0 h-full w-full" />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(0_80_248_/_0.18),transparent)]"
      />

      <Link
        to="/"
        className="relative z-10 mb-6 text-sm font-medium text-bone-100/60 transition-colors hover:text-gold-400"
      >
        ← Volver al sitio
      </Link>

      <div className="relative z-10 w-full max-w-md rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-8 shadow-[var(--shadow-card)] animate-[fade-in_0.4s_ease-out_backwards]">
        <div className="flex flex-col items-center text-center">
          <span className="flex items-center rounded-xl bg-navy-950 px-3 py-2.5 shadow-[0_10px_30px_-12px_rgb(0_0_0_/_0.6)]">
            <img src={logo} alt="" className="h-9 w-auto" />
          </span>
          <h1 className="mt-4 font-display text-2xl tracking-tight text-bone-100">Panel admin</h1>
          <p className="mt-1 text-sm text-bone-100/60">Solo para Gabriel Murillo</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
            Usuario
            <input
              required
              autoFocus
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all duration-150 focus:border-gold-500 focus:bg-navy-900 focus:ring-4 focus:ring-gold-500/15"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
            Contraseña
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all duration-150 focus:border-gold-500 focus:bg-navy-900 focus:ring-4 focus:ring-gold-500/15"
            />
          </label>

          {error && (
            <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-300" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgb(0_80_248_/_0.6)] disabled:pointer-events-none disabled:opacity-60"
          >
            {loading && (
              <span
                aria-hidden
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
            )}
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </div>
    </section>
  )
}
