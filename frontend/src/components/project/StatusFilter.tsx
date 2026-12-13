import type { ProjectStatus } from '../../lib/types'

const OPTIONS: { value: ProjectStatus | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'planeado', label: 'Planeado' },
  { value: 'en_desarrollo', label: 'En desarrollo' },
  { value: 'terminado', label: 'Terminado' },
]

export function StatusFilter({
  value,
  onChange,
}: {
  value: ProjectStatus | 'todos'
  onChange: (value: ProjectStatus | 'todos') => void
}) {
  return (
    <div
      role="group"
      aria-label="Filtrar proyectos por estado"
      className="flex flex-wrap gap-2 sm:gap-3"
    >
      {OPTIONS.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ease-[var(--ease-soft)] ${
              isActive
                ? 'border-gold-500 bg-gold-500 text-white shadow-[0_10px_30px_-12px_rgb(0_80_248_/_0.5)]'
                : 'border-white/15 bg-navy-800 text-bone-100/70 hover:border-gold-500 hover:text-gold-400 hover:shadow-[var(--shadow-soft)]'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
