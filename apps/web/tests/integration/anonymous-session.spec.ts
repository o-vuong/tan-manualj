import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import {
  getAnonymousSessionId,
  saveAnonymousCalculation,
  getAnonymousCalculations,
  deleteAnonymousCalculation,
} from '../../src/lib/storage/anonymous-session'
import { clearLocalStorage } from '../../src/lib/storage/local-storage'
import { clearCalculations } from '../../src/lib/storage/indexed-db'

describe('Anonymous Session', () => {
  beforeEach(async () => {
    clearLocalStorage()
    await clearCalculations()
  })

  afterEach(async () => {
    clearLocalStorage()
    await clearCalculations()
  })

  it('should create and persist anonymous session ID', () => {
    const sessionId1 = getAnonymousSessionId()
    const sessionId2 = getAnonymousSessionId()

    expect(sessionId1).toBe(sessionId2)
    expect(sessionId1).toMatch(/^anon-/)
  })

  it('should save and retrieve calculations', async () => {
    const inputs = {
      location: { zip: '30301' },
      rooms: [],
      assemblies: { walls: [], windows: [], roof: { area: 1000, rValue: 30 } },
      infiltration: { class: 'Average', airChangesPerHour: 0.5 },
      internalGains: { occupants: 2, lighting: 500, appliances: 300 },
      setpoints: { heating: 70, cooling: 75 },
    }

    const results = {
      coolingBTUh: 24000,
      heatingBTUh: 30000,
      sensibleBTUh: 20000,
      latentBTUh: 4000,
      tonnage: 2.0,
      cfm: 800,
    }

    const id = await saveAnonymousCalculation(inputs, results)

    expect(id).toBeTruthy()

    const calculations = await getAnonymousCalculations(10)
    expect(calculations.length).toBeGreaterThan(0)

    const saved = calculations.find(c => c.id === id)
    expect(saved).toBeTruthy()
    expect(saved?.inputs).toEqual(inputs)
    expect(saved?.results).toEqual(results)
  })

  it('should delete calculation', async () => {
    const inputs = { test: 'data' }
    const results = { test: 'result' }

    const id = await saveAnonymousCalculation(inputs, results)

    await deleteAnonymousCalculation(id)

    const calculations = await getAnonymousCalculations(10)
    const deleted = calculations.find(c => c.id === id)
    expect(deleted).toBeUndefined()
  })

  it('should limit stored calculations', async () => {
    // Save many calculations
    for (let i = 0; i < 60; i++) {
      await saveAnonymousCalculation({ index: i }, { result: i })
    }

    const calculations = await getAnonymousCalculations(100)
    // Should be limited to MAX_RUNS (50)
    expect(calculations.length).toBeLessThanOrEqual(50)
  })
})

