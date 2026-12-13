import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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
        <h1 className="font-display text-2xl tracking-tight text-navy-900">Proyectos</h1>
        <Link
          to="/admin/projects/new"
          className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-bone-100"
        >
          + Nuevo proyecto
        </Link>
      </div>

      {error && <p className="mt-6 text-sm text-red-600">{error}</p>}
      {!error && projects === null && <p className="mt-6 text-sm text-navy-800/70">Cargando…</p>}
      {!error && projects !== null && projects.length === 0 && (
        <p className="mt-6 text-sm text-navy-800/70">Todavía no tienes proyectos. Crea el primero.</p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {projects?.map((project, index) => (
          <li
            key={project.id}
            className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-navy-800/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0}
                  className="flex h-11 w-11 items-center justify-center text-navy-800/70 disabled:opacity-20"
                  aria-label="Subir"
                >
                  ▲
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === projects.length - 1}
                  className="flex h-11 w-11 items-center justify-center text-navy-800/70 disabled:opacity-20"
                  aria-label="Bajar"
                >
                  ▼
                </button>
              </div>
              <div>
                <p className="font-medium text-navy-900">
                  {project.title}
                  {project.is_hidden && (
                    <span className="ml-2 rounded-full bg-navy-800/10 px-2 py-0.5 text-xs font-medium text-navy-800/70">
                      Oculto
                    </span>
                  )}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <StatusBadge status={project.status} />
                  <span className="text-xs text-navy-800/70">{project.progress}%</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-sm font-medium">
              <Link
                to={`/admin/projects/${project.id}/edit`}
                className="rounded-full border border-navy-800/20 px-3 py-1.5 text-navy-900 hover:border-gold-500"
              >
                Editar
              </Link>
              <Link
                to={`/admin/projects/${project.id}/updates`}
                className="rounded-full border border-navy-800/20 px-3 py-1.5 text-navy-900 hover:border-gold-500"
              >
                Bitácora
              </Link>
              <button
                type="button"
                onClick={() => handleToggleHidden(project)}
                className="rounded-full border border-navy-800/20 px-3 py-1.5 text-navy-900 hover:border-gold-500"
              >
                {project.is_hidden ? 'Mostrar' : 'Ocultar'}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project)}
                className="rounded-full border border-red-200 px-3 py-1.5 text-red-600 hover:border-red-400"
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
