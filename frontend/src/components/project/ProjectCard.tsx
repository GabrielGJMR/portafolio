import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/api'
import type { ProjectPublic, ProjectStatus } from '../../lib/types'
import { ProgressBar } from '../ui/ProgressBar'
import { StatusBadge } from '../ui/StatusBadge'
import { TechChip } from '../ui/TechChip'

const PROGRESS_TONE: Record<ProjectStatus, 'gold' | 'success' | 'muted'> = {
  planeado: 'muted',
  en_desarrollo: 'gold',
  terminado: 'success',
}

const MAX_VISIBLE_TECH = 4

export function ProjectCard({
  project,
  index = 0,
  featured = false,
}: {
  project: ProjectPublic
  index?: number
  featured?: boolean
}) {
  const cover = imageUrl(project.cover_image_id)
  const logo = imageUrl(project.logo_image_id)
  const visibleTech = project.technologies.slice(0, MAX_VISIBLE_TECH)
  const extraTech = project.technologies.length - visibleTech.length

  return (
    <article
      className="group flex h-full animate-[fade-in_0.5s_ease-out_backwards] flex-col rounded-[var(--radius-card)] border border-white/10 bg-navy-800 shadow-[var(--shadow-card)] transition-all duration-300 ease-[var(--ease-soft)] hover:-translate-y-1 hover:border-gold-500/30 hover:shadow-[var(--shadow-lift)]"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <Link
        to={`/proyectos/${project.id}`}
        className={`relative block w-full overflow-hidden rounded-t-[var(--radius-card)] bg-white/5 ${featured ? 'aspect-[16/10]' : 'aspect-video'}`}
      >
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white/20">
            <span className="font-display text-sm">Sin imagen</span>
          </div>
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/5 to-transparent"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-navy-950/70 px-2.5 py-1 font-display text-xs text-bone-100/70 backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute right-3 top-3">
          <StatusBadge status={project.status} />
        </span>
      </Link>

      {logo && (
        <div className="relative z-10 -mt-7 ml-5 w-fit">
          <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-2xl bg-bone-100 px-2.5 shadow-[var(--shadow-lift)] ring-4 ring-navy-800 transition-transform duration-300 ease-[var(--ease-soft)] group-hover:-translate-y-0.5">
            <img src={logo} alt="" aria-hidden="true" className="h-7 w-auto max-w-[6.5rem] object-contain" />
          </span>
        </div>
      )}

      <div className={`flex flex-1 flex-col justify-between gap-3 p-5 ${logo ? 'pt-3' : ''}`}>
        <div className="flex flex-col gap-3">
          <Link to={`/proyectos/${project.id}`} className="w-fit">
            <h3
              className={`font-display text-bone-100 transition-colors duration-200 group-hover:text-gold-400 ${featured ? 'text-2xl' : 'text-lg'}`}
            >
              {project.title}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-bone-100/70">
            {featured ? project.description || project.summary : project.summary}
          </p>
        </div>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <TechChip key={tech} name={tech} size="sm" />
            ))}
            {extraTech > 0 && (
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-bone-100/55">
                +{extraTech}
              </span>
            )}
          </div>
        )}

        <ProgressBar value={project.progress} tone={PROGRESS_TONE[project.status]} />

        <div className="mt-1 flex items-center justify-between gap-3 border-t border-white/5 pt-3">
          <Link
            to={`/proyectos/${project.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-400 transition-colors hover:text-white"
          >
            Ver bitácora
            <span
              aria-hidden
              className="transition-transform duration-200 ease-[var(--ease-soft)] group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <div className="flex gap-3 text-xs">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="text-bone-100/60 hover:text-bone-100"
              >
                GitHub
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className="text-bone-100/60 hover:text-bone-100"
              >
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
