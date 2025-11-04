/**
 * Solar heat gain calculation
 * Formula: Q = A × SHGC × SHGF
 * Where:
 *   Q = solar heat gain in BTU/h
 *   A = area in sqft
 *   SHGC = Solar Heat Gain Coefficient (dimensionless, 0-1)
 *   SHGF = Solar Heat Gain Factor in BTU/h·sqft (varies by orientation, location, time)
 */

export interface SolarInput {
  area: number // sqft
  shgc: number // Solar Heat Gain Coefficient (0-1)
  shgf: number // Solar Heat Gain Factor in BTU/h·sqft
}

/**
 * Calculate solar heat gain in BTU/h
 */
export function solarGainBTUh(input: SolarInput): number {
  const { area, shgc, shgf } = input

  if (area <= 0 || shgc <= 0 || shgf <= 0) {
    return 0
  }

  // Q = A × SHGC × SHGF
  return area * shgc * shgf
}

