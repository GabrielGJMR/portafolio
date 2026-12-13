import { useRef, useState } from 'react'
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
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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

  const preview = imageUrl(imageId)

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-navy-900">{label}</span>

      {preview && (
        <div className="relative w-fit">
          <img
            src={preview}
            alt=""
            className="h-32 w-auto rounded-[var(--radius-card)] border border-navy-800/10 object-cover"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute -right-3 -top-3 flex h-11 w-11 items-center justify-center"
            aria-label="Quitar imagen"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-xs text-bone-100 shadow">
              ×
            </span>
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
        }}
        className="text-sm text-navy-800/70 file:mr-3 file:rounded-full file:border-0 file:bg-navy-900/5 file:px-4 file:py-2 file:text-sm file:font-medium file:text-navy-900"
      />

      {uploading && <p className="text-xs text-navy-800/70">Subiendo…</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
      <p className="text-xs text-navy-800/70">Máx. 4MB. Se convierte automáticamente a WebP.</p>
    </div>
  )
}
