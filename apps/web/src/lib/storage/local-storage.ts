/**
 * LocalStorage utilities for anonymous session data
 */
const STORAGE_KEY_PREFIX = 'manualj:'
const MAX_STORAGE_SIZE = 5 * 1024 * 1024 // 5MB limit

/**
 * Get storage key
 */
function getStorageKey(key: string): string {
  return `${STORAGE_KEY_PREFIX}${key}`
}

/**
 * Check if localStorage is available
 */
function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

/**
 * Get value from localStorage
 */
export function getLocalStorage<T>(key: string): T | null {
  if (!isStorageAvailable()) {
    return null
  }

  try {
    const item = localStorage.getItem(getStorageKey(key))
    if (!item) {
      return null
    }
    return JSON.parse(item) as T
  } catch {
    return null
  }
}

/**
 * Set value in localStorage
 */
export function setLocalStorage<T>(key: string, value: T): boolean {
  if (!isStorageAvailable()) {
    return false
  }

  try {
    const serialized = JSON.stringify(value)
    
    // Check size limit
    if (serialized.length > MAX_STORAGE_SIZE) {
      console.warn('Value too large for localStorage')
      return false
    }

    localStorage.setItem(getStorageKey(key), serialized)
    return true
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
    return false
  }
}

/**
 * Remove value from localStorage
 */
export function removeLocalStorage(key: string): void {
  if (!isStorageAvailable()) {
    return
  }

  try {
    localStorage.removeItem(getStorageKey(key))
  } catch {
    // Ignore errors
  }
}

/**
 * Clear all manualj localStorage items
 */
export function clearLocalStorage(): void {
  if (!isStorageAvailable()) {
    return
  }

  try {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(STORAGE_KEY_PREFIX)) {
        keys.push(key)
      }
    }
    keys.forEach(key => localStorage.removeItem(key))
  } catch {
    // Ignore errors
  }
}

