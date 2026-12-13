import { Link } from 'react-router-dom'
import { imageUrl } from '../../lib/api'
import type { ProjectPublic } from '../../lib/types'
import { ProgressBar } from '../ui/ProgressBar'
import { StatusBadge } from '../ui/StatusBadge'
import { TechChip } from '../ui/TechChip'

export function ProjectCard({ project, index = 0 }: { project: ProjectPublic; index?: number }) {
  const cover = imageUrl(project.cover_image_id)

  return (
    <article
      className="group flex animate-[fade-in_0.5s_ease-out_backwards] flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-navy-800 shadow-[var(--shadow-card)] transition-all duration-300 ease-[var(--ease-soft)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <div className="aspect-video w-full overflow-hidden bg-white/5">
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
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg text-bone-100">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="flex-1 text-sm text-bone-100/70">{project.summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechChip key={tech} name={tech} size="sm" />
          ))}
        </div>

        <ProgressBar value={project.progress} />

        <div className="mt-1 flex items-center justify-between gap-3">
          <Link
            to={`/proyectos/${project.id}`}
            className="text-sm font-semibold text-gold-400 transition-colors hover:text-white"
          >
            Ver bitácora →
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
