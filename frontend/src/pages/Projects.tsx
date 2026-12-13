import { useEffect, useState } from 'react'
import { ProjectCard } from '../components/project/ProjectCard'
import { StatusFilter } from '../components/project/StatusFilter'
import { NeuralCanvas } from '../components/ui/NeuralCanvas'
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
      <div className="relative overflow-hidden rounded-[var(--radius-card)]">
        <NeuralCanvas variant="light" />
        <div className="relative px-2 py-6">
          <h1 className="font-display text-3xl tracking-tight text-navy-900">Proyectos</h1>
          <p className="mt-2 max-w-xl text-navy-800/70">
            Proyectos personales y freelance, con su avance y bitácora de desarrollo.
          </p>

          <div className="mt-8">
            <StatusFilter value={status} onChange={setStatus} />
          </div>
        </div>
      </div>

      <div className="mt-8">
        {error && <StateMessage>No se pudieron cargar los proyectos. Intenta de nuevo más tarde.</StateMessage>}
        {!error && projects === null && <StateMessage>Cargando proyectos…</StateMessage>}
        {!error && projects !== null && projects.length === 0 && (
          <StateMessage>No hay proyectos en este estado todavía.</StateMessage>
        )}
        {!error && projects !== null && projects.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
