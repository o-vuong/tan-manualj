import { describe, it, expect, beforeEach } from 'vitest'
import { getCurrentUser, hasRole, requireAuth, requireRole } from '../../src/lib/auth/middleware'
import type { AuthUser } from '../../src/lib/auth/middleware'

describe('Auth Middleware Contract', () => {
  it('should return null when no session', async () => {
    const user = await getCurrentUser()
    expect(user).toBeNull()
  })

  it('should check role correctly', () => {
    const adminUser: AuthUser = {
      id: '1',
      email: 'admin@test.com',
      role: 'admin',
    }

    const regularUser: AuthUser = {
      id: '2',
      email: 'user@test.com',
      role: 'user',
    }

    expect(hasRole(adminUser, 'admin')).toBe(true)
    expect(hasRole(adminUser, 'user')).toBe(true)
    expect(hasRole(regularUser, 'user')).toBe(true)
    expect(hasRole(regularUser, 'admin')).toBe(false)
    expect(hasRole(null, 'user')).toBe(false)
  })

  it('should throw on requireAuth when not authenticated', async () => {
    await expect(requireAuth()).rejects.toThrow('Unauthorized')
  })

  it('should throw on requireRole when insufficient permissions', async () => {
    await expect(requireRole('admin')).rejects.toThrow()
  })
})

