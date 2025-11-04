import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { projectsCrud } from '../../lib/api/crud-helpers'
import { requireAuthFromRequest } from '../../lib/auth/middleware'

const createProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  groupId: z.string().optional(),
})

const updateProjectSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  groupId: z.string().optional(),
  archived: z.boolean().optional(),
})

/**
 * Create project
 */
export const createProject = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => createProjectSchema.parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.create(user.id, data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to create project')
    }
    return result.data
  })

/**
 * Get project by ID
 */
export const getProject = createServerFn({ method: 'GET' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.getById(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to get project')
    }
    if (!result.data) {
      throw new Error('Project not found')
    }
    return result.data
  })

/**
 * Update project
 */
export const updateProject = createServerFn({ method: 'PUT' })
  .inputValidator((d: unknown) =>
    z
      .object({
        id: z.string(),
        data: updateProjectSchema,
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.update(user.id, data.id, data.data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to update project')
    }
    return result.data
  })

/**
 * Delete project
 */
export const deleteProject = createServerFn({ method: 'DELETE' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.delete(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete project')
    }
    return { success: true }
  })

/**
 * List projects
 */
export const listProjects = createServerFn({ method: 'GET' })
  .inputValidator((d: unknown) =>
    z
      .object({
        groupId: z.string().optional(),
        archived: z.boolean().optional(),
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.list(user.id, data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to list projects')
    }
    return result.data
  })

/**
 * Archive project
 */
export const archiveProject = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.archive(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to archive project')
    }
    return result.data
  })

/**
 * Restore project
 */
export const restoreProject = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await projectsCrud.restore(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to restore project')
    }
    return result.data
  })

