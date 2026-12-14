import { type FormEvent, useEffect, useState } from 'react'
import { Loader } from '../../components/ui/Loader'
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
      setTechInput(
        Object.entries(config.tech_stack)
          .map(([category, items]) => `${category}: ${items.join(', ')}`)
          .join('\n'),
      )
    })
  }, [])

  function parseTechInput(value: string): Record<string, string[]> {
    const result: Record<string, string[]> = {}
    for (const line of value.split('\n')) {
      const [category, rest] = line.split(':')
      if (!category || !rest) continue
      const items = rest
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
      if (items.length > 0) result[category.trim()] = items
    }
    return result
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form) return
    setError(null)
    setSaved(false)
    setSaving(true)
    try {
      const updated = await adminApi.updateSiteConfig({
        ...form,
        tech_stack: parseTechInput(techInput),
      })
      setForm(updated)
      setSaved(true)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  if (!form) return <Loader fullPage />

  const inputClass =
    'rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]'

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl tracking-tight text-bone-100">Sobre mí</h1>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Nombre (Inicio)
          <input
            value={form.hero_name}
            onChange={(e) => setForm({ ...form, hero_name: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Frase corta (Inicio)
          <input
            value={form.hero_tagline}
            onChange={(e) => setForm({ ...form, hero_tagline: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Sobre mí (texto completo)
          <textarea
            rows={6}
            value={form.about_text}
            onChange={(e) => setForm({ ...form, about_text: e.target.value })}
            className={`resize-none ${inputClass}`}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Tecnologías (una categoría por línea: "Categoría: item1, item2")
          <textarea
            rows={7}
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder={'Lenguajes: Java, Python, TypeScript\nFrontend: React, Vite\nBackend: Spring Boot, Flask'}
            className={`resize-none font-mono text-sm ${inputClass}`}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          GitHub
          <input
            type="url"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Instagram
          <input
            type="url"
            value={form.instagram_url ?? ''}
            onChange={(e) => setForm({ ...form, instagram_url: e.target.value || null })}
            placeholder="https://www.instagram.com/tu_usuario"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Correo de contacto
          <input
            type="email"
            value={form.contact_email ?? ''}
            onChange={(e) => setForm({ ...form, contact_email: e.target.value || null })}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Teléfono (WhatsApp)
          <input
            type="tel"
            value={form.contact_phone ?? ''}
            onChange={(e) => setForm({ ...form, contact_phone: e.target.value || null })}
            placeholder="+506 8733-1224"
            className={inputClass}
          />
        </label>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {saved && <p className="text-sm text-success-500">Guardado correctamente.</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </form>
    </div>
  )
}
