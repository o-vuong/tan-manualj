import { describe, it, expect } from 'vitest'
import { hasRole } from '../../src/lib/auth/middleware'
import type { AuthUser } from '../../src/lib/auth/middleware'

describe('RBAC Tests', () => {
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

  it('should deny access when role missing', () => {
    expect(hasRole(null, 'admin')).toBe(false)
    expect(hasRole(null, 'user')).toBe(false)
    expect(hasRole(regularUser, 'admin')).toBe(false)
  })

  it('should allow access when role matches', () => {
    expect(hasRole(adminUser, 'admin')).toBe(true)
    expect(hasRole(adminUser, 'user')).toBe(true)
    expect(hasRole(regularUser, 'user')).toBe(true)
  })

  it('should allow admin to access user routes', () => {
    expect(hasRole(adminUser, 'user')).toBe(true)
  })

  it('should deny user access to admin routes', () => {
    expect(hasRole(regularUser, 'admin')).toBe(false)
  })
})

