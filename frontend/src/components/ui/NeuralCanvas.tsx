import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

/**
 * Fondo decorativo tipo "red neuronal": puntos que se mueven despacio y se
 * conectan entre sí y con el cursor cuando están cerca. Puramente visual
 * (pointer-events-none), se detiene con prefers-reduced-motion y cuando la
 * pestaña no está visible.
 */
export function NeuralCanvas({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark'
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rgb = variant === 'dark' ? '242, 243, 245' : '0, 80, 248'

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let mouse = { x: -9999, y: -9999 }
    let raf = 0
    let paused = false

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(70, Math.max(18, Math.round((width * height) / 16000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }))
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height)
      const linkDist = 130

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const d2 = dx * dx + dy * dy
        if (d2 < 110 * 110) {
          const d = Math.sqrt(d2) || 1
          p.x -= (dx / d) * 0.6
          p.y -= (dy / d) * 0.6
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < linkDist) {
            ctx!.strokeStyle = `rgba(${rgb}, ${0.14 * (1 - dist / linkDist)})`
            ctx!.lineWidth = 1
            ctx!.beginPath()
            ctx!.moveTo(p.x, p.y)
            ctx!.lineTo(q.x, q.y)
            ctx!.stroke()
          }
        }
        const distM = Math.hypot(p.x - mouse.x, p.y - mouse.y)
        if (distM < linkDist) {
          ctx!.strokeStyle = `rgba(${rgb}, ${0.3 * (1 - distM / linkDist)})`
          ctx!.beginPath()
          ctx!.moveTo(p.x, p.y)
          ctx!.lineTo(mouse.x, mouse.y)
          ctx!.stroke()
        }
        ctx!.fillStyle = `rgba(${rgb}, 0.55)`
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, 1.6, 0, Math.PI * 2)
        ctx!.fill()
      }
    }

    function loop() {
      if (!paused) draw()
      raf = requestAnimationFrame(loop)
    }

    function handleMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= 0 && x <= width && y >= 0 && y <= height
      mouse = inside ? { x, y } : { x: -9999, y: -9999 }
    }
    function handleVisibility() {
      paused = document.visibilityState !== 'visible'
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('visibilitychange', handleVisibility)

    if (reduced) {
      draw()
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [variant])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
