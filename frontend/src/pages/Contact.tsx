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
        <h1 className="font-display text-3xl text-bone-100">¡Gracias por escribir!</h1>
        <p className="mt-3 text-bone-100/75">Tu mensaje llegó correctamente. Te responderé pronto.</p>
      </section>
    )
  }

  const hasDirectContact = config?.contact_email || config?.contact_phone

  return (
    <section className="relative mx-auto max-w-xl overflow-hidden px-4 py-16 sm:py-20">
      <NeuralCanvas variant="dark" />
      <div className="relative">
      <h1 className="font-display text-3xl tracking-tight text-bone-100">Contacto</h1>
      <p className="mt-2 text-bone-100/70">¿Tenés un proyecto en mente? Escribime.</p>

      {hasDirectContact && (
        <dl className="mt-6 flex flex-col gap-2 rounded-[var(--radius-card)] border border-white/10 bg-navy-800 px-5 py-4 text-sm shadow-[var(--shadow-soft)] sm:flex-row sm:gap-8">
          {config?.contact_email && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gold-400">Correo</dt>
              <dd className="mt-0.5">
                <a href={`mailto:${config.contact_email}`} className="font-medium text-bone-100 hover:text-gold-400">
                  {config.contact_email}
                </a>
              </dd>
            </div>
          )}
          {config?.contact_phone && (
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-gold-400">Teléfono</dt>
              <dd className="mt-0.5">
                <a
                  href={`tel:${config.contact_phone.replace(/[^+\d]/g, '')}`}
                  className="font-medium text-bone-100 hover:text-gold-400"
                >
                  {config.contact_phone}
                </a>
              </dd>
            </div>
          )}
        </dl>
      )}

      <div className="mt-5">
        <SocialLinks config={config} variant="light" />
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Nombre
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Correo
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-bone-100">
          Mensaje
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="resize-none rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
          />
        </label>

        {status === 'error' && (
          <p className="text-sm text-red-400">Hubo un problema al enviar tu mensaje. Intenta de nuevo.</p>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgb(0_80_248_/_0.6)] disabled:opacity-60"
        >
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
      </form>
      </div>
    </section>
  )
}
