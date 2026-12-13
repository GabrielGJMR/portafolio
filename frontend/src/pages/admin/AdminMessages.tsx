import { useEffect, useState } from 'react'
import { adminApi } from '../../lib/adminApi'
import type { ContactMessage } from '../../lib/types'

const dateFormatter = new Intl.DateTimeFormat('es-CR', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[] | null>(null)

  function load() {
    adminApi.listMessages().then(setMessages)
  }

  useEffect(load, [])

  async function handleMarkRead(id: number) {
    const updated = await adminApi.markMessageRead(id)
    setMessages((prev) => prev?.map((m) => (m.id === id ? updated : m)) ?? null)
  }

  async function handleDelete(id: number) {
    if (!confirm('¿Eliminar este mensaje?')) return
    await adminApi.deleteMessage(id)
    setMessages((prev) => prev?.filter((m) => m.id !== id) ?? null)
  }

  return (
    <div>
      <h1 className="font-display text-2xl tracking-tight text-navy-900">Mensajes de contacto</h1>

      {messages === null && <p className="mt-6 text-sm text-navy-800/70">Cargando…</p>}
      {messages?.length === 0 && (
        <p className="mt-6 text-sm text-navy-800/70">Todavía no has recibido mensajes.</p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {messages?.map((message) => (
          <li
            key={message.id}
            className={`rounded-[var(--radius-card)] border p-4 ${
              message.is_read ? 'border-navy-800/10 bg-white' : 'border-gold-500/40 bg-gold-500/5'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium text-navy-900">
                  {message.name}{' '}
                  <a href={`mailto:${message.email}`} className="font-normal text-navy-800/70">
                    ({message.email})
                  </a>
                </p>
                <time className="text-xs text-navy-800/70">
                  {dateFormatter.format(new Date(message.created_at))}
                </time>
              </div>
              <div className="flex gap-2 text-sm font-medium">
                {!message.is_read && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(message.id)}
                    className="rounded-full border border-navy-800/20 px-3 py-1 text-navy-900 hover:border-gold-500"
                  >
                    Marcar leído
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(message.id)}
                  className="rounded-full border border-red-200 px-3 py-1 text-red-600 hover:border-red-400"
                >
                  Eliminar
                </button>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-navy-800/85">{message.message}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
