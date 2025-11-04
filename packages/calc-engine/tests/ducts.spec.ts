import { describe, it, expect } from 'vitest'
import { ductLossBTUh } from '../src/ducts'

describe('ductLossBTUh', () => {
  it('calculates duct loss correctly', () => {
    const result = ductLossBTUh({
      totalLoad: 24000, // BTU/h
      ductLocation: 'unconditioned',
      efficiency: 0.8, // 80% efficiency
    })

    // Loss = TotalLoad × (1 - Efficiency)
    // Loss = 24000 × (1 - 0.8) = 24000 × 0.2 = 4800 BTU/h
    expect(result).toBeCloseTo(4800, 2)
  })

  it('higher efficiency reduces duct loss', () => {
    const q1 = ductLossBTUh({
      totalLoad: 24000,
      ductLocation: 'unconditioned',
      efficiency: 0.8,
    })
    const q2 = ductLossBTUh({
      totalLoad: 24000,
      ductLocation: 'unconditioned',
      efficiency: 0.9,
    })

    expect(q2).toBeLessThan(q1)
  })

  it('conditioned space has no loss', () => {
    const result = ductLossBTUh({
      totalLoad: 24000,
      ductLocation: 'conditioned',
      efficiency: 0.8,
    })
    expect(result).toBe(0)
  })

  it('handles zero load', () => {
    const result = ductLossBTUh({
      totalLoad: 0,
      ductLocation: 'unconditioned',
      efficiency: 0.8,
    })
    expect(result).toBe(0)
  })

  it('handles 100% efficiency', () => {
    const result = ductLossBTUh({
      totalLoad: 24000,
      ductLocation: 'unconditioned',
      efficiency: 1.0,
    })
    expect(result).toBe(0)
  })
})

