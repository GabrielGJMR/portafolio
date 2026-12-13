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
                ? 'border-navy-900 bg-navy-900 text-bone-100 shadow-[var(--shadow-soft)]'
                : 'border-navy-800/20 bg-white text-navy-800/70 hover:border-gold-500 hover:text-gold-700 hover:shadow-[var(--shadow-soft)]'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
