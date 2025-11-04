/**
 * Main calculation engine orchestrator
 * Combines all load components: conduction, solar, infiltration, internal gains, ducts
 */
import type { CalculationInputs, CalculationResults } from '@shared-types'
import { conductionBTUh } from './conduction'
import { solarGainBTUh } from './solar'
import { infiltrationBTUh } from './infiltration'
import { internalGainsBTUh } from './internal'
import { ductLossBTUh } from './ducts'

export interface ManualJInputs extends CalculationInputs {
  climateVariables: {
    designHeatDBF: number
    designCoolDBF: number
    designCoolWB: number
  }
}

/**
 * Calculate Manual J v8 loads
 */
export function calculateManualJ(inputs: ManualJInputs): CalculationResults {
  const {
    rooms,
    assemblies,
    infiltration,
    internalGains,
    setpoints,
    climateVariables,
  } = inputs

  // Calculate total area and volume
  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0)
  const totalVolume = rooms.reduce(
    (sum, room) => sum + room.area * room.height,
    0
  )

  // Cooling calculations
  const coolingDeltaT = climateVariables.designCoolDBF - setpoints.cooling

  // Conduction losses/gains for cooling
  let coolingConduction = 0
  if (assemblies.walls && Array.isArray(assemblies.walls)) {
    for (const wall of assemblies.walls) {
      coolingConduction += conductionBTUh({
        area: wall.area,
        deltaT: coolingDeltaT,
        rValue: wall.rValue,
      })
    }
  }

  // Solar gains for cooling
  let coolingSolar = 0
  if (assemblies.windows && Array.isArray(assemblies.windows)) {
    for (const window of assemblies.windows) {
      // SHGF varies by orientation - simplified here
      const shgf = getSHGF(window.orientation)
      coolingSolar += solarGainBTUh({
        area: window.area,
        shgc: window.shgc,
        shgf,
      })
    }
  }

  // Infiltration for cooling
  const coolingInfiltration = infiltrationBTUh({
    volume: totalVolume,
    airChangesPerHour: infiltration.airChangesPerHour,
    deltaT: coolingDeltaT,
  })

  // Internal gains (always positive for cooling)
  const coolingInternal = internalGainsBTUh({
    occupants: internalGains.occupants,
    lighting: internalGains.lighting,
    appliances: internalGains.appliances,
    diversity: 1.0,
  })

  // Total cooling load (sensible)
  const sensibleBTUh =
    coolingConduction + coolingSolar + coolingInfiltration + coolingInternal

  // Latent load (simplified - typically 20-30% of sensible)
  const latentBTUh = sensibleBTUh * 0.25

  // Total cooling load
  const coolingBTUh = sensibleBTUh + latentBTUh

  // Heating calculations
  const heatingDeltaT = setpoints.heating - climateVariables.designHeatDBF

  // Conduction losses for heating
  let heatingConduction = 0
  if (assemblies.walls && Array.isArray(assemblies.walls)) {
    for (const wall of assemblies.walls) {
      heatingConduction += conductionBTUh({
        area: wall.area,
        deltaT: heatingDeltaT,
        rValue: wall.rValue,
      })
    }
  }

  // Infiltration for heating
  const heatingInfiltration = infiltrationBTUh({
    volume: totalVolume,
    airChangesPerHour: infiltration.airChangesPerHour,
    deltaT: heatingDeltaT,
  })

  // Internal gains offset heating load
  const heatingInternal = internalGainsBTUh({
    occupants: internalGains.occupants,
    lighting: internalGains.lighting,
    appliances: internalGains.appliances,
    diversity: 0.7, // Lower diversity for heating
  })

  // Total heating load
  let heatingBTUh = heatingConduction + heatingInfiltration - heatingInternal
  heatingBTUh = Math.max(0, heatingBTUh) // Can't be negative

  // Duct losses (simplified - apply to both)
  const ductLoss = ductLossBTUh({
    totalLoad: Math.max(coolingBTUh, heatingBTUh),
    ductLocation: 'unconditioned',
    efficiency: 0.8,
  })

  // Apply duct losses
  const finalCoolingBTUh = coolingBTUh + ductLoss
  const finalHeatingBTUh = heatingBTUh + ductLoss

  // Convert to tonnage (1 ton = 12,000 BTU/h)
  const tonnage = finalCoolingBTUh / 12000

  // Calculate CFM (simplified: 400 CFM per ton)
  const cfm = tonnage * 400

  return {
    coolingBTUh: finalCoolingBTUh,
    heatingBTUh: finalHeatingBTUh,
    sensibleBTUh,
    latentBTUh,
    tonnage,
    cfm,
  }
}

/**
 * Get Solar Heat Gain Factor by orientation (simplified)
 * In real implementation, this would use climate data tables
 */
function getSHGF(orientation: 'N' | 'S' | 'E' | 'W'): number {
  // Simplified values - should come from climate data
  const shgfMap: Record<string, number> = {
    N: 50,
    S: 200,
    E: 150,
    W: 150,
  }
  return shgfMap[orientation] || 100
}

// Export all calculation functions
export { conductionBTUh } from './conduction'
export { solarGainBTUh } from './solar'
export { infiltrationBTUh } from './infiltration'
export { internalGainsBTUh } from './internal'
export { ductLossBTUh } from './ducts'

