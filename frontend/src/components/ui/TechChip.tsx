import { getTechIcon } from '../../lib/techIcons'

const SIZES = {
  sm: 'gap-1 px-2.5 py-0.5 text-xs',
  md: 'gap-1.5 px-3 py-1.5 text-sm',
}

export function TechChip({ name, size = 'md' }: { name: string; size?: keyof typeof SIZES }) {
  const icon = getTechIcon(name)
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/5 font-medium text-bone-100/85 shadow-[var(--shadow-soft)] transition-all duration-200 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:border-gold-500/40 hover:bg-white/10 hover:shadow-[var(--shadow-card)] ${SIZES[size]}`}
    >
      {icon && <img src={icon} alt="" aria-hidden="true" className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} />}
      {name}
    </span>
  )
}
