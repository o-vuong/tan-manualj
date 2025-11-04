/**
 * PDF export functionality
 */
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { CalculationResults } from '@shared-types'

export interface PDFExportOptions {
  title: string
  inputs: unknown
  results: CalculationResults
  metadata?: {
    date: string
    location?: string
    projectName?: string
  }
}

/**
 * Generate PDF from calculation results
 */
export function generatePDF(options: PDFExportOptions): Blob {
  const doc = new jsPDF()

  // Title
  doc.setFontSize(18)
  doc.text('Manual J v8 Load Calculation', 14, 20)

  // Metadata
  if (options.metadata) {
    doc.setFontSize(10)
    let yPos = 30
    if (options.metadata.date) {
      doc.text(`Date: ${options.metadata.date}`, 14, yPos)
      yPos += 5
    }
    if (options.metadata.location) {
      doc.text(`Location: ${options.metadata.location}`, 14, yPos)
      yPos += 5
    }
    if (options.metadata.projectName) {
      doc.text(`Project: ${options.metadata.projectName}`, 14, yPos)
      yPos += 5
    }
  }

  // Summary table
  const summaryData = [
    ['Total Cooling Load', `${options.results.coolingBTUh.toFixed(0)} BTU/h`],
    ['Total Heating Load', `${options.results.heatingBTUh.toFixed(0)} BTU/h`],
    ['Sensible Load', `${options.results.sensibleBTUh.toFixed(0)} BTU/h`],
    ['Latent Load', `${options.results.latentBTUh.toFixed(0)} BTU/h`],
    ['Tonnage', `${options.results.tonnage.toFixed(2)} tons`],
    ['CFM', `${options.results.cfm.toFixed(0)} CFM`],
  ]

  autoTable(doc, {
    startY: 50,
    head: [['Parameter', 'Value']],
    body: summaryData,
    theme: 'striped',
  })

  // Convert to blob
  const pdfBlob = doc.output('blob')
  return pdfBlob
}

/**
 * Download PDF
 */
export function downloadPDF(options: PDFExportOptions, filename: string = 'calculation.pdf'): void {
  const blob = generatePDF(options)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

