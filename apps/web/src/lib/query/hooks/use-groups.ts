import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Group } from '@prisma/client'
import {
  getGroup,
  listGroups,
  createGroup,
  updateGroup,
  deleteGroup,
} from '../../api/groups'

/**
 * Query key factory for groups
 */
export const groupKeys = {
  all: ['groups'] as const,
  lists: () => [...groupKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...groupKeys.lists(), filters] as const,
  details: () => [...groupKeys.all, 'detail'] as const,
  detail: (id: string) => [...groupKeys.details(), id] as const,
}

/**
 * Hook to fetch group by ID
 */
export function useGroup(id: string | null, enabled = true) {
  return useQuery<Group | null>({
    queryKey: groupKeys.detail(id || ''),
    queryFn: async () => {
      if (!id) return null
      const result = await getGroup({ data: { id } })
      return result
    },
    enabled: enabled && !!id,
  })
}

/**
 * Hook to list groups
 */
export function useGroups(filters?: Record<string, unknown>) {
  return useQuery<Group[]>({
    queryKey: groupKeys.list(filters || {}),
    queryFn: async () => {
      // listGroups doesn't take data parameter, it uses request headers
      const result = await listGroups({ request: new Request('http://localhost') as any })
      return result
    },
  })
}

/**
 * Mutation hook to create group
 */
export function useCreateGroup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof createGroup>[0]['data']) => {
      const result = await createGroup({ data })
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() })
    },
  })
}

/**
 * Mutation hook to update group
 */
export function useUpdateGroup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Parameters<typeof updateGroup>[0]['data']['data'] }) => {
      const result = await updateGroup({ data: { id, data } })
      return result
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(groupKeys.detail(variables.id), data)
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() })
    },
  })
}

/**
 * Mutation hook to delete group
 */
export function useDeleteGroup() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await deleteGroup({ data: { id } })
      return id
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: groupKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: groupKeys.lists() })
    },
  })
}

