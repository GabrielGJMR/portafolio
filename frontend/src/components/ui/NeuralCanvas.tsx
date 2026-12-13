import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  baseX: number
  baseY: number
  vx: number
  vy: number
  r: number
  o: number
  phase: number
}

/**
 * Fondo tipo "red neuronal": puntos que flotan con deriva orgánica y se
 * conectan con líneas entre sí y con el cursor cuando están cerca.
 * Pointer-events-none, se detiene con prefers-reduced-motion y cuando la
 * pestaña no está visible.
 */
export function NeuralCanvas({
  variant = 'light',
  className = 'absolute inset-0 h-full w-full',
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
    const rgb = variant === 'dark' ? '255, 255, 255' : '0, 80, 248'

    let width = 0
    let height = 0
    let particles: Particle[] = []
    let mouse = { x: -9999, y: -9999 }
    let raf = 0
    let paused = false
    let t = 0

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      width = rect.width || window.innerWidth
      height = rect.height || window.innerHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(90, Math.max(30, Math.round((width * height) / 20000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: 0,
        baseY: 0,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: 1.1 + Math.random() * 1.7,
        o: 0.45 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      })).map((p) => ({ ...p, baseX: p.x, baseY: p.y }))
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height)
      const linkDist = 125

      t += 0.006
      for (const p of particles) {
        p.baseX += p.vx
        p.baseY += p.vy
        if (p.baseX < -20) p.baseX = width + 20
        if (p.baseX > width + 20) p.baseX = -20
        if (p.baseY < -20) p.baseY = height + 20
        if (p.baseY > height + 20) p.baseY = -20

        // leve deriva orgánica en vez de rebote mecánico
        const driftX = Math.sin(t * 1.3 + p.phase) * 4
        const driftY = Math.cos(t * 1.1 + p.phase) * 4
        let x = p.baseX + driftX
        let y = p.baseY + driftY

        const dx = mouse.x - x
        const dy = mouse.y - y
        const d2 = dx * dx + dy * dy
        if (d2 < 120 * 120) {
          const d = Math.sqrt(d2) || 1
          x -= (dx / d) * 10 * (1 - d / 120)
          y -= (dy / d) * 10 * (1 - d / 120)
        }

        p.x = x
        p.y = y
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
          ctx!.strokeStyle = `rgba(${rgb}, ${0.32 * (1 - distM / linkDist)})`
          ctx!.lineWidth = 1
          ctx!.beginPath()
          ctx!.moveTo(p.x, p.y)
          ctx!.lineTo(mouse.x, mouse.y)
          ctx!.stroke()
        }
      }

      for (const p of particles) {
        const twinkle = 0.75 + 0.25 * Math.sin(t * 2 + p.phase * 3)
        ctx!.fillStyle = `rgba(${rgb}, ${p.o * twinkle})`
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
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
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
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
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [variant])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  )
}
