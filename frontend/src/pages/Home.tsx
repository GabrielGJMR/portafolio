import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

export function Home() {
  const [apiStatus, setApiStatus] = useState<'checking' | 'ok' | 'error'>('checking')

  useEffect(() => {
    api
      .get<{ status: string }>('/health')
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('error'))
  }, [])

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:py-28">
      <h1 className="font-display text-4xl text-navy-900 sm:text-5xl">Gabriel Murillo</h1>
      <p className="mt-4 max-w-xl text-lg text-navy-800/80">
        Estudiante de Ingeniería en Sistemas de Información (UNA) y desarrollador web freelance en
        Liberia, Costa Rica.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-bone-100 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5"
        >
          Ver GitHub
        </a>
        <Link
          to="/proyectos"
          className="rounded-full border border-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:bg-gold-500/10"
        >
          Ver proyectos
        </Link>
      </div>
      <p className="mt-10 text-xs text-navy-900/40">
        Estado de la API: {apiStatus === 'checking' && 'verificando…'}
        {apiStatus === 'ok' && 'conectada ✓'}
        {apiStatus === 'error' && 'sin conexión'}
      </p>
    </section>
  )
}
