/**
 * Geocoding service integration
 * Falls back to ZIP lookup if geocoding fails
 */
import { env } from '../env'

export interface GeocodeResult {
  zip: string
  city: string
  state: string
  lat?: number
  lng?: number
}

/**
 * Geocode address or coordinates to ZIP code
 */
export async function geocodeToZip(
  address?: string,
  lat?: number,
  lng?: number
): Promise<GeocodeResult> {
  // If ZIP is provided directly, use it
  if (address && /^\d{5}(-\d{4})?$/.test(address)) {
    return {
      zip: address.split('-')[0],
      city: 'Unknown',
      state: 'Unknown',
    }
  }

  // If we have coordinates, reverse geocode
  if (lat !== undefined && lng !== undefined) {
    try {
      // Use a geocoding service (e.g., Google Maps, OpenWeatherMap)
      // For now, return a placeholder
      // In production, integrate with actual geocoding service
      const result = await reverseGeocode(lat, lng)
      return result
    } catch (error) {
      console.warn('Reverse geocoding failed:', error)
      throw new Error('Unable to determine location from coordinates')
    }
  }

  // If we have an address string, geocode it
  if (address) {
    try {
      const result = await forwardGeocode(address)
      return result
    } catch (error) {
      console.warn('Geocoding failed:', error)
      throw new Error('Unable to geocode address')
    }
  }

  throw new Error('No location information provided')
}

/**
 * Reverse geocode coordinates to ZIP
 */
async function reverseGeocode(lat: number, lng: number): Promise<GeocodeResult> {
  // Placeholder - integrate with actual geocoding service
  // For now, throw error to indicate we need ZIP
  throw new Error('Reverse geocoding not implemented. Please provide ZIP code.')
}

/**
 * Forward geocode address to ZIP
 */
async function forwardGeocode(address: string): Promise<GeocodeResult> {
  // Placeholder - integrate with actual geocoding service
  // For now, throw error to indicate we need ZIP
  throw new Error('Geocoding not implemented. Please provide ZIP code.')
}

/**
 * Validate ZIP code format
 */
export function validateZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip)
}

/**
 * Normalize ZIP code (remove +4 extension)
 */
export function normalizeZip(zip: string): string {
  return zip.split('-')[0]
}

