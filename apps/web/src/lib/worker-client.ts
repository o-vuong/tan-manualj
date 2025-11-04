/**
 * Main thread interface for Web Worker
 * Provides a clean API for running calculations in a worker
 */
import type { ManualJInputs, CalculationResults } from '@calc-engine'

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

export class ManualJWorkerClient {
  private worker: Worker | null = null
  private pendingRequests = new Map<
    string,
    {
      resolve: (value: CalculationResults) => void
      reject: (error: Error) => void
      timeout: NodeJS.Timeout
    }
  >()
  private requestIdCounter = 0

  constructor() {
    this.initializeWorker()
  }

  private initializeWorker() {
    try {
      this.worker = new Worker(
        new URL('../workers/manualj.worker.ts', import.meta.url),
        { type: 'module' }
      )

      this.worker.addEventListener('message', (event: MessageEvent<WorkerResponse>) => {
        this.handleWorkerMessage(event.data)
      })

      this.worker.addEventListener('error', (error) => {
        console.error('Worker error:', error)
        this.rejectAllPending(new Error('Worker error'))
      })
    } catch (error) {
      console.error('Failed to initialize worker:', error)
      throw new Error('Failed to initialize calculation worker')
    }
  }

  private handleWorkerMessage(response: WorkerResponse) {
    const request = this.pendingRequests.get(response.id)
    if (!request) {
      return // Request was cancelled or timed out
    }

    clearTimeout(request.timeout)
    this.pendingRequests.delete(response.id)

    if (response.type === 'result' && response.payload) {
      request.resolve(response.payload)
    } else {
      request.reject(new Error(response.error || 'Unknown error'))
    }
  }

  private rejectAllPending(error: Error) {
    for (const request of this.pendingRequests.values()) {
      clearTimeout(request.timeout)
      request.reject(error)
    }
    this.pendingRequests.clear()
  }

  /**
   * Run Manual J calculation in worker
   * @param inputs Calculation inputs
   * @param timeoutMs Timeout in milliseconds (default: 30000)
   * @returns Promise with calculation results
   */
  async calculate(
    inputs: ManualJInputs,
    timeoutMs: number = 30000
  ): Promise<CalculationResults> {
    if (!this.worker) {
      throw new Error('Worker not initialized')
    }

    const id = `req-${++this.requestIdCounter}`

    return new Promise<CalculationResults>((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pendingRequests.delete(id)
        this.cancel(id)
        reject(new Error('Calculation timeout'))
      }, timeoutMs)

      this.pendingRequests.set(id, { resolve, reject, timeout })

      // Send calculation request to worker
      this.worker!.postMessage({
        id,
        type: 'calculate',
        payload: inputs,
      } as WorkerMessage)
    })
  }

  /**
   * Cancel a pending calculation
   */
  cancel(id: string): void {
    if (!this.worker) {
      return
    }

    const request = this.pendingRequests.get(id)
    if (request) {
      clearTimeout(request.timeout)
      this.pendingRequests.delete(id)
    }

    this.worker.postMessage({
      id,
      type: 'cancel',
    } as WorkerMessage)
  }

  /**
   * Terminate the worker
   */
  terminate(): void {
    this.rejectAllPending(new Error('Worker terminated'))
    if (this.worker) {
      this.worker.terminate()
      this.worker = null
    }
  }
}

// Singleton instance
let workerClientInstance: ManualJWorkerClient | null = null

/**
 * Get or create the worker client instance
 */
export function getWorkerClient(): ManualJWorkerClient {
  if (!workerClientInstance) {
    workerClientInstance = new ManualJWorkerClient()
  }
  return workerClientInstance
}

/**
 * Convenience function to run calculation
 */
export async function runManualJ(
  inputs: ManualJInputs,
  timeoutMs?: number
): Promise<CalculationResults> {
  const client = getWorkerClient()
  return client.calculate(inputs, timeoutMs)
}

