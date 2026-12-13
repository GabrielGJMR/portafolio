import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/contacto', label: 'Contacto' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/10 bg-bone-100/90 shadow-[0_1px_0_rgb(10_13_22_/_0.04),0_8px_24px_-16px_rgb(10_13_22_/_0.2)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="group flex items-center gap-2 font-display text-lg text-navy-900">
          <img
            src={logo}
            alt=""
            className="h-9 w-auto transition-transform duration-300 ease-[var(--ease-soft)] group-hover:rotate-6 group-hover:scale-110"
          />
          <span>Gabriel Murillo</span>
        </NavLink>

        <ul className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1 transition-colors duration-200 ease-[var(--ease-soft)] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold-500 after:transition-all after:duration-300 after:ease-[var(--ease-soft)] hover:text-gold-600 hover:after:w-full ${
                    isActive ? 'text-gold-600 after:w-full' : 'text-navy-900/80 after:w-0'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="flex h-11 w-11 items-center justify-center text-navy-900 sm:hidden"
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col border-t border-navy-800/10 bg-bone-100 px-4 py-2 text-sm font-medium sm:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-3 transition-colors duration-200 ease-[var(--ease-soft)] ${
                    isActive ? 'text-gold-600' : 'text-navy-900/80 hover:bg-navy-900/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
