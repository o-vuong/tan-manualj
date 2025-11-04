/**
 * Location resolution implementation
 */
import { geocodeToZip, validateZip, normalizeZip } from './geocoding'
import { getClimateDataByZip } from './climate-data'
import {
  getCachedLocation,
  setCachedLocation,
  getZipCacheKey,
} from './cache'
import type { LocationResolveResponse } from '@shared-types'

export interface ResolveLocationInput {
  zip?: string
  address?: string
  lat?: number
  lng?: number
}

/**
 * Resolve location to climate data
 */
export async function resolveLocation(
  input: ResolveLocationInput
): Promise<LocationResolveResponse> {
  let zip: string

  // If ZIP is provided, validate and use it
  if (input.zip) {
    if (!validateZip(input.zip)) {
      throw new Error(`Invalid ZIP code format: ${input.zip}`)
    }
    zip = normalizeZip(input.zip)
  } else {
    // Try to geocode address or coordinates to ZIP
    try {
      const geocodeResult = await geocodeToZip(input.address, input.lat, input.lng)
      zip = normalizeZip(geocodeResult.zip)
    } catch (error) {
      throw new Error(
        `Unable to determine location. Please provide a valid ZIP code.`
      )
    }
  }

  // Check cache first
  const cacheKey = getZipCacheKey(zip)
  const cached = getCachedLocation(cacheKey)
  if (cached) {
    return cached
  }

  // Get climate data from database
  const climateData = await getClimateDataByZip(zip)

  const response: LocationResolveResponse = {
    climateRefId: climateData.climateRefId,
    variables: climateData.variables,
    revision: climateData.revision,
  }

  // Cache the result
  setCachedLocation(cacheKey, response)

  return response
}

