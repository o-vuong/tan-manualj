import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { resolveLocation } from '../../../routes/api/location/resolve'
import type { LocationResolveResponse } from '@shared-types'

interface ResolveLocationInput {
  zip?: string
  lat?: number
  lng?: number
}

/**
 * Query key factory for location queries
 */
export const locationKeys = {
  all: ['location'] as const,
  resolve: (input: ResolveLocationInput) => [...locationKeys.all, 'resolve', input] as const,
}

/**
 * Hook to resolve location to climate data
 */
export function useResolveLocation(input: ResolveLocationInput, enabled = true) {
  return useQuery<LocationResolveResponse>({
    queryKey: locationKeys.resolve(input),
    queryFn: async () => {
      const result = await resolveLocation({ data: input })
      return result
    },
    enabled: enabled && !!(input.zip || (input.lat && input.lng)),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours - climate data doesn't change often
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 days
  })
}

/**
 * Mutation hook to resolve location
 */
export function useResolveLocationMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: ResolveLocationInput) => {
      const result = await resolveLocation({ data: input })
      return result
    },
    onSuccess: (data, variables) => {
      // Cache the result
      queryClient.setQueryData(locationKeys.resolve(variables), data)
    },
  })
}

