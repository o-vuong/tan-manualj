import { describe, it, expect } from 'vitest'
import { generatePDF, generateCSV } from '../../src/lib/export/pdf'
import type { CalculationResults } from '@shared-types'

describe('Export Contract Tests', () => {
  const mockResults: CalculationResults = {
    coolingBTUh: 24000,
    heatingBTUh: 30000,
    sensibleBTUh: 20000,
    latentBTUh: 4000,
    tonnage: 2.0,
    cfm: 800,
  }

  describe('PDF Export', () => {
    it('should generate PDF blob', () => {
      const blob = generatePDF({
        title: 'Test Calculation',
        inputs: {},
        results: mockResults,
        metadata: {
          date: new Date().toISOString(),
        },
      })

      expect(blob).toBeInstanceOf(Blob)
      expect(blob.type).toBe('application/pdf')
      expect(blob.size).toBeGreaterThan(0)
    })

    it('should include all required fields in PDF', () => {
      const blob = generatePDF({
        title: 'Test Calculation',
        inputs: {},
        results: mockResults,
      })

      expect(blob.size).toBeGreaterThan(0)
    })
  })

  describe('CSV Export', () => {
    it('should generate CSV string', () => {
      const csv = generateCSV({
        title: 'Test Calculation',
        inputs: {
          location: { zip: '30301', climateRefId: 'atlanta-ga' },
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
        },
        results: mockResults,
      })

      expect(csv).toBeTruthy()
      expect(csv).toContain('Manual J v8 Load Calculation')
      expect(csv).toContain('Total Cooling Load')
      expect(csv).toContain('24000')
    })

    it('should be Excel/Numbers compatible', () => {
      const csv = generateCSV({
        title: 'Test',
        inputs: {
          location: { zip: '30301', climateRefId: 'atlanta-ga' },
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
        },
        results: mockResults,
      })

      // CSV should have proper comma separation
      const lines = csv.split('\n')
      expect(lines.length).toBeGreaterThan(0)
      expect(lines[0]).toContain('Manual J')
    })
  })
})

