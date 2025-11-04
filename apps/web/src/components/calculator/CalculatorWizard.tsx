import { useState, useEffect } from 'react'
import { StepIndicator } from './StepIndicator'
import { LocationResolver } from './LocationResolver'
import { InputWizard } from './InputWizard'
import { ResultsDisplay } from './ResultsDisplay'
import { ModeBanner } from './ModeBanner'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface CalculatorWizardProps {
  currentStep: number
  locationData: LocationResolveResponse | null
  inputs: Partial<ManualJInputs>
  results: CalculationResults | null
  onLocationResolved: (data: LocationResolveResponse) => void
  onInputsComplete: (inputs: ManualJInputs) => void
  onResultsCalculated: (results: CalculationResults) => void
  onBack: () => void
}

const steps = ['Location', 'Inputs', 'Results']

export function CalculatorWizard({
  currentStep,
  locationData,
  inputs,
  results,
  onLocationResolved,
  onInputsComplete,
  onResultsCalculated,
  onBack,
}: CalculatorWizardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check authentication status
  useEffect(() => {
    // TODO: Check auth status from Better Auth
    setIsAuthenticated(false)
  }, [])

  return (
    <div className="space-y-6">
      <ModeBanner isAuthenticated={isAuthenticated} />
      <StepIndicator currentStep={currentStep} totalSteps={steps.length} steps={steps} />

      {currentStep === 1 && (
        <LocationResolver
          onLocationResolved={onLocationResolved}
          initialZip={inputs.location?.zip}
        />
      )}

      {currentStep === 2 && locationData && (
        <InputWizard
          locationData={locationData}
          initialInputs={inputs}
          onComplete={onInputsComplete}
          onBack={onBack}
        />
      )}

      {currentStep === 3 && results && (
        <ResultsDisplay
          results={results}
          inputs={inputs as ManualJInputs}
          locationData={locationData}
          onBack={onBack}
        />
      )}
    </div>
  )
}

