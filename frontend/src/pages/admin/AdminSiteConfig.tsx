import { type FormEvent, useEffect, useState } from 'react'
import { ApiError, adminApi } from '../../lib/adminApi'
import type { SiteConfig } from '../../lib/types'

export function AdminSiteConfig() {
  const [form, setForm] = useState<SiteConfig | null>(null)
  const [techInput, setTechInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    adminApi.getSiteConfig().then((config) => {
      setForm(config)
      setTechInput(config.tech_stack.join(', '))
    })
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form) return
    setError(null)
    setSaved(false)
    setSaving(true)
    try {
      const updated = await adminApi.updateSiteConfig({
        ...form,
        tech_stack: techInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      })
      setForm(updated)
      setSaved(true)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  if (!form) return <p className="text-sm text-navy-800/50">Cargando…</p>

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl tracking-tight text-navy-900">Sobre mí</h1>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Nombre (Inicio)
          <input
            value={form.hero_name}
            onChange={(e) => setForm({ ...form, hero_name: e.target.value })}
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Frase corta (Inicio)
          <input
            value={form.hero_tagline}
            onChange={(e) => setForm({ ...form, hero_tagline: e.target.value })}
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Sobre mí (texto completo)
          <textarea
            rows={6}
            value={form.about_text}
            onChange={(e) => setForm({ ...form, about_text: e.target.value })}
            className="resize-none rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Tecnologías (separadas por coma)
          <input
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="React, FastAPI, PostgreSQL, Python"
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          GitHub
          <input
            type="url"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Correo de contacto
          <input
            type="email"
            value={form.contact_email ?? ''}
            onChange={(e) => setForm({ ...form, contact_email: e.target.value || null })}
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Teléfono (WhatsApp)
          <input
            value={form.contact_phone ?? ''}
            onChange={(e) => setForm({ ...form, contact_phone: e.target.value || null })}
            placeholder="+506 8733-1224"
            className="rounded-lg border border-navy-800/20 px-4 py-2.5 outline-none focus:border-gold-500"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {saved && <p className="text-sm text-green-700">Guardado correctamente.</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-bone-100 disabled:opacity-60"
        >
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </form>
    </div>
  )
}
