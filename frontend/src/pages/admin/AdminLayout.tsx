import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { NeuralCanvas } from '../../components/ui/NeuralCanvas'
import { useAdminAuth } from '../../lib/AdminAuthContext'

const LINKS = [
  { to: '/admin/projects', label: 'Proyectos' },
  { to: '/admin/site', label: 'Sobre mí' },
  { to: '/admin/messages', label: 'Mensajes' },
]

export function AdminLayout() {
  const { logout, username } = useAdminAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="relative min-h-dvh bg-navy-900 text-bone-100">
      <NeuralCanvas variant="dark" className="fixed inset-0 z-0 h-full w-full" />

      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/70 shadow-[0_1px_0_rgb(0_0_0_/_0.2),0_8px_24px_-16px_rgb(0_0_0_/_0.5)] backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex items-center rounded-lg bg-navy-950 px-2 py-1.5">
                <img src={logo} alt="" className="h-6 w-auto" />
              </span>
              <span className="font-display text-base text-bone-100">Panel admin</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="hidden text-bone-100/60 sm:inline">{username}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/15 px-4 py-1.5 font-medium text-bone-100 transition-colors hover:border-gold-500"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
          <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-2">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'bg-gold-500 text-white' : 'text-bone-100/70 hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
