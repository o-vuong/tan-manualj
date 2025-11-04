import { createFileRoute } from '@tanstack/react-router'
import { useState, useCallback } from 'react'
import { CalculatorWizard } from '../components/calculator/CalculatorWizard'
import { PageWrapper } from '../components/layout/PageWrapper'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

export const Route = createFileRoute('/calculator')({
  component: CalculatorPage,
})

function CalculatorPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [locationData, setLocationData] = useState<LocationResolveResponse | null>(null)
  const [inputs, setInputs] = useState<Partial<ManualJInputs>>({})
  const [results, setResults] = useState<CalculationResults | null>(null)

  const handleLocationResolved = useCallback((data: LocationResolveResponse) => {
    setLocationData(data)
    setInputs(prev => ({
      ...prev,
      location: {
        zip: data.climateRefId.split('-')[0] || '',
        climateRefId: data.climateRefId,
      },
    }))
    setCurrentStep(2)
  }, [])

  const handleInputsComplete = useCallback((completeInputs: ManualJInputs) => {
    setInputs(completeInputs)
    setCurrentStep(3)
  }, [])

  const handleResultsCalculated = useCallback((calculationResults: CalculationResults) => {
    setResults(calculationResults)
  }, [])

  const handleBack = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }, [currentStep])

  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-8">
        <CalculatorWizard
          currentStep={currentStep}
          locationData={locationData}
          inputs={inputs}
          results={results}
          onLocationResolved={handleLocationResolved}
          onInputsComplete={handleInputsComplete}
          onResultsCalculated={handleResultsCalculated}
          onBack={handleBack}
        />
      </div>
    </PageWrapper>
  )
}

