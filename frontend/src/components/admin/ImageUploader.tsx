import { type DragEvent, useId, useRef, useState } from 'react'
import { imageUrl } from '../../lib/api'
import { ApiError, adminApi } from '../../lib/adminApi'

export function ImageUploader({
  imageId,
  onChange,
  label = 'Imagen',
}: {
  imageId: number | null
  onChange: (imageId: number | null) => void
  label?: string
}) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  async function handleFile(file: File) {
    setError(null)
    setUploading(true)
    try {
      const result = await adminApi.uploadImage(file)
      onChange(result.id)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo subir la imagen')
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  function handleDragOver(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault()
    setDragging(true)
  }

  function handleDragLeave() {
    setDragging(false)
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  const preview = imageUrl(imageId)

  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium text-bone-100">{label}</span>

      {preview && (
        <div className="relative w-fit">
          <img
            src={preview}
            alt=""
            className="h-32 w-auto rounded-[var(--radius-card)] border border-white/10 object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center"
            aria-label="Quitar imagen"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-950 text-xs text-bone-100 shadow">
              ×
            </span>
          </button>
        </div>
      )}

      <label
        htmlFor={inputId}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--radius-card)] border-2 border-dashed px-8 py-10 text-center transition-all duration-200 ease-[var(--ease-soft)] ${
          dragging
            ? 'border-gold-500 bg-gold-500/10 shadow-[0_0_0_4px_rgb(0_80_248_/_0.1)]'
            : 'border-white/15 bg-navy-800 hover:border-white/30'
        }`}
      >
        <svg viewBox="0 0 640 512" className="h-9 w-9 fill-bone-100/35">
          <path d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128H144zm79-217c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l39-39V392c0 13.3 10.7 24 24 24s24-10.7 24-24V257.9l39 39c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-80-80c-9.4-9.4-24.6-9.4-33.9 0l-80 80z" />
        </svg>
        <p className="text-sm font-medium text-bone-100/80">Arrastrá tu imagen aquí</p>
        <p className="text-xs text-bone-100/40">o</p>
        <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-bone-100 transition-colors duration-200 hover:bg-gold-500 hover:text-white">
          Buscar archivo
        </span>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
          }}
          className="hidden"
        />
      </label>

      {uploading && <p className="text-xs text-bone-100/60">Subiendo…</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
      <p className="text-xs text-bone-100/60">Máx. 4MB. Se convierte automáticamente a WebP.</p>
    </div>
  )
}
