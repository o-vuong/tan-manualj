/**
 * CSV export functionality
 */
import type { CalculationResults, CalculationInputs } from '@shared-types'

export interface CSVExportOptions {
  title: string
  inputs: CalculationInputs
  results: CalculationResults
  metadata?: {
    date: string
    location?: string
    projectName?: string
  }
}

/**
 * Convert object to CSV row
 */
function objectToCSVRow(obj: Record<string, unknown>): string {
  return Object.values(obj)
    .map(value => {
      if (value === null || value === undefined) {
        return ''
      }
      const str = String(value)
      // Escape quotes and wrap in quotes if contains comma or newline
      if (str.includes(',') || str.includes('\n') || str.includes('"')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    })
    .join(',')
}

/**
 * Generate CSV from calculation data
 */
export function generateCSV(options: CSVExportOptions): string {
  const rows: string[] = []

  // Header
  rows.push('Manual J v8 Load Calculation')
  rows.push('')

  // Metadata
  if (options.metadata) {
    rows.push('Metadata')
    if (options.metadata.date) {
      rows.push(`Date,${options.metadata.date}`)
    }
    if (options.metadata.location) {
      rows.push(`Location,${options.metadata.location}`)
    }
    if (options.metadata.projectName) {
      rows.push(`Project,${options.metadata.projectName}`)
    }
    rows.push('')
  }

  // Results summary
  rows.push('Results Summary')
  rows.push('Parameter,Value')
  rows.push(`Total Cooling Load,${options.results.coolingBTUh.toFixed(0)} BTU/h`)
  rows.push(`Total Heating Load,${options.results.heatingBTUh.toFixed(0)} BTU/h`)
  rows.push(`Sensible Load,${options.results.sensibleBTUh.toFixed(0)} BTU/h`)
  rows.push(`Latent Load,${options.results.latentBTUh.toFixed(0)} BTU/h`)
  rows.push(`Tonnage,${options.results.tonnage.toFixed(2)} tons`)
  rows.push(`CFM,${options.results.cfm.toFixed(0)} CFM`)
  rows.push('')

  // Inputs
  rows.push('Inputs')
  rows.push('Category,Parameter,Value')
  
  // Location
  rows.push(`Location,ZIP,${options.inputs.location.zip}`)
  rows.push(`Location,Climate Ref ID,${options.inputs.location.climateRefId}`)

  // Rooms
  if (options.inputs.rooms && options.inputs.rooms.length > 0) {
    rows.push('Rooms,Name,Area (sqft),Height (ft)')
    for (const room of options.inputs.rooms) {
      rows.push(`Rooms,${room.name},${room.area},${room.height}`)
    }
  }

  // Assemblies
  if (options.inputs.assemblies.walls && options.inputs.assemblies.walls.length > 0) {
    rows.push('Walls,ID,Area (sqft),R-Value,Orientation')
    for (const wall of options.inputs.assemblies.walls) {
      rows.push(`Walls,${wall.id},${wall.area},${wall.rValue},${wall.orientation}`)
    }
  }

  if (options.inputs.assemblies.windows && options.inputs.assemblies.windows.length > 0) {
    rows.push('Windows,ID,Area (sqft),SHGC,Orientation')
    for (const window of options.inputs.assemblies.windows) {
      rows.push(`Windows,${window.id},${window.area},${window.shgc},${window.orientation}`)
    }
  }

  rows.push(`Roof,Area (sqft),${options.inputs.assemblies.roof.area}`)
  rows.push(`Roof,R-Value,${options.inputs.assemblies.roof.rValue}`)

  // Setpoints
  rows.push(`Setpoints,Heating,${options.inputs.setpoints.heating}°F`)
  rows.push(`Setpoints,Cooling,${options.inputs.setpoints.cooling}°F`)

  // Infiltration
  rows.push(`Infiltration,Class,${options.inputs.infiltration.class}`)
  rows.push(`Infiltration,ACH,${options.inputs.infiltration.airChangesPerHour}`)

  // Internal gains
  rows.push(`Internal Gains,Occupants,${options.inputs.internalGains.occupants}`)
  rows.push(`Internal Gains,Lighting,${options.inputs.internalGains.lighting} W`)
  rows.push(`Internal Gains,Appliances,${options.inputs.internalGains.appliances} W`)

  return rows.join('\n')
}

/**
 * Download CSV
 */
export function downloadCSV(options: CSVExportOptions, filename: string = 'calculation.csv'): void {
  const csv = generateCSV(options)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

