import { useEffect, useState } from 'react'
import { Loader } from '../../components/ui/Loader'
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
      <h1 className="font-display text-2xl tracking-tight text-bone-100">Mensajes de contacto</h1>

      {messages === null && <Loader fullPage />}
      {messages?.length === 0 && (
        <p className="mt-6 text-sm text-bone-100/60">Todavía no has recibido mensajes.</p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {messages?.map((message) => (
          <li
            key={message.id}
            className={`rounded-[var(--radius-card)] border p-4 shadow-[var(--shadow-soft)] ${
              message.is_read ? 'border-white/10 bg-navy-800' : 'border-gold-500/40 bg-gold-500/10'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium text-bone-100">
                  {message.name}{' '}
                  <a href={`mailto:${message.email}`} className="font-normal text-bone-100/60 hover:text-gold-400">
                    ({message.email})
                  </a>
                </p>
                <time className="text-xs text-bone-100/60">
                  {dateFormatter.format(new Date(message.created_at))}
                </time>
              </div>
              <div className="flex gap-2 text-sm font-medium">
                {!message.is_read && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(message.id)}
                    className="rounded-full border border-white/15 px-3 py-1 text-bone-100 hover:border-gold-500"
                  >
                    Marcar leído
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleDelete(message.id)}
                  className="rounded-full border border-red-400/30 px-3 py-1 text-red-400 hover:border-red-400"
                >
                  Eliminar
                </button>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-bone-100/80">{message.message}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
