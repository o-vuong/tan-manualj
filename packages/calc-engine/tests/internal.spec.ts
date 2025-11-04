import { describe, it, expect } from 'vitest'
import { internalGainsBTUh } from '../src/internal'

describe('internalGainsBTUh', () => {
  it('calculates internal gains correctly', () => {
    const result = internalGainsBTUh({
      occupants: 2,
      lighting: 500, // watts
      appliances: 300, // watts
      diversity: 1.0,
    })

    // Occupants: 2 × 250 BTU/h = 500 BTU/h
    // Lighting: 500 W × 3.412 BTU/(W·h) = 1706 BTU/h
    // Appliances: 300 W × 3.412 BTU/(W·h) = 1023.6 BTU/h
    // Total: 500 + 1706 + 1023.6 = 3229.6 BTU/h
    const expected = 2 * 250 + 500 * 3.412 + 300 * 3.412
    expect(result).toBeCloseTo(expected, 2)
  })

  it('applies diversity factor', () => {
    const q1 = internalGainsBTUh({
      occupants: 2,
      lighting: 500,
      appliances: 300,
      diversity: 1.0,
    })
    const q2 = internalGainsBTUh({
      occupants: 2,
      lighting: 500,
      appliances: 300,
      diversity: 0.8,
    })

    expect(q2).toBeLessThan(q1)
    expect(q2).toBeCloseTo(q1 * 0.8, 2)
  })

  it('handles zero occupants', () => {
    const result = internalGainsBTUh({
      occupants: 0,
      lighting: 500,
      appliances: 300,
      diversity: 1.0,
    })
    expect(result).toBeGreaterThan(0) // Still has lighting and appliances
  })

  it('handles zero lighting and appliances', () => {
    const result = internalGainsBTUh({
      occupants: 2,
      lighting: 0,
      appliances: 0,
      diversity: 1.0,
    })
    expect(result).toBe(500) // Only occupants: 2 × 250 = 500
  })
})

