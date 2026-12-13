import { useEffect, useState } from 'react'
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

export function Home() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [projects, setProjects] = useState<ProjectPublic[]>([])

  useEffect(() => {
    api.getSiteConfig().then(setConfig).catch(() => setConfig(null))
    api
      .getProjects()
      .then((all) => setProjects(all.slice(0, 3)))
      .catch(() => setProjects([]))
  }, [])

  return (
    <div className="flex min-h-full flex-col">
      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-20 text-center sm:pb-28 sm:pt-32">
        <span className="animate-[fade-in_0.5s_ease-out_backwards] rounded-full bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
          Liberia, Costa Rica
        </span>
        <h1 className="mt-6 animate-[fade-in_0.6s_ease-out_0.05s_backwards] font-display text-5xl tracking-tight text-navy-900 sm:text-7xl">
          {config?.hero_name || 'Gabriel Murillo'}
        </h1>
        <span
          aria-hidden
          className="mt-6 h-px w-16 animate-[fade-in_0.6s_ease-out_0.1s_backwards] bg-gold-500"
        />
        <p className="mt-6 max-w-xl animate-[fade-in_0.6s_ease-out_0.15s_backwards] text-lg leading-relaxed text-navy-800/80">
          {config?.hero_tagline || FALLBACK_TAGLINE}
        </p>
        <div className="mt-10 flex animate-[fade-in_0.6s_ease-out_0.2s_backwards] flex-wrap items-center justify-center gap-4">
          <Link
            to="/proyectos"
            className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-bone-100 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5"
          >
            Ver proyectos
          </Link>
          <Link
            to="/contacto"
            className="rounded-full border border-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:bg-gold-500/10"
          >
            Contactarme
          </Link>
        </div>
        <div className="mt-6 animate-[fade-in_0.6s_ease-out_0.25s_backwards]">
          <SocialLinks config={config} />
        </div>
      </section>

      {/* Quién soy + datos rápidos */}
      <section className="bg-white py-20 sm:py-28">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-[1.3fr_1fr] sm:items-start">
          <div>
            <h2 className="font-display text-3xl tracking-tight text-navy-900">Quién soy</h2>
            <p className="mt-5 leading-relaxed text-navy-800/80">
              {config?.about_text
                ? config.about_text.split('\n')[0]
                : 'Estudiante de Ingeniería en Sistemas de Información en la Universidad Nacional (UNA) y desarrollador web freelance en Liberia, Costa Rica. Me enfoco en construir sitios y aplicaciones web prolijas, rápidas y fáciles de mantener.'}
            </p>
            <Link
              to="/sobre-mi"
              className="mt-4 inline-block text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700"
            >
              Leer más sobre mí →
            </Link>
          </div>

          <dl className="grid gap-4">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[var(--radius-card)] border border-navy-800/10 bg-bone-100 px-5 py-4 transition-colors duration-200 ease-[var(--ease-soft)] hover:border-gold-500/40"
              >
                <dt className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-navy-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {config?.tech_stack && Object.keys(config.tech_stack).length > 0 && (
          <Reveal delay={100} className="mx-auto mt-12 max-w-6xl px-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-800/70">
              Tecnologías que uso
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.values(config.tech_stack)
                .flat()
                .map((tech) => (
                  <TechChip key={tech} name={tech} />
                ))}
            </div>
          </Reveal>
        )}
      </section>

      {/* Proyectos destacados */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
        <Reveal className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl tracking-tight text-navy-900">Proyectos recientes</h2>
          {projects.length > 0 && (
            <Link
              to="/proyectos"
              className="text-sm font-semibold text-gold-600 transition-colors hover:text-gold-700"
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
            <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-navy-800/20 bg-bone-100 px-6 py-10 text-center">
              <p className="text-navy-800/70">
                Estoy documentando mis proyectos — vuelve pronto para verlos aquí.
              </p>
            </div>
          </Reveal>
        )}
      </section>

      {/* CTA contacto */}
      <Reveal className="flex flex-1 flex-col">
        <section className="flex flex-1 items-center justify-center bg-navy-900 py-20 text-center text-bone-100 sm:py-28">
          <div className="mx-auto max-w-2xl px-4">
            <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
              ¿Tenés un proyecto en mente?
            </h2>
            <p className="mt-3 text-bone-100/75">
              Trabajo como freelance con disponibilidad para proyectos web nuevos.
            </p>
            <Link
              to="/contacto"
              className="mt-7 inline-block rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5"
            >
              Escribime
            </Link>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
