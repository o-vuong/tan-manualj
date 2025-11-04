import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { LocationResolveResponseSchema } from '@shared-schemas'
import { geocodeLocation, getClimateVariables } from '../../lib/location/geocoder'
import { getCached, setCached, getZipCacheKey, getGeohashCacheKey } from '../../lib/location/cache'

const resolveInputSchema = z.object({
  zip: z
    .string()
    .regex(/^\d{5}(-\d{4})?$/)
    .optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
})

/**
 * Location resolution API endpoint
 * Resolves location to climate variables
 * Caches results by ZIP or geohash
 */
export const resolveLocation = createServerFn({
  method: 'POST',
})
  .inputValidator((d: unknown) => {
    return resolveInputSchema.parse(d)
  })
  .handler(async ({ data }) => {
    // Check cache first
    let cacheKey: string | null = null
    if (data.zip) {
      cacheKey = getZipCacheKey(data.zip)
      const cached = getCached(cacheKey)
      if (cached) {
        return LocationResolveResponseSchema.parse(cached)
      }
    } else if (data.lat && data.lng) {
      cacheKey = getGeohashCacheKey(data.lat, data.lng)
      const cached = getCached(cacheKey)
      if (cached) {
        return LocationResolveResponseSchema.parse(cached)
      }
    }

    // Geocode location
    const geocodeResult = await geocodeLocation({
      zip: data.zip,
      lat: data.lat,
      lng: data.lng,
    })

    // Get climate variables
    const climateData = await getClimateVariables(geocodeResult.zip)

    // Cache result
    if (cacheKey) {
      setCached(cacheKey, climateData)
    }

    return LocationResolveResponseSchema.parse(climateData)
  })
