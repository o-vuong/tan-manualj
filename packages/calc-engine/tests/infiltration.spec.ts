import { describe, it, expect } from 'vitest'
import { infiltrationBTUh } from '../src/infiltration'

describe('infiltrationBTUh', () => {
  it('calculates infiltration heat loss correctly', () => {
    const result = infiltrationBTUh({
      volume: 1800, // cubic feet (200 sqft × 9 ft height)
      airChangesPerHour: 0.5,
      deltaT: 30, // Fahrenheit
      specificHeat: 0.018, // BTU/(ft³·°F)
    })

    // Q = V × ACH × ΔT × SH
    // Q = 1800 × 0.5 × 30 × 0.018 = 486 BTU/h
    expect(result).toBeCloseTo(486, 2)
  })

  it('higher ACH increases infiltration', () => {
    const q1 = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 0.5,
      deltaT: 30,
      specificHeat: 0.018,
    })
    const q2 = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 1.0,
      deltaT: 30,
      specificHeat: 0.018,
    })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 2)
  })

  it('larger volume increases infiltration', () => {
    const q1 = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 0.5,
      deltaT: 30,
      specificHeat: 0.018,
    })
    const q2 = infiltrationBTUh({
      volume: 3600,
      airChangesPerHour: 0.5,
      deltaT: 30,
      specificHeat: 0.018,
    })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 2)
  })

  it('handles zero volume', () => {
    const result = infiltrationBTUh({
      volume: 0,
      airChangesPerHour: 0.5,
      deltaT: 30,
      specificHeat: 0.018,
    })
    expect(result).toBe(0)
  })

  it('handles zero ACH', () => {
    const result = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 0,
      deltaT: 30,
      specificHeat: 0.018,
    })
    expect(result).toBe(0)
  })
})

