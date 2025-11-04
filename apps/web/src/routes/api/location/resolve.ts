/**
 * Location resolution API route
 * TanStack Start server function
 */
import { createServerFn } from '@tanstack/react-start'
import { resolveLocation as resolveLocationImpl } from '../../../lib/location/resolve'
import type { LocationResolveResponse } from '@shared-types'

export interface ResolveLocationInput {
  zip?: string
  address?: string
  lat?: number
  lng?: number
}

export const resolveLocation = createServerFn({
  method: 'POST',
}).inputValidator((data: ResolveLocationInput) => data)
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
