import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Revela su contenido (fade + leve desplazamiento) al entrar en el viewport.
 * Se dispara una sola vez y no anima nada si el usuario prefiere menos movimiento
 * (ver prefers-reduced-motion en theme/tokens.css).
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    // Si el elemento ya está en pantalla al montarse (páginas cortas con poco
    // contenido, o un salto de scroll instantáneo), revela de una vez en vez
    // de esperar a un IntersectionObserver que puede no llegar a disparar.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-[var(--ease-soft)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}
