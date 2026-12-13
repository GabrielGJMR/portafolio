import type { ProjectPublic, ProjectPublicDetail, ProjectStatus, SiteConfig } from './types'

const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }))
    throw new ApiError(res.status, body.detail ?? 'Error de red')
  }

  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export function imageUrl(imageId: number | null | undefined): string | null {
  if (!imageId) return null
  return `${API_BASE}/images/${imageId}`
}

export const api = {
  getSiteConfig: () => request<SiteConfig>('/site-config'),
  getProjects: (status?: ProjectStatus) =>
    request<ProjectPublic[]>(`/projects${status ? `?status=${status}` : ''}`),
  getProject: (id: string | number) => request<ProjectPublicDetail>(`/projects/${id}`),
  sendContact: (data: { name: string; email: string; message: string }) =>
    request<{ status: string }>('/contact', { method: 'POST', body: JSON.stringify(data) }),
  get: <T>(path: string) => request<T>(path),
}
