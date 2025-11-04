/**
 * Base CRUD operations factory
 * DRY pattern to avoid code duplication across Groups, Projects, Calculations
 */
import type { PrismaClient } from '@prisma/client'

export interface CrudOptions<T> {
  model: keyof PrismaClient
  userId: string
  include?: Record<string, boolean>
}

export interface CrudResult<T> {
  data: T
  success: boolean
  error?: string
}

/**
 * Generic create operation
 */
export async function crudCreate<T>(
  prisma: PrismaClient,
  options: CrudOptions<T> & { data: Omit<T, 'id' | 'createdAt' | 'updatedAt'> }
): Promise<CrudResult<T>> {
  try {
    const model = prisma[options.model] as any
    const data = await model.create({
      data: {
        ...options.data,
        userId: options.userId,
      },
      include: options.include,
    })
    return { data, success: true }
  } catch (error) {
    return {
      data: null as T,
      success: false,
      error: error instanceof Error ? error.message : 'Create failed',
    }
  }
}

/**
 * Generic read operation
 */
export async function crudRead<T>(
  prisma: PrismaClient,
  options: CrudOptions<T> & { id: string }
): Promise<CrudResult<T | null>> {
  try {
    const model = prisma[options.model] as any
    const data = await model.findUnique({
      where: { id: options.id, userId: options.userId },
      include: options.include,
    })
    return { data, success: true }
  } catch (error) {
    return {
      data: null,
      success: false,
      error: error instanceof Error ? error.message : 'Read failed',
    }
  }
}

/**
 * Generic update operation
 */
export async function crudUpdate<T>(
  prisma: PrismaClient,
  options: CrudOptions<T> & {
    id: string
    data: Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt' | 'userId'>>
  }
): Promise<CrudResult<T>> {
  try {
    const model = prisma[options.model] as any
    const data = await model.update({
      where: { id: options.id, userId: options.userId },
      data: options.data,
      include: options.include,
    })
    return { data, success: true }
  } catch (error) {
    return {
      data: null as T,
      success: false,
      error: error instanceof Error ? error.message : 'Update failed',
    }
  }
}

/**
 * Generic delete operation
 */
export async function crudDelete(
  prisma: PrismaClient,
  options: CrudOptions<any> & { id: string }
): Promise<CrudResult<boolean>> {
  try {
    const model = prisma[options.model] as any
    await model.delete({
      where: { id: options.id, userId: options.userId },
    })
    return { data: true, success: true }
  } catch (error) {
    return {
      data: false,
      success: false,
      error: error instanceof Error ? error.message : 'Delete failed',
    }
  }
}

/**
 * Generic list operation
 */
export async function crudList<T>(
  prisma: PrismaClient,
  options: CrudOptions<T> & {
    where?: Record<string, unknown>
    orderBy?: Record<string, 'asc' | 'desc'>
    skip?: number
    take?: number
  }
): Promise<CrudResult<T[]>> {
  try {
    const model = prisma[options.model] as any
    const data = await model.findMany({
      where: {
        userId: options.userId,
        ...options.where,
      },
      include: options.include,
      orderBy: options.orderBy || { createdAt: 'desc' },
      skip: options.skip,
      take: options.take,
    })
    return { data, success: true }
  } catch (error) {
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : 'List failed',
    }
  }
}

