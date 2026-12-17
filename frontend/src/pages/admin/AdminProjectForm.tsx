import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ImageUploader } from '../../components/admin/ImageUploader'
import { Loader } from '../../components/ui/Loader'
import { Select } from '../../components/ui/Select'
import { ApiError, adminApi, type ProjectPayload } from '../../lib/adminApi'
import type { ProjectStatus } from '../../lib/types'

const STATUS_OPTIONS = [
  { value: 'planeado', label: 'Planeado' },
  { value: 'en_desarrollo', label: 'En desarrollo' },
  { value: 'terminado', label: 'Terminado' },
]

const EMPTY: ProjectPayload = {
  title: '',
  summary: '',
  description: '',
  technologies: [],
  status: 'planeado',
  progress: 0,
  github_url: null,
  demo_url: null,
  cover_image_id: null,
  logo_image_id: null,
}

export function AdminProjectForm() {
  const { id } = useParams()
  const isEditing = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState<ProjectPayload>(EMPTY)
  const [techInput, setTechInput] = useState('')
  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    adminApi
      .listProjects()
      .then((projects) => {
        const project = projects.find((p) => p.id === Number(id))
        if (project) {
          setForm({
            title: project.title,
            summary: project.summary,
            description: project.description,
            technologies: project.technologies,
            status: project.status,
            progress: project.progress,
            github_url: project.github_url,
            demo_url: project.demo_url,
            cover_image_id: project.cover_image_id,
            logo_image_id: project.logo_image_id,
          })
          setTechInput(project.technologies.join(', '))
        }
      })
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSaving(true)
    const payload: ProjectPayload = {
      ...form,
      technologies: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    }
    try {
      if (isEditing) {
        await adminApi.updateProject(Number(id), payload)
      } else {
        await adminApi.createProject(payload)
      }
      navigate('/admin/projects')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar el proyecto')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader fullPage />

  const inputClass =
    'rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]'

  return (
    <div className="max-w-2xl">
      <Link to="/admin/projects" className="text-sm font-semibold text-gold-400 hover:text-white">
        ← Volver a proyectos
      </Link>
      <h1 className="mt-3 font-display text-2xl tracking-tight text-bone-100">
        {isEditing ? 'Editar proyecto' : 'Nuevo proyecto'}
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Título
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Resumen corto
          <input
            required
            maxLength={300}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Descripción larga
          <textarea
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={`resize-none ${inputClass}`}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Tecnologías (separadas por coma)
          <input
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="React, FastAPI, PostgreSQL"
            className={inputClass}
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
            Estado
            <Select
              value={form.status}
              onChange={(value) => setForm({ ...form, status: value as ProjectStatus })}
              options={STATUS_OPTIONS}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
            Progreso ({form.progress}%)
            <input
              type="range"
              min={0}
              max={100}
              value={form.progress}
              onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })}
              className="mt-3 accent-gold-500"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          URL de GitHub (opcional)
          <input
            type="url"
            value={form.github_url ?? ''}
            onChange={(e) => setForm({ ...form, github_url: e.target.value || null })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          URL de demo (opcional)
          <input
            type="url"
            value={form.demo_url ?? ''}
            onChange={(e) => setForm({ ...form, demo_url: e.target.value || null })}
            className={inputClass}
          />
        </label>

        <ImageUploader
          label="Imagen de portada"
          imageId={form.cover_image_id}
          onChange={(cover_image_id) => setForm({ ...form, cover_image_id })}
        />

        <ImageUploader
          label="Logo del proyecto"
          imageId={form.logo_image_id}
          onChange={(logo_image_id) => setForm({ ...form, logo_image_id })}
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {saving ? 'Guardando…' : 'Guardar proyecto'}
        </button>
      </form>
    </div>
  )
}
