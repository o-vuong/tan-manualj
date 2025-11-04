/**
 * Reusable CRUD helper functions
 * Specific helpers for Groups, Projects, Calculations
 */
import { prisma } from '../db'
import {
  crudCreate,
  crudRead,
  crudUpdate,
  crudDelete,
  crudList,
  type CrudOptions,
} from './crud-base'

/**
 * Groups CRUD
 */
export const groupsCrud = {
  async create(userId: string, data: { name: string; description?: string }) {
    return crudCreate(prisma, {
      model: 'group',
      userId,
      data,
    })
  },

  async getById(userId: string, id: string) {
    return crudRead(prisma, {
      model: 'group',
      userId,
      id,
      include: { projects: true },
    })
  },

  async update(userId: string, id: string, data: { name?: string; description?: string }) {
    return crudUpdate(prisma, {
      model: 'group',
      userId,
      id,
      data,
    })
  },

  async delete(userId: string, id: string) {
    return crudDelete(prisma, {
      model: 'group',
      userId,
      id,
    })
  },

  async list(userId: string, options?: { skip?: number; take?: number }) {
    return crudList(prisma, {
      model: 'group',
      userId,
      include: { projects: true },
      ...options,
    })
  },
}

/**
 * Projects CRUD
 */
export const projectsCrud = {
  async create(
    userId: string,
    data: { name: string; description?: string; groupId?: string }
  ) {
    return crudCreate(prisma, {
      model: 'project',
      userId,
      data,
    })
  },

  async getById(userId: string, id: string) {
    return crudRead(prisma, {
      model: 'project',
      userId,
      id,
      include: { calculations: true, group: true },
    })
  },

  async update(
    userId: string,
    id: string,
    data: { name?: string; description?: string; groupId?: string; archived?: boolean }
  ) {
    return crudUpdate(prisma, {
      model: 'project',
      userId,
      id,
      data,
    })
  },

  async delete(userId: string, id: string) {
    return crudDelete(prisma, {
      model: 'project',
      userId,
      id,
    })
  },

  async list(
    userId: string,
    options?: { groupId?: string; archived?: boolean; skip?: number; take?: number }
  ) {
    return crudList(prisma, {
      model: 'project',
      userId,
      include: { calculations: true, group: true },
      where: {
        ...(options?.groupId ? { groupId: options.groupId } : {}),
        ...(options?.archived !== undefined ? { archived: options.archived } : {}),
      },
      ...options,
    })
  },

  async archive(userId: string, id: string) {
    return this.update(userId, id, { archived: true })
  },

  async restore(userId: string, id: string) {
    return this.update(userId, id, { archived: false })
  },
}

/**
 * Calculations CRUD
 */
export const calculationsCrud = {
  async create(
    userId: string,
    data: {
      name: string
      inputs: unknown
      results: unknown
      projectId?: string
      climateRefId?: string
    }
  ) {
    // Get latest version for this project
    let version = 1
    if (data.projectId) {
      const existing = await prisma.calculation.findFirst({
        where: { projectId: data.projectId, userId },
        orderBy: { version: 'desc' },
      })
      if (existing) {
        version = existing.version + 1
      }
    }

    return crudCreate(prisma, {
      model: 'calculation',
      userId,
      data: {
        ...data,
        version,
      },
    })
  },

  async getById(userId: string, id: string) {
    return crudRead(prisma, {
      model: 'calculation',
      userId,
      id,
      include: { project: true, climateRef: true },
    })
  },

  async update(
    userId: string,
    id: string,
    data: { name?: string; archived?: boolean }
  ) {
    return crudUpdate(prisma, {
      model: 'calculation',
      userId,
      id,
      data,
    })
  },

  async delete(userId: string, id: string) {
    return crudDelete(prisma, {
      model: 'calculation',
      userId,
      id,
    })
  },

  async list(
    userId: string,
    options?: { projectId?: string; archived?: boolean; skip?: number; take?: number }
  ) {
    return crudList(prisma, {
      model: 'calculation',
      userId,
      include: { project: true, climateRef: true },
      where: {
        ...(options?.projectId ? { projectId: options.projectId } : {}),
        ...(options?.archived !== undefined ? { archived: options.archived } : {}),
      },
      ...options,
    })
  },

  async archive(userId: string, id: string) {
    return this.update(userId, id, { archived: true })
  },

  async restore(userId: string, id: string) {
    return this.update(userId, id, { archived: false })
  },

  async createVersion(
    userId: string,
    id: string,
    inputs: unknown,
    results: unknown
  ) {
    // Get existing calculation
    const existing = await prisma.calculation.findUnique({
      where: { id, userId },
    })

    if (!existing) {
      throw new Error('Calculation not found')
    }

    // Create new version
    return this.create(userId, {
      name: existing.name,
      inputs,
      results,
      projectId: existing.projectId || undefined,
      climateRefId: existing.climateRefId || undefined,
    })
  },
}

