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

  const inputClass =
    'rounded-lg border border-white/15 bg-navy-900/60 px-4 py-2.5 text-bone-100 outline-none transition-all focus:border-gold-500 focus:bg-navy-900'

  return (
    <div className="max-w-2xl">
      <Link to="/admin/projects" className="text-sm font-semibold text-gold-400 hover:text-white">
        ← Volver a proyectos
      </Link>
      <h1 className="mt-3 font-display text-2xl tracking-tight text-bone-100">Bitácora de avances</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-5 shadow-[var(--shadow-soft)]"
      >
        <p className="text-sm font-semibold text-bone-100">
          {editingId ? 'Editar entrada' : 'Nueva entrada'}
        </p>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Fecha
          <input
            required
            type="date"
            value={entryDate}
            onChange={(e) => setEntryDate(e.target.value)}
            className={`${inputClass} [color-scheme:dark]`}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Texto
          <textarea
            required
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={`resize-none ${inputClass}`}
          />
        </label>
        <ImageUploader label="Imagen (opcional)" imageId={imageId} onChange={setImageId} />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {saving ? 'Guardando…' : editingId ? 'Guardar cambios' : 'Agregar entrada'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-bone-100 hover:border-gold-500"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <ul className="mt-8 flex flex-col gap-4">
        {updates?.map((entry) => (
          <li key={entry.id} className="rounded-[var(--radius-card)] border border-white/10 bg-navy-800 p-4 shadow-[var(--shadow-soft)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <time className="text-xs font-semibold uppercase tracking-wide text-gold-400">
                  {entry.entry_date}
                </time>
                <p className="mt-1 whitespace-pre-line text-bone-100/80">{entry.text}</p>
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
                  className="rounded-full border border-white/15 px-3 py-1 text-bone-100 hover:border-gold-500"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(entry.id)}
                  className="rounded-full border border-red-400/30 px-3 py-1 text-red-400 hover:border-red-400"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </li>
        ))}
        {updates?.length === 0 && (
          <p className="text-sm text-bone-100/60">Todavía no hay entradas en la bitácora.</p>
        )}
      </ul>
    </div>
  )
}
