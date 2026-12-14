export function Loader({ fullPage = false, label }: { fullPage?: boolean; label?: string }) {
  const dots = (
    <div className="three-body" role="status" aria-label={label ?? 'Cargando'}>
      <div className="three-body__dot" />
      <div className="three-body__dot" />
      <div className="three-body__dot" />
    </div>
  )

  if (!fullPage) return dots

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16">
      {dots}
      {label && <p className="text-sm text-bone-100/60">{label}</p>}
    </div>
  )
}
