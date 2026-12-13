import { type FormEvent, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ImageUploader } from '../../components/admin/ImageUploader'
import { imageUrl } from '../../lib/api'
import { adminApi } from '../../lib/adminApi'
import type { ProjectUpdateOut } from '../../lib/types'

const todayIso = () => new Date().toISOString().slice(0, 10)

export function AdminProjectUpdates() {
  const { id } = useParams()
  const projectId = Number(id)

  const [updates, setUpdates] = useState<ProjectUpdateOut[] | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [entryDate, setEntryDate] = useState(todayIso())
  const [text, setText] = useState('')
  const [imageId, setImageId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)

  function load() {
    adminApi.listUpdates(projectId).then(setUpdates)
  }

  useEffect(load, [projectId])

  function resetForm() {
    setEditingId(null)
    setEntryDate(todayIso())
    setText('')
    setImageId(null)
  }

  function startEdit(entry: ProjectUpdateOut) {
    setEditingId(entry.id)
    setEntryDate(entry.entry_date)
    setText(entry.text)
    setImageId(entry.image_id)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    const payload = { entry_date: entryDate, text, image_id: imageId }
    try {
      if (editingId) {
        await adminApi.editUpdate(editingId, payload)
      } else {
        await adminApi.createUpdate(projectId, payload)
      }
      resetForm()
      load()
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(entryId: number) {
    if (!confirm('¿Eliminar esta entrada de la bitácora?')) return
    await adminApi.deleteUpdate(entryId)
    load()
  }

  return (
    <div className="max-w-2xl">
      <Link to="/admin/projects" className="text-sm font-semibold text-gold-600 hover:text-gold-700">
        ← Volver a proyectos
      </Link>
      <h1 className="mt-3 font-display text-2xl tracking-tight text-navy-900">Bitácora de avances</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4 rounded-[var(--radius-card)] border border-navy-800/10 bg-white p-5"
      >
        <p className="text-sm font-semibold text-navy-900">
          {editingId ? 'Editar entrada' : 'Nueva entrada'}
        </p>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Fecha
          <input
            required
            type="date"
            value={entryDate}
            onChange={(e) => setEntryDate(e.target.value)}
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Texto
          <textarea
            required
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="resize-none rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>
        <ImageUploader label="Imagen (opcional)" imageId={imageId} onChange={setImageId} />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-bone-100 disabled:opacity-60"
          >
            {saving ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Agregar entrada'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-navy-800/20 px-5 py-2.5 text-sm font-medium text-navy-900"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <ul className="mt-8 flex flex-col gap-4">
        {updates?.map((entry) => (
          <li key={entry.id} className="rounded-[var(--radius-card)] border border-navy-800/10 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <time className="text-xs font-semibold uppercase tracking-wide text-navy-800/70">
                  {entry.entry_date}
                </time>
                <p className="mt-1 whitespace-pre-line text-navy-800/85">{entry.text}</p>
                {entry.image_id && (
                  <img
                    src={imageUrl(entry.image_id)!}
                    alt=""
                    className="mt-2 h-24 w-auto rounded-lg object-cover"
                  />
                )}
              </div>
              <div className="flex shrink-0 gap-2 text-sm font-medium">
                <button
                  type="button"
                  onClick={() => startEdit(entry)}
                  className="rounded-full border border-navy-800/20 px-3 py-1 text-navy-900 hover:border-gold-500"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(entry.id)}
                  className="rounded-full border border-red-200 px-3 py-1 text-red-600 hover:border-red-400"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </li>
        ))}
        {updates?.length === 0 && (
          <p className="text-sm text-navy-800/70">Todavía no hay entradas en la bitácora.</p>
        )}
      </ul>
    </div>
  )
}
