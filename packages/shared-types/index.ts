/**
 * Shared TypeScript types across packages
 */

// Calculation types
export interface CalculationInputs {
  location: {
    zip: string
    climateRefId: string
  }
  rooms: Room[]
  assemblies: Assemblies
  infiltration: Infiltration
  internalGains: InternalGains
  setpoints: Setpoints
}

export interface Room {
  id: string
  name: string
  area: number // sqft
  height: number // feet
  occupancy?: number
}

export interface Assemblies {
  walls: Wall[]
  windows: Window[]
  roof: Roof
  floor?: Floor
}

export interface Wall {
  id: string
  area: number
  rValue: number
  orientation: 'N' | 'S' | 'E' | 'W'
}

export interface Window {
  id: string
  area: number
  shgc: number // Solar Heat Gain Coefficient
  orientation: 'N' | 'S' | 'E' | 'W'
}

export interface Roof {
  area: number
  rValue: number
}

export interface Floor {
  area: number
  rValue: number
}

export interface Infiltration {
  class: 'Tight' | 'Average' | 'Loose'
  airChangesPerHour: number
}

export interface InternalGains {
  occupants: number
  lighting: number // watts
  appliances: number // watts
}

export interface Setpoints {
  heating: number // Fahrenheit
  cooling: number // Fahrenheit
}

export interface CalculationResults {
  coolingBTUh: number
  heatingBTUh: number
  sensibleBTUh: number
  latentBTUh: number
  tonnage: number
  cfm: number
}

// Climate data types
export interface ClimateVariables {
  designHeatDBF: number
  designCoolDBF: number
  designCoolWB: number
  designHeatWindspeed: number
  designCoolWindspeed: number
  designCoolCoincidentWB: number
}

// API types
export interface LocationResolveResponse {
  climateRefId: string
  variables: ClimateVariables
  revision: string
}

