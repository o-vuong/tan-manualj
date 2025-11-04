import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { ManualJWorkerClient } from '../../src/lib/worker-client'
import type { ManualJInputs } from '@calc-engine'

describe('Web Worker Integration', () => {
  let client: ManualJWorkerClient

  beforeEach(() => {
    client = new ManualJWorkerClient()
  })

  afterEach(() => {
    client.terminate()
  })

  it('should load and run calculation', async () => {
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

    const result = await client.calculate(inputs, 5000)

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

  it('should handle cancellation', async () => {
    const inputs: ManualJInputs = {
      location: {
        zip: '30301',
        climateRefId: 'atlanta-ga',
      },
      rooms: [],
      assemblies: {
        walls: [],
        windows: [],
        roof: { area: 1000, rValue: 30 },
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

    const promise = client.calculate(inputs, 5000)
    const id = (client as any).requestIdCounter.toString()

    // Cancel immediately
    client.cancel(id)

    await expect(promise).rejects.toThrow()
  })

  it('should handle timeout', async () => {
    const inputs: ManualJInputs = {
      location: {
        zip: '30301',
        climateRefId: 'atlanta-ga',
      },
      rooms: [],
      assemblies: {
        walls: [],
        windows: [],
        roof: { area: 1000, rValue: 30 },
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

    // Use very short timeout
    await expect(client.calculate(inputs, 1)).rejects.toThrow('timeout')
  })

  it('should return deterministic outputs', async () => {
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

    const result1 = await client.calculate(inputs)
    const result2 = await client.calculate(inputs)

    expect(result1).toEqual(result2)
  })
})

