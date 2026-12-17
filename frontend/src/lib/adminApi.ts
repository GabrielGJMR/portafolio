import type { ContactMessage, ProjectAdmin, ProjectStatus, ProjectUpdateOut, SiteConfig } from './types'

const API_BASE = import.meta.env.VITE_API_URL ?? '/api'
const TOKEN_KEY = 'admin_token'

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const isFormData = init?.body instanceof FormData
  const token = getToken()

  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init?.headers,
    },
  })

  if (res.status === 401) {
    clearToken()
  }

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }))
    throw new ApiError(res.status, body.detail ?? 'Error de red')
  }

  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export interface ProjectPayload {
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

export const adminApi = {
  login: (username: string, password: string) =>
    request<{ access_token: string }>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  me: () => request<{ username: string }>('/admin/me'),

  listProjects: () => request<ProjectAdmin[]>('/admin/projects'),
  createProject: (payload: ProjectPayload) =>
    request<ProjectAdmin>('/admin/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id: number, payload: Partial<ProjectPayload & { is_hidden: boolean }>) =>
    request<ProjectAdmin>(`/admin/projects/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteProject: (id: number) => request<void>(`/admin/projects/${id}`, { method: 'DELETE' }),
  reorderProjects: (orderedIds: number[]) =>
    request<void>('/admin/projects/reorder', {
      method: 'POST',
      body: JSON.stringify({ ordered_ids: orderedIds }),
    }),

  listUpdates: (projectId: number) =>
    request<ProjectUpdateOut[]>(`/admin/projects/${projectId}/updates`),
  createUpdate: (projectId: number, payload: { entry_date: string; text: string; image_id: number | null }) =>
    request<ProjectUpdateOut>(`/admin/projects/${projectId}/updates`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  editUpdate: (updateId: number, payload: { entry_date: string; text: string; image_id: number | null }) =>
    request<ProjectUpdateOut>(`/admin/projects/updates/${updateId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteUpdate: (updateId: number) =>
    request<void>(`/admin/projects/updates/${updateId}`, { method: 'DELETE' }),

  uploadImage: (file: File) => {
    const form = new FormData()
    form.append('file', file)
    return request<{ id: number; width: number; height: number }>('/admin/uploads/image', {
      method: 'POST',
      body: form,
    })
  },

  getSiteConfig: () => request<SiteConfig>('/site-config'),
  updateSiteConfig: (payload: Partial<SiteConfig>) =>
    request<SiteConfig>('/admin/site-config', { method: 'PATCH', body: JSON.stringify(payload) }),

  listMessages: () => request<ContactMessage[]>('/admin/contact-messages'),
  markMessageRead: (id: number) =>
    request<ContactMessage>(`/admin/contact-messages/${id}/read`, { method: 'PATCH' }),
  deleteMessage: (id: number) => request<void>(`/admin/contact-messages/${id}`, { method: 'DELETE' }),
}
