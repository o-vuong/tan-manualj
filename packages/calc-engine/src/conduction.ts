/**
 * Conduction heat loss calculation
 * Formula: Q = A × ΔT / R
 * Where:
 *   Q = heat loss in BTU/h
 *   A = area in sqft
 *   ΔT = temperature difference in Fahrenheit
 *   R = R-value in ft²·°F·h/BTU
 */

export interface ConductionInput {
  area: number // sqft
  deltaT: number // Fahrenheit (temperature difference)
  rValue: number // ft²·°F·h/BTU
}

/**
 * Calculate conduction heat loss in BTU/h
 */
export function conductionBTUh(input: ConductionInput): number {
  const { area, deltaT, rValue } = input

  if (area <= 0 || deltaT <= 0 || rValue <= 0) {
    return 0
  }

  // Q = A × ΔT / R
  return (area * deltaT) / rValue
}

