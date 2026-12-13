import { useParams } from 'react-router-dom'

export function ProjectDetail() {
  const { id } = useParams()
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl text-navy-900">Proyecto #{id}</h1>
      <p className="mt-4 text-navy-800/80">Contenido próximamente.</p>
    </section>
  )
}
