import type { ProjectStatus } from '../../lib/types'

const LABELS: Record<ProjectStatus, string> = {
  planeado: 'Planeado',
  en_desarrollo: 'En desarrollo',
  terminado: 'Terminado',
}

const DOT_STYLES: Record<ProjectStatus, string> = {
  planeado: 'bg-bone-100/50',
  en_desarrollo: 'bg-gold-500',
  terminado: 'bg-success-500',
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-navy-950/70 px-3 py-1 text-xs font-semibold text-bone-100 backdrop-blur-sm">
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[status]}`} />
      {LABELS[status]}
    </span>
  )
}

export const STATUS_LABELS = LABELS
