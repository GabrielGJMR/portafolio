import { type FormEvent, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/project/ProjectCard'
import { Reveal } from '../components/ui/Reveal'
import { SocialLinks } from '../components/ui/SocialLinks'
import { TechChip } from '../components/ui/TechChip'
import { api } from '../lib/api'
import type { ProjectPublic, SiteConfig } from '../lib/types'

const FALLBACK_TAGLINE = 'Desarrollador web freelance'

const FACTS = [
  { label: 'Estudios', value: 'Ingeniería en Sistemas de Información, UNA' },
  { label: 'Ubicación', value: 'Liberia, Guanacaste, Costa Rica' },
  { label: 'Disponibilidad', value: 'Proyectos freelance' },
]

type QuoteStatus = 'idle' | 'sending' | 'sent' | 'error'

export function Home() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [projects, setProjects] = useState<ProjectPublic[]>([])

  const [quoteStatus, setQuoteStatus] = useState<QuoteStatus>('idle')
  const [quoteName, setQuoteName] = useState('')
  const [quoteEmail, setQuoteEmail] = useState('')
  const [quoteMessage, setQuoteMessage] = useState('')

  useEffect(() => {
    api.getSiteConfig().then(setConfig).catch(() => setConfig(null))
    api
      .getProjects()
      .then((all) => setProjects(all.slice(0, 3)))
      .catch(() => setProjects([]))
  }, [])

  async function handleQuoteSubmit(e: FormEvent) {
    e.preventDefault()
    setQuoteStatus('sending')
    try {
      await api.sendContact({ name: quoteName, email: quoteEmail, message: quoteMessage })
      setQuoteStatus('sent')
      setQuoteName('')
      setQuoteEmail('')
      setQuoteMessage('')
    } catch {
      setQuoteStatus('error')
    }
  }

  return (
    <div className="flex min-h-full flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_15%,rgb(0_80_248_/_0.22),transparent)] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_70%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_18%,black_70%,transparent)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-20 text-center sm:pb-28 sm:pt-32">
          <p className="animate-[fade-in_0.5s_ease-out_backwards] text-sm font-medium uppercase tracking-[0.25em] text-bone-100/50">
            Bienvenido a mi portafolio
          </p>
          <span className="mt-4 animate-[fade-in_0.5s_ease-out_0.05s_backwards] rounded-full bg-gold-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400 shadow-[var(--shadow-soft)]">
            Liberia, Costa Rica
          </span>
          <h1 className="mt-6 animate-[fade-in_0.6s_ease-out_0.1s_backwards] font-display text-5xl tracking-tight text-bone-100 sm:text-7xl">
            {config?.hero_name || 'Gabriel Murillo'}
          </h1>
          <span
            aria-hidden
            className="mt-6 h-px w-16 animate-[fade-in_0.6s_ease-out_0.15s_backwards] bg-gold-500"
          />
          <p className="mt-6 max-w-xl animate-[fade-in_0.6s_ease-out_0.2s_backwards] text-lg leading-relaxed text-bone-100/75">
            {config?.hero_tagline || FALLBACK_TAGLINE}
          </p>
          <div className="mt-10 flex animate-[fade-in_0.6s_ease-out_0.25s_backwards] flex-wrap items-center justify-center gap-4">
            <Link
              to="/proyectos"
              className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgb(0_80_248_/_0.6)]"
            >
              Ver proyectos
            </Link>
            <Link
              to="/contacto"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-bone-100 transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:border-gold-500 hover:bg-gold-500/10"
            >
              Contactarme
            </Link>
          </div>
          <div className="mt-6 animate-[fade-in_0.6s_ease-out_0.3s_backwards]">
            <SocialLinks config={config} variant="light" />
          </div>
          <a
            href="#cotizacion"
            className="mt-10 flex animate-[fade-in_0.6s_ease-out_0.4s_backwards] items-center gap-2 rounded-full border border-white/15 py-2 pl-5 pr-3 text-xs font-semibold uppercase tracking-[0.1em] text-bone-100/60 transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:border-gold-500 hover:bg-gold-500/10 hover:text-gold-400"
          >
            Pedí tu cotización
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>
      </section>

      {/* Quién soy + datos rápidos */}
      <section className="relative bg-navy-950/60 py-20 sm:py-28">
        <Reveal className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-[1.3fr_1fr] sm:items-start">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <span aria-hidden className="h-px w-6 bg-gold-500" />
              Quién soy
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-bone-100">
              Estudiante, ingeniero en formación y freelance
            </h2>
            <p className="mt-5 leading-relaxed text-bone-100/75">
              {config?.about_text
                ? config.about_text.split('\n')[0]
                : 'Estudiante de Ingeniería en Sistemas de Información en la Universidad Nacional (UNA) y desarrollador web freelance en Liberia, Costa Rica. Me enfoco en construir sitios y aplicaciones web prolijas, rápidas y fáciles de mantener.'}
            </p>
            <Link
              to="/sobre-mi"
              className="mt-4 inline-block text-sm font-semibold text-gold-400 transition-colors hover:text-white"
            >
              Leer más sobre mí →
            </Link>
          </div>

          <dl className="grid gap-4">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[var(--radius-card)] border border-white/10 bg-navy-800 px-5 py-4 shadow-[var(--shadow-soft)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-[var(--shadow-card)]"
              >
                <dt className="text-xs font-semibold uppercase tracking-wide text-gold-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-bone-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {config?.tech_stack && Object.keys(config.tech_stack).length > 0 && (
          <Reveal delay={100} className="relative mx-auto mt-12 max-w-6xl px-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-bone-100/60">
              Tecnologías que uso
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {Object.entries(config.tech_stack).map(([category, items]) => (
                <div key={category}>
                  <p className="text-xs font-semibold text-gold-400">{category}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {items.map((tech) => (
                      <TechChip key={tech} name={tech} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </section>

      {/* Proyectos destacados */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
              <span aria-hidden className="h-px w-6 bg-gold-500" />
              Portafolio
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-bone-100">Proyectos recientes</h2>
          </div>
          {projects.length > 0 && (
            <Link
              to="/proyectos"
              className="text-sm font-semibold text-gold-400 transition-colors hover:text-white"
            >
              Ver todos →
            </Link>
          )}
        </Reveal>
        {projects.length > 0 ? (
          <Reveal delay={80} className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </Reveal>
        ) : (
          <Reveal delay={80}>
            <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-white/20 bg-navy-800 px-6 py-10 text-center shadow-[var(--shadow-soft)]">
              <p className="text-bone-100/70">
                Estoy documentando mis proyectos — vuelve pronto para verlos aquí.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* CTA cotización */}
      <Reveal className="flex flex-1 flex-col">
        <section
          id="cotizacion"
          className="relative flex flex-1 scroll-mt-20 items-center overflow-hidden bg-navy-950/60 py-20 text-bone-100 sm:py-28"
        >
          <div className="relative mx-auto grid w-full max-w-5xl gap-10 px-4 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
            <div className="text-center lg:text-left">
              <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400 lg:justify-start">
                <span aria-hidden className="h-px w-6 bg-gold-500" />
                Cotización gratis
              </p>
              <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
                ¿Tenés una idea de proyecto?
              </h2>
              <p className="mt-4 text-bone-100/75">
                Contame qué necesitás, sin compromiso: un sitio, una app, algo a medida. Te
                respondo con una cotización lo antes posible.
              </p>
            </div>

            {quoteStatus === 'sent' ? (
              <div className="rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-8 text-center shadow-[var(--shadow-card)]">
                <h3 className="font-display text-xl text-bone-100">¡Listo, gracias!</h3>
                <p className="mt-2 text-bone-100/75">
                  Tu idea llegó correctamente. Te voy a escribir pronto con la cotización.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleQuoteSubmit}
                className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-6 text-left shadow-[var(--shadow-card)] sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
                    Nombre
                    <input
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      className="rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all focus:border-gold-500 focus:bg-navy-900"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
                    Correo
                    <input
                      required
                      type="email"
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      className="rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all focus:border-gold-500 focus:bg-navy-900"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
                  Contame tu idea
                  <textarea
                    required
                    rows={4}
                    value={quoteMessage}
                    onChange={(e) => setQuoteMessage(e.target.value)}
                    placeholder="Quiero una página para mi negocio, un sistema para…"
                    className="resize-none rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all focus:border-gold-500 focus:bg-navy-900"
                  />
                </label>

                {quoteStatus === 'error' && (
                  <p className="text-sm text-red-400">No se pudo enviar. Intenta de nuevo.</p>
                )}

                <button
                  type="submit"
                  disabled={quoteStatus === 'sending'}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgb(0_80_248_/_0.6)] disabled:pointer-events-none disabled:opacity-60"
                >
                  {quoteStatus === 'sending' && (
                    <span
                      aria-hidden
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                    />
                  )}
                  {quoteStatus === 'sending' ? 'Enviando…' : 'Pedir cotización'}
                </button>
              </form>
            )}
          </div>
        </section>
      </Reveal>
    </div>
  )
}
