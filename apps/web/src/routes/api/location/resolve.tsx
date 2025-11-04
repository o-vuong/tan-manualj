/**
 * Location resolution API route
 * TanStack Start route handler
 */
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { resolveLocation as resolveLocationImpl } from '../../../lib/api/location/resolve'
import type { LocationResolveResponse } from '@shared-types'

export const Route = createFileRoute('/api/location/resolve')({
  component: LocationResolveRoute,
})

interface ResolveLocationInput {
  zip?: string
  address?: string
  lat?: number
  lng?: number
}

export const resolveLocation = createServerFn({
  method: 'POST',
})
  .inputValidator((data: ResolveLocationInput) => data)
  .handler(async ({ data }) => {
    try {
      const result = await resolveLocationImpl(data)
      return result
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : 'Failed to resolve location'
      )
    }
  })

function LocationResolveRoute() {
  return (
    <div>
      <h1>Location Resolution API</h1>
      <p>Use POST /api/location/resolve with JSON body</p>
    </div>
  )
}

