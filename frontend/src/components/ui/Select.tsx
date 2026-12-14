import { useEffect, useRef, useState } from 'react'

export interface SelectOption {
  value: string
  label: string
}

export function Select({
  value,
  onChange,
  options,
  className = '',
}: {
  value: string
  onChange: (value: string) => void
  options: SelectOption[]
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-white/15 bg-navy-800 px-4 py-2.5 text-left text-bone-100 shadow-[var(--shadow-soft)] outline-none transition-all focus:border-gold-500 focus:shadow-[var(--shadow-card)]"
      >
        <span>{current?.label ?? value}</span>
        <svg
          viewBox="0 0 20 20"
          aria-hidden
          className={`h-4 w-4 shrink-0 fill-bone-100/50 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M5.25 7.5l4.75 5 4.75-5z" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-navy-800 py-1 shadow-[var(--shadow-card)] animate-[fade-in_0.15s_ease-out_backwards]"
        >
          {options.map((option) => {
            const selected = option.value === value
            return (
              <li key={option.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors ${
                    selected ? 'bg-gold-500/15 text-gold-400' : 'text-bone-100 hover:bg-white/5'
                  }`}
                >
                  {option.label}
                  {selected && (
                    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4 shrink-0 fill-gold-400">
                      <path d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" />
                    </svg>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
