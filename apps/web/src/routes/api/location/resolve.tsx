/**
 * Location resolution API route
 * TanStack Start route handler
 */
import { createFileRoute } from '@tanstack/react-router'
import { resolveLocation as resolveLocationImpl } from '../../../lib/api/location/resolve'

export const Route = createFileRoute('/api/location/resolve')({
  component: LocationResolveRoute,
})

function LocationResolveRoute() {
  return (
    <div>
      <h1>Location Resolution API</h1>
      <p>Use POST /api/location/resolve with JSON body</p>
      <p className="text-sm text-muted-foreground">
        The resolveLocation server function is available at{' '}
        <code>lib/api/location/resolve.ts</code>
      </p>
    </div>
  )
}

// Re-export for convenience
export { resolveLocationImpl as resolveLocation }

