import { useEffect, useState } from 'react'
import logo from '../../assets/logo.png'
import { api } from '../../lib/api'
import type { SiteConfig } from '../../lib/types'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  const [config, setConfig] = useState<SiteConfig | null>(null)

  useEffect(() => {
    api.getSiteConfig().then(setConfig).catch(() => setConfig(null))
  }, [])

  return (
    <footer className="mt-16 border-t border-navy-800/10 bg-navy-900 text-bone-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="group flex items-center gap-2">
          <img
            src={logo}
            alt="Logo de Gabriel Murillo"
            className="h-8 w-auto transition-transform duration-300 ease-[var(--ease-soft)] group-hover:rotate-6 group-hover:scale-110"
          />
          <div>
            <p className="font-display text-base">Gabriel Murillo</p>
            <p className="text-xs text-bone-100/70">Liberia, Costa Rica</p>
          </div>
        </div>

        <SocialLinks config={config} variant="light" />

        <p className="text-xs text-bone-100/70">
          © {new Date().getFullYear()} Gabriel Murillo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
