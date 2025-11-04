import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { generateCSV } from '../../../lib/export/csv'
import { CalculationInputsSchema } from '@shared-schemas'

const exportCSVSchema = z.object({
  title: z.string(),
  inputs: CalculationInputsSchema,
  results: z.any(),
  metadata: z
    .object({
      date: z.string(),
      location: z.string().optional(),
      projectName: z.string().optional(),
    })
    .optional(),
})

/**
 * Export calculation as CSV
 */
export const exportCsv = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => exportCSVSchema.parse(d))
  .handler(async ({ data }) => {
    // Note: This is a public route (anonymous users can export)
    
    const csv = generateCSV({
      title: data.title,
      inputs: data.inputs,
      results: data.results,
      metadata: data.metadata,
    })

    return {
      csv,
      filename: `${data.title.replace(/\s+/g, '-')}.csv`,
      mimeType: 'text/csv',
    }
  })

