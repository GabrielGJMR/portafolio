import fastapiIcon from '../assets/logos/fastapi.svg'
import postgresqlIcon from '../assets/logos/postgresql.svg'
import pythonIcon from '../assets/logos/python.svg'
import reactIcon from '../assets/logos/react.svg'

const TECH_ICONS: Record<string, string> = {
  react: reactIcon,
  'react.js': reactIcon,
  reactjs: reactIcon,
  fastapi: fastapiIcon,
  postgresql: postgresqlIcon,
  postgres: postgresqlIcon,
  python: pythonIcon,
}

export function getTechIcon(name: string): string | undefined {
  return TECH_ICONS[name.trim().toLowerCase()]
}
