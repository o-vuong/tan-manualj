/**
 * Location resolution cache
 * Caches climate data by ZIP code or geohash
 */
import type { LocationResolveResponse } from '@shared-types'

interface CacheEntry {
  data: LocationResolveResponse
  timestamp: number
  expiresAt: number
}

const CACHE_TTL = 1000 * 60 * 60 * 24 // 24 hours
const cache = new Map<string, CacheEntry>()

/**
 * Get cached location data
 */
export function getCachedLocation(key: string): LocationResolveResponse | null {
  const entry = cache.get(key)
  if (!entry) {
    return null
  }

  // Check if expired
  if (Date.now() > entry.expiresAt) {
    cache.delete(key)
    return null
  }

  return entry.data
}

/**
 * Cache location data
 */
export function setCachedLocation(
  key: string,
  data: LocationResolveResponse
): void {
  const now = Date.now()
  cache.set(key, {
    data,
    timestamp: now,
    expiresAt: now + CACHE_TTL,
  })
}

/**
 * Clear cache for a specific key
 */
export function clearCache(key: string): void {
  cache.delete(key)
}

/**
 * Clear all cache
 */
export function clearAllCache(): void {
  cache.clear()
}

/**
 * Generate cache key from ZIP code
 */
export function getZipCacheKey(zip: string): string {
  return `zip:${zip}`
}

/**
 * Generate cache key from geohash
 */
export function getGeohashCacheKey(geohash: string): string {
  return `geohash:${geohash}`
}

