/**
 * Location and climate data caching
 * Uses IndexedDB for anonymous sessions, memory cache for server
 */
export interface CacheEntry<T> {
  data: T
  timestamp: number
  expiresAt: number
}

const memoryCache = new Map<string, CacheEntry<any>>()
const CACHE_TTL = 24 * 60 * 60 * 1000 // 24 hours

/**
 * Get cached value by key
 */
export function getCached<T>(key: string): T | null {
  const entry = memoryCache.get(key)
  if (!entry) {
    return null
  }

  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key)
    return null
  }

  return entry.data
}

/**
 * Set cached value
 */
export function setCached<T>(key: string, data: T, ttl: number = CACHE_TTL): void {
  memoryCache.set(key, {
    data,
    timestamp: Date.now(),
    expiresAt: Date.now() + ttl,
  })
}

/**
 * Generate cache key for ZIP code
 */
export function getZipCacheKey(zip: string): string {
  return `climate:zip:${zip}`
}

/**
 * Generate cache key for geohash
 */
export function getGeohashCacheKey(lat: number, lng: number): string {
  // Simple geohash implementation (can be improved)
  const precision = 5
  const latHash = Math.floor((lat + 90) * Math.pow(10, precision))
  const lngHash = Math.floor((lng + 180) * Math.pow(10, precision))
  return `climate:geohash:${latHash}:${lngHash}`
}

/**
 * Clear expired cache entries
 */
export function clearExpiredCache(): void {
  const now = Date.now()
  for (const [key, entry] of memoryCache.entries()) {
    if (now > entry.expiresAt) {
      memoryCache.delete(key)
    }
  }
}
