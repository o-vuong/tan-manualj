import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { Project } from '@prisma/client'
import {
  getProject,
  listProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../../api/projects'

/**
 * Query key factory for projects
 */
export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...projectKeys.lists(), filters] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
}

/**
 * Hook to fetch project by ID
 */
export function useProject(id: string | null, enabled = true) {
  return useQuery<Project | null>({
    queryKey: projectKeys.detail(id || ''),
    queryFn: async () => {
      if (!id) return null
      const result = await getProject({ data: { id } })
      return result
    },
    enabled: enabled && !!id,
  })
}

/**
 * Hook to list projects
 */
export function useProjects(filters?: Record<string, unknown>) {
  return useQuery<Project[]>({
    queryKey: projectKeys.list(filters || {}),
    queryFn: async () => {
      const result = await listProjects({ data: filters || {} })
      return result
    },
  })
}

/**
 * Mutation hook to create project
 */
export function useCreateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof createProject>[0]['data']) => {
      const result = await createProject({ data })
      return result
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
    },
  })
}

/**
 * Mutation hook to update project
 */
export function useUpdateProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Parameters<typeof updateProject>[0]['data']['data'] }) => {
      const result = await updateProject({ data: { id, data } })
      return result
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(projectKeys.detail(variables.id), data)
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
    },
  })
}

/**
 * Mutation hook to delete project
 */
export function useDeleteProject() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await deleteProject({ data: { id } })
      return id
    },
    onSuccess: (id) => {
      queryClient.removeQueries({ queryKey: projectKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() })
    },
  })
}

