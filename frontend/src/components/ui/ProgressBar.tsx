export function ProgressBar({ value, label = true }: { value: number; label?: boolean }) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div className="w-full">
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-navy-800/10"
      >
        <div
          className="h-full rounded-full bg-gold-500 transition-[width] duration-700 ease-[var(--ease-soft)]"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {label && <p className="mt-1 text-xs font-medium text-navy-800/60">{clamped}% completado</p>}
    </div>
  )
}
