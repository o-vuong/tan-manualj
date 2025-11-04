/**
 * Geocoding service integration
 * Falls back to ZIP lookup if geocoding fails
 */
import type { LocationResolveResponse } from '@shared-types'

export interface GeocodeInput {
  zip?: string
  lat?: number
  lng?: number
}

export interface GeocodeResult {
  zip: string
  city: string
  state: string
  lat?: number
  lng?: number
}

/**
 * Geocode location from coordinates or ZIP
 */
export async function geocodeLocation(
  input: GeocodeInput
): Promise<GeocodeResult> {
  // TODO: Integrate with actual geocoding service (Google Maps, OpenStreetMap, etc.)
  // For now, return mock data
  if (input.zip) {
    return {
      zip: input.zip,
      city: 'Atlanta',
      state: 'GA',
    }
  }

  if (input.lat && input.lng) {
    // TODO: Reverse geocode coordinates to ZIP
    return {
      zip: '30301',
      city: 'Atlanta',
      state: 'GA',
      lat: input.lat,
      lng: input.lng,
    }
  }

  throw new Error('Either ZIP or lat/lng must be provided')
}

/**
 * Get climate variables for location
 */
export async function getClimateVariables(
  zip: string
): Promise<LocationResolveResponse> {
  // TODO: Query database for climate data
  // For now, return mock data
  return {
    climateRefId: `zip-${zip}`,
    variables: {
      designHeatDBF: 21,
      designCoolDBF: 92,
      designCoolWB: 75,
      designHeatWindspeed: 10.5,
      designCoolWindspeed: 7.5,
      designCoolCoincidentWB: 75,
    },
    revision: '2024.1',
  }
}

