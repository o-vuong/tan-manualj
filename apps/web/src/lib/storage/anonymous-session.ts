/**
 * Anonymous session management
 * Stores calculation runs locally without server persistence
 */
import { saveCalculation, getLastCalculations, deleteCalculation } from './indexed-db'
import { getLocalStorage, setLocalStorage } from './local-storage'

const SESSION_KEY = 'anonymous-session'
const MAX_RUNS = 50

export interface AnonymousCalculation {
  id: string
  inputs: unknown
  results: unknown
  timestamp: number
}

/**
 * Get or create anonymous session ID
 */
export function getAnonymousSessionId(): string {
  let sessionId = getLocalStorage<string>(SESSION_KEY)

  if (!sessionId) {
    sessionId = `anon-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    setLocalStorage(SESSION_KEY, sessionId)
  }

  return sessionId
}

/**
 * Save calculation run (anonymous)
 */
export async function saveAnonymousCalculation(
  inputs: unknown,
  results: unknown
): Promise<string> {
  const id = `calc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  
  await saveCalculation(id, inputs, results)

  // Clean up old calculations if we exceed limit
  const allCalculations = await getLastCalculations(MAX_RUNS + 10)
  if (allCalculations.length > MAX_RUNS) {
    const toDelete = allCalculations.slice(MAX_RUNS)
    for (const calc of toDelete) {
      await deleteCalculation(calc.id)
    }
  }

  return id
}

/**
 * Get last N calculation runs
 */
export async function getAnonymousCalculations(
  limit: number = 10
): Promise<AnonymousCalculation[]> {
  return getLastCalculations(limit)
}

/**
 * Delete calculation run
 */
export async function deleteAnonymousCalculation(id: string): Promise<void> {
  await deleteCalculation(id)
}

