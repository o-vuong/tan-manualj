import { describe, it, expect, vi, beforeEach } from 'vitest'
import { calculateManualJ } from '@calc-engine'
import type { ManualJInputs } from '@calc-engine'

// Mock Worker for Node.js environment
global.Worker = class MockWorker {
  postMessage = vi.fn()
  terminate = vi.fn()
  addEventListener = vi.fn()
  removeEventListener = vi.fn()
  onmessage = null
  onerror = null
} as any

describe('Calculation Engine Integration', () => {

  it('should run calculation and return results', () => {
    const inputs: ManualJInputs = {
      location: {
        zip: '30301',
        climateRefId: 'atlanta-ga',
      },
      rooms: [
        {
          id: '1',
          name: 'Living Room',
          area: 200,
          height: 9,
        },
      ],
      assemblies: {
        walls: [
          {
            id: 'wall-1',
            area: 400,
            rValue: 13,
            orientation: 'N',
          },
        ],
        windows: [
          {
            id: 'window-1',
            area: 20,
            shgc: 0.4,
            orientation: 'S',
          },
        ],
        roof: {
          area: 1000,
          rValue: 30,
        },
      },
      infiltration: {
        class: 'Average',
        airChangesPerHour: 0.5,
      },
      internalGains: {
        occupants: 2,
        lighting: 500,
        appliances: 300,
      },
      setpoints: {
        heating: 70,
        cooling: 75,
      },
      climateVariables: {
        designHeatDBF: 21,
        designCoolDBF: 92,
        designCoolWB: 75,
      },
    }

    const result = calculateManualJ(inputs)

    expect(result).toHaveProperty('coolingBTUh')
    expect(result).toHaveProperty('heatingBTUh')
    expect(result).toHaveProperty('sensibleBTUh')
    expect(result).toHaveProperty('latentBTUh')
    expect(result).toHaveProperty('tonnage')
    expect(result).toHaveProperty('cfm')

    expect(result.coolingBTUh).toBeGreaterThan(0)
    expect(result.heatingBTUh).toBeGreaterThan(0)
    expect(result.tonnage).toBeGreaterThan(0)
    expect(result.cfm).toBeGreaterThan(0)
  })

  it('should return deterministic outputs', () => {
    const inputs: ManualJInputs = {
      location: {
        zip: '30301',
        climateRefId: 'atlanta-ga',
      },
      rooms: [
        {
          id: '1',
          name: 'Living Room',
          area: 200,
          height: 9,
        },
      ],
      assemblies: {
        walls: [
          {
            id: 'wall-1',
            area: 400,
            rValue: 13,
            orientation: 'N',
          },
        ],
        windows: [
          {
            id: 'window-1',
            area: 20,
            shgc: 0.4,
            orientation: 'S',
          },
        ],
        roof: {
          area: 1000,
          rValue: 30,
        },
      },
      infiltration: {
        class: 'Average',
        airChangesPerHour: 0.5,
      },
      internalGains: {
        occupants: 2,
        lighting: 500,
        appliances: 300,
      },
      setpoints: {
        heating: 70,
        cooling: 75,
      },
      climateVariables: {
        designHeatDBF: 21,
        designCoolDBF: 92,
        designCoolWB: 75,
      },
    }

    const result1 = calculateManualJ(inputs)
    const result2 = calculateManualJ(inputs)

    expect(result1).toEqual(result2)
  })
})

