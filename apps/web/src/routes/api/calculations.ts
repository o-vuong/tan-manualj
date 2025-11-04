import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { calculationsCrud } from '../../lib/api/crud-helpers'
import { requireAuthFromRequest } from '../../lib/auth/middleware'
import { CalculationInputsSchema } from '@shared-schemas'

const createCalculationSchema = z.object({
  name: z.string().min(1),
  inputs: CalculationInputsSchema,
  results: z.any(),
  projectId: z.string().optional(),
  climateRefId: z.string().optional(),
})

/**
 * Create calculation
 */
export const createCalculation = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => createCalculationSchema.parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.create(user.id, data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to create calculation')
    }
    return result.data
  })

/**
 * Get calculation by ID
 */
export const getCalculation = createServerFn({ method: 'GET' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.getById(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to get calculation')
    }
    if (!result.data) {
      throw new Error('Calculation not found')
    }
    return result.data
  })

/**
 * Update calculation
 */
export const updateCalculation = createServerFn({ method: 'PUT' })
  .inputValidator((d: unknown) =>
    z
      .object({
        id: z.string(),
        data: z.object({
          name: z.string().min(1).optional(),
          archived: z.boolean().optional(),
        }),
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.update(user.id, data.id, data.data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to update calculation')
    }
    return result.data
  })

/**
 * Delete calculation
 */
export const deleteCalculation = createServerFn({ method: 'DELETE' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.delete(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete calculation')
    }
    return { success: true }
  })

/**
 * List calculations
 */
export const listCalculations = createServerFn({ method: 'GET' })
  .inputValidator((d: unknown) =>
    z
      .object({
        projectId: z.string().optional(),
        archived: z.boolean().optional(),
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.list(user.id, data)
    if (!result.success) {
      throw new Error(result.error || 'Failed to list calculations')
    }
    return result.data
  })

/**
 * Create new version
 */
export const createCalculationVersion = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) =>
    z
      .object({
        id: z.string(),
        inputs: CalculationInputsSchema,
        results: z.any(),
      })
      .parse(d)
  )
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.createVersion(
      user.id,
      data.id,
      data.inputs,
      data.results
    )
    if (!result.success) {
      throw new Error(result.error || 'Failed to create version')
    }
    return result.data
  })

/**
 * Archive calculation
 */
export const archiveCalculation = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.archive(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to archive calculation')
    }
    return result.data
  })

/**
 * Restore calculation
 */
export const restoreCalculation = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data, request }) => {
    const user = await requireAuthFromRequest(request.headers)
    const result = await calculationsCrud.restore(user.id, data.id)
    if (!result.success) {
      throw new Error(result.error || 'Failed to restore calculation')
    }
    return result.data
  })

