import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { generatePDF } from '../../../lib/export/pdf'
import { requireAuthFromRequest } from '../../../lib/auth/middleware'
import { CalculationInputsSchema } from '@shared-schemas'

const exportPDFSchema = z.object({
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
 * Export calculation as PDF
 */
export const exportPdf = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => exportPDFSchema.parse(d))
  .handler(async ({ data, request }) => {
    // Note: This is a public route (anonymous users can export)
    // For authenticated users, we could verify access
    
    const pdfBlob = generatePDF({
      title: data.title,
      inputs: data.inputs,
      results: data.results,
      metadata: data.metadata,
    })

    // Convert blob to base64 for response
    const arrayBuffer = await pdfBlob.arrayBuffer()
    const base64 = Buffer.from(arrayBuffer).toString('base64')

    return {
      pdf: base64,
      filename: `${data.title.replace(/\s+/g, '-')}.pdf`,
      mimeType: 'application/pdf',
    }
  })

