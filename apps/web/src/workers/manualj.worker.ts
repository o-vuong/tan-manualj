/**
 * Web Worker for Manual J calculations
 * Runs calculations in a separate thread to avoid blocking the main thread
 */
import type { ManualJInputs, CalculationResults } from '@calc-engine'
import { calculateManualJ } from '@calc-engine'

// Worker message types
interface WorkerMessage {
  id: string
  type: 'calculate' | 'cancel'
  payload?: ManualJInputs
}

interface WorkerResponse {
  id: string
  type: 'result' | 'error'
  payload?: CalculationResults
  error?: string
}

// Track active calculations
const activeCalculations = new Map<string, AbortController>()

// Listen for messages from main thread
self.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
  const { id, type, payload } = event.data

  if (type === 'calculate') {
    if (!payload) {
      self.postMessage({
        id,
        type: 'error',
        error: 'No payload provided',
      } as WorkerResponse)
      return
    }

    // Create abort controller for cancellation
    const abortController = new AbortController()
    activeCalculations.set(id, abortController)

    try {
      // Run calculation
      const results = calculateManualJ(payload)

      // Remove from active calculations
      activeCalculations.delete(id)

      // Send results back
      self.postMessage({
        id,
        type: 'result',
        payload: results,
      } as WorkerResponse)
    } catch (error) {
      activeCalculations.delete(id)

      self.postMessage({
        id,
        type: 'error',
        error: error instanceof Error ? error.message : 'Unknown error',
      } as WorkerResponse)
    }
  } else if (type === 'cancel') {
    // Cancel calculation
    const controller = activeCalculations.get(id)
    if (controller) {
      controller.abort()
      activeCalculations.delete(id)

      self.postMessage({
        id,
        type: 'error',
        error: 'Calculation cancelled',
      } as WorkerResponse)
    }
  }
})

// Export worker type
export type {}

