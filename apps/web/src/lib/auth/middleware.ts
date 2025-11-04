/**
 * Authentication middleware and RBAC utilities
 */
import { auth } from './better-auth'
import type { Request } from '@tanstack/react-start'

export interface AuthUser {
  id: string
  email: string
  name: string | null
  role: string
}

export interface AuthSession {
  user: AuthUser
  session: {
    id: string
    expiresAt: Date
  }
}

/**
 * Get authenticated user from request
 */
export async function getAuthUser(request: Request): Promise<AuthUser | null> {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    return session?.user || null
  } catch (error) {
    return null
  }
}

/**
 * Require authentication - throws if not authenticated
 */
export async function requireAuth(request: Request): Promise<AuthUser> {
  const user = await getAuthUser(request)
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

/**
 * Require specific role - throws if user doesn't have role
 */
export async function requireRole(
  request: Request,
  role: string
): Promise<AuthUser> {
  const user = await requireAuth(request)
  if (user.role !== role) {
    throw new Error(`Unauthorized: role ${role} required`)
  }
  return user
}

/**
 * Check if user has specific role
 */
export async function hasRole(
  request: Request,
  role: string
): Promise<boolean> {
  const user = await getAuthUser(request)
  return user?.role === role || false
}

/**
 * Get anonymous session ID
 */
export async function getAnonymousSession(request: Request): Promise<string | null> {
  try {
    // Better Auth anonymous sessions
    const session = await auth.api.getSession({ headers: request.headers })
    if (session?.user?.role === 'anonymous') {
      return session.session.id
    }
    return null
  } catch (error) {
    return null
  }
}

