import { describe, it, expect } from 'vitest'
import { solarGainBTUh } from '../src/solar'

describe('solarGainBTUh', () => {
  it('calculates solar gain correctly', () => {
    const result = solarGainBTUh({
      area: 20, // sqft
      shgc: 0.4,
      shgf: 200, // BTU/h·sqft
    })

    // Q = A × SHGC × SHGF
    // Q = 20 × 0.4 × 200 = 1600 BTU/h
    expect(result).toBe(1600)
  })

  it('higher SHGC increases solar gain', () => {
    const q1 = solarGainBTUh({ area: 20, shgc: 0.4, shgf: 200 })
    const q2 = solarGainBTUh({ area: 20, shgc: 0.6, shgf: 200 })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 1.5)
  })

  it('larger area increases solar gain', () => {
    const q1 = solarGainBTUh({ area: 20, shgc: 0.4, shgf: 200 })
    const q2 = solarGainBTUh({ area: 40, shgc: 0.4, shgf: 200 })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 2)
  })

  it('handles zero area', () => {
    const result = solarGainBTUh({ area: 0, shgc: 0.4, shgf: 200 })
    expect(result).toBe(0)
  })

  it('handles zero SHGF', () => {
    const result = solarGainBTUh({ area: 20, shgc: 0.4, shgf: 0 })
    expect(result).toBe(0)
  })
})

