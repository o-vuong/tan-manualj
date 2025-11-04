import { z } from 'zod'

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url(),
  
  // Better Auth
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url(),
  
  // OAuth (optional)
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  GITHUB_CLIENT_ID: z.string().optional(),
  GITHUB_CLIENT_SECRET: z.string().optional(),
  
  // Location Service (optional)
  GEOCODING_API_KEY: z.string().optional(),
  WEATHER_API_KEY: z.string().optional(),
  
  // Rate Limiting
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(100),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  
  // Feature Flags
  ENABLE_ANALYTICS: z.coerce.boolean().default(false),
  ENABLE_ERROR_TRACKING: z.coerce.boolean().default(false),
  
  // Monitoring (optional)
  SENTRY_DSN: z.string().optional(),
  LOGROCKET_API_KEY: z.string().optional(),
  WEB_VITALS_API_KEY: z.string().optional(),
  
  // Analytics (optional)
  ANALYTICS_TRACKING_ID: z.string().optional(),
})

export type Env = z.infer<typeof envSchema>

function getEnv(): Env {
  try {
    return envSchema.parse(process.env)
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Safely extract error messages
      const missing = error.errors && Array.isArray(error.errors)
        ? error.errors
            .map(e => (e.path && Array.isArray(e.path) ? e.path.join('.') : e.message || 'unknown'))
            .filter(Boolean)
            .join(', ')
        : 'unknown errors'
      throw new Error(
        `Missing or invalid environment variables: ${missing}\n` +
        `Please check your .env file or .env.example for required variables.`
      )
    }
    throw error
  }
}

export const env = getEnv()

