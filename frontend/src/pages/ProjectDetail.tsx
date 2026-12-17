import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Loader } from '../components/ui/Loader'
import { ProgressBar } from '../components/ui/ProgressBar'
import { StateMessage } from '../components/ui/StateMessage'
import { StatusBadge } from '../components/ui/StatusBadge'
import { TechChip } from '../components/ui/TechChip'
import { ApiError, api, imageUrl } from '../lib/api'
import type { ProjectPublicDetail } from '../lib/types'

const dateFormatter = new Intl.DateTimeFormat('es-CR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<ProjectPublicDetail | null>(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    setProject(null)
    setNotFound(false)
    api
      .getProject(id)
      .then(setProject)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 404) setNotFound(true)
      })
  }, [id])

  if (notFound) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <StateMessage>Este proyecto no existe o ya no está disponible.</StateMessage>
        <Link to="/proyectos" className="text-sm font-semibold text-gold-400 hover:text-white">
          ← Volver a proyectos
        </Link>
      </section>
    )
  }

  if (!project) return <Loader fullPage />

  const cover = imageUrl(project.cover_image_id)
  const logo = imageUrl(project.logo_image_id)

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
      <Link to="/proyectos" className="text-sm font-semibold text-gold-400 hover:text-white">
        ← Volver a proyectos
      </Link>

      {cover && (
        <img
          src={cover}
          alt={project.title}
          className="mt-6 aspect-video w-full rounded-[var(--radius-card)] object-cover object-top shadow-[var(--shadow-card)]"
        />
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {logo && (
            <span className="flex h-12 w-fit shrink-0 items-center overflow-hidden rounded-lg bg-bone-100 shadow-[var(--shadow-soft)]">
              <img src={logo} alt="" aria-hidden="true" className="h-full w-auto max-w-[5.5rem] object-contain" />
            </span>
          )}
          <h1 className="font-display text-3xl text-bone-100">{project.title}</h1>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="mt-4 max-w-xs">
        <ProgressBar value={project.progress} />
      </div>

      <p className="mt-6 whitespace-pre-line leading-relaxed text-bone-100/80">
        {project.description || project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <TechChip key={tech} name={tech} size="sm" />
        ))}
      </div>

      <div className="mt-4 flex gap-4 text-sm font-semibold">
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noreferrer" className="text-bone-100 hover:text-gold-400">
            GitHub ↗
          </a>
        )}
        {project.demo_url && (
          <a href={project.demo_url} target="_blank" rel="noreferrer" className="text-bone-100 hover:text-gold-400">
            Ir ↗
          </a>
        )}
      </div>

      <h2 className="mt-12 font-display text-xl text-bone-100">Bitácora de avances</h2>

      {project.updates.length === 0 ? (
        <StateMessage>Todavía no hay avances registrados.</StateMessage>
      ) : (
        <ol className="mt-6 space-y-6 border-l-2 border-gold-500/40 pl-6">
          {project.updates.map((entry) => (
            <li key={entry.id} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-gold-500" />
              <time className="text-xs font-semibold uppercase tracking-wide text-bone-100/60">
                {dateFormatter.format(new Date(`${entry.entry_date}T00:00:00Z`))}
              </time>
              <p className="mt-1 whitespace-pre-line text-bone-100/80">{entry.text}</p>
              {entry.image_id && (
                <img
                  src={imageUrl(entry.image_id)!}
                  alt=""
                  className="mt-3 max-w-sm rounded-[var(--radius-card)] shadow-[var(--shadow-card)]"
                />
              )}
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}
