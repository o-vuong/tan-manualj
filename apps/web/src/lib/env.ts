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
    // Ensure we have the required environment variables
    const envVars = {
      DATABASE_URL: process.env.DATABASE_URL?.trim(),
      BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET?.trim(),
      BETTER_AUTH_URL: process.env.BETTER_AUTH_URL?.trim(),
      ...process.env,
    }
    
    return envSchema.parse(envVars)
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Safely extract error messages - Zod v4 uses 'issues' not 'errors'
      const errors = error.issues && Array.isArray(error.issues) ? error.issues : []
      const missing = errors
        .map(e => {
          const path = e.path && Array.isArray(e.path) && e.path.length > 0 
            ? e.path.join('.') 
            : null
          const message = e.message || 'invalid'
          return path || message
        })
        .filter(Boolean)
        .join(', ')
      
      const errorMessage = errors.length > 0 
        ? `Missing or invalid environment variables: ${missing}`
        : 'Unknown environment variable validation error'
      
      console.error('Environment variable validation failed:', error.issues)
      throw new Error(
        `${errorMessage}\n` +
        `Required variables: DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL\n` +
        `Please create a .env file in the project root with these variables.\n` +
        `You can copy .env.example to .env and fill in the values.`
      )
    }
    throw error
  }
}

export const env = getEnv()

