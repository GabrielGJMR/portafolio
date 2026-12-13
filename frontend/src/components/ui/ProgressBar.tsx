const TONES = {
  gold: 'bg-gold-500',
  success: 'bg-success-500',
  muted: 'bg-bone-100/30',
}

export function ProgressBar({
  value,
  label = true,
  tone = 'gold',
}: {
  value: number
  label?: boolean
  tone?: keyof typeof TONES
}) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className="w-full">
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-bone-100/55">
          <span>Progreso</span>
          <span className="text-bone-100/80">{clamped}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-white/10"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-700 ease-[var(--ease-soft)] ${TONES[tone]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
