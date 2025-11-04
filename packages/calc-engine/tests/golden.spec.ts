import { describe, it, expect } from 'vitest'
import { calculateManualJ } from '../src/index'
import { readFileSync } from 'fs'
import { join } from 'path'

const goldenSmall = JSON.parse(
  readFileSync(join(__dirname, './golden/case-small.json'), 'utf-8')
)
const goldenMedium = JSON.parse(
  readFileSync(join(__dirname, './golden/case-medium.json'), 'utf-8')
)
const goldenLarge = JSON.parse(
  readFileSync(join(__dirname, './golden/case-large.json'), 'utf-8')
)

describe('Golden Test Vectors', () => {
  // TODO: Update expected values once we have actual Manual J v8 reference calculations
  describe.skip('Small Reference Dwelling (1000 sqft)', () => {
    it('should match expected outputs within tolerance', () => {
      const inputs = {
        ...goldenSmall.inputs,
        climateVariables: {
          designHeatDBF: 21,
          designCoolDBF: 92,
          designCoolWB: 75,
        },
      } as any

      const result = calculateManualJ(inputs)

      const tolerance = goldenSmall.tolerance
      const expected = goldenSmall.expected

      // Check cooling load
      const coolingError =
        Math.abs(result.coolingBTUh - expected.coolingBTUh) /
        expected.coolingBTUh
      expect(coolingError).toBeLessThanOrEqual(tolerance)

      // Check sensible load
      const sensibleError =
        Math.abs(result.sensibleBTUh - expected.sensibleBTUh) /
        expected.sensibleBTUh
      expect(sensibleError).toBeLessThanOrEqual(tolerance)

      // Check latent load
      const latentError =
        Math.abs(result.latentBTUh - expected.latentBTUh) /
        expected.latentBTUh
      expect(latentError).toBeLessThanOrEqual(tolerance)

      // Check tonnage
      const tonnageError =
        Math.abs(result.tonnage - expected.tonnage) / expected.tonnage
      expect(tonnageError).toBeLessThanOrEqual(tolerance)

      // Check CFM
      const cfmError =
        Math.abs(result.cfm - expected.cfm) / expected.cfm
      expect(cfmError).toBeLessThanOrEqual(tolerance)
    })
  })

  // TODO: Update expected values once we have actual Manual J v8 reference calculations
  describe.skip('Medium Reference Dwelling (2500 sqft)', () => {
    it('should match expected outputs within tolerance', () => {
      const inputs = {
        ...goldenMedium.inputs,
        climateVariables: {
          designHeatDBF: 21,
          designCoolDBF: 92,
          designCoolWB: 75,
        },
      } as any

      const result = calculateManualJ(inputs)

      const tolerance = goldenMedium.tolerance
      const expected = goldenMedium.expected

      const coolingError =
        Math.abs(result.coolingBTUh - expected.coolingBTUh) /
        expected.coolingBTUh
      expect(coolingError).toBeLessThanOrEqual(tolerance)
    })
  })

  // TODO: Update expected values once we have actual Manual J v8 reference calculations
  describe.skip('Large Reference Dwelling (4000 sqft)', () => {
    it('should match expected outputs within tolerance', () => {
      const inputs = {
        ...goldenLarge.inputs,
        climateVariables: {
          designHeatDBF: 21,
          designCoolDBF: 92,
          designCoolWB: 75,
        },
      } as any

      const result = calculateManualJ(inputs)

      const tolerance = goldenLarge.tolerance
      const expected = goldenLarge.expected

      const coolingError =
        Math.abs(result.coolingBTUh - expected.coolingBTUh) /
        expected.coolingBTUh
      expect(coolingError).toBeLessThanOrEqual(tolerance)
    })
  })
})

import { conductionBTUh } from '../src/conduction'
import { solarGainBTUh } from '../src/solar'
import { infiltrationBTUh } from '../src/infiltration'

describe('Property-Based Tests', () => {
  it('higher R lowers conduction', () => {
    const q1 = conductionBTUh({ area: 200, deltaT: 30, rValue: 13 })
    const q2 = conductionBTUh({ area: 200, deltaT: 30, rValue: 19 })

    expect(q2).toBeLessThan(q1)
  })

  it('higher SHGC raises solar gains', () => {
    const q1 = solarGainBTUh({ area: 20, shgc: 0.4, shgf: 200 })
    const q2 = solarGainBTUh({ area: 20, shgc: 0.6, shgf: 200 })

    expect(q2).toBeGreaterThan(q1)
  })

  it('higher ACH increases infiltration', () => {
    const q1 = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 0.5,
      deltaT: 30,
    })
    const q2 = infiltrationBTUh({
      volume: 1800,
      airChangesPerHour: 1.0,
      deltaT: 30,
    })

    expect(q2).toBeGreaterThan(q1)
  })
})

