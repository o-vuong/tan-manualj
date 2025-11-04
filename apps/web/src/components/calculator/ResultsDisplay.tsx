import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { ResultsTable } from './ResultsTable'
import { TotalsCard } from './ResultsDisplay/TotalsCard'
import { ExportButtons } from './ResultsDisplay/ExportButtons'
import { FormulaDisplay } from './FormulaDisplay'
import { runManualJ } from '../../lib/worker-client'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface ResultsDisplayProps {
  results: CalculationResults | null
  inputs: ManualJInputs
  locationData: LocationResolveResponse | null
  onBack: () => void
}

export function ResultsDisplay({
  results: initialResults,
  inputs,
  locationData,
  onBack,
}: ResultsDisplayProps) {
  const [results, setResults] = useState<CalculationResults | null>(initialResults)
  const [isCalculating, setIsCalculating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Calculate results when component mounts or inputs change
  useEffect(() => {
    const calculate = async () => {
      if (!locationData || !inputs) return

      setIsCalculating(true)
      setError(null)

      try {
        const manualJInputs: ManualJInputs = {
          ...inputs,
          climateVariables: {
            designHeatDBF: locationData.variables.designHeatDBF,
            designCoolDBF: locationData.variables.designCoolDBF,
            designCoolWB: locationData.variables.designCoolWB,
          },
        }

        const calculationResults = await runManualJ(manualJInputs)
        setResults(calculationResults)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Calculation failed')
      } finally {
        setIsCalculating(false)
      }
    }

    calculate()
  }, [inputs, locationData])

  const handleNewCalculation = useCallback(() => {
    window.location.href = '/calculator'
  }, [])

  if (isCalculating) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="space-y-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
            <p className="text-muted-foreground">Calculating loads...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center space-y-4">
            <p className="text-destructive font-semibold">Calculation Error</p>
            <p className="text-muted-foreground">{error}</p>
            <Button onClick={onBack}>Back to Inputs</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!results) {
    return null
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Step 3: Results</CardTitle>
          <CardDescription>Calculation results and load breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="summary" className="space-y-4">
            <TabsList>
              <TabsTrigger value="summary">Summary</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="formulas">Formulas</TabsTrigger>
            </TabsList>

            <TabsContent value="summary" className="space-y-4">
              <TotalsCard results={results} />
              <ExportButtons inputs={inputs} results={results} locationData={locationData} />
            </TabsContent>

            <TabsContent value="details" className="space-y-4">
              <ResultsTable data={results} />
            </TabsContent>

            <TabsContent value="formulas" className="space-y-4">
              <FormulaDisplay inputs={inputs} results={results} locationData={locationData} />
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex justify-between">
            <Button variant="outline" onClick={onBack}>
              Back
            </Button>
            <Button onClick={handleNewCalculation}>New Calculation</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

