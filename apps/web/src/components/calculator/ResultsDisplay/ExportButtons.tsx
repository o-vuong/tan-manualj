import { Button } from '../../ui/button'
import { generatePDF } from '../../../lib/export/pdf'
import { generateCSV } from '../../../lib/export/csv'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface ExportButtonsProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function ExportButtons({ inputs, results, locationData }: ExportButtonsProps) {
  const handleExportPDF = () => {
    const pdfBlob = generatePDF({
      title: 'Manual J v8 Load Calculation',
      inputs,
      results,
      metadata: {
        date: new Date().toLocaleDateString(),
        location: locationData ? `${inputs.location.zip}` : 'Unknown',
        projectName: 'Manual J Calculation',
      },
    })

    const url = URL.createObjectURL(pdfBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `manualj-calculation-${Date.now()}.pdf`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleExportCSV = () => {
    const csv = generateCSV({
      title: 'Manual J v8 Load Calculation',
      inputs,
      results,
      metadata: {
        date: new Date().toLocaleDateString(),
        location: locationData ? `${inputs.location.zip}` : 'Unknown',
        projectName: 'Manual J Calculation',
      },
    })

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `manualj-calculation-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex gap-4">
      <Button onClick={handleExportPDF} variant="outline">
        Export PDF
      </Button>
      <Button onClick={handleExportCSV} variant="outline">
        Export CSV
      </Button>
    </div>
  )
}

