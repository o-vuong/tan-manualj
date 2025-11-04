/**
 * Air infiltration heat loss calculation
 * Formula: Q = V × ACH × ΔT × SH
 * Where:
 *   Q = infiltration heat loss in BTU/h
 *   V = volume in cubic feet
 *   ACH = Air Changes Per Hour
 *   ΔT = temperature difference in Fahrenheit
 *   SH = Specific Heat of air ≈ 0.018 BTU/(ft³·°F)
 */

export interface InfiltrationInput {
  volume: number // cubic feet
  airChangesPerHour: number // ACH
  deltaT: number // Fahrenheit (temperature difference)
  specificHeat?: number // BTU/(ft³·°F), default 0.018
}

const DEFAULT_SPECIFIC_HEAT = 0.018 // BTU/(ft³·°F)

/**
 * Calculate infiltration heat loss in BTU/h
 */
export function infiltrationBTUh(input: InfiltrationInput): number {
  const {
    volume,
    airChangesPerHour,
    deltaT,
    specificHeat = DEFAULT_SPECIFIC_HEAT,
  } = input

  if (volume <= 0 || airChangesPerHour <= 0 || deltaT <= 0) {
    return 0
  }

  // Q = V × ACH × ΔT × SH
  return volume * airChangesPerHour * deltaT * specificHeat
}

