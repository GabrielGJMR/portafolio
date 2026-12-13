import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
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
    <div className="min-h-dvh bg-bone-100 text-navy-900">
      <header className="sticky top-0 z-40 border-b border-navy-800/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center rounded-lg bg-navy-900 px-2 py-1.5">
              <img src={logo} alt="" className="h-6 w-auto" />
            </span>
            <span className="font-display text-base text-navy-900">Panel admin</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-navy-800/70 sm:inline">{username}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-navy-800/20 px-4 py-1.5 font-medium text-navy-900 transition-colors hover:border-gold-500"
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
                  isActive ? 'bg-navy-900 text-bone-100' : 'text-navy-800/70 hover:bg-navy-900/5'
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
  )
}
