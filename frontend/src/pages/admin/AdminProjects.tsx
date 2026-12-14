import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader } from '../../components/ui/Loader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { adminApi } from '../../lib/adminApi'
import type { ProjectAdmin } from '../../lib/types'

export function AdminProjects() {
  const [projects, setProjects] = useState<ProjectAdmin[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  function load() {
    adminApi
      .listProjects()
      .then(setProjects)
      .catch(() => setError('No se pudieron cargar los proyectos.'))
  }

  useEffect(load, [])

  async function handleMove(index: number, direction: -1 | 1) {
    if (!projects) return
    const target = index + direction
    if (target < 0 || target >= projects.length) return
    const reordered = [...projects]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(target, 0, moved)
    setProjects(reordered)
    await adminApi.reorderProjects(reordered.map((p) => p.id))
  }

  async function handleToggleHidden(project: ProjectAdmin) {
    const updated = await adminApi.updateProject(project.id, { is_hidden: !project.is_hidden })
    setProjects((prev) => prev?.map((p) => (p.id === project.id ? updated : p)) ?? null)
  }

  async function handleDelete(project: ProjectAdmin) {
    if (!confirm(`¿Eliminar "${project.title}"? Esto borra también su bitácora.`)) return
    await adminApi.deleteProject(project.id)
    setProjects((prev) => prev?.filter((p) => p.id !== project.id) ?? null)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl tracking-tight text-bone-100">Proyectos</h1>
        <Link
          to="/admin/projects/new"
          className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5"
        >
          + Nuevo proyecto
        </Link>
      </div>

      {error && <p className="mt-6 text-sm text-red-400">{error}</p>}
      {!error && projects === null && <Loader fullPage />}
      {!error && projects !== null && projects.length === 0 && (
        <p className="mt-6 text-sm text-bone-100/60">Todavía no tienes proyectos. Crea el primero.</p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {projects?.map((project, index) => (
          <li
            key={project.id}
            className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-4 shadow-[var(--shadow-soft)] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="flex h-11 w-11 items-center justify-center text-bone-100/70 disabled:opacity-20"
                  aria-label="Subir"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === projects.length - 1}
                  className="flex h-11 w-11 items-center justify-center text-bone-100/70 disabled:opacity-20"
                  aria-label="Bajar"
                >
                  ▼
                </button>
              </div>
              <div>
                <p className="font-medium text-bone-100">
                  {project.title}
                  {project.is_hidden && (
                    <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-bone-100/70">
                      Oculto
                    </span>
                  )}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge status={project.status} />
                  <span className="text-xs text-bone-100/60">{project.progress}%</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-sm font-medium">
              <Link
                to={`/admin/projects/${project.id}/edit`}
                className="rounded-full border border-white/15 px-3 py-1.5 text-bone-100 transition-colors hover:border-gold-500"
              >
                Editar
              </Link>
              <Link
                to={`/admin/projects/${project.id}/updates`}
                className="rounded-full border border-white/15 px-3 py-1.5 text-bone-100 transition-colors hover:border-gold-500"
              >
                Bitácora
              </Link>
              <button
                type="button"
                onClick={() => handleToggleHidden(project)}
                className="rounded-full border border-white/15 px-3 py-1.5 text-bone-100 transition-colors hover:border-gold-500"
              >
                {project.is_hidden ? 'Mostrar' : 'Ocultar'}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project)}
                className="rounded-full border border-red-400/30 px-3 py-1.5 text-red-400 transition-colors hover:border-red-400"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
