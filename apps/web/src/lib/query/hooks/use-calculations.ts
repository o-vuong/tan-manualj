import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Calculation } from '@prisma/client'
import {
  getCalculation,
  listCalculations,
  createCalculation,
  updateCalculation,
  deleteCalculation,
} from '../../api/calculations'

/**
 * Query key factory for calculations
 */
export const calculationKeys = {
  all: ['calculations'] as const,
  lists: () => [...calculationKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...calculationKeys.lists(), filters] as const,
  details: () => [...calculationKeys.all, 'detail'] as const,
  detail: (id: string) => [...calculationKeys.details(), id] as const,
}

/**
 * Hook to fetch calculation by ID
 */
export function useCalculation(id: string | null, enabled = true) {
  return useQuery<Calculation | null>({
    queryKey: calculationKeys.detail(id || ''),
    queryFn: async () => {
      if (!id) return null
      const result = await getCalculation({ data: { id } })
      return result
    },
    enabled: enabled && !!id,
  })
}

/**
 * Hook to list calculations
 */
export function useCalculations(filters?: Record<string, unknown>) {
  return useQuery<Calculation[]>({
    queryKey: calculationKeys.list(filters || {}),
    queryFn: async () => {
      const result = await listCalculations({ data: filters || {} })
      return result
    },
  })
}

/**
 * Mutation hook to create calculation
 */
export function useCreateCalculation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof createCalculation>[0]['data']) => {
      const result = await createCalculation({ data })
      return result
    },
    onSuccess: () => {
      // Invalidate calculations list
      queryClient.invalidateQueries({ queryKey: calculationKeys.lists() })
    },
  })
}

/**
 * Mutation hook to update calculation
 */
export function useUpdateCalculation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Parameters<typeof updateCalculation>[0]['data']['data'] }) => {
      const result = await updateCalculation({ data: { id, data } })
      return result
    },
    onSuccess: (data, variables) => {
      // Update cached calculation
      queryClient.setQueryData(calculationKeys.detail(variables.id), data)
      // Invalidate calculations list
      queryClient.invalidateQueries({ queryKey: calculationKeys.lists() })
    },
  })
}

/**
 * Mutation hook to delete calculation
 */
export function useDeleteCalculation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await deleteCalculation({ data: { id } })
      return id
    },
    onSuccess: (id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: calculationKeys.detail(id) })
      // Invalidate calculations list
      queryClient.invalidateQueries({ queryKey: calculationKeys.lists() })
    },
  })
}

