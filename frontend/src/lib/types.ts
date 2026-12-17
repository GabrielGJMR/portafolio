export type ProjectStatus = 'planeado' | 'en_desarrollo' | 'terminado'

export interface ProjectPublic {
  id: number
  title: string
  summary: string
  description: string
  technologies: string[]
  status: ProjectStatus
  progress: number
  github_url: string | null
  demo_url: string | null
  cover_image_id: number | null
  logo_image_id: number | null
}

export interface ProjectUpdateOut {
  id: number
  entry_date: string
  text: string
  image_id: number | null
}

export interface ProjectPublicDetail extends ProjectPublic {
  updates: ProjectUpdateOut[]
}

export interface ProjectAdmin extends ProjectPublic {
  order_index: number
  is_hidden: boolean
  created_at: string
  updated_at: string
}

export interface ContactMessage {
  id: number
  name: string
  email: string
  message: string
  is_read: boolean
  created_at: string
}

export interface SiteConfig {
  hero_name: string
  hero_tagline: string
  about_text: string
  tech_stack: Record<string, string[]>
  github_url: string
  instagram_url: string | null
  contact_email: string | null
  contact_phone: string | null
}
