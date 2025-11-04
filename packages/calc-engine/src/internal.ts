/**
 * Internal heat gains calculation
 * Includes:
 *   - Occupants: ~250 BTU/h per person
 *   - Lighting: watts × 3.412 BTU/(W·h)
 *   - Appliances: watts × 3.412 BTU/(W·h)
 * Formula: Q = (Q_occupants + Q_lighting + Q_appliances) × Diversity
 */

export interface InternalGainsInput {
  occupants: number
  lighting: number // watts
  appliances: number // watts
  diversity: number // Diversity factor (0-1)
}

const BTU_PER_PERSON = 250 // BTU/h per person
const BTU_PER_WATT = 3.412 // BTU/(W·h)

/**
 * Calculate internal heat gains in BTU/h
 */
export function internalGainsBTUh(input: InternalGainsInput): number {
  const { occupants, lighting, appliances, diversity } = input

  // Occupant gains
  const occupantGains = occupants * BTU_PER_PERSON

  // Lighting gains
  const lightingGains = lighting * BTU_PER_WATT

  // Appliance gains
  const applianceGains = appliances * BTU_PER_WATT

  // Total with diversity factor
  const total = (occupantGains + lightingGains + applianceGains) * diversity

  return Math.max(0, total)
}

