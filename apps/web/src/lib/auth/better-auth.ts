/**
 * Better Auth configuration
 */
import { betterAuth } from 'better-auth'
import { prisma } from '../db'
import { env } from '../env'

// Wrap auth initialization in try-catch for better error handling
let authInstance: ReturnType<typeof betterAuth> | null = null

function createAuth() {
  if (authInstance) {
    return authInstance
  }

  try {
    authInstance = betterAuth({
      database: {
        provider: 'prisma',
        client: prisma,
      },
      emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
      },
      session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
      },
      // Anonymous sessions
      anonymous: {
        enabled: true,
      },
      // OAuth providers (optional)
      socialProviders: {
        ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
          ? {
              google: {
                clientId: env.GOOGLE_CLIENT_ID,
                clientSecret: env.GOOGLE_CLIENT_SECRET,
              },
            }
          : {}),
        ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
          ? {
              github: {
                clientId: env.GITHUB_CLIENT_ID,
                clientSecret: env.GITHUB_CLIENT_SECRET,
              },
            }
          : {}),
      },
      // Base URL
      baseURL: env.BETTER_AUTH_URL,
      basePath: '/api/auth',
      secret: env.BETTER_AUTH_SECRET,
    })
    return authInstance
  } catch (error) {
    console.error('Failed to initialize Better Auth:', error)
    throw error
  }
}

// Export auth instance - will be initialized on first access
export const auth = createAuth()

export type Auth = ReturnType<typeof createAuth>

