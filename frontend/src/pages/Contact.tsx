import { type FormEvent, useEffect, useState } from 'react'
import { NeuralCanvas } from '../components/ui/NeuralCanvas'
import { SocialLinks } from '../components/ui/SocialLinks'
import { api } from '../lib/api'
import type { SiteConfig } from '../lib/types'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.getSiteConfig().then(setConfig).catch(() => setConfig(null))
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.sendContact({ name, email, message })
      setStatus('sent')
      setName('')
      setEmail('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-navy-900">¡Gracias por escribir!</h1>
        <p className="mt-3 text-navy-800/75">Tu mensaje llegó correctamente. Te responderé pronto.</p>
      </section>
    )
  }

  const hasDirectContact = config?.contact_email || config?.contact_phone

  return (
    <section className="relative mx-auto max-w-xl overflow-hidden px-4 py-16 sm:py-20">
      <NeuralCanvas variant="light" />
      <div className="relative">
      <h1 className="font-display text-3xl tracking-tight text-navy-900">Contacto</h1>
      <p className="mt-2 text-navy-800/70">¿Tenés un proyecto en mente? Escribime.</p>

      {hasDirectContact && (
        <dl className="mt-6 flex flex-col gap-2 rounded-[var(--radius-card)] border border-navy-800/10 bg-white px-5 py-4 text-sm shadow-[var(--shadow-soft)] sm:flex-row sm:gap-8">
          {config?.contact_email && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gold-700">Correo</dt>
              <dd className="mt-0.5">
                <a href={`mailto:${config.contact_email}`} className="font-medium text-navy-900 hover:text-gold-600">
                  {config.contact_email}
                </a>
              </dd>
            </div>
          )}
          {config?.contact_phone && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gold-700">Teléfono</dt>
              <dd className="mt-0.5">
                <a
                  href={`tel:${config.contact_phone.replace(/[^+\d]/g, '')}`}
                  className="font-medium text-navy-900 hover:text-gold-600"
                >
                  {config.contact_phone}
                </a>
              </dd>
            </div>
          )}
        </dl>
      )}

      <div className="mt-5">
        <SocialLinks config={config} />
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Nombre
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-navy-800/20 bg-white px-4 py-2.5 text-navy-900 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Correo
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-navy-800/20 bg-white px-4 py-2.5 text-navy-900 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Mensaje
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="resize-none rounded-lg border border-navy-800/20 bg-white px-4 py-2.5 text-navy-900 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        {status === 'error' && (
          <p className="text-sm text-red-600">Hubo un problema al enviar tu mensaje. Intenta de nuevo.</p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-bone-100 shadow-[var(--shadow-soft)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] disabled:opacity-60"
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
      </form>
      </div>
    </section>
  )
}
