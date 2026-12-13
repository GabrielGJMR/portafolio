import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.svg'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/contacto', label: 'Contacto' },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/10 bg-bone-100/90 shadow-[0_1px_0_rgb(11_31_58_/_0.04),0_8px_24px_-16px_rgb(11_31_58_/_0.2)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 font-display text-lg text-navy-900">
          <img src={logo} alt="" className="h-9 w-9" />
          <span>Gabriel Murillo</span>
        </NavLink>
        <ul className="flex flex-wrap items-center gap-3 text-xs font-medium sm:gap-6 sm:text-sm">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `transition-colors duration-200 ease-[var(--ease-soft)] hover:text-gold-600 ${
                    isActive ? 'text-gold-600' : 'text-navy-900/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
