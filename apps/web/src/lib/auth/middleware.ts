/**
 * RBAC middleware for protected routes
 */
import { getAuth } from './better-auth'
import type { Auth } from './better-auth'

export type UserRole = 'user' | 'admin'

export interface AuthUser {
  id: string
  email: string
  role: UserRole
}

/**
 * Get current user from session
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const auth = getAuth()
    const session = await auth.api.getSession({
      headers: new Headers(),
    })
    if (!session?.user) {
      return null
    }
    return {
      id: session.user.id,
      email: session.user.email,
      role: (session.user.role as UserRole) || 'user',
    }
  } catch {
    return null
  }
}

/**
 * Check if user has required role
 */
export function hasRole(user: AuthUser | null, requiredRole: UserRole): boolean {
  if (!user) {
    return false
  }
  if (requiredRole === 'admin') {
    return user.role === 'admin'
  }
  return true // All authenticated users can access 'user' role routes
}

/**
 * Require authentication middleware
 */
export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

/**
 * Require specific role middleware
 */
export async function requireRole(role: UserRole): Promise<AuthUser> {
  const user = await requireAuth()
  if (!hasRole(user, role)) {
    throw new Error('Forbidden: Insufficient permissions')
  }
  return user
}
