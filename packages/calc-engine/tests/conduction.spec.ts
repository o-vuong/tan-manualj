import { describe, it, expect } from 'vitest'
import { conductionBTUh } from '../src/conduction'

describe('conductionBTUh', () => {
  it('calculates conduction heat loss correctly', () => {
    const result = conductionBTUh({
      area: 200, // sqft
      deltaT: 30, // Fahrenheit
      rValue: 13,
    })

    // Q = A × ΔT / R
    // Q = 200 × 30 / 13 = 6000 / 13 ≈ 461.54 BTU/h
    expect(result).toBeCloseTo(461.54, 2)
  })

  it('higher R lowers conduction', () => {
    const q1 = conductionBTUh({ area: 200, deltaT: 30, rValue: 13 })
    const q2 = conductionBTUh({ area: 200, deltaT: 30, rValue: 19 })

    expect(q2).toBeLessThan(q1)
  })

  it('larger area increases conduction', () => {
    const q1 = conductionBTUh({ area: 200, deltaT: 30, rValue: 13 })
    const q2 = conductionBTUh({ area: 400, deltaT: 30, rValue: 13 })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 2)
  })

  it('larger deltaT increases conduction', () => {
    const q1 = conductionBTUh({ area: 200, deltaT: 30, rValue: 13 })
    const q2 = conductionBTUh({ area: 200, deltaT: 60, rValue: 13 })

    expect(q2).toBeGreaterThan(q1)
    expect(q2).toBe(q1 * 2)
  })

  it('handles zero area', () => {
    const result = conductionBTUh({ area: 0, deltaT: 30, rValue: 13 })
    expect(result).toBe(0)
  })

  it('handles zero deltaT', () => {
    const result = conductionBTUh({ area: 200, deltaT: 0, rValue: 13 })
    expect(result).toBe(0)
  })

  it('handles very small R values', () => {
    const result = conductionBTUh({ area: 200, deltaT: 30, rValue: 0.1 })
    expect(result).toBe(60000) // 200 × 30 / 0.1 = 60000
  })
})

