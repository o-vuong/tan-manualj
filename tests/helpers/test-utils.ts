/**
 * Test utilities for mocking, time freezing, and random seed fixing
 */

/**
 * Freezes time to a specific date
 */
export function freezeTime(date: Date = new Date('2024-01-01T00:00:00.000Z')) {
  vi.useFakeTimers()
  vi.setSystemTime(date)
}

/**
 * Unfreezes time
 */
export function unfreezeTime() {
  vi.useRealTimers()
}

/**
 * Sets a fixed random seed
 */
export function setRandomSeed(seed: number = 0.5) {
  Math.random = vi.fn(() => seed)
}

/**
 * Restores random to default
 */
export function restoreRandom() {
  Math.random = vi.fn(() => Math.random())
}

/**
 * Waits for a specified number of milliseconds
 */
export async function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

import { vi } from 'vitest'

