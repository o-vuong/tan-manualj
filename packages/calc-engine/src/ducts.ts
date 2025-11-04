/**
 * Duct loss calculation
 * Formula: Loss = TotalLoad × (1 - Efficiency) (if unconditioned)
 * Where:
 *   Loss = duct heat loss in BTU/h
 *   TotalLoad = total system load in BTU/h
 *   Efficiency = duct efficiency (0-1)
 * Note: If ducts are in conditioned space, loss = 0
 */

export type DuctLocation = 'conditioned' | 'unconditioned'

export interface DuctLossInput {
  totalLoad: number // BTU/h
  ductLocation: DuctLocation
  efficiency: number // 0-1
}

/**
 * Calculate duct heat loss in BTU/h
 */
export function ductLossBTUh(input: DuctLossInput): number {
  const { totalLoad, ductLocation, efficiency } = input

  if (totalLoad <= 0 || ductLocation === 'conditioned') {
    return 0
  }

  // Loss = TotalLoad × (1 - Efficiency)
  return totalLoad * (1 - efficiency)
}

