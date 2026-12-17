import { useEffect, useState } from 'react'
import { ProjectCard } from '../components/project/ProjectCard'
import { StatusFilter } from '../components/project/StatusFilter'
import { StateMessage } from '../components/ui/StateMessage'
import { api } from '../lib/api'
import type { ProjectPublic, ProjectStatus } from '../lib/types'

export function Projects() {
  const [status, setStatus] = useState<ProjectStatus | 'todos'>('todos')
  const [projects, setProjects] = useState<ProjectPublic[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    setProjects(null)
    setError(false)
    api
      .getProjects(status === 'todos' ? undefined : status)
      .then(setProjects)
      .catch(() => setError(true))
  }, [status])

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-400">
            <span aria-hidden className="h-px w-6 bg-gold-500" />
            Portafolio
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight text-bone-100 sm:text-5xl">Proyectos</h1>
          <p className="mt-3 max-w-xl text-bone-100/70">
            Proyectos personales y freelance, con su avance y bitácora de desarrollo.
          </p>
        </div>
        {!error && projects !== null && projects.length > 0 && (
          <p className="whitespace-nowrap text-sm text-bone-100/50">
            {projects.length} {projects.length === 1 ? 'proyecto' : 'proyectos'}
          </p>
        )}
      </div>

      <div className="mt-10">
        <StatusFilter value={status} onChange={setStatus} />
      </div>

      <div className="mt-10">
        {error && (
          <div className="rounded-[var(--radius-card)] border border-dashed border-red-400/20 bg-navy-800 px-6 text-center shadow-[var(--shadow-soft)]">
            <StateMessage>No se pudieron cargar los proyectos. Intenta de nuevo más tarde.</StateMessage>
          </div>
        )}
        {!error && projects === null && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-[22rem] animate-pulse rounded-[var(--radius-card)] border border-white/10 bg-navy-800"
              />
            ))}
          </div>
        )}
        {!error && projects !== null && projects.length === 0 && (
          <div className="rounded-[var(--radius-card)] border border-dashed border-white/20 bg-navy-800 px-6 text-center shadow-[var(--shadow-soft)]">
            <StateMessage>No hay proyectos en este estado todavía.</StateMessage>
          </div>
        )}
        {!error && projects !== null && projects.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr">
            {projects.map((project, index) => {
              const isFeatured = projects.length >= 3 && index === 0
              return (
                <div key={project.id} className={`h-full ${isFeatured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}`}>
                  <ProjectCard project={project} index={index} featured={isFeatured} />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
