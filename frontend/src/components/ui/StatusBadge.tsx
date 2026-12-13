import type { ProjectStatus } from '../../lib/types'

const LABELS: Record<ProjectStatus, string> = {
  planeado: 'Planeado',
  en_desarrollo: 'En desarrollo',
  terminado: 'Terminado',
}

const STYLES: Record<ProjectStatus, string> = {
  planeado: 'bg-navy-800/10 text-navy-800',
  en_desarrollo: 'bg-gold-500/15 text-gold-700',
  terminado: 'bg-success-500/15 text-success-500',
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  )
}

export const STATUS_LABELS = LABELS
