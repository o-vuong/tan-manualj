import { describe, it, expect, vi, beforeEach } from 'vitest'
import { resolveLocation as resolveLocationImpl } from '../../src/lib/location/resolve'
import type { LocationResolveResponse } from '@shared-types'
import { prisma } from '../../src/lib/db'

// Mock Prisma client
vi.mock('../../src/lib/db', () => ({
  prisma: {
    climateRef: {
      findFirst: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}))

describe('Location Resolution API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Setup default mock for Atlanta climate
    vi.mocked(prisma.climateRef.findFirst).mockResolvedValue({
      id: 'atlanta-ga-2024-1',
      zip: '30301',
      city: 'Atlanta',
      state: 'GA',
      revision: '2024.1',
      variables: {
        designHeatDBF: 21,
        designCoolDBF: 92,
        designCoolWB: 75,
        designHeatWindspeed: 10.5,
        designCoolWindspeed: 7.5,
        designCoolCoincidentWB: 75,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any)
  })

  it('should resolve location by ZIP code and return correct shape', async () => {
    const result = await resolveLocationImpl({ zip: '30301' })

    expect(result).toHaveProperty('climateRefId')
    expect(result).toHaveProperty('variables')
    expect(result).toHaveProperty('revision')

    expect(result.variables).toHaveProperty('designHeatDBF')
    expect(result.variables).toHaveProperty('designCoolDBF')
    expect(result.variables).toHaveProperty('designCoolWB')
    expect(result.variables).toHaveProperty('designHeatWindspeed')
    expect(result.variables).toHaveProperty('designCoolWindspeed')
    expect(result.variables).toHaveProperty('designCoolCoincidentWB')

    expect(typeof result.climateRefId).toBe('string')
    expect(typeof result.revision).toBe('string')
    expect(typeof result.variables.designHeatDBF).toBe('number')
  })

  it('should return stable shape for same ZIP', async () => {
    const result1 = await resolveLocationImpl({ zip: '30301' })
    const result2 = await resolveLocationImpl({ zip: '30301' })

    expect(result1.climateRefId).toBe(result2.climateRefId)
    expect(result1.revision).toBe(result2.revision)
  })

  it('should return different climateRefId for different ZIP codes', async () => {
    // Mock different ZIP
    vi.mocked(prisma.climateRef.findFirst).mockResolvedValueOnce({
      id: 'ny-2024-1',
      zip: '10001',
      city: 'New York',
      state: 'NY',
      revision: '2024.1',
      variables: {
        designHeatDBF: 10,
        designCoolDBF: 88,
        designCoolWB: 73,
        designHeatWindspeed: 12.0,
        designCoolWindspeed: 8.0,
        designCoolCoincidentWB: 73,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any)

    const result1 = await resolveLocationImpl({ zip: '30301' })
    const result2 = await resolveLocationImpl({ zip: '10001' })

    expect(result1.climateRefId).not.toBe(result2.climateRefId)
  })

  it('should handle invalid ZIP codes gracefully', async () => {
    vi.mocked(prisma.climateRef.findFirst).mockResolvedValue(null)
    
    await expect(resolveLocationImpl({ zip: '00000' })).rejects.toThrow()
  })

  it('should cache results by ZIP', async () => {
    // First call
    const result1 = await resolveLocationImpl({ zip: '30301' })

    // Second call should use cache (should not call prisma again)
    const callCount = vi.mocked(prisma.climateRef.findFirst).mock.calls.length
    const result2 = await resolveLocationImpl({ zip: '30301' })

    // Should have called prisma only once (second call uses cache)
    expect(vi.mocked(prisma.climateRef.findFirst).mock.calls.length).toBe(callCount)
    expect(result1).toEqual(result2)
  })

  it('should validate response schema', async () => {
    const result = await resolveLocationImpl({ zip: '30301' })

    // Validate schema structure
    expect(result).toMatchObject({
      climateRefId: expect.any(String),
      variables: {
        designHeatDBF: expect.any(Number),
        designCoolDBF: expect.any(Number),
        designCoolWB: expect.any(Number),
        designHeatWindspeed: expect.any(Number),
        designCoolWindspeed: expect.any(Number),
        designCoolCoincidentWB: expect.any(Number),
      },
      revision: expect.any(String),
    })
  })
})
