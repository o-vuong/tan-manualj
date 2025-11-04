import { describe, it, expect } from 'vitest'
import { resolveLocation } from '../../src/routes/api/location/resolve'
import { LocationResolveResponseSchema } from '@shared-schemas'

describe('Location Resolution API Contract', () => {
  it('should return stable shape with required fields', async () => {
    const result = await resolveLocation({
      data: { zip: '30301' },
    })

    // Validate schema
    const validated = LocationResolveResponseSchema.parse(result)

    expect(validated).toHaveProperty('climateRefId')
    expect(validated).toHaveProperty('variables')
    expect(validated).toHaveProperty('revision')

    expect(validated.variables).toHaveProperty('designHeatDBF')
    expect(validated.variables).toHaveProperty('designCoolDBF')
    expect(validated.variables).toHaveProperty('designCoolWB')
    expect(validated.variables).toHaveProperty('designHeatWindspeed')
    expect(validated.variables).toHaveProperty('designCoolWindspeed')
    expect(validated.variables).toHaveProperty('designCoolCoincidentWB')
  })

  it('should validate ZIP code format', async () => {
    await expect(
      resolveLocation({
        data: { zip: 'invalid' },
      })
    ).rejects.toThrow()
  })

  it('should accept optional lat/lng', async () => {
    const result = await resolveLocation({
      data: { zip: '30301', lat: 33.749, lng: -84.388 },
    })

    expect(result).toHaveProperty('climateRefId')
    expect(result).toHaveProperty('variables')
  })

  it('should return same revision for same ZIP', async () => {
    const result1 = await resolveLocation({
      data: { zip: '30301' },
    })
    const result2 = await resolveLocation({
      data: { zip: '30301' },
    })

    expect(result1.revision).toBe(result2.revision)
  })
})
