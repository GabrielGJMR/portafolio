import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { SiteConfig } from '../lib/types'
import { NeuralCanvas } from '../components/ui/NeuralCanvas'
import { SocialLinks } from '../components/ui/SocialLinks'
import { StateMessage } from '../components/ui/StateMessage'
import { TechChip } from '../components/ui/TechChip'

export function About() {
  const [config, setConfig] = useState<SiteConfig | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .getSiteConfig()
      .then(setConfig)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <StateMessage>Cargando…</StateMessage>

  return (
    <section className="relative overflow-hidden">
      <NeuralCanvas variant="dark" />
      <div className="relative mx-auto max-w-3xl px-4 py-16 sm:py-20">
      <h1 className="font-display text-3xl tracking-tight text-bone-100">Sobre mí</h1>

      {config?.about_text ? (
        <p className="mt-6 whitespace-pre-line text-bone-100/80 leading-relaxed">
          {config.about_text}
        </p>
      ) : (
        <StateMessage>Esta sección se completa pronto desde el panel admin.</StateMessage>
      )}

      <div className="mt-6">
        <SocialLinks config={config} variant="light" />
      </div>

      {config?.tech_stack && Object.keys(config.tech_stack).length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl tracking-tight text-bone-100">Tecnologías</h2>
          <div className="mt-5 flex flex-col gap-5">
            {Object.entries(config.tech_stack).map(([category, items]) => (
              <div key={category}>
                <p className="text-xs font-semibold uppercase tracking-wide text-bone-100/60">
                  {category}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <TechChip key={tech} name={tech} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </section>
  )
}
