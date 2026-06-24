import { env } from './env'

export interface MeResponse {
  auth: {
    clerkUserId: string
    sessionId?: string
  }
  user: {
    id: string
    clerkUserId: string
    email: string | null
    firstName: string | null
    lastName: string | null
    imageUrl: string | null
    createdAt: string
    updatedAt: string
  }
}

async function apiFetch<T>(path: string, token: string): Promise<T> {
  const response = await fetch(`${env.apiUrl}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error(`API request failed with ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function getMe(token: string) {
  return apiFetch<MeResponse>('/api/me', token)
}
