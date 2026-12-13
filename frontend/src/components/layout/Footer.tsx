import logo from '../../assets/logo.svg'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-navy-800/10 bg-navy-900 text-bone-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo de Gabriel Murillo" className="h-8 w-8" />
          <div>
            <p className="font-display text-base">Gabriel Murillo</p>
            <p className="text-xs text-bone-100/70">Liberia, Costa Rica</p>
          </div>
        </div>
        <p className="text-xs text-bone-100/70">
          © {new Date().getFullYear()} Gabriel Murillo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
