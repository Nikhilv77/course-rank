export interface ClerkAuthContext {
  clerkUserId: string
  sessionId?: string
}

export interface AuthenticatedRequest {
  headers: Record<string, string | string[] | undefined>
  auth?: ClerkAuthContext
}
