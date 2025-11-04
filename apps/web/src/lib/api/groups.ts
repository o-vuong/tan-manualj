import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { groupsCrud } from '../../lib/api/crud-helpers'
import { requireAuthFromRequest } from '../../lib/auth/middleware'

const createGroupSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
})

const updateGroupSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
})

/**
 * Create group
 */
export const createGroup = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => createGroupSchema.parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await groupsCrud.create(user.id, data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to create group')
    }
    return result.data
  })

/**
 * Get group by ID
 */
export const getGroup = createServerFn({ method: 'GET' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await groupsCrud.getById(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to get group')
    }
    if (!result.data) {
      throw new Error('Group not found')
    }
    return result.data
  })

/**
 * Update group
 */
export const updateGroup = createServerFn({ method: 'PUT' })
  .inputValidator((d: unknown) =>
    z
      .object({
        id: z.string(),
        data: updateGroupSchema,
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await groupsCrud.update(user.id, data.id, data.data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to update group')
    }
    return result.data
  })

/**
 * Delete group
 */
export const deleteGroup = createServerFn({ method: 'DELETE' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await groupsCrud.delete(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete group')
    }
    return { success: true }
  })

/**
 * List groups
 */
export const listGroups = createServerFn({ method: 'GET' })
  .handler(async ({ request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await groupsCrud.list(user.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to list groups')
    }
    return result.data
  })

